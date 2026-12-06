"""Regenerate low-confidence economic policy anchors from pinned CC0 inputs."""

import argparse
import csv
import hashlib
import json
import re
import tempfile
import urllib.request
from collections import defaultdict
from pathlib import Path

REFERENCE = Path(__file__).resolve().parents[1] / "web/reference"
OUTPUT = REFERENCE / "compass-economic-proxies.json"
DATAVERSE = "https://dataverse.harvard.edu/api/access/datafile/"
SOURCES = {
    "welfare.tab": (
        "11113150",
        "fbc462bcba91a9641d9e71d43356e7ad2dbb1d25313424939e62d55c74e9b5f3",
    ),
    "work-injury-wide.tab": (
        "11966130",
        "fe6e43a42282d46e66b143d89c55bda82d1dffc5c698e124c0cc325d147a65ff",
    ),
}
WELFARE = {
    "health_intro": "health protection",
    "ltc_intro": "long-term care",
    "pension_intro": "pensions",
    "matleave_intro": "maternity leave",
    "unemp_intro": "unemployment protection",
    "ecec_intro": "early childhood education and care",
}
GWIP = {
    "labor_workinjury_firstlaw": ("first work-injury law", -0.15, 0.23),
    "labor_workinjury_first_socins": ("first work-injury social insurance", -0.25, 0.28),
}


def checked_input(cache, name):
    file_id, checksum = SOURCES[name]
    path = cache / name
    if not path.exists():
        request = urllib.request.Request(
            DATAVERSE + file_id, headers={"User-Agent": "Glolitics source preparation"},
        )
        with urllib.request.urlopen(request, timeout=60) as response:
            path.write_bytes(response.read())
    if hashlib.sha256(path.read_bytes()).hexdigest() != checksum:
        raise ValueError(f"Unexpected checksum for {name}")
    return path


def rows(path):
    with path.open(encoding="utf-8-sig", newline="") as stream:
        yield from csv.DictReader(stream, delimiter="\t")


def policy_year(raw):
    return int(raw) if re.fullmatch(r"18\d\d|19\d\d|20[01]\d|2020", raw.strip()) else None


def welfare_anchors(path):
    observed = defaultdict(set)
    for row in rows(path):
        iso, code = row["iso3"], row["cow_code"]
        if not re.fullmatch(r"[A-Z]{3}", iso) or not code.isdigit():
            continue
        for field in WELFARE:
            if (year := policy_year(row[field])):
                observed[(iso, code, year)].add(field)
    for (iso, code, year), fields in sorted(observed.items()):
        programmes = ", ".join(WELFARE[field] for field in sorted(fields))
        yield {
            "iso": iso, "unit": f"cow-{code}", "from": year, "through": year,
            "value": -0.2, "confidence": 0.24, "dimension": "welfare-labor",
            "title": "Stages, Orders & Periods of Welfare State Development",
            "url": "https://doi.org/10.7910/DVN/ICP1IS",
            "locator": f"{iso}, COW {code}. {', '.join(sorted(fields))} = {year}",
            "scope": f"The dataset's {iso} source-country series. Original programme eligibility and territory may be narrower.",
            "rationale": f"The source dates the introduction of {programmes} to this year. This is one welfare-domain signal on the economic axis.",
        }


def work_injury_anchors(path):
    for row in rows(path):
        code = row["cow_code"]
        if not code.isdigit():
            continue
        dated_evidence = {}
        for column in GWIP:
            year = policy_year(row[column])
            evidence = row[column + "_source"].strip()
            if year and evidence and "inferred" not in evidence.casefold():
                dated_evidence[column] = (year, evidence)
        for column, (year, evidence) in dated_evidence.items():
            description, value, confidence = GWIP[column]
            if column.endswith("_firstlaw") and year == dated_evidence.get("labor_workinjury_first_socins", (None,))[0]:
                # The insurance-specific record describes the same legal change.
                continue
            yield {
                "unit": f"cow-{code}", "from": year, "through": year,
                "value": value, "confidence": confidence, "dimension": "welfare-labor",
                "title": "Global Work-Injury Policy Database v3.1",
                "url": "https://doi.org/10.7910/DVN/IVKYIE",
                "locator": f"{row['country_name']}, COW {code}. {column} = {year}. Cited evidence {evidence}",
                "scope": f"{row['country_name']} work-injury law series. Read the programme's worker and territorial scope before broader comparisons.",
                "rationale": f"The source records the {description} in this year. A statutory worker-protection measure is a weak welfare-domain indicator.",
            }


def prepare(cache):
    intervals = json.loads((REFERENCE / "compass-economic-proxy-intervals.json").read_text(encoding="utf-8"))
    anchors = [
        *intervals,
        *welfare_anchors(checked_input(cache, "welfare.tab")),
        *work_injury_anchors(checked_input(cache, "work-injury-wide.tab")),
    ]
    anchors.sort(key=lambda row: (row["from"], row["unit"], row["dimension"], row["title"], row["locator"]))
    keys = set()
    for row in anchors:
        key = (row["unit"], row["from"], row["through"], row["dimension"], row["url"], row["locator"])
        if key in keys:
            raise ValueError(f"Duplicate evidence: {key}")
        keys.add(key)
        if not (1800 <= row["from"] <= row["through"] <= 2026 and -1 <= row["value"] <= 1
                and 0 < row["confidence"] <= 0.4 and row["url"].startswith("https://")):
            raise ValueError(f"Invalid economic-proxy anchor: {row}")
    OUTPUT.write_text(
        json.dumps({"method": "dated-economic-policy-proxies-v1", "anchors": anchors},
                   ensure_ascii=False, separators=(",", ":"), allow_nan=False) + "\n",
        encoding="utf-8",
    )
    print(f"Built {len(anchors)} dated economic-proxy anchors.")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--cache", type=Path, help="Reuse pinned upstream files in this directory.")
    args = parser.parse_args()
    if args.cache:
        args.cache.mkdir(parents=True, exist_ok=True)
        prepare(args.cache)
    else:
        with tempfile.TemporaryDirectory() as directory:
            prepare(Path(directory))


if __name__ == "__main__":
    main()
