"""Generate the atlas's annual head-of-government party alignment extract."""
import argparse
import gzip
import hashlib
import json
import sqlite3
import tempfile
import urllib.request
from collections import defaultdict
from contextlib import closing
from datetime import date, timedelta
from pathlib import Path

OUTPUT = Path(__file__).resolve().parents[1] / "web/reference/alignment.json.gz"
DATASET = "https://dataverse.harvard.edu/api/access/datafile/10437086"
SHA256 = "b5f19c475198dc255d38468bbe8cb3febdc30688f4a349ee4d400beb48d60e46"
SOURCE = {
    "title": "ParlGov 2024 (stable release)",
    "url": "https://doi.org/10.7910/DVN/2VZ5ZC",
    "license": "CC0 1.0",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/",
}
COVERAGE_END = date(2023, 7, 1)

# Crosswalk from CShapes 2.0 Gleditsch–Ward codes to ParlGov country codes.
# Keep historical predecessor shapes uncolored where the coded government's
# scope differs. Germany and the Federal Republic have their own dated shapes.
HISTORICAL_CODES = {
    20: "CAN", 200: "GBR", 205: "IRL", 210: "NLD", 211: "BEL",
    212: "LUX", 230: "ESP", 235: "PRT", 220: "FRA", 255: "DEU",
    260: "DEU", 290: "POL", 305: "AUT", 310: "HUN", 316: "CZE",
    317: "SVK", 325: "ITA", 338: "MLT", 344: "HRV", 349: "SVN",
    350: "GRC", 352: "CYP", 355: "BGR", 360: "ROU", 366: "EST",
    367: "LVA", 368: "LTU", 375: "FIN", 380: "SWE", 385: "NOR",
    390: "DNK", 395: "ISL", 640: "TUR", 666: "ISR", 740: "JPN",
    900: "AUS", 920: "NZL",
}

# The cabinet list omits intervening governments in these intervals. End
# dates are exclusive display limits, including breaks in territorial rule.
CABINET_LIMITS = {
    1554: date(1933, 9, 21),  # Dollfuss, cabinet end in ParlGov's description.
    1578: date(1945, 5, 8),   # Hitler, cap at German surrender.
    1265: date(1940, 5, 28),  # Pierlot III, Belgian surrender and government in exile.
    1241: date(1940, 4, 9),   # Stauning V, German invasion of Denmark.
    1455: date(1940, 5, 10),  # Dupong I, started on the day Luxembourg was invaded.
    1254: date(1940, 5, 15),  # De Geer II, Dutch surrender and government in exile.
    1222: date(1940, 4, 9),   # Nygaardsvold II, German invasion of Norway.
}

# The source covers Czech and Slovak cabinets before the dissolution of
# Czechoslovakia. Their national polygons represent the successor states.
COUNTRY_STARTS = {"CZE": date(1993, 1, 1), "SVK": date(1993, 1, 1)}


def category(score):
    if score < 4:
        return "left"
    if score > 6:
        return "right"
    return "center"


def extract(database):
    if hashlib.sha256(database.read_bytes()).hexdigest() != SHA256:
        raise ValueError(f"Unexpected checksum for ParlGov stable SQLite file: {database}")

    cabinets = defaultdict(list)
    with closing(sqlite3.connect(f"{database.resolve().as_uri()}?mode=ro", uri=True)) as db:
        for country, cabinet, cabinet_id, start, party, party_id, score, state_market in db.execute("""
            SELECT co.name_short, ca.name, ca.id, ca.start_date,
                   coalesce(nullif(trim(p.name_english), ''), trim(p.name)),
                   p.id, pp.left_right, pp.state_market
            FROM cabinet AS ca
            JOIN country AS co ON co.id = ca.country_id
            LEFT JOIN cabinet_party AS cp ON cp.cabinet_id = ca.id AND cp.pm = 1
            LEFT JOIN party AS p ON p.id = cp.party_id
            LEFT JOIN viewcalc_party_position AS pp ON pp.party_id = p.id
            ORDER BY co.name_short, ca.start_date, ca.id
        """):
            cabinets[country].append((date.fromisoformat(start), cabinet, cabinet_id, party, party_id, score, state_market))

    years = defaultdict(dict)
    for country, sequence in cabinets.items():
        starts = [row[0] for row in sequence]
        if len(set(starts)) != len(starts):
            raise ValueError(f"Ambiguous cabinet or head-of-government party in {country}")

        for index, (start, cabinet, cabinet_id, party, party_id, score, state_market) in enumerate(sequence):
            if score is None:
                continue
            if not party or not 0 <= score <= 10:
                raise ValueError(f"Invalid ParlGov position for {country} cabinet {cabinet_id}")

            next_start = starts[index + 1] if index + 1 < len(starts) else COVERAGE_END
            end = min(next_start, CABINET_LIMITS.get(cabinet_id, COVERAGE_END), COVERAGE_END)
            first = max(start, COUNTRY_STARTS.get(country, start))
            record = {
                "category": category(score),
                "party": party,
                "cabinet": cabinet.strip(),
                "cabinetId": cabinet_id,
                "partyId": party_id,
                "start": start.isoformat(),
                "end": end.isoformat(),
                "score": score,
                "stateMarket": state_market,
            }

            # Use year-end, bounded by the last day covered by the pinned release.
            for year in range(first.year, end.year + 1):
                snapshot = min(date(year, 12, 31), COVERAGE_END - timedelta(days=1))
                if snapshot.year == year and first <= snapshot < end:
                    if country in years[year]:
                        raise ValueError(f"Overlapping annual alignments for {country}, {year}")
                    years[year][country] = dict(record, asOf=snapshot.isoformat())

    return {"source": SOURCE, "historicalCodes": HISTORICAL_CODES, "years": years}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--database", type=Path, help="Reuse a copy of the pinned ParlGov database.")
    parser.add_argument("--output", type=Path, default=OUTPUT)
    args = parser.parse_args()
    with tempfile.TemporaryDirectory() as temporary:
        database = args.database
        if database is None:
            database = Path(temporary) / "parlgov-stable.db"
            with urllib.request.urlopen(DATASET, timeout=90) as response:
                database.write_bytes(response.read())
        output = json.dumps(extract(database), ensure_ascii=False, sort_keys=True, separators=(",", ":"), allow_nan=False)
    args.output.write_bytes(gzip.compress(output.encode(), mtime=0))


if __name__ == "__main__":
    main()
