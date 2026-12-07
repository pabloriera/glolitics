"""Pin government seats and shared land borders for the atlas network.

The site build consumes the compressed extract without geospatial dependencies.
Regeneration uses GDAL and Shapely 2.2.
"""
from __future__ import annotations

import argparse
import hashlib
import json
import re
import subprocess
import tempfile
import urllib.request
import zipfile
from collections import defaultdict
from functools import lru_cache
from pathlib import Path

from shapely import STRtree, from_wkt, make_valid, union_all
from shapely.geometry import shape

from export_atlas import extract
from prepare_atlas_sources import NE, SOURCES, write
from prepare_compass_europe_geography import CHECKSUM as EUROPE_HASH, FILENAME, SOURCE as EUROPE_URL
from prepare_compass_geographic_reference import load_inventory, load_map_units, reference_code

CITIES = "ne_10m_populated_places.geojson"
CITY_CHECKSUM = "9b8e3de09048ef00dfc70357dbb9fa324493f214b5e0ae4daf1aa79a8d10116b"
EXTRA_CAPITALS = {"FLK": "Stanley", "GUF": "Cayenne", "GIB": "Gibraltar", "SHN": "Jamestown"}
CITY_CLASSES = {"Admin-0 capital", "Admin-0 region capital"}


def verified(cache, filename, url, checksum):
    path = cache / filename
    if not path.exists():
        with urllib.request.urlopen(url, timeout=100) as response:
            path.write_bytes(response.read())
    if hashlib.sha256(path.read_bytes()).hexdigest() != checksum:
        raise ValueError(f"Unexpected source bytes for {filename}")
    return path


def polygon(geometry):
    clean = make_valid(shape(geometry))
    if clean.geom_type == "GeometryCollection":
        return union_all([part for part in clean.geoms if part.geom_type in ("Polygon", "MultiPolygon")])
    return clean


def coordinates(point):
    return [round(point.x, 5), round(point.y, 5)]


def locator(geometry):
    largest = max(geometry.geoms, key=lambda part: part.area) if geometry.geom_type == "MultiPolygon" else geometry
    return largest.representative_point()


def seat(name, point, geometry):
    if name and point and -180 <= point[0] <= 180 and -90 <= point[1] <= 90 and point != [0, 0]:
        return [name, point]
    return [None, coordinates(locator(geometry))]


def refs(places, cache):
    capitals = defaultdict(dict)
    for feature in places:
        props = feature["properties"]
        if props["FEATURECLA"] not in CITY_CLASSES and props["NAME"] not in EXTRA_CAPITALS.values():
            continue
        label = props["NAME"]
        for code, expected in EXTRA_CAPITALS.items():
            if label == expected:
                capitals[code][label] = (feature, props["ADM0CAP"])
        capitals[props["ADM0_A3"]][label] = (feature, props["ADM0CAP"])

    groups = defaultdict(list)
    for feature in extract("compass-geographic-reference")["features"]:
        groups[feature["properties"]["code"]].append(feature)
    nodes, geometries = {}, {}
    for code, features in sorted(groups.items()):
        props = next(
            (feature["properties"] for feature in features if feature["properties"]["sourceUnit"] == code),
            features[0]["properties"],
        )
        geometry = union_all([polygon(feature["geometry"]) for feature in features])
        geometries[code] = geometry
        candidates = {}
        for feature in features:
            candidates.update(capitals.get(feature["properties"]["sourceUnit"], {}))
        candidates.update(capitals.get(code, {}))
        allowed = [(primary, label, feature) for label, (feature, primary) in candidates.items()
                   if geometry.buffer(.15).covers(shape(feature["geometry"]))]
        if allowed:
            _, label, feature = min(allowed, key=lambda item: (-item[0], item[1]))
            point = coordinates(shape(feature["geometry"]))
        else:
            label, point = seat(None, None, geometry)
        nodes[code] = [props["id"], props["label"], label, point, coordinates(locator(geometry))]
    # Build edges from a single resolution, including very small land borders.
    inventory, _ = load_inventory()
    detailed = defaultdict(list)
    for feature in load_map_units(cache, "10m"):
        code = reference_code(feature["properties"], inventory)
        if code in nodes:
            detailed[code].append(polygon(feature["geometry"]))
    for code, parts in detailed.items():
        geometries[code] = union_all(parts)
    return nodes, geometries


def parse_date(value):
    return int(re.sub(r"\D", "", value))


