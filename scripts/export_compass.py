"""Join dated compass evidence without transferring scores to unrelated territories."""
from collections import Counter, defaultdict
from datetime import date, datetime
import re
import unicodedata

from estimate_compass import FIRST_ESTIMATE_YEAR, fill_estimates
from export_feature_reviews import WITHHOLD, reviewed_estimates

FIRST_YEAR = 1526

# These GLI leadership series begin before the countrycode COW crosswalk.
# Verify the V-Dem identity against the dated Gleditsch–Ward join or a documented local series.
EARLY_GLI_IDS = {
    "260": ((1949, 1954, "77", None),),
    "265": ((1949, 1954, "137", None),),
    "452": ((1952, 1956, "7", "GHA"),),
    "652": ((1945, 1945, "97", "SYR"), (1959, 1960, "97", None)),
    "698": ((1945, 1970, "187", None),),
    "732": ((1948, 1948, "42", None),),
    "812": ((1951, 1952, "123", "LAO"),),
}


# These transitional authorities governed their national institutions during the documented intervals.
# Keep each observation attached to its actual authority tenure.
POLICY_SCOPE_UNITS = {
    "hist-gn-cnrd-transition": ("GIN", "2021-09-27", "2026-01-16"),
    "hist-bd-interim-2024": ("BGD", "2024-08-08", "2026-02-16"),
}


def unambiguous_index(rows, column):
    candidates = defaultdict(set)
    for row in rows:
        if row[column]:
            candidates[str(int(row[column]))].add(row[0])
    return {code: next(iter(keys)) for code, keys in candidates.items() if len(keys) == 1}


def reviewed_programmes(db):
    programmes = {}
    evidence = db.execute("""
        SELECT e.*, a.territory_id, a.start_min_year, a.end_max_year, a.end_status,
               p.name AS holder, o.statement_date, o.summary, o.kind, o.locator,
               s.id AS source_id, s.title, s.url, t.iso_alpha3
        FROM compass_policy_evidence e
        JOIN authority_tenure a ON a.id = e.tenure_id
        JOIN territory t ON t.id = a.territory_id
        JOIN political_actor p ON p.id = a.actor_id
        JOIN policy_observation o ON o.id = e.observation_id
        JOIN source s ON s.id = o.source_id
        WHERE EXISTS (
            SELECT 1 FROM authority_policy_link l
            WHERE l.tenure_id = e.tenure_id AND l.observation_id = e.observation_id
        )
        ORDER BY e.tenure_id, e.applies_from, e.observation_id, e.domain
    """).fetchall()
    if len(evidence) != db.execute("SELECT count(*) FROM compass_policy_evidence").fetchone()[0]:
        raise ValueError("A compass review is missing its authority-policy link")
    for item in evidence:
        unit = item["iso_alpha3"]
        if not unit and (scope := POLICY_SCOPE_UNITS.get(item["territory_id"])):
            key, start, end = scope
            if start <= item["applies_from"] <= item["applies_through"] <= end:
                unit = key
        if (not unit or item["kind"] not in ("enacted-policy", "policy-implementation")
                or item["statement_date"] > item["applies_from"]
                or int(item["applies_from"][:4]) < item["start_min_year"]
                or (item["end_status"] != "ongoing" and
                    (item["end_max_year"] is None or int(item["applies_through"][:4]) > item["end_max_year"]))):
            raise ValueError(f"Unusable compass policy evidence: {item['observation_id']}")
        programme = programmes.setdefault(item["tenure_id"], {
            "iso": unit, "holder": item["holder"], "records": [],
        })
        programme["records"].append({
            "observation": item["observation_id"], "domain": item["domain"], "direction": item["direction"],
            "from": item["applies_from"], "through": item["applies_through"], "summary": item["summary"],
            "rationale": item["rationale"], "source": item["source_id"], "title": item["title"],
            "url": item["url"], "locator": item["locator"], "date": item["statement_date"],
        })
    return programmes


def reviewed_scores(programmes, day):
    candidates = defaultdict(list)
    for tenure, profile in programmes.items():
        domains = defaultdict(list)
        sources = set()
        for row in profile["records"]:
            if row["from"] <= day <= row["through"]:
                domains[row["domain"]].append(row["direction"])
                sources.add(row["source"])
        if len(domains) >= 2 and len(sources) >= 2:
            mean = sum(sum(values) / len(values) for values in domains.values()) / len(domains)
            candidates[profile["iso"]].append([round(0.75 * mean, 3), "policy", profile["holder"], tenure, day])
    return {key: values[0] for key, values in candidates.items() if len(values) == 1}


