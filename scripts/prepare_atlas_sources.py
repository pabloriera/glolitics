"""Regenerate the pinned geographic and indicator extracts shipped with the atlas."""
import gzip
import hashlib
import json
import subprocess
import tempfile
import urllib.request
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
REFERENCE = ROOT / "web/reference"
NE = "https://raw.githubusercontent.com/nvkelso/natural-earth-vector/v5.1.2/geojson/"
VDEM = "https://raw.githubusercontent.com/vdeminstitute/vdemdata/f4dd26922e658442524dfd954bf14f7ebe622d5d"
SOURCES = {
    "cshapes.zip": (
        "https://icr.ethz.ch/data/cshapes/CShapes-2.0.zip",
        "7048e08742648c8ed5a99454bba17de845746e90035c23d5efcf6d1751f3deb6",
    ),
    "land.json": (NE + "ne_110m_land.geojson", "9e0729ee253ca7d7a5c4ae9395fb1902264c5377c52e224d13dd85010e2835d9"),
    "reference.json": (NE + "ne_110m_admin_0_countries.geojson", "6866c877d39cba9c357620878839b336d569f8c662d3cfab4cb1dbe2d39c977f"),
    "vdem.RData": (VDEM + "/data/vdem.RData", "39b412d39a061c18f20c98e4ad4d6355b05a0441df31be4ee9aec420dc3d95ea"),
}

# Reviewed links between selected CShapes historical entities and V-Dem series.
# CShapes' Gleditsch–Ward codes and V-Dem's COW codes are distinct systems.
HISTORICAL_CODES = {
    2: ("USA", 1886), 20: ("CAN", 1886), 70: ("MEX", 1886),
    100: ("COL", 1886), 130: ("ECU", 1886), 135: ("PER", 1886),
    140: ("BRA", 1886), 155: ("CHL", 1886), 160: ("ARG", 1886),
    200: ("GBR", 1886), 210: ("NLD", 1886), 211: ("BEL", 1886),
    220: ("FRA", 1886), 225: ("CHE", 1886), 230: ("ESP", 1886),
    235: ("PRT", 1886), 325: ("ITA", 1886), 352: ("CYP", 1961),
    740: ("JPN", 1886), 750: ("IND", 1948), 900: ("AUS", 1902),
    920: ("NZL", 1908),
}


def write(name, data):
    raw = json.dumps(data, ensure_ascii=False, separators=(",", ":"), allow_nan=False).encode()
    (REFERENCE / (name + ".json.gz")).write_bytes(gzip.compress(raw, mtime=0))


def get_sources(work):
    for name, (url, checksum) in SOURCES.items():
        path = work / name
        if not path.exists():
            with urllib.request.urlopen(url, timeout=90) as response:
                path.write_bytes(response.read())
        if hashlib.sha256(path.read_bytes()).hexdigest() != checksum:
            raise ValueError(f"Unexpected checksum for {name}")


def prepare_geography(work):
    with zipfile.ZipFile(work / "cshapes.zip") as archive:
        archive.extractall(work)
    with tempfile.TemporaryDirectory() as directory:
        generated = Path(directory) / "cshapes.json"
        subprocess.run([
            "ogr2ogr", "-f", "GeoJSON", str(generated), str(work / "CShapes-2.0.shp"),
            "-select", "cntry_name,gwcode,gwsdate,gwedate", "-simplify", "0.13", "-makevalid",
            "-lco", "RFC7946=YES", "-lco", "COORDINATE_PRECISION=3",
        ], check=True)
        shapes = json.loads(generated.read_bytes())
    for name in ("cshapes", "land", "reference"):
        data = shapes if name == "cshapes" else json.loads((work / f"{name}.json").read_bytes())
        features = [feature for feature in data["features"] if feature["geometry"]]
        for feature in features:
            if name == "land":
                feature["properties"] = {}
            elif name == "reference":
                props = feature["properties"]
                feature["properties"] = {key: props[key] for key in ("ISO_A3_EH", "NAME_LONG")}
        write(name, {"type": "FeatureCollection", "features": features})


def prepare_scores(work):
    import pandas as pd
    import pyreadr

    columns = ["v2x_polyarchy", "v2x_civlib", "v2x_jucon"]
    frame = pyreadr.read_r(str(work / "vdem.RData"))["vdem"]
    entries = frame[["country_text_id", "year", *columns]].itertuples(index=False, name=None)
    scores = {}
    historical = {iso: (code, start) for code, (iso, start) in HISTORICAL_CODES.items()}
    for iso, year, *raw in entries:
        year = int(year)
        values = [None if pd.isna(value) else round(float(value), 3) for value in raw]
        if all(value is None for value in values):
            continue
        if any(value is not None and not 0 <= value <= 1 for value in values):
            raise ValueError(f"Unexpected V-Dem value for {iso}, {year}")
        if year >= 2020:
            scores.setdefault(year, {"historical": {}, "modern": {}})["modern"][iso] = values
        elif iso in historical and year >= historical[iso][1]:
            code = historical[iso][0]
            scores.setdefault(year, {"historical": {}, "modern": {}})["historical"][str(code)] = values
    write("scores", scores)


def prepare(work):
    get_sources(work)
    prepare_geography(work)
    prepare_scores(work)


if __name__ == "__main__":
    import argparse

    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--cache", type=Path, help="Reuse a directory with copies of the pinned inputs.")
    args = parser.parse_args()
    if args.cache:
        args.cache.mkdir(parents=True, exist_ok=True)
        prepare(args.cache)
    else:
        with tempfile.TemporaryDirectory() as directory:
            prepare(Path(directory))
