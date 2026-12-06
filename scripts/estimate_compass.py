"""Fill annual compass gaps with explicit evidence-strength and scope metadata."""
from __future__ import annotations

from bisect import bisect_left
from collections import Counter, defaultdict
from statistics import median

FIRST_ESTIMATE_YEAR = 1800
AXES = ("x", "y")
METHOD_URL = "https://github.com/pabloriera/glolitics/blob/main/docs/compass-estimates.md"
SOURCE_NAMES = {
    "x": "Published or reviewed economic coordinates",
    "y": "V-Dem liberal component and institutional proxies",
}
OUTCOMES = ("observed", "documented-proxy", "reviewed-carry", "interpolation", "same-tenure", "regional-prior", "world-prior", "neutral-prior")


def unit_key(territory):
    return territory["iso"] or territory["id"]


def local_proxies(economic, institutional, last_year, crosswalk, withheld_institutional_inputs):
    proxy_rows = defaultdict(dict)
    cow_candidates = {}
    for year, rows in crosswalk.items():
        by_code = defaultdict(set)
        for key, cow, _, _ in rows:
            if cow:
                by_code[str(int(cow))].add(key)
        cow_candidates[int(year)] = {code: next(iter(matches)) for code, matches in by_code.items() if len(matches) == 1}
    for index, row in enumerate(economic.get("anchors", ())):
        unit = row.get("unit") or row.get("iso")
        if not unit:
            continue
        description = {
            "method": "documented-proxy", "title": row["title"], "url": row["url"],
            "locator": row.get("locator"), "note": row["rationale"],
            "scope": row.get("polity") or row.get("scope") or unit,
            "from": row["from"], "through": row["through"],
        }
        candidate = (float(row["value"]), min(0.65, float(row["confidence"])), f"economic-{index}", description)
        for year in range(max(FIRST_ESTIMATE_YEAR, row["from"]), min(last_year, row["through"]) + 1):
            if unit.startswith("cow-"):
                # The series ID takes precedence over a present-day ISO alias.
                key = cow_candidates.get(year, {}).get(unit[4:], unit)
            else:
                key = row.get("iso") or unit
            current = proxy_rows[(key, "x")].get(year)
            if current is None or candidate[1] > current[1]:
                proxy_rows[(key, "x")][year] = candidate

    institution_source = institutional.get("source", {})
    for year_key, units in institutional.get("years", {}).items():
        year = int(year_key)
        if not FIRST_ESTIMATE_YEAR <= year <= last_year:
            continue
        for key, row in units.items():
            if row["method"] == "vdem-recovered" or (year, key) in withheld_institutional_inputs:
                continue
            description = {
                "method": "documented-proxy",
                "title": institution_source.get("title", "Lexical Index of Electoral Democracy v6.9"),
                "url": institution_source.get("url", "https://doi.org/10.7910/DVN/WPKNIT"),
                "locator": f"{row['polity']} · {year} · COW {row.get('cow') or 'not supplied'}",
                "note": row.get("notes") or "Estimated from dated institutional indicators using a held-out V-Dem calibration.",
                "sampleSize": row.get("supportPolities"),
                "scope": row["polity"], "from": year, "through": year,
                "range": [row.get("low"), row.get("high")],
            }
            proxy_rows[(key, "y")][year] = (
                float(row["value"]), min(0.65, float(row["confidence"])), f"institutional-{key}-{year}", description,
            )
    return proxy_rows


def eligible_tenures(db, documented_on, years, keys):
    """Use a unique senior national tenure for short extrapolation of an existing score."""
    national = defaultdict(dict)
    role_priority = {
        "head-of-government": 3, "elected-president": 3, "president": 3,
        "military-ruler": 3, "head-of-state": 2, "monarch": 1, "king": 1,
        "sultan": 1, "emperor": 1, "emir": 1,
    }
    for row in db.execute("""
        SELECT a.id, a.territory_id, p.name, a.start_display, a.end_display,
               a.start_min_year, a.start_max_year, a.end_min_year, a.end_status, a.role_type
        FROM authority_tenure_current_window a JOIN political_actor p ON p.id = a.actor_id
        WHERE a.authority_basis <> 'claim-to-authority'
          AND a.capacity = 'substantive'
    """):
        identifier, scope, *_ = row
        priority = role_priority.get(row[9])
        if scope not in keys or priority is None or row[6] is None:
            continue
        occupied = national[keys[scope]]
        for year in range(max(years.start, row[6]), min(years.stop, (row[7] or years.stop) + 1)):
            if documented_on(row[:9], year):
                existing = occupied.get(year)
                if existing is None or priority > existing[0]:
                    occupied[year] = (priority, identifier)
                elif priority == existing[0] and identifier != existing[1]:
                    occupied[year] = (priority, None)
    return national