def coordinates(year, sources, programmes, baseline, checked_through, decisions, reviews):
    panel = sources["crosswalk"].get(str(year), ())
    cow = unambiguous_index(panel, 1)
    gwn = unambiguous_index(panel, 2)
    vdem = unambiguous_index(panel, 3)
    units = defaultdict(dict)
    economic = defaultdict(dict)

    for code, estimate, holder, party, role in sources["leaders"].get(str(year), ()):
        key = cow.get(code)
        if key is None:
            for start, end, vdem_id, known_unit in EARLY_GLI_IDS.get(code, ()):
                unit = known_unit or gwn.get(code)
                if unit and start <= year <= end and unit == vdem.get(vdem_id):
                    key = unit
                    break
        if key:
            economic[key]["gli"] = [estimate, "gli", holder, party, role, code]

    day = min(date(year, 12, 31), checked_through).isoformat()
    for iso, row in baseline["years"].get(str(year), {}).items():
        position = row.get("stateMarket")
        if position is not None and row["asOf"] <= day:
            if not 0 <= position <= 10:
                raise ValueError(f"Unexpected ParlGov state–market position for {iso}, {year}")
            economic[iso]["parlgov"] = [
                round((position - 5) / 5, 3), "parlgov", row["cabinet"], row["party"], position, row["asOf"],
            ]

    for numeric_id, text_id, name, value, low, high in sources["institutions"].get(str(year), ()):
        key = vdem.get(numeric_id)
        if key:
            units[key]["y"] = [value, low, high, text_id, name]

    for iso, leaders in sources["cabinets"].get(str(year), {}).items():
        units[iso]["cabinet"] = leaders

    for key, value in reviewed_scores(programmes, day).items():
        economic[key]["policy"] = value

    priority = ("policy", "gli", "parlgov")
    withheld = set()
    for key, candidates in economic.items():
        review_id = reviews.get(key, {}).get("economic")
        method = decisions[review_id]["method"] if review_id else ""
        if method == WITHHOLD:
            withheld.add(key)
            units[key]["economicAlternatives"] = [candidates[item] for item in priority if item in candidates]
            continue
        if method not in priority:
            method = next(item for item in priority if item in candidates)
        if method in candidates:
            units[key]["x"] = candidates[method]
            if review_id and len(candidates) > 1:
                units[key]["economicAlternatives"] = [candidates[item] for item in priority
                                                       if item in candidates and item != method]

    frame = {
        "units": dict(units),
        "gw": {code: key for code, key in gwn.items() if key in units or year >= FIRST_ESTIMATE_YEAR} if year <= 2019 else {},
    }
    external_economic = {key: (candidates.get("gli") or candidates["parlgov"])[0]
                         for key, candidates in economic.items()
                         if key not in withheld and ("gli" in candidates or "parlgov" in candidates)}
    return frame, external_economic


def coverage(db, territories, frames, last_year, programmes):
    counts = Counter()
    areas = {}
    priorities = dict(db.execute("SELECT territory_id, surface_area_km2 FROM territory_priority"))
    review_queue = []
    exact = defaultdict(set)
    by_name = defaultdict(set)
    for row in db.execute("""
        SELECT a.id, a.territory_id, p.name, a.start_display, a.end_display,
               a.start_min_year, a.start_max_year, a.end_min_year, a.end_status
        FROM authority_tenure_current_window a JOIN political_actor p ON p.id = a.actor_id
        WHERE a.authority_basis <> 'claim-to-authority'
    """):
        if row[6] is not None:
            by_name[(row[1], normalize(row[2]))].add(tuple(row))
    hits = set()

    for item in territories:
        flags = []
        tally = Counter()
        for year in range(FIRST_YEAR, last_year + 1):
            values = frames.get(str(year), {}).get("units", {}).get(item["iso"], {})
            flag = "both" if "x" in values and "y" in values else "economic" if "x" in values else "authority" if "y" in values else "unscored"
            tally[flag] += 1
            if (x := values.get("x")):
                if x[1] == "policy":
                    hits.add(x[3])
                elif x[1] == "gli":
                    matches = [row for row in by_name[item["id"], normalize(x[2])] if documented_on(row, year)]
                    if len(matches) == 1:
                        hits.add(matches[0][0])
                        exact[(year, item["iso"])].add(matches[0][0])
            if flags and flags[-1][2] == flag:
                flags[-1][1] = year
            else:
                flags.append([year, year, flag])
        areas[item["id"]] = flags
        counts.update(tally)
        missing_x = tally["authority"] + tally["unscored"]
        missing_y = tally["economic"] + tally["unscored"]
        area = priorities.get(item["id"])
        review_queue.append({
            "area": item["id"], "name": item["name"], "missingEconomicYears": missing_x,
            "missingAuthorityYears": missing_y, "referenceAreaKm2": area,
            "referenceAreaYears": round(area * (missing_x + missing_y)) if area else None,
        })
    for (year, iso), references in exact.items():
        frames[str(year)]["units"][iso]["tenure"] = next(iter(references))

    candidates = [list(row) for row in db.execute("""
        SELECT DISTINCT a.id, a.territory_id, p.id, p.statement_date, p.topic, p.source_id
        FROM authority_tenure_current_window a
        JOIN authority_policy_link l ON l.tenure_id = a.id
        JOIN policy_observation p ON p.id = l.observation_id
        WHERE p.kind IN ('enacted-policy', 'policy-implementation')
        ORDER BY a.territory_id, p.statement_date, p.id, a.id
    """)]
    already_reviewed = {
        (tenure, record["observation"]) for tenure, profile in programmes.items() for record in profile["records"]
    }
    return {
        "scope": [FIRST_YEAR, last_year], "inventory": len(territories),
        "totals": {key: counts[key] for key in ("both", "economic", "authority", "unscored")},
        "territories": areas, "linkedTenures": len(hits), "reviewedTenures": len(programmes),
        "tenuresWithPolicyEvidence": len({row[0] for row in candidates}),
        "policyReviewCandidates": [row for row in candidates if (row[0], row[2]) not in already_reviewed],
        "reviewQueue": sorted(review_queue, key=lambda row: (-(row["referenceAreaYears"] or 0), row["area"])),
        "tenures": db.execute("SELECT count(*) FROM authority_tenure_current_window").fetchone()[0],
    }


