"""Build the atlas's early European reference extract from CShapes-Europe."""
from __future__ import annotations

import argparse
import gzip
import hashlib
import json
from pathlib import Path
import subprocess
import tempfile
import urllib.request

from export_compass import unambiguous_index
from prepare_compass_geographic_reference import load_inventory

ROOT = Path(__file__).resolve().parents[1]
REFERENCE = ROOT / "web/reference"
FILENAME = "CShapes-Europe.geojson"
SOURCE = "https://icr.ethz.ch/data/cshapes/"
CHECKSUM = "9831764d2ad17e37bc009031829265621534de097f7b3e8d6928d1a828436279"
FIRST_YEAR = 1816
LAST_YEAR = 1885

# For these source IDs, the corresponding Gleditsch–Ward code has the same
# number. Each entry also lists the allowed annual panel keys for that polity.
JOIN_KEYS = {
    200: ("GBR",),
    210: ("NLD",),
    211: ("BEL",),
    212: ("LUX",),
    220: ("FRA",),
    225: ("CHE",),
    230: ("ESP",),
    235: ("PRT",),
    240: ("cow-240",),
    245: ("cow-245",),
    255: ("DEU",),
    267: ("cow-267",),
    269: ("cow-269", "gw-269"),
    280: ("cow-280", "gw-280"),
    300: ("cow-300",),
    325: ("ITA",),
    327: ("VAT",),
    332: ("cow-332", "gw-332"),
    335: ("cow-335", "gw-335"),
    340: ("SRB",),
    341: ("MNE",),
    350: ("GRC",),
    355: ("BGR",),
    360: ("ROU",),
    365: ("RUS",),
    380: ("SWE",),
    390: ("DNK",),
    640: ("TUR",),
}


# This historical publisher identifier has no Gleditsch–Ward equivalent in the
# annual panel. The polygon predates the territorial additions of 1859–1860.
REVIEWED_SOURCE_CODES = {10023: ("vdem-373", "373", 1816, 1858)}


def load_source(cache):
    path = cache / FILENAME
    if not path.exists():
        with urllib.request.urlopen(SOURCE + FILENAME, timeout=60) as response:
            path.write_bytes(response.read())
    if hashlib.sha256(path.read_bytes()).hexdigest() != CHECKSUM:
        raise ValueError(f"Unexpected source bytes for {FILENAME}")
    with tempfile.TemporaryDirectory() as directory:
        output = Path(directory) / FILENAME
        selection = (
            f'"From" <= {LAST_YEAR} AND "To" >= {FIRST_YEAR} '
            "AND \"Id\" = \"Holder\" AND \"Status\" = 'independent'"
        )
        subprocess.run([
            "ogr2ogr", "-f", "GeoJSON", str(output), str(path),
            "-select", "From,To,Id,Holder,Name,Status",
            "-where", selection,
            "-simplify", "0.045", "-makevalid",
            "-lco", "RFC7946=YES", "-lco", "COORDINATE_PRECISION=4",
        ], check=True)
        return json.loads(output.read_bytes())["features"]


def date_bounds(years):
    start = end = years[0]
    for year in years[1:]:
        if year > end + 1:
            yield start, end
            start = year
        end = year
    yield start, end


def label_for(code, year, default):
    if code == 255:
        if year < 1867:
            return "Kingdom of Prussia"
        if year < 1871:
            return "North German Confederation under Prussia"
        return "German Empire"
    if code == 300:
        return "Austrian Empire" if year < 1867 else "Austria–Hungary"
    if code == 365:
        return "Russian Empire (European source extent)"
    if code == 380:
        return "Sweden–Norway"
    return default


