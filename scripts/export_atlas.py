"""Build the atlas's static data from the verified shared database and pinned extracts."""
import gzip
import json
import re
import sqlite3
import tempfile
from collections import defaultdict
from contextlib import closing
from itertools import chain
from pathlib import Path

from build_world_history import build
from export_compass import export_compass, known_date
from export_feature_reviews import export_review_progress, load_reviews
from export_network import MALAYSIAN_BORNEO_FIRST_FEATURE_YEAR, export_network, replacement_reference_units
from export_recent_coverage import CHECKED_THROUGH, audit
from prepare_atlas_sources import HISTORICAL_CODES, REFERENCE

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "web/public/data"


def extract(name):
    with gzip.open(REFERENCE / (name + ".json.gz"), "rt", encoding="utf-8") as source:
        return json.load(source)


def join_somaliland_series(crosswalk, features):
    # V-Dem v16 §2.2.12 and LIED v6.9 COW 521 use a separate series outside the union.
    # The pinned V-Dem observations stop before the 1960 union and resume in 1991.
    for year in chain(range(1887, 1960), range(1991, 2026)):
        date = str(year)
        source_unit = "lied-cow-521" if year < 1900 else "vdem-139"
        lied = features["lied"].get(date, {})
        if (row := lied.get(source_unit)) is None or row[1:3] != [521, 139] or "SOL" in lied:
            raise ValueError(f"Unexpected Somaliland LIED identity in {year}")
        lied["SOL"] = row

        if year >= 1900:
            vdem = features["vdem"].get(date, {})
            rows = crosswalk.get(date, [])
            identities = [index for index, row in enumerate(rows) if row[0] == source_unit or row[3] == "139"]
            if (len(identities) != 1 or rows[identities[0]] != [source_unit, "", "", "139"]
                    or any(row[0] == "SOL" for row in rows)
                    or (row := vdem.get(source_unit)) is None or row[1] != 139 or "SOL" in vdem):
                raise ValueError(f"Unexpected Somaliland V-Dem identity in {year}")
            rows[identities[0]] = ["SOL", "", "", "139"]
            vdem["SOL"] = row


def join_serbia_series(crosswalk, features):
    for year in range(1918, 2006):
        date = str(year)
        lied = features["lied"][date]
        republic = lied.pop("SRB")
        label = "Yugoslavia" if year < 1992 else "Serbia-Montenegro"
        if republic[:3] != [label, 345, 198] or "cow-345" in lied:
            raise ValueError(f"Unexpected Yugoslav LIED identity in {year}")
        lied["cow-345"] = republic
        if year in (1942, 1943):
            # The geographic identifier persists during the gap in the COW crosswalk.
            row, = (row for row in crosswalk[date] if row[2] == "345")
            if row != ["gw-345", "", "345", ""]:
                raise ValueError(f"Unexpected wartime Yugoslav extent in {year}")
            row[0] = "cow-345"
        # The broad boundary preserves dated edges even when the source unit is narrower.
        if 1941 <= year <= 1944 or 1990 <= year <= 1992 or year >= 1998:
            continue
        rows = {row[0]: row for row in crosswalk[date]}
        vdem = features["vdem"][date]
        republic = vdem.pop("SRB")
        if (rows["SRB"] != ["SRB", "", "", "198"] or rows["cow-345"] != ["cow-345", "345", "345", ""]
                or republic[1] != 198 or "cow-345" in vdem):
            raise ValueError(f"Unexpected Yugoslav V-Dem identity in {year}")
        rows["SRB"][3] = ""
        rows["cow-345"][3] = "198"
        vdem["cow-345"] = republic

    # COW preserves code 345 while its underlying government changes to independent Serbia.
    for year in range(2006, 2021):
        rows = {row[0]: row for row in crosswalk[str(year)]}
        if rows["SRB"] != ["SRB", "", "340", "198"] or rows["cow-345"][1] != "345":
            raise ValueError(f"Unexpected independent Serbia GLI identity in {year}")
        rows["cow-345"][1] = ""
        rows["SRB"][1] = "345"
        if year <= 2007:
            # The dated Serbian outline still includes UN-administered Kosovo.
            rows["SRB"][2] = ""

    # The Kosovo observations remain separate from Serbian and federal domestic institutions.
    for year in range(1999, 2026):
        date = str(year)
        source_unit = "cow-347" if 2008 <= year <= 2020 else "vdem-43"
        row, = (row for row in crosswalk[date] if row[3] == "43")
        vdem = features["vdem"][date]
        if row[0] != source_unit or vdem[source_unit][1] != 43 or "KOS" in vdem:
            raise ValueError(f"Unexpected Kosovo V-Dem identity in {year}")
        row[0] = "KOS"
        vdem["KOS"] = vdem.pop(source_unit)
        if year >= 2008:
            lied = features["lied"][date]
            if lied[source_unit][1:3] != [347, 43] or "KOS" in lied:
                raise ValueError(f"Unexpected Kosovo LIED identity in {year}")
            lied["KOS"] = lied.pop(source_unit)


