"""Build the compass's present-day geographic reference from Natural Earth v5.1.2."""
from __future__ import annotations

import argparse
import csv
import gzip
import hashlib
import json
import tempfile
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "web/reference/compass-geographic-reference.json.gz"
EDITION = "v5.1.2"
RELEASE = f"https://github.com/nvkelso/natural-earth-vector/tree/{EDITION}/geojson"
RAW = f"https://raw.githubusercontent.com/nvkelso/natural-earth-vector/{EDITION}/geojson"
DATA_SOURCE = "https://www.naturalearthdata.com/downloads/50m-cultural-vectors/50m-admin-0-details/"
LICENSE = "https://www.naturalearthdata.com/about/terms-of-use/"
SOURCES = {
    "50m": "b8d421aca6e9e08e8cdf09cc26af111cc3e0deba4fe915611d58ade71e8a4db0",
    "10m": "57da82be755f4afccd8f3b14251bb2752f5df1395f47d2d86f817470c4a48862",
}

# Natural Earth groups these units with a parent country in ISO_A3_EH.
# M49 records them in separate reference areas.
OUTLYING_ISLANDS = ("BQI", "DQI", "FQI", "HQI", "JQI", "KQI", "LQI", "MQI", "WQI")
REFERENCE_CODES = {"NJM": "SJM", **dict.fromkeys(OUTLYING_ISLANDS, "UMI")}
SMALL_AREA_KM2 = 2_500


def load_map_units(cache, scale):
    filename = f"ne_{scale}_admin_0_map_units.geojson"
    path = cache / filename
    if not path.exists():
        with urllib.request.urlopen(f"{RAW}/{filename}", timeout=60) as response:
            path.write_bytes(response.read())
    body = path.read_bytes()
    if hashlib.sha256(body).hexdigest() != SOURCES[scale]:
        raise ValueError(f"Unexpected Natural Earth release bytes for {filename}")
    return json.loads(body)["features"]


def load_inventory():
    with (ROOT / "data/world-history/territory.csv").open(newline="", encoding="utf-8") as file:
        inventory = {
            row["iso_alpha3"]: row
            for row in csv.DictReader(file)
            if row["kind"] == "modern-country-or-area"
        }
    with (ROOT / "data/world-history/territory_priority.csv").open(newline="", encoding="utf-8") as file:
        surface_area = {
            row["territory_id"]: float(row["surface_area_km2"])
            for row in csv.DictReader(file)
            if row["surface_area_km2"]
        }
    return inventory, surface_area


def reference_code(properties, inventory):
    unit = properties["GU_A3"]
    if unit in REFERENCE_CODES:
        return REFERENCE_CODES[unit]
    return next(
        (code for code in (properties["ISO_A3_EH"], properties["ISO_A3"], unit) if code in inventory),
        unit,
    )


def feature_collection(features):
    return {"type": "FeatureCollection", "features": features}


def prepare(cache):
    inventory, surface_area = load_inventory()
    source_maps = {scale: load_map_units(cache, scale) for scale in SOURCES}
    base = source_maps["50m"]
    base_codes = {reference_code(f["properties"], inventory) for f in base}
    gaps = set(inventory) - base_codes
    supplements = [
        f for f in source_maps["10m"]
        if reference_code(f["properties"], inventory) in gaps
    ]
    shapes = []
    points = []
    for scale, records in (("50m", base), ("10m", supplements)):
        for f in records:
            original = f["properties"]
            code = reference_code(original, inventory)
            area = inventory.get(code, {})
            unit = original["GU_A3"]
            feature_id = f"ne-{unit}"
            props = {
                "code": code,
                "id": area.get("id", ""),
                "m49": area.get("m49", ""),
                "label": original["NAME_LONG"],
                "region": area.get("region") or original["REGION_UN"],
                "reference": True,
                "sourceUnit": unit,
                "sourceScale": scale,
            }

            shapes.append({
                "type": "Feature",
                "id": feature_id,
                "properties": props,
                "geometry": f["geometry"],
            })
            if scale == "10m" or original["TINY"] > 0 or surface_area.get(props["id"], float("inf")) <= SMALL_AREA_KM2:
                lon, lat = original["LABEL_X"], original["LABEL_Y"]
                if not (-180 <= lon <= 180 and -90 <= lat <= 90):
                    raise ValueError(f"Invalid Natural Earth locator for {unit}")
                points.append({
                    "type": "Feature",
                    "id": f"{feature_id}-locator",
                    "properties": props,
                    "geometry": {"type": "Point", "coordinates": [lon, lat]},
                })

    represented = {f["properties"]["code"] for f in shapes}
    missing = set(inventory) - represented
    if missing:
        raise ValueError(f"Inventory areas with no geographic reference: {sorted(missing)}")
    if len({f["id"] for f in shapes}) != len(shapes):
        raise ValueError("Duplicate Natural Earth map unit identifier")

    result = {
        **feature_collection(shapes),
        "points": feature_collection(points),
        "metadata": {
            "source": "Natural Earth Admin 0 Map Units",
            "sourceUrl": DATA_SOURCE,
            "releaseUrl": RELEASE,
            "license": "Public domain",
            "licenseUrl": LICENSE,
            "edition": EDITION,
            "basis": "present-day-geographic-reference",
            "geometryScale": "50m with 10m supplements for missing inventory areas",
            "inventoryAreas": len(inventory),
            "supplementedAreas": sorted(gaps),
            "unlinkedAreas": sorted(represented - set(inventory)),
            "locatorMethod": "Natural Earth label locations for small or high-resolution supplement units",
        },
    }
    text = json.dumps(result, ensure_ascii=False, separators=(",", ":"), allow_nan=False)
    OUT.write_bytes(gzip.compress(text.encode("utf-8"), mtime=0))
    print(f"Geographic reference covers {len(inventory)} inventory areas with {len(shapes)} polygons and {len(points)} locators.")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--cache", type=Path, help="Reuse a directory with copies of the pinned inputs.")
    args = parser.parse_args()
    if args.cache:
        args.cache.mkdir(parents=True, exist_ok=True)
        prepare(args.cache)
    else:
        with tempfile.TemporaryDirectory() as directory:
            prepare(Path(directory))
