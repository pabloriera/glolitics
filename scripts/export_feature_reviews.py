"""Publish decisions about individual sources in the territorial research queue."""
from collections import Counter, defaultdict

from estimate_compass import nearby_points
from export_network import FEATURES


SOURCE_METHODS = {
    "economic": {"policy", "gli", "parlgov"},
    "authority": {"vdem"},
    **{feature[0]: {feature[-1]} for feature in FEATURES[2:]},
}
GAP = "insufficient-evidence"
CARRY = "reviewed-carry"
REFERENCE_ONLY = "reference-only"
WITHHOLD = "withhold"


def load_reviews(db, through_year, supplemental):
    decisions = {}
    by_year = defaultdict(lambda: defaultdict(dict))
    inventory = {row[0] for row in db.execute("SELECT territory_id FROM territory_priority")}
    for row in db.execute("""
        SELECT r.*, scope.name AS scope_name, s.title, s.url
        FROM feature_review r
        JOIN territory scope ON scope.id = r.scope_id
        JOIN source s ON s.id = r.source_id
        ORDER BY r.territory_id, r.feature, r.from_year, r.id
    """):
        feature, method = row["feature"], row["method"]
        allowed = SOURCE_METHODS.get(feature)
        if allowed is None or row["through_year"] > through_year:
            raise ValueError(f"Unknown feature or invalid review year: {row['id']}")
        supplemental_scope = row["territory_id"] not in inventory
        if supplemental_scope != (row["unit"] in supplemental):
            raise ValueError(f"Review must use the matching inventory or supplemental scope: {row['id']}")
        if feature in ("economic", "authority"):
            allowed = allowed | {CARRY, REFERENCE_ONLY}
        if feature != "authority":
            allowed = allowed | {WITHHOLD}
        if method not in allowed | {GAP}:
            raise ValueError(f"Source method not applicable to feature: {row['id']}")
        decision = {
            "id": row["id"], "area": row["territory_id"], "scopeId": row["scope_id"], "scope": row["scope_name"],
            "unit": row["unit"], "feature": feature, "from": row["from_year"], "through": row["through_year"],
            "method": method, "anchorYear": row["anchor_year"], "source": row["source_id"],
            "title": row["title"], "url": row["url"], "locator": row["locator"], "rationale": row["rationale"],
        }
        decisions[row["id"]] = decision
        for year in range(decision["from"], decision["through"] + 1):
            unit = by_year[year][decision["unit"]]
            if feature in unit:
                raise ValueError(f"Overlapping review choices for {decision['unit']} {feature} {year}")
            unit[feature] = row["id"]
    return decisions, by_year


def reviewed_estimates(frames, decisions, network_features):
    estimates = defaultdict(dict)
    evidence = {}
    reference_only = set()
    withheld_economic = defaultdict(set)
    economic_scopes = defaultdict(dict)
    axes = {"economic": "x", "authority": "y"}

    def coordinate(year, unit, axis):
        return frames.get(str(year), {}).get("units", {}).get(unit, {}).get(axis)

    for decision in decisions.values():
        identifier, unit, feature, method = (decision[field] for field in ("id", "unit", "feature", "method"))
        if method == GAP:
            continue
        axis = axes.get(feature)
        for year in range(decision["from"], decision["through"] + 1):
            if method == WITHHOLD and axis == "x":
                unit_data = frames.get(str(year), {}).get("units", {}).get(unit, {})
                if "x" in unit_data or not unit_data.get("economicAlternatives"):
                    raise ValueError(f"Withholding must apply to an incompatible existing source: {identifier}, {year}")
                withheld_economic[unit].add(year)
                continue
            if method == REFERENCE_ONLY:
                if coordinate(year, unit, axis) is not None:
                    raise ValueError(f"Reference-only review needs a target gap: {identifier}, {year}")
                reference_only.add((year, unit, axis))
                continue
            if method == CARRY:
                anchor_year = decision["anchorYear"]
                anchor = coordinate(anchor_year, unit, axis)
                if anchor is None or coordinate(year, unit, axis) is not None:
                    raise ValueError(f"Reviewed estimate needs an observed anchor and a target gap: {identifier}, {year}")
                estimates[year][unit, axis] = (anchor[0], 0.34, identifier)
                evidence[identifier] = {
                    "method": CARRY, "title": decision["title"], "url": decision["url"],
                    "scope": decision["scope"], "locator": decision["locator"], "note": decision["rationale"],
                    "from": anchor_year, "through": anchor_year, "sampleSize": 1,
                    "contributors": [[unit, anchor_year]],
                }
                continue
            if axis:
                value = coordinate(year, unit, axis)
                valid = value is not None and (method == "vdem" or value[1] == method)
            else:
                source = next(iter(SOURCE_METHODS[feature]))
                row = network_features[source].get(str(year), {}).get(unit)
                columns = [item[0] for item in FEATURES if item[-1] == source]
                valid = row is not None and row[-1][columns.index(feature)] is not None
            if not valid:
                raise ValueError(f"Reviewed source coordinate is missing for {identifier}, {year}")
            if feature == "economic":
                economic_scopes[unit][year] = decision["scopeId"]

    for unit, years in withheld_economic.items():
        scopes = economic_scopes[unit]
        observed = sorted((int(year), scopes.get(int(year))) for year, frame in frames.items()
                          if "x" in frame["units"].get(unit, {}))
        for year in years:
            before, after = nearby_points(observed, year)
            if before and after and before[1] and after[1] and before[1] != after[1]:
                reference_only.add((year, unit, "x"))
    return estimates, evidence, reference_only


def review_counts(totals):
    return {
        "selectedFeatureYears": sum(totals[method] for method in totals if method not in (GAP, CARRY, WITHHOLD, REFERENCE_ONLY)),
        "reviewedEstimateFeatureYears": totals[CARRY], "unresolvedFeatureYears": totals[GAP] + totals[WITHHOLD] + totals[REFERENCE_ONLY],
    }


def export_review_progress(db, decisions, last_year, supplemental, write):
    counts = defaultdict(Counter)
    supplemental_counts = defaultdict(Counter)
    for decision in decisions.values():
        if decision["unit"] in supplemental:
            scope = supplemental_counts[decision["unit"]]
        else:
            scope = counts[decision["area"]]
        scope[decision["method"]] += decision["through"] - decision["from"] + 1
    queue = []
    for rank, area, name, group, km2 in db.execute("""
        SELECT research_priority, territory_id, name, priority_group, surface_area_km2
        FROM territory_research_queue ORDER BY research_priority
    """):
        queue.append({
            "priority": rank, "area": area, "name": name, "group": group, "surfaceAreaKm2": km2,
            **review_counts(counts[area]),
        })
    references = [
        {"unit": unit, "name": item["name"], **review_counts(supplemental_counts[unit])}
        for unit, item in sorted(supplemental.items(), key=lambda entry: entry[1]["name"])
    ]
    write("feature-reviews", {
        "scope": [1800, last_year], "inventory": len(queue), "queue": queue,
        "supplemental": references, "decisions": decisions,
    })
