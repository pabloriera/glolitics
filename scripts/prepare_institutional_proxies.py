"""Generate dated LIED liberty–authority estimates and holdout diagnostics."""
from __future__ import annotations

import argparse
import csv
import gzip
import hashlib
import json
import statistics
import urllib.request
from collections import Counter, defaultdict
from functools import lru_cache
from pathlib import Path
from tempfile import TemporaryDirectory

ROOT = Path(__file__).resolve().parents[1]
REFERENCE = ROOT / "web/reference"
OUTPUT = REFERENCE / "compass-institutional-proxies.json.gz"
DATASET = "https://doi.org/10.7910/DVN/WPKNIT"
CODEBOOK = "https://dataverse.harvard.edu/api/access/datafile/11068562"
DOWNLOAD = "https://dataverse.harvard.edu/api/access/datafile/13640161"
SHA256 = "4de421e6ab9636247e332b69cf3964b8c915e5ad797d3f2c4381185f78deefc7"
MIN_POLITIES = 5

# These names identify the same location in the modern reference inventory.
# The LIED name, year, and sovereignty observation remain visible.
REFERENCE_ALIASES = {
    "Brunei": "BRN", "Cape Verde": "CPV", "Congo Brazzaville": "COG",
    "Congo, Democratic Republic": "COD", "Cote d'Ivoire": "CIV",
    "East Timor": "TLS", "Gambia": "GMB", "Laos": "LAO",
    "Macedonia": "MKD", "Micronesia": "FSM", "Nauru": "NRU",
    "Netherlands": "NLD", "Sao Tome and Principe": "STP",
    "St. Kitts and Nevis": "KNA", "St. Lucia": "LCA",
    "St. Vincent and the Grenadines": "VCT", "Swaziland": "SWZ",
    "Syria": "SYR", "Venezuela": "VEN", "Vietnam": "VNM",
}


def source_rows(path, extra_fields=()):
    import openpyxl

    if hashlib.sha256(path.read_bytes()).hexdigest() != SHA256:
        raise ValueError(f"Unexpected LIED v6.9 checksum: {path}")
    workbook = openpyxl.load_workbook(path, read_only=True, data_only=True)
    try:
        cells = workbook.active.values
        headers = next(cells)
        fields = ("countryn", "cow", "vdem", "year", "lexical_index", "political_liberties", "sovereign")
        columns = [headers.index(name) for name in (*fields, *extra_fields)]
        for values in cells:
            name, cow, vdem, year, electoral, liberties, sovereign, *extra = [values[index] for index in columns]
            if year >= 1800:
                if not 0 <= electoral <= 6 or liberties not in (0, 1) or sovereign not in (0, 1):
                    raise ValueError(f"Unexpected code for {name} {year}")
                yield name, cow, vdem, year, electoral, liberties, sovereign, *extra
    finally:
        workbook.close()


def load_extract(name):
    with gzip.open(REFERENCE / f"compass-{name}.json.gz", "rt", encoding="utf-8") as file:
        return json.load(file)


def epoch(year):
    if year < 1919:
        return "1800–1918"
    if year < 1946:
        return "1919–1945"
    if year < 1990:
        return "1946–1989"
    return "1990–2025"


def signatures(row):
    _, _, _, year, electoral, liberties, sovereign = row
    return (
        ("period-electoral-liberties-sovereignty", epoch(year), electoral, liberties, sovereign),
        ("period-electoral-liberties", epoch(year), electoral, liberties),
        ("electoral-liberties-sovereignty", electoral, liberties, sovereign),
        ("electoral-liberties", electoral, liberties),
        ("political-liberties", liberties),
    )


def quantile(values, share):
    ordered = sorted(values)
    position = share * (len(ordered) - 1)
    lower = int(position)
    upper = min(lower + 1, len(ordered) - 1)
    return ordered[lower] + (ordered[upper] - ordered[lower]) * (position - lower)


def series(row):
    name, _, identifier, *_ = row
    return (identifier, "") if identifier is not None else (None, name)


def fit(rows, institutions):
    samples = defaultdict(lambda: defaultdict(list))
    observed = []
    for row in rows:
        _, _, identifier, year, *_ = row
        report = institutions.get(year, {}).get(identifier)
        if report is None:
            continue
        observed.append((row, report[2]))
        for key in signatures(row):
            samples[key][series(row)].append(report[2])
    profiles = {
        key: {polity: statistics.median(values) for polity, values in groups.items()}
        for key, groups in samples.items()
    }

    @lru_cache(maxsize=None)
    def profile(key, held_out):
        values = [value for polity, value in profiles.get(key, {}).items() if polity != held_out]
        return (statistics.median(values), len(values)) if len(values) >= MIN_POLITIES else None

    def predict(row, held_out=None):
        for key in signatures(row):
            result = profile(key, held_out)
            if result is not None:
                return key, *result
        raise ValueError(f"No supported calibration profile for {row}")

    errors = defaultdict(list)
    by_epoch = defaultdict(list)
    for row, value in observed:
        key, estimate, _ = predict(row, series(row))
        error = abs(value - estimate)
        errors[key].append(error)
        by_epoch[epoch(row[3])].append(error)

    all_errors = [error for values in by_epoch.values() for error in values]
    global_width = quantile(all_errors, .9)

    def estimate(row):
        key, value, support = predict(row)
        residuals = errors.get(key, ())
        width = max(.25, quantile(residuals, .9) if len(residuals) >= 30 else global_width)
        confidence = min(.55, max(.25, .6 - .35 * width))
        return value, max(-1, value - width), min(1, value + width), confidence, support, key[0]

    validation = {
        "method": "Leave one institutional series out",
        "cases": len(all_errors), "polities": len({series(row) for row, _ in observed}),
        "mae": round(statistics.mean(all_errors), 3),
        "p90AbsoluteError": round(global_width, 3),
        "periods": {
            name: {"cases": len(values), "mae": round(statistics.mean(values), 3)}
            for name, values in sorted(by_epoch.items())
        },
    }
    return estimate, validation


