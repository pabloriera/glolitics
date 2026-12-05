"""Build the atlas pilot's European snapshots from the licensed Chronas API."""
import argparse
import hashlib
import json
import tempfile
import urllib.request
from pathlib import Path

from osgeo import ogr

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "web/reference/historical-extents.json"
API = "https://api.chronas.org/v1"
LICENSE = "https://creativecommons.org/licenses/by-sa/4.0/"
NAPOLEON_ATLAS = "https://commons.wikimedia.org/wiki/File:Map_administrative_divisions_of_the_First_French_Empire_1812-en.svg"
FR_CHRONOLOGY = "https://www.archontology.org/nations/france/france_state1/"
USHMM_MAP = "https://encyclopedia.ushmm.org/content/en/map/german-administration-of-europe-1942"
USHMM_TIMELINE = "https://encyclopedia.ushmm.org/content/en/article/world-war-ii-in-europe"

CHECKSUMS = {
    "provinces": "6c790c33ddb576eebde989b0f7d83ac90b37a4602abedae196f0c313ffa495fa",
    1804: "22b7cff98d8a0ebd21f4dc49228eb1b5396b8254cf89accd23d019c4063a952b",
    1810: "4bff73a3c90e6e5bbfe7b1c9c3b51f839d139d10ef7eb45c7dfdd94aa2a05d60",
    1812: "e138301f202a901d4a9ef237825a1a0e34cc4997077b9a0b99f7c56b1b6b8725",
    1814: "c6bde460554ae9ae6bae77b6acef4ad19192debebed25d0e6e36580c15c3f4f6",
    1815: "e9d7798baf2b93216bfa120a9fc53111a11fccf474f071fcac3cdc344d587530",
    1933: "1a1010232d89894fc4ca87b1a5c6d725d6b3a0db0c4d8a6ea096ceb2c0a8aaee",
    1939: "e9844480d09b3d7209df324c8a6752eb393ee17439a5ab6b329b4dd39c21cda5",
    1942: "c48c571cddbf90b93d6f950a58879d06975ac9b0a304b014ebb4fafaa0c572d6",
    1944: "bd14e803e6858957d53f8548d2d4522d4bd6d26f2a935b150bb7da9ce3eecc01",
}

# Chronas uses reusable map units with historically approximate borders.
# Use selected regions supported by the historical references. Exclude source
# assignments that conflate allied or client governments with direct control.
AUSTRIA = {
    "Graz", "Kärnten", "Lienz", "Linz", "Ostmarch", "Salzburg",
    "Steiermark", "Tirol", "Wien",
}
ANNEXED_BY_1942 = {
    "Danzig", "Elsass", "Gdingen", "Kalisz", "Leczyca", "Lodz", "Luxemburg",
    "Memel", "Metz", "Plock", "Poznan", "Sundgau", "Torun",
}
PROTECTORATE = {"Bohemia", "Moravia", "Plsen"}
NORDIC_OCCUPATION = {
    "Agder", "Akershus", "Bergenshus", "Eidsiva", "Fyn", "Hålogaland", "Lolland",
    "Midtjylland", "Nordjylland", "Ribe", "Sjælland", "Sogn", "Trøndelag",
}
OCCUPIED_1942 = NORDIC_OCCUPATION | PROTECTORATE | {
    # Low Countries and northern or Atlantic France.
    "Alencon", "Anjou", "Antwerpen", "Arlon", "Armor", "Artois", "Brabant",
    "Calais", "Cambray", "Caux", "Champagne", "Friesland", "Gelre", "Ghent",
    "Hainault", "Holland", "Limburg", "Liège", "Maine", "Morbihan", "Namur ",
    "Noord", "Normandie", "Orléannais", "Oversticht", "Picardie", "Poitou",
    "Utrecht", "Valenciennes", "Vendée", "Vermandois", "Vlaanderen", "Zeeland",
    "Île-de-France",
    # General Government and selected occupied territory farther east.
    "Belz", "Brest", "Chernigov", "Dorpat", "Estland", "Galicien", "Grodno",
    "Kiev", "Kovno", "Krakow", "Kurland", "Lida", "Lithuania", "Livland",
    "Mazovia", "Minsk", "Mogilyov", "Podlasia", "Podolia", "Polesia", "Polotsk",
    "Przemysl", "Pskov", "Riga", "Samogitia", "Sandomir", "Semigallia", "Smolensk",
    "Troki", "Turov", "Vitebsk", "Volhynia", "Wenden", "Zhytomyr", "Ösel",
    # Separate military occupations.
    "Crete", "Serbia",
}
OCCUPIED_1944 = NORDIC_OCCUPATION | PROTECTORATE | {
    "Friuli", "Görz", "Istria", "Trent",
}


def source_url(key):
    if key == "provinces":
        return f"{API}/metadata?type=g&f=provinces"
    return f"{API}/areas/{key}"


def read_source(cache, key):
    path = cache / f"{key}.json"
    if not path.exists():
        with urllib.request.urlopen(source_url(key), timeout=30) as response:
            path.write_bytes(response.read())
    body = path.read_bytes()
    if hashlib.sha256(body).hexdigest() != CHECKSUMS[key]:
        raise ValueError(f"Chronas source changed for {key}. Review and pin the new edition before use.")
    return json.loads(body)