def global_shapes(archive, directory):
    with zipfile.ZipFile(archive) as source:
        source.extractall(directory)
    output = directory / "world.geojson"
    subprocess.run([
        "ogr2ogr", "-oo", "ENCODING=CP1252", "-f", "GeoJSON", str(output), str(directory / "CShapes-2.0.shp"),
        "-select", "cntry_name,capname,caplong,caplat,gwcode,gwsdate,gwedate", "-makevalid",
        "-lco", "RFC7946=YES", "-lco", "COORDINATE_PRECISION=6",
    ], check=True)
    for feature in json.loads(output.read_bytes())["features"]:
        props = feature["properties"]
        geometry = polygon(feature["geometry"])
        if geometry.is_empty:
            continue
        location = [round(props["caplong"], 5), round(props["caplat"], 5)]
        yield [str(props["gwcode"]), props["cntry_name"], *seat(props["capname"], location, geometry),
               parse_date(props["gwsdate"]), parse_date(props["gwedate"]), "cshapes"], geometry


def european_shapes(path):
    # Use the atlas' reviewed polity codes and labels. Retain the publisher's
    # original geometry and capital for shared-border and seat extraction.
    candidates = defaultdict(list)
    for feature in json.loads(path.read_bytes())["features"]:
        props = feature["properties"]
        if props["Id"] == props["Holder"] and props["Status"] == "independent" and props["From"] <= 1885 and props["To"] >= 1816:
            candidates[str(props["Id"])].append(feature)
    for item in extract("compass-europe-geography")["features"]:
        props = item["properties"]
        code = props["code"]
        for year in range(props["from"] // 10000, props["to"] // 10000 + 1):
            matches = [f for f in candidates[code] if f["properties"]["From"] <= year <= f["properties"]["To"]]
            # Some annual observations share identities. Use the same
            # latest-start priority as the geographic importer.
            if not matches:
                continue
            source = max(matches, key=lambda f: f["properties"]["From"])
            source_props = source["properties"]
            first = max(props["from"] // 10000, source_props["From"])
            last = min(props["to"] // 10000, source_props["To"])
            if year != first:
                continue
            geometry = polygon(source["geometry"])
            if geometry.is_empty:
                continue
            location = coordinates(from_wkt(source_props["capital_geom"])) if source_props["capital_geom"] else None
            yield [code, props["label"], *seat(source_props["Capital"], location, geometry),
                   first * 10000 + 101, last * 10000 + 1231, "europe"], geometry


def contiguity(active, geometries, shared_border):
    tree = STRtree([geometries[identifier] for identifier in active])
    pairs = tree.query(tree.geometries)
    return [[active[i], active[j]] for i, j in zip(*pairs)
            if i < j and shared_border(active[i], active[j])]


def adjacency(geometries):
    @lru_cache(maxsize=None)
    def shared_border(left, right):
        # Shared positive-length linework excludes water and point touches.
        return geometries[left].boundary.intersection(geometries[right].boundary).length > .000001
    return shared_border


def prepare(cache):
    city_path = verified(cache, CITIES, NE + CITIES, CITY_CHECKSUM)
    archive_path = verified(cache, "cshapes.zip", *SOURCES["cshapes.zip"])
    europe_path = verified(cache, FILENAME, EUROPE_URL + FILENAME, EUROPE_HASH)
    references, reference_shapes = refs(json.loads(city_path.read_bytes())["features"], cache)
    with tempfile.TemporaryDirectory() as working:
        features = [*european_shapes(europe_path), *global_shapes(archive_path, Path(working))]
    dated = [row for row, _ in features]
    shapes = {index: g for index, (_, g) in enumerate(features)}
    ref_locations = {key: locator(g) for key, g in reference_shapes.items()}
    border = adjacency(shapes)
    frames = {}
    signatures = {}
    for year in range(1816, 2020):
        date = year * 10000 + 1231
        current = {}
        for index, row in enumerate(dated):
            code, _, _, _, first, last, _ = row
            if first <= date <= last and (code not in current or first > dated[current[code]][4]):
                current[code] = index
        active = tuple(sorted(current.values()))
        if active not in signatures:
            tree = STRtree([shapes[index] for index in active])
            covered = [code for code, point in ref_locations.items() if len(tree.query(point, predicate="within"))]
            signatures[active] = {"nodes": list(active), "links": contiguity(active, shapes, border), "covered": covered}
        frames[year] = signatures[active]
    return {
        "references": references, "referenceLinks": contiguity(list(references), reference_shapes, adjacency(reference_shapes)),
        "dated": dated, "years": frames,
    }


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--cache", type=Path, required=True)
    args = parser.parse_args()
    args.cache.mkdir(parents=True, exist_ok=True)
    result = prepare(args.cache)
    write("network-geography", result)
    print(len(result["dated"]), "historical geometry intervals and", len(result["referenceLinks"]), "reference land borders")