def indexes(panel, column):
    choices = defaultdict(set)
    for row in panel:
        if row[column]:
            choices[int(row[column])].add(row[0])
    return {key: next(iter(units)) for key, units in choices.items() if len(units) == 1}


def identity_tables():
    vdem_keys = {int(year): indexes(records, 3) for year, records in load_extract("crosswalk").items()}
    with (ROOT / "data/world-history/territory.csv").open(newline="", encoding="utf-8") as file:
        records = list(csv.DictReader(file))
    iso_by_name = {
        row["name"].casefold(): row["iso_alpha3"]
        for row in records if row["iso_alpha3"] and row["kind"] == "modern-country-or-area"
    }
    isos = set(iso_by_name.values())
    if not set(REFERENCE_ALIASES.values()) <= isos:
        raise ValueError("An audited LIED geographic reference is missing from inventory")
    return vdem_keys, iso_by_name, isos


def identify_unit(name, cow, vdem, year, vdem_keys, iso_by_name, isos):
    mapped = vdem_keys.get(year, {}).get(vdem)
    reference = REFERENCE_ALIASES.get(name) or iso_by_name.get(name.casefold())
    if mapped in isos:
        reference = mapped
    unit = mapped or reference or (f"lied-cow-{cow}" if cow is not None else f"lied-vdem-{vdem}")
    return unit, reference


def create(path):
    rows = list(source_rows(path))
    institutions = {
        int(year): {int(row[0]): row[1:] for row in records}
        for year, records in load_extract("institutions").items()
    }
    vdem_keys, iso_by_name, isos = identity_tables()
    estimate, validation = fit(rows, institutions)
    years = defaultdict(dict)
    seen = set()
    collisions = set()
    for row in rows:
        name, cow, vdem, year, electoral, liberties, sovereign = row
        unit, reference = identify_unit(name, cow, vdem, year, vdem_keys, iso_by_name, isos)
        identity = (year, unit)
        if identity in seen:
            collisions.add(identity)
        seen.add(identity)

        # The existing importer already supplies the direct joined record.
        observed = institutions.get(year, {}).get(vdem)
        if observed is not None and vdem_keys.get(year, {}).get(vdem) == unit:
            continue
        if observed is not None:
            _, name, value, low, high = observed
            confidence, support, strategy = None, None, "published"
            method = "vdem-recovered"
        else:
            value, low, high, confidence, support, strategy = estimate(row)
            method = "lied-proxy"
        years[year][unit] = {
            "value": round(value, 3), "low": None if low is None else round(low, 3),
            "high": None if high is None else round(high, 3),
            "confidence": None if confidence is None else round(confidence, 2),
            "polity": name, "cow": cow, "vdem": vdem, "sovereign": bool(sovereign),
            "method": method, "stratum": strategy, "supportPolities": support,
            "reference": reference,
            "politicalLiberties": liberties, "electoralIndex": electoral,
        }
    for year, unit in collisions:
        years[year].pop(unit, None)
    clean = {year: data for year, data in years.items() if data}
    counts = Counter(item["method"] for data in clean.values() for item in data.values())
    return {
        "source": {
            "title": "Lexical Index of Electoral Democracy v6.9",
            "url": DATASET, "codebook": CODEBOOK, "file": DOWNLOAD,
            "sha256": SHA256, "license": "CC0 1.0", "derivedLicense": "CC BY-SA 4.0",
            "asOf": "31 December",
        },
        "validation": {**validation, "excludedAmbiguousUnitYears": len(collisions), "records": dict(counts)},
        "years": clean,
    }


def save(path):
    result = create(path)
    body = json.dumps(result, ensure_ascii=False, sort_keys=True, separators=(",", ":"), allow_nan=False)
    OUTPUT.write_bytes(gzip.compress(body.encode(), mtime=0))
    print(result["validation"])


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--lied", type=Path)
    args = parser.parse_args()
    if args.lied:
        save(args.lied)
    else:
        with TemporaryDirectory() as temporary:
            local = Path(temporary) / "lied69.xlsx"
            request = urllib.request.Request(DOWNLOAD, headers={"User-Agent": "Glolitics atlas source builder/1.0"})
            with urllib.request.urlopen(request, timeout=60) as response:
                local.write_bytes(response.read())
            save(local)