def prepare(cache):
    inventory, _ = load_inventory()
    with gzip.open(REFERENCE / "compass-crosswalk.json.gz", "rt", encoding="utf-8") as source:
        panel = json.load(source)
    gw_index = {
        year: unambiguous_index(panel[str(year)], 2)
        for year in range(FIRST_YEAR, LAST_YEAR + 1)
    }
    shapes = []
    polity_years = set()
    for feature in load_source(cache):
        props = feature["properties"]
        code = props["Id"]
        if code not in JOIN_KEYS and code not in REVIEWED_SOURCE_CODES:
            continue
        geometry = feature["geometry"]
        if geometry is None or geometry["type"] not in ("Polygon", "MultiPolygon"):
            raise ValueError(f"Non-polygon source extent for {code}, {props['From']}")
        groups = {}
        for year in range(max(FIRST_YEAR, props["From"]), min(LAST_YEAR, props["To"]) + 1):
            if code in REVIEWED_SOURCE_CODES:
                key, vdem, first, last = REVIEWED_SOURCE_CODES[code]
                if not first <= year <= last or not any(
                    row[0] == key and str(row[3]) == vdem for row in panel[str(year)]
                ):
                    continue
            else:
                key = gw_index[year].get(str(code))
                if key not in JOIN_KEYS[code]:
                    continue
            if (code, year) in polity_years:
                raise ValueError(f"Duplicate source extent for {code}, {year}")
            polity_years.add((code, year))
            label = label_for(code, year, props["Name"])
            area = "" if code == 255 and year < 1871 else inventory.get(key, {}).get("id", "")
            groups.setdefault((label, area), []).append(year)
        for (label, area), years in groups.items():
            for first, last in date_bounds(years):
                shapes.append({
                    "type": "Feature",
                    "properties": {
                        "id": area, "code": str(code), "label": label,
                        "from": first * 10000 + 101, "to": last * 10000 + 1231,
                    },
                    "geometry": geometry,
                })

    if {year for _, year in polity_years} != set(gw_index) or {code for code, _ in polity_years} != set(JOIN_KEYS) | set(REVIEWED_SOURCE_CODES):
        raise ValueError("CShapes-Europe release or annual crosswalk lost expected coverage")
    shapes.sort(key=lambda f: (int(f["properties"]["code"]), f["properties"]["from"]))
    result = {
        "type": "FeatureCollection",
        "features": shapes,
        "metadata": {
            "source": "CShapes-Europe",
            "sourceUrl": SOURCE,
            "downloadUrl": SOURCE + FILENAME,
            "sha256": CHECKSUM,
            "license": "CC BY-NC-SA 4.0",
            "licenseUrl": "https://creativecommons.org/licenses/by-nc-sa/4.0/",
            "citation": "Cederman, Lars-Erik, Luc Girardin, Carl Müller-Crepon, and Yannick Pengl. 2025. "
                        "Nationalism and the Transformation of the State: Border Change and Political Violence "
                        "in the Modern World. Cambridge University Press.",
            "citationUrl": "https://icr.ethz.ch/publications/nastac/",
            "firstYear": FIRST_YEAR,
            "lastYear": LAST_YEAR,
            "datePrecision": "year",
            "basis": "dated-historical-geography-within-source-extent",
            "codeSystem": "Gleditsch–Ward and dated CShapes-Europe identifiers",
            "polities": len(JOIN_KEYS) + len(REVIEWED_SOURCE_CODES),
            "polityYears": len(polity_years),
        },
    }
    payload = json.dumps(result, ensure_ascii=False, separators=(",", ":"), allow_nan=False).encode()
    (REFERENCE / "compass-europe-geography.json.gz").write_bytes(gzip.compress(payload, mtime=0))
    print(f"CShapes-Europe extract covers {len(polity_years)} polity-years with {len(shapes)} polygons.")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--cache", type=Path, help="Reuse a directory with a copy of the pinned source.")
    args = parser.parse_args()
    if args.cache:
        args.cache.mkdir(parents=True, exist_ok=True)
        prepare(args.cache)
    else:
        with tempfile.TemporaryDirectory() as directory:
            prepare(Path(directory))