def polygons(geometry):
    if geometry.GetGeometryName() == "POLYGON":
        yield geometry
    else:
        for index in range(geometry.GetGeometryCount()):
            yield from polygons(geometry.GetGeometryRef(index))


def merge_units(provinces, units):
    if not units:
        raise ValueError("A published snapshot must have at least one source unit")
    multipolygon = ogr.Geometry(ogr.wkbMultiPolygon)
    for name in sorted(units):
        source = provinces[name]
        repaired = source.MakeValid() if not source.IsValid() else source
        for polygon in polygons(repaired):
            multipolygon.AddGeometry(polygon)
    # Adjacent units share edges, so dissolve them before rendering.
    dissolved = multipolygon.UnionCascaded()
    simplified = dissolved.SimplifyPreserveTopology(0.035)
    if simplified.IsEmpty() or not simplified.IsValid():
        raise ValueError("Invalid snapshot geometry")
    return json.loads(simplified.ExportToJson(options=["COORDINATE_PRECISION=4"]))


def names_for(areas, code):
    return {name for name, value in areas.items() if isinstance(value, list) and value[0] == code}


def snapshot(provinces, units, episode, year, kind, label, ruler, note, review_source):
    feature_id = f"{episode}-{year}-{kind}"
    return {
        "type": "Feature",
        "id": feature_id,
        "properties": {
            "id": feature_id, "episode": episode, "year": year,
            "date": str(year), "kind": kind, "label": label, "ruler": ruler,
            "source": source_url(year), "sourceLabel": "Chronas annual province data",
            "geometrySource": source_url("provinces"), "license": "CC BY-SA 4.0",
            "licenseUrl": LICENSE, "reviewSource": review_source, "note": note,
        },
        "geometry": merge_units(provinces, units),
    }


def french_snapshots(provinces, areas):
    result = []
    for year in (1804, 1810, 1812, 1814, 1815):
        units = names_for(areas[year], "FRA") & provinces.keys()
        # Europe only. Overseas possessions and briefly occupied Catalan areas
        # are outside this first map and its direct-administration legend.
        units = {
            name for name in units - {"Barcelona", "Girona"}
            if -12 <= provinces[name].Centroid().GetX() <= 27
            and 34 <= provinces[name].Centroid().GetY() <= 58
        }
        after = year == 1815
        result.append(snapshot(
            provinces, units, "napoleonic-france", year, "direct",
            "France after Napoleon’s fall" if after else "First French Empire",
            "Louis XVIII · restored king" if after else "Napoleon I · emperor",
            "European reference snapshot. The restored Bourbon monarchy followed Napoleon’s Hundred Days."
            if after else
            "Approximate European provinces assigned to French administration. Dependent and allied states have separate administrations.",
            FR_CHRONOLOGY if after else NAPOLEON_ATLAS,
        ))
    return result


def german_snapshots(provinces, areas):
    baseline = names_for(areas[1933], "GER")
    result = [snapshot(
        provinces, baseline, "nazi-germany", 1933, "direct",
        "Germany at the start of Nazi rule", "Adolf Hitler · chancellor from January 1933",
        "Approximate 1933 state territory. Paul von Hindenburg remained president in 1933.", USHMM_TIMELINE,
    )]
    reviewed_occupations = {1939: PROTECTORATE, 1942: OCCUPIED_1942, 1944: OCCUPIED_1944}
    for year, reviewed in reviewed_occupations.items():
        assigned = names_for(areas[year], "_Nazi_Germany")
        directly_administered = baseline | AUSTRIA
        if year >= 1942:
            directly_administered |= ANNEXED_BY_1942 if year == 1942 else ANNEXED_BY_1942 & assigned
        annexation_note = (
            "Approximate direct administration including Austria and selected forcibly annexed areas."
            if year == 1942 else
            "Approximate administrative scope including incorporated Austria. Actual control shifted within the year."
        )
        result.append(snapshot(
            provinces, directly_administered, "nazi-germany", year, "direct",
            "Nazi Germany · direct administration", "Adolf Hitler", annexation_note, USHMM_MAP,
        ))
        result.append(snapshot(
            provinces, assigned & reviewed, "nazi-germany", year, "occupied",
            "German military occupation", "Nazi German administration",
            "Selected documented occupation zones, drawn as approximate source provinces. Front lines shifted within the year.",
            USHMM_MAP,
        ))
    return result


def prepare(cache):
    ogr.UseExceptions()
    shapes = read_source(cache, "provinces")["provinces"]["features"]
    provinces = {}
    for feature in shapes:
        geometry = ogr.CreateGeometryFromJson(json.dumps(feature["geometry"]))
        if geometry is None or geometry.IsEmpty():
            continue
        provinces[feature["properties"]["name"]] = geometry
    years = {key: read_source(cache, key) for key in CHECKSUMS if isinstance(key, int)}
    features = french_snapshots(provinces, years) + german_snapshots(provinces, years)
    OUT.write_text(
        json.dumps({"type": "FeatureCollection", "features": features}, ensure_ascii=False, separators=(",", ":")) + "\n",
        encoding="utf-8",
    )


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
