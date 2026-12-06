"""Audit the atlas's latest year against the shared territory inventory."""
from datetime import date


CHECKED_THROUGH = date(2026, 12, 6)


def has_authority_in_year(record, year, first, through):
    dates = record["attestedDates"]
    if any(first <= day <= through for day in dates):
        return True
    if year in record["attestations"] and not any(day.startswith(f"{year}-") for day in dates):
        return True
    start, end = record["start"][0], record["end"][1]
    return (
        start is not None and start <= year and record.get("startDate", first) <= through
        and (
            (end is not None and end >= year and record.get("endDate", through) > first)
            or record["endStatus"] == "ongoing"
            or (record["endStatus"] == "unknown" and start == record["start"][1] == year)
        )
    )


def audit(db, territories, authorities, compass, last_score_year, alignment):
    year = CHECKED_THROUGH.year
    first = f"{year}-01-01"
    month = CHECKED_THROUGH.replace(day=1).isoformat()
    through = CHECKED_THROUGH.isoformat()
    countries = {row[0] for row in db.execute(
        "SELECT territory_id FROM territory_priority WHERE country_source_id IS NOT NULL"
    )}
    rows = []
    for territory in territories:
        key = territory["iso"] or territory["id"]
        records = [
            record for record in authorities[territory["id"]]
            if record["direct"] and record["basis"] != "claim-to-authority"
        ]
        related_scopes = sorted({
            record["scope"] for record in authorities[territory["id"]]
            if not record["direct"] and record["basis"] != "claim-to-authority"
            and has_authority_in_year(record, year, first, through)
        })
        latest_date = max((
            day for record in records
            for day in {*record["attestedDates"], record.get("startDate", ""), record.get("endDate", "")}
            if first <= day <= through
        ), default=None)
        unit = compass.get(str(year), {}).get("units", {}).get(key, {})
        rows.append({
            "id": territory["id"], "name": territory["name"], "iso": territory["iso"],
            "authorityRecordsPath": f"territories/{territory['id']}.json",
            "country": territory["id"] in countries,
            "authorityInYear": any(has_authority_in_year(record, year, first, through) for record in records),
            "relatedAuthorityScopesInYear": related_scopes,
            "latestExactAuthorityEvidence": latest_date,
            "economic": "source" if "x" in unit else "estimate" if "x" in unit.get("m", {}) else "missing",
            "authority": "source" if "y" in unit else "estimate" if "y" in unit.get("m", {}) else "missing",
            "cabinetObservation": bool(unit.get("cabinet")),
        })

    def counts(group):
        return {
            "areas": len(group),
            "authorityInYear": sum(row["authorityInYear"] for row in group),
            "authorityInDecember": sum((row["latestExactAuthorityEvidence"] or "") >= month for row in group),
            "sourceEconomic": sum(row["economic"] == "source" for row in group),
            "sourceAuthority": sum(row["authority"] == "source" for row in group),
            "cabinetObservation": sum(row["cabinetObservation"] for row in group),
        }

    last_cabinet = max((key for key, frame in compass.items() if any(
        unit.get("cabinet") for unit in frame["units"].values()
    )), default=None)
    return {
        "checkedThrough": through, "lastVdemYear": last_score_year,
        "lastWhoGovYear": int(last_cabinet) if last_cabinet else None,
        "lastParlGovDate": max(record["asOf"] for year_rows in alignment["years"].values() for record in year_rows.values()),
        "counts": {
            "countries": counts([row for row in rows if row["country"]]),
            "otherAreas": counts([row for row in rows if not row["country"]]),
        },
        "territories": rows,
    }
