"""Prepare the pinned public datasets used by the political compass.

The normal website build uses the checked-in extracts and works offline.
Regeneration requires pandas and pyreadr for the two V-Dem files.
"""
from __future__ import annotations

import argparse
import csv
import gzip
import hashlib
import json
import math
import tempfile
import urllib.request
from collections import defaultdict
from pathlib import Path

from prepare_atlas_sources import REFERENCE, SOURCES as ATLAS_SOURCES, VDEM

SOURCES = {
    "gli.tab": (
        "https://dataverse.harvard.edu/api/access/datafile/6179778",
        "d55cf77d77b10eb6e95661b0b080e515bf3177a0950a616b5083a3a19cef29b7",
    ),
    "iso-panel.csv": (
        "https://raw.githubusercontent.com/vincentarelbundock/countrycode/"
        "9546912ab023a6445cbe7b5620f5103446d84e52/dictionary/codelist_panel_without_cldr.csv",
        "f96f7e83599e91936e754eb7cf1ba3fbdd9ec477bdc5f3ab186f2238d9bfae78",
    ),
    "whogov-within.csv": (
        "https://dataverse.no/api/access/datafile/290051?format=original",
        "a8c82b8f0f96775c7944684c5dcf42ddedf0bd706dad43bcd150b67e2edff0c8",
    ),
    "vdem.RData": ATLAS_SOURCES["vdem.RData"],
    "vparty.RData": (
        VDEM + "/data/vparty.RData",
        "a4bde75e84c01ddfe5fc1fe8b32a87df2c13158eb658769f8a4ceb8f3ca5b964",
    ),
}
LIBERAL = "v2x_liberal"
PARTY_ECONOMY = "v2pariglef_osp"
PARTY_AUTHORITY = "v2xpa_antiplural"
ANCHORS = {"leftist": -0.75, "centrist": 0.0, "rightist": 0.75}


def save(name, value):
    data = json.dumps(value, ensure_ascii=False, sort_keys=True, separators=(",", ":"), allow_nan=False)
    (REFERENCE / (name + ".json.gz")).write_bytes(gzip.compress(data.encode(), mtime=0))


def get_sources(path):
    for filename, (url, checksum) in SOURCES.items():
        local = path / filename
        if not local.exists():
            request = urllib.request.Request(url, headers={"User-Agent": "Glolitics atlas source builder/1.0"})
            with urllib.request.urlopen(request, timeout=90) as response:
                local.write_bytes(response.read())
        if hashlib.sha256(local.read_bytes()).hexdigest() != checksum:
            raise ValueError(f"Checksum mismatch: {local}")


def crosswalk(path):
    """Keep factual year-specific identifiers and leave conflicting matches unresolved."""
    rows = defaultdict(set)
    with path.open(encoding="utf-8", newline="") as file:
        for record in csv.DictReader(file):
            year = int(record["year"])
            if year < 1789:
                continue
            iso, cow, gw, vdem = (record[k] for k in ("iso3c", "cown", "gwn", "vdem"))
            if not (cow or gw or vdem):
                continue
            key = iso or (f"cow-{cow}" if cow else f"gw-{gw}" if gw else f"vdem-{vdem}")
            rows[year].add((key, cow, gw, vdem))
    return {year: sorted(entries) for year, entries in rows.items()}


def leaders(path):
    years = defaultdict(list)
    with path.open(encoding="utf-8", newline="") as file:
        for row in csv.DictReader(file, delimiter="\t"):
            year = int(float(row["year"]))
            cow = str(int(float(row["country_code_cow"])))
            # The effective leader and the head of government are separate roles in GLI.
            # Prefer the source's effective leader and fall back only when that role is absent.
            role = "hog" if row["leader_ideology"] in ("not applicable", "") else "leader"
            group = row[f"{role}_ideology"]
            if group not in ANCHORS:
                continue
            years[year].append([cow, ANCHORS[group], row[role], row[f"{role}_party"], role])
    return dict(years)


def metric(value, transform):
    if not math.isfinite(value):
        return None
    return round(transform(value), 3)


def institutions(frame):
    result = defaultdict(list)
    names = ["country_id", "country_text_id", "country_name", "year",
             LIBERAL, LIBERAL + "_codelow", LIBERAL + "_codehigh"]
    authority = lambda value: 1 - 2 * value
    for numeric_id, text_id, name, year, level, low, high in frame[names].itertuples(index=False, name=None):
        value = metric(level, authority)
        if value is not None:
            result[int(year)].append([str(int(numeric_id)), text_id, name, value,
                                      metric(high, authority), metric(low, authority)])
    return dict(result)


def parties(frame):
    result = defaultdict(list)
    names = ["country_id", "country_text_id", "year", "historical_date", "v2paid", "v2paenname", "v2paorname",
             PARTY_ECONOMY, PARTY_AUTHORITY, PARTY_AUTHORITY + "_codelow", PARTY_AUTHORITY + "_codehigh"]
    for number, code, year, date, party_id, label, original, economy, authority, low, high in (
        frame[names].itertuples(index=False, name=None)
    ):
        x = metric(economy, lambda level: (level - 3) / 3)
        y = metric(authority, lambda level: 2 * level - 1)
        if x is None and y is None:
            continue
        name = label.strip() or original.strip()
        if not name:
            continue
        result[str(int(number))].append([
            code, int(year), str(date)[:10], int(party_id), name, x, y,
            metric(low, lambda level: 2 * level - 1), metric(high, lambda level: 2 * level - 1),
        ])
    return dict(result)


def cabinet_snapshots(path):
    result = defaultdict(lambda: defaultdict(list))
    with path.open(encoding="utf-8-sig", newline="") as file:
        for row in csv.DictReader(file):
            year = int(row["year"])
            if year < 2021 or row["leader"] != "1":
                continue
            party = row["party_english"] if row["party_english"] not in ("NA", "") else None
            party_id = int(row["partyfacts_id"]) if row["partyfacts_id"].isdigit() else None
            result[year][row["country_isocode"]].append([row["id"], row["name"], row["position"], party, party_id])
    return {year: dict(areas) for year, areas in result.items()}


def prepare(cache):
    import pyreadr

    get_sources(cache)
    save("compass-cabinets", cabinet_snapshots(cache / "whogov-within.csv"))
    save("compass-crosswalk", crosswalk(cache / "iso-panel.csv"))
    save("compass-leaders", leaders(cache / "gli.tab"))
    save("compass-institutions", institutions(pyreadr.read_r(str(cache / "vdem.RData"))["vdem"]))
    save("compass-parties", parties(pyreadr.read_r(str(cache / "vparty.RData"))["vparty"]))


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--cache", type=Path)
    args = parser.parse_args()
    if args.cache:
        args.cache.mkdir(parents=True, exist_ok=True)
        prepare(args.cache)
    else:
        with tempfile.TemporaryDirectory() as directory:
            prepare(Path(directory))