def write(name, data):
    path = OUT / (name + ".json")
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(data, ensure_ascii=False, separators=(",", ":"), allow_nan=False), encoding="utf-8")


def export_vocabulary():
    terms = {}
    for line in (ROOT / "controlled-vocabulary.md").read_text(encoding="utf-8").splitlines():
        if line.startswith("| `"):
            identifier, label, alternatives, definition = (cell.strip() for cell in line.strip("|").split("|"))
            identifier = identifier.strip("`")
            if identifier in terms:
                raise ValueError(f"Duplicate controlled vocabulary term: {identifier}")
            terms[identifier] = {"id": identifier, "label": label, "alternatives": alternatives, "definition": definition}
    ancestors = []
    placed = set()
    for spaces, identifier in re.findall(r"^( *)- `([a-z0-9-]+)`$", (ROOT / "taxonomy.md").read_text(encoding="utf-8"), re.M):
        depth = len(spaces) // 2
        if len(spaces) % 2 or depth > len(ancestors) or identifier in placed or identifier not in terms:
            raise ValueError(f"Invalid taxonomy entry: {identifier}")
        if depth:
            terms[identifier]["broader"] = ancestors[depth - 1]
        ancestors[depth:] = [identifier]
        placed.add(identifier)
    if placed != terms.keys():
        raise ValueError(f"Controlled vocabulary terms outside the taxonomy: {sorted(terms.keys() - placed)}")
    write("vocabulary", list(terms.values()))


def territory_rows(db):
    return [dict(row) for row in db.execute("""
        SELECT id, name, coalesce(iso_alpha3, '') AS iso, coalesce(region, '') AS region
        FROM territory WHERE kind = 'modern-country-or-area'
        ORDER BY name
    """)]


def citations_for(db):
    citations = defaultdict(dict)
    for row in db.execute("""
        SELECT e.tenure_id, s.title, s.url, e.locator
        FROM authority_evidence e JOIN source s ON s.id = e.source_id
        WHERE e.field IN ('role-and-scope', 'start', 'end')
        UNION
        SELECT e.tenure_id, s.title, s.url, e.locator
        FROM authority_attestation e JOIN source s ON s.id = e.source_id
        ORDER BY tenure_id, title, locator
    """):
        citations[row["tenure_id"]][(row["url"], row["locator"])] = {
            "title": row["title"], "url": row["url"], "locator": row["locator"],
        }
    return citations