def normalize(value):
    clean = unicodedata.normalize("NFKD", value.casefold())
    return "".join(char for char in clean if char.isalnum())


def known_date(value):
    if not value:
        return None
    for pattern in ("%Y-%m-%d", "%d %b %Y", "%d %B %Y"):
        try:
            return datetime.strptime(value, pattern).date()
        except ValueError:
            continue
    return None


def documented_on(row, year):
    _, _, _, start_text, end_text, _, start_max, end_min, status = row
    if start_max > year or (status != "ongoing" and (end_min is None or end_min < year)):
        return False
    # Within a transition year require day evidence to avoid choosing the wrong holder.
    if start_max == year and known_date(start_text) is None:
        return False
    if end_min == year:
        end = known_date(end_text)
        return bool(end and date(year, 12, 31) < end)
    return True


def export_compass(db, territories, checked_through, extract, write, economic, institutional, supplemental, alignment,
                   decisions, reviews, network_features, crosswalk):
    sources = {name: extract("compass-" + name) for name in ("leaders", "institutions", "parties", "cabinets")}
    sources["crosswalk"] = crosswalk
    programmes = reviewed_programmes(db)
    frames = {}
    peer_economic = {}
    last_year = checked_through.year
    for year in range(1789, last_year + 1):
        frame, peer_economic[year] = coordinates(
            year, sources, programmes, alignment, checked_through, decisions, reviews.get(year, {}),
        )
        if frame["units"] or frame["gw"]:
            frames[str(year)] = frame

    for year, rows in institutional.get("years", {}).items():
        if int(year) > last_year:
            continue
        for key, row in rows.items():
            if row["method"] != "vdem-recovered":
                continue
            unit = frames.setdefault(year, {"units": {}, "gw": {}})["units"].setdefault(key, {})
            unit.setdefault("y", [row["value"], row["low"], row["high"], str(row["vdem"]), row["polity"]])

    groups = {item["iso"]: item["id"] for item in territories if item["iso"]}
    party_groups = {item["id"]: defaultdict(list) for item in territories}
    for _, rows in sources["parties"].items():
        for code, year, when, party_id, label, x, y, lo, hi in rows:
            area = groups.get(code)
            if area:
                party_groups[area][year].append([party_id, label, when, x, y, lo, hi])
    with_parties = []
    for area, rows in party_groups.items():
        if rows:
            with_parties.append(area)
            write(f"parties/{area}", rows)

    gaps = coverage(db, territories, frames, last_year, programmes)
    reviewed_points, review_evidence, reference_only = reviewed_estimates(frames, decisions, network_features)
    withheld_institutional_inputs = {
        (year, decision["unit"]) for decision in decisions.values()
        if decision["method"] == WITHHOLD and decision["feature"] in ("electoral-index", "political-liberties", "sovereignty")
        for year in range(decision["from"], decision["through"] + 1)
    }
    evidence, audited_model, world = fill_estimates(
        db, territories, frames, last_year, economic, institutional, documented_on, supplemental,
        sources["crosswalk"], reviewed_points, review_evidence, peer_economic, withheld_institutional_inputs, reference_only,
    )
    gaps["model"] = audited_model
    write("compass-coverage", gaps)
    write("compass-model-evidence", evidence)
    best_year = max(sources["leaders"], key=int)
    write("compass", {"version": "2.0", "modelStart": FIRST_ESTIMATE_YEAR, "defaultYear": int(best_year), "frames": frames,
                      "programmes": programmes, "partyAreas": sorted(with_parties)})
    summary = {k: v for k, v in gaps.items() if k not in ("territories", "policyReviewCandidates", "reviewQueue", "model")}
    summary["partyCountryAreas"] = len(with_parties)
    summary["defaultYear"] = int(best_year)
    print(f"Compass coverage: {summary}")
    return frames, world