def nearby_points(points, year):
    position = bisect_left(points, (year,))
    before = points[position - 1] if position else None
    after = points[position] if position < len(points) else None
    return before, after


def regional_priors(series, territories, years):
    """One nearest observed or proxy value per unit. Never feed an estimate back into the pool."""
    regions = {unit_key(item): item["region"] or "World" for item in territories}
    priors = {}
    evidence = {}
    for year in years:
        for axis in AXES:
            groups = defaultdict(list)
            pooled = []
            for (unit, dimension), points in series.items():
                if dimension != axis:
                    continue
                close = min(
                    (point for point in nearby_points(points, year) if point is not None),
                    key=lambda point: (abs(point[0] - year), point[0]),
                    default=None,
                )
                if close is None or abs(close[0] - year) > 25:
                    continue
                peer = (unit, close[0], close[1])
                pooled.append(peer)
                if unit in regions:
                    groups[regions[unit]].append(peer)
            for region, samples in [("World", pooled), *[(r, a) for r, a in groups.items() if r != "World"]]:
                if not samples or (region != "World" and len(samples) < 3):
                    continue
                method = "world-prior" if region == "World" else "regional-prior"
                key = f"{method}|{axis}|{year}|{region}"
                support_years = [sample[1] for sample in samples]
                priors[(year, axis, region)] = (
                    round(median(sample[2] for sample in samples), 3),
                    0.20 if method == "regional-prior" else 0.13,
                    key,
                )
                evidence[key] = {
                    "method": method, "title": SOURCE_NAMES[axis], "url": METHOD_URL,
                    "scope": region, "from": min(support_years), "through": max(support_years),
                    "sampleSize": len(samples),
                    "note": "Median of the nearest observations or documented proxies from available series within 25 years. Local evidence is insufficient for a supported estimate for this year.",
                    "contributors": [[unit, sample_year] for unit, sample_year, _ in samples],
                }
    return priors, evidence


def estimate_point(unit, axis, year, scope, series, proxies, tenures, metadata):
    local = proxies.get((unit, axis), {}).get(year)
    if local:
        value, confidence, key, description = local
        metadata[key] = description
        return value, confidence, key
    before, after = nearby_points(series.get((unit, axis), ()), year)
    if after and after[2].startswith("policy:"):
        # Enacted measures only provide forward evidence for a government programme.
        after = None
    if before and after and before[2] == after[2] and 0 < after[0] - before[0] <= 16:
        first, last = before[0], after[0]
        weight = (year - first) / (last - first)
        value = before[1] + weight * (after[1] - before[1])
        key = f"interpolation|{axis}|{unit}|{first}|{last}"
        metadata[key] = {
            "method": "interpolation", "title": SOURCE_NAMES[axis], "url": METHOD_URL,
            "scope": scope, "from": first, "through": last, "sampleSize": 2,
            "note": "Linear interpolation between two observations or documented proxies for the same source unit. It can miss a change in government or institutions inside the interval.",
            "contributors": [[unit, first], [unit, last]],
        }
        return round(value, 3), 0.39, key

    tenure = tenures.get(unit, {}).get(year, (None, None))[1]
    near = min(
        (point for point in (before, after) if point is not None),
        key=lambda point: (abs(point[0] - year), point[0]), default=None,
    )
    if tenure and near and abs(near[0] - year) <= 4 and tenures[unit].get(near[0], (None, None))[1] == tenure:
        known_year, value, _ = near
        key = f"same-tenure|{axis}|{unit}|{known_year}|{tenure}"
        metadata[key] = {
            "method": "same-tenure", "title": SOURCE_NAMES[axis], "url": METHOD_URL,
            "scope": scope, "from": known_year, "through": known_year, "sampleSize": 1,
            "note": "Short carry from a nearby observation or documented proxy, with the same unique senior national tenure at both year ends.",
            "tenure": tenure, "contributors": [[unit, known_year]],
        }
        return value, 0.34, key
    return None