def export_authorities(db, territories):
    groups = {item["id"]: [] for item in territories}
    linked = defaultdict(set)
    relations = db.execute("""
        SELECT territory_id, related_id FROM territory_relation
        WHERE relation_type = 'modern-geographic-reference'
    """)
    for scope, territory in relations:
        if territory in groups:
            linked[scope].add(territory)

    citations = citations_for(db)
    attestations = defaultdict(set)
    exact_attestations = defaultdict(set)
    for tenure, year, date_display in db.execute("SELECT tenure_id, attested_year, date_display FROM authority_attestation"):
        day = known_date(date_display)
        if day and day.year == year:
            exact_attestations[tenure].add(day.isoformat())
            if day > CHECKED_THROUGH:
                continue
        attestations[tenure].add(year)

    for row in db.execute("""
        SELECT a.*, p.name AS actor_name, t.name AS scope_name
        FROM authority_tenure_current_window a
        JOIN political_actor p ON p.id = a.actor_id
        JOIN territory t ON t.id = a.territory_id
        ORDER BY a.id
    """):
        scope, tenure = row["territory_id"], row["id"]
        years = sorted(attestations[tenure])
        destinations = linked[scope] | ({scope} if scope in groups else set())
        if not destinations:
            continue
        entry = {
            "id": tenure, "actor": row["actor_name"], "scope": row["scope_name"],
            "role": row["role_label"], "roleType": row["role_type"], "basis": row["authority_basis"],
            "capacity": row["capacity"], "endStatus": row["end_status"],
            "start": [row["start_min_year"], row["start_max_year"], row["start_display"] or ""],
            "end": [row["end_min_year"], row["end_max_year"], row["end_display"] or ""],
            "attestations": years,
            "attestedDates": sorted(exact_attestations[tenure]),
            "citations": list(citations[tenure].values()),
        }
        for field in ("start", "end"):
            day = known_date(row[f"{field}_display"])
            if day:
                entry[f"{field}Date"] = day.isoformat()
        for destination in destinations:
            groups[destination].append(dict(entry, direct=scope == destination))

    for territory, records in groups.items():
        write(f"territories/{territory}", records)
    return groups


def replacement_only_boundary(code, start, end):
    first_year = start // 10000
    final_year, final_day = divmod(end, 10000)
    anchor_years = range(first_year, final_year + (final_day == 1231))
    return bool(anchor_years) and all(replacement_reference_units(code, year) for year in anchor_years)


def geodata(territories):
    by_iso = {item["iso"]: item["id"] for item in territories if item["iso"]}
    by_name = {item["name"].casefold(): item["id"] for item in territories}
    by_name.update({
        "united states of america": by_iso["USA"],
        "united kingdom": by_iso["GBR"],
        "united states": by_iso["USA"],
        "brunei": by_iso["BRN"],
    })

    shapes = extract("cshapes")["features"]
    for feature in shapes:
        props = feature["properties"]
        code = props["gwcode"]
        iso = HISTORICAL_CODES.get(code, ("", 0))[0]
        label = props["cntry_name"]
        feature["properties"] = {
            "id": by_iso.get("SRB" if code == 345 else iso, by_name.get(label.casefold(), "")),
            "code": str(code), "label": label,
            "from": int(props["gwsdate"].replace("-", "")),
            "to": int(props["gwedate"].replace("-", "")),
        }

    for feature in extract("reference")["features"]:
        props = feature["properties"]
        iso = props["ISO_A3_EH"]
        label = props["NAME_LONG"]
        if iso == "ATA":
            continue
        feature["properties"] = {
            "id": by_iso.get(iso, ""), "code": iso if iso != "-99" else "",
            "label": label, "from": 20200101, "to": 99991231,
        }
        shapes.append(feature)

    lines = []
    for longitude in range(-180, 181, 30):
        lines.append([[longitude, -74], [longitude, 80]])
    for latitude in range(-60, 81, 20):
        lines.append([[longitude, latitude] for longitude in range(-180, 181, 10)])
    return {
        "land": extract("land"),
        "boundaries": {"type": "FeatureCollection", "features": shapes},
        "grid": {"type": "FeatureCollection", "features": [
            {"type": "Feature", "properties": {}, "geometry": {"type": "MultiLineString", "coordinates": lines}},
        ]},
    }


def scope_malaysia_reference(reference):
    """Separate existing Natural Earth components on either side of the South China Sea."""
    feature = next(item for item in reference["features"] if item["properties"]["code"] == "MYS")
    geometry = feature["geometry"]
    if geometry["type"] != "MultiPolygon":
        raise ValueError("Expected separate Malaysia reference polygons")
    peninsula, borneo = [], []
    # The pinned peninsula ends near 104°E and the Borneo components start near 110°E.
    for polygon in geometry["coordinates"]:
        sides = {point[0] < 107 for point in polygon[0]}
        if len(sides) != 1:
            raise ValueError("Unexpected Malaysia reference component crossing the South China Sea")
        (peninsula if sides.pop() else borneo).append(polygon)
    if not peninsula or not borneo:
        raise ValueError("Expected separate peninsula and Borneo reference polygons")
    properties = feature["properties"]
    feature["geometry"] = {"type": "MultiPolygon", "coordinates": peninsula}
    feature["properties"] = {**properties, "label": "Peninsular Malaysia"}
    reference["features"].append({
        **feature,
        "properties": {**properties, "label": "Malaysian Borneo", "referenceFrom": MALAYSIAN_BORNEO_FIRST_FEATURE_YEAR},
        "geometry": {"type": "MultiPolygon", "coordinates": borneo},
    })


def main():
    export_vocabulary()
    economic_path = REFERENCE / "compass-economic-proxies.json"
    economic = json.loads(economic_path.read_bytes())
    institutional = extract("compass-institutional-proxies")
    reference = extract("compass-geographic-reference")
    scope_malaysia_reference(reference)
    supplemental = {
        props["code"]: {"iso": props["code"], "id": "", "region": props["region"], "name": props["label"]}
        for props in (item["properties"] for item in reference["features"]) if not props["id"]
    }
    scores = extract("scores")
    alignment = extract("alignment")
    network_features = extract("network-features")
    crosswalk = extract("compass-crosswalk")
    join_somaliland_series(crosswalk, network_features)
    join_serbia_series(crosswalk, network_features)
    for year, rows in crosswalk.items():
        for row in rows:
            if replacement_reference_units(row[2], int(year)):
                row[2] = ""
    last_score_year = max(map(int, scores))
    latest = CHECKED_THROUGH.year
    with tempfile.TemporaryDirectory() as working:
        database = Path(working) / "world-history.sqlite3"
        build(database)
        with closing(sqlite3.connect(database)) as db:
            db.row_factory = sqlite3.Row
            territories = territory_rows(db)
            authorities = export_authorities(db, territories)
            decisions, reviews = load_reviews(db, latest, supplemental)
            compass, priors = export_compass(
                db, territories, CHECKED_THROUGH, extract, write, economic, institutional, supplemental, alignment,
                decisions, reviews, network_features, crosswalk,
            )
            export_review_progress(db, decisions, latest, supplemental, write)
            write(f"coverage-{latest}", audit(db, territories, authorities, compass, last_score_year, alignment))
    seats = json.loads((REFERENCE / "network-seat-timeline.json").read_bytes())
    joins = json.loads((REFERENCE / "network-series-joins.json").read_bytes())
    export_network(territories, latest, compass, priors, extract("network-geography"), network_features,
                   seats, joins, decisions, reviews, write)
    write("index", {"lastYear": latest, "checkedThrough": CHECKED_THROUGH.isoformat(), "lastScoreYear": last_score_year, "territories": territories})
    world = geodata(territories)
    boundaries = world["boundaries"]["features"]
    boundaries.extend(extract("compass-europe-geography")["features"])
    for feature in boundaries:
        properties = feature["properties"]
        if replacement_only_boundary(properties["code"], properties["from"], properties["to"]):
            properties["territoryOnly"] = True
            if properties["code"] == "380":
                properties["label"] = "Sweden–Norway"
    write("world", world)
    write("compass-reference", reference)
    write("scores", scores)
    write("alignment", alignment)
    historical = json.loads((REFERENCE / "historical-extents.json").read_bytes())
    write("historical-extents", historical)


if __name__ == "__main__":
    main()