def fill_estimates(db, territories, frames, last_year, economic, institutional, documented_on, supplemental, crosswalk,
                   reviewed_points, review_evidence, peer_economic, withheld_institutional_inputs, reference_only):
    years = range(FIRST_ESTIMATE_YEAR, last_year + 1)
    inventory = {unit_key(item): item for item in territories}
    reference = {**supplemental, **inventory}
    proxies = local_proxies(economic, institutional, last_year, crosswalk, withheld_institutional_inputs)
    series = defaultdict(dict)
    peers = defaultdict(dict)
    proxy_units = defaultdict(set)
    for (unit, axis), rows in proxies.items():
        for year, (value, _, _, _) in rows.items():
            series[(unit, axis)][year] = (value, "documented-proxy")
            peers[(unit, axis)][year] = value
            proxy_units[year].add(unit)
    for year, frame in frames.items():
        for unit, readings in frame["units"].items():
            for axis in AXES:
                if axis in readings:
                    reading = readings[axis]
                    method = ("vdem" if axis == "y" else
                              f"policy:{reading[3]}" if reading[1] == "policy" else reading[1])
                    series[(unit, axis)][int(year)] = (reading[0], method)
                    if axis == "y":
                        peers[(unit, axis)][int(year)] = reading[0]
    for year, rows in peer_economic.items():
        for unit, value in rows.items():
            peers[(unit, "x")][year] = value
    series = {key: sorted((year, *point) for year, point in points.items()) for key, points in series.items()}
    keys = {item["id"]: unit_key(item) for item in territories}
    tenures = eligible_tenures(db, documented_on, years, keys)
    priors, prior_evidence = regional_priors(
        {key: sorted(points.items()) for key, points in peers.items()}, reference.values(), years,
    )
    evidence = {
        f"neutral-prior|{axis}": {
            "method": "neutral-prior", "title": "Uninformed reference prior", "url": METHOD_URL,
            "scope": "World", "sampleSize": 0,
            "note": "No eligible era observations. Zero is the model's starting value and gives no evidence that the place or government was centrist.",
        } for axis in AXES
    }
    evidence.update(review_evidence)
    world = {}
    for year in years:
        world[year] = {}
        for axis in AXES:
            point = priors.get((year, axis, "World"), (0, 0.10, f"neutral-prior|{axis}"))
            world[year][axis] = point
            if point[2] in prior_evidence:
                evidence[point[2]] = prior_evidence[point[2]]
    results = {axis: Counter() for axis in AXES}
    annual = {}
    for year in years:
        frame = frames.setdefault(str(year), {"units": {}, "gw": {}})
        annual_counts = {axis: Counter() for axis in AXES}
        units = frame["units"]
        for key in sorted(set(reference) | set(units) | set(frame["gw"].values()) | proxy_units[year]):
            readings = units.setdefault(key, {})
            area = reference.get(key)
            scope = area["name"] if area else key
            region = area["region"] if area and area["region"] else "World"
            for axis in AXES:
                method = "observed"
                if axis not in readings:
                    point = reviewed_points.get(year, {}).get((key, axis))
                    local_evidence_eligible = (year, key, axis) not in reference_only and (
                        axis != "y" or (year, key) not in withheld_institutional_inputs
                    )
                    if point is None and local_evidence_eligible:
                        point = estimate_point(key, axis, year, scope, series, proxies, tenures, evidence)
                    if point is None:
                        point = priors.get((year, axis, region)) or priors.get((year, axis, "World"))
                        if point is None:
                            point = (0, 0.10, f"neutral-prior|{axis}")
                        if point[2] in prior_evidence:
                            evidence.setdefault(point[2], prior_evidence[point[2]])
                    assert -1 <= point[0] <= 1 and 0 < point[1] < 1
                    readings.setdefault("m", {})[axis] = point
                    method = evidence[point[2]]["method"]
                if key in inventory:
                    results[axis][method] += 1
                    annual_counts[axis][method] += 1
        annual[str(year)] = {
            axis: {kind: annual_counts[axis][kind] for kind in OUTCOMES} for axis in AXES
        }
    expected = len(years) * len(inventory)
    if any(sum(results[axis].values()) != expected for axis in AXES):
        raise ValueError("An inventory coordinate is missing")
    audit = {
        "scope": [FIRST_ESTIMATE_YEAR, last_year], "inventory": len(inventory),
        "areaYears": expected, "blankCoordinates": 0,
        "additionalReferenceAreas": sorted(supplemental),
        "byAxis": {axis: {kind: results[axis][kind] for kind in OUTCOMES} for axis in AXES},
        "annual": annual,
    }
    return evidence, audit, world
