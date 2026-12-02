"""Refresh or verify the README coverage summary using the built Glolitics database."""

import argparse
import sqlite3
from contextlib import closing
from datetime import datetime
from pathlib import Path
from statistics import mean

from build_world_history import ROOT

START = "<!-- coverage-summary:start -->"
END = "<!-- coverage-summary:end -->"


def exact_date(value):
    for pattern in ("%Y-%m-%d", "%d %b %Y", "%d %B %Y"):
        try:
            return datetime.strptime(value, pattern).date()
        except ValueError:
            continue
    return None


def average_duration(rows):
    elapsed_days = []
    for start, end in rows:
        start_date, end_date = exact_date(start), exact_date(end)
        if start_date and end_date and end_date >= start_date:
            elapsed_days.append((end_date - start_date).days)
    if elapsed_days:
        return f"{mean(elapsed_days) / 365.2425:.1f} years ({len(elapsed_days):,} tenures)"
    return "No day-level pairs"


def history_metrics(db, tenures, window_start=None):
    # Both table names come from render_summary and are fixed schema identifiers.
    where = "WHERE a.authority_basis <> 'claim-to-authority'"
    counts = db.execute(f"""
        SELECT count(*), count(DISTINCT a.territory_id), count(DISTINCT a.actor_id),
               count(DISTINCT a.actor_id) FILTER (WHERE p.kind = 'governing-body'),
               min(coalesce(a.start_min_year, a.end_min_year)),
               max(coalesce(a.end_max_year, a.start_max_year)),
               count(*) FILTER (WHERE a.end_status = 'ongoing')
        FROM {tenures} a JOIN political_actor p ON p.id = a.actor_id
        {where}
    """).fetchone()
    total, scopes, holders, bodies, earliest, latest, ongoing = counts
    claims = db.execute(f"""
        SELECT count(*) FROM {tenures} WHERE authority_basis = 'claim-to-authority'
    """).fetchone()[0]
    sources = db.execute(f"""
        SELECT count(*) FROM (
            SELECT e.source_id FROM {tenures} a JOIN authority_evidence e ON e.tenure_id = a.id
            UNION
            SELECT e.source_id FROM {tenures} a JOIN authority_attestation e ON e.tenure_id = a.id
        )
    """).fetchone()[0]
    closed = db.execute(f"""
        SELECT a.start_display, a.end_display, p.kind
        FROM {tenures} a JOIN political_actor p ON p.id = a.actor_id
        {where} AND a.start_certainty = 'recorded' AND a.end_status = 'recorded'
    """).fetchall()
    return (
        date_bounds(earliest, latest, window_start),
        f"{total + claims:,}", f"{scopes:,}", f"{holders:,}", f"{bodies:,}", f"{ongoing:,}", f"{claims:,}",
        f"{sources:,}", average_duration((start, end) for start, end, _ in closed),
        average_duration((start, end) for start, end, kind in closed if kind == "governing-body"),
    )


def year_label(year):
    if year < 0:
        return f"{-year} BCE"
    return f"{year} CE"


def date_bounds(earliest, latest, window_start):
    if earliest is None or latest is None:
        return "Undated"
    if window_start is not None:
        earliest = max(earliest, window_start)
    return f"{year_label(earliest)} to {year_label(latest)}"


def render_summary(db):
    window_start = db.execute("""
        SELECT window_start_year FROM territory_coverage_current_window LIMIT 1
    """).fetchone()[0]
    country_regions = db.execute("""
        SELECT q.region, count(*),
               count(*) FILTER (WHERE c.direct_window_tenure_count > 0),
               count(*) FILTER (WHERE q.status = 'reviewed-through-source-limit')
        FROM territory_research_queue q
        JOIN territory_coverage_current_window c USING (territory_id)
        WHERE q.priority_group = 'country'
        GROUP BY q.region ORDER BY q.region
    """).fetchall()
    country_total = sum(total for _, total, _, _ in country_regions)
    country_with_records = sum(recorded for _, _, recorded, _ in country_regions)
    reviewed = sum(done for _, _, _, done in country_regions)
    area_total, area_with_records = db.execute("""
        SELECT count(*), count(*) FILTER (WHERE c.direct_window_tenure_count > 0)
        FROM territory_research_queue q
        JOIN territory_coverage_current_window c USING (territory_id)
        WHERE q.priority_group = 'other-area'
    """).fetchone()
    initial_review_counts = dict(db.execute("""
        SELECT priority_group, count(*)
        FROM territory_research_queue
        WHERE status IN ('partial', 'reviewed-through-source-limit')
        GROUP BY priority_group
    """))
    initial_countries = initial_review_counts.get("country", 0)
    initial_areas = initial_review_counts.get("other-area", 0)
    region_bounds = {
        region: date_bounds(earliest, latest, window_start)
        for region, earliest, latest in db.execute("""
            SELECT t.region, min(coalesce(a.start_min_year, a.end_min_year)),
                   max(coalesce(a.end_max_year, a.start_max_year))
            FROM authority_tenure_current_window a JOIN territory t ON t.id = a.territory_id
            WHERE a.authority_basis <> 'claim-to-authority'
            GROUP BY t.region
        """)
    }

    labels = (
        "Dated record bounds", "Authority tenures and claims", "Scopes with governing tenures",
        "Distinct authority holders", "Distinct collective governing bodies", "Ongoing governing tenures",
        "Claims to authority",
        "Cited source versions", "Average governing tenure", "Average collective governing tenure",
    )
    current = history_metrics(db, "authority_tenure_current_window", window_start)
    all_time = history_metrics(db, "authority_tenure")
    lines = [
        f"**{country_with_records} of {country_total} countries** and "
        f"**{area_with_records} of {area_total} other modern areas** have direct governing records "
        "in the current window. The coverage register records initial reviews for "
        f"**{initial_countries} countries** and **{initial_areas} other modern areas**. "
        f"**{reviewed} countries** have been reviewed through their documented source limits.",
        "",
        f"| Metric | From {window_start} onward | All published history |",
        "| --- | ---: | ---: |",
    ]
    lines.extend(f"| {label} | {in_window} | {total} |"
                 for label, in_window, total in zip(labels, current, all_time, strict=True))
    lines.extend((
        "",
        "| Region | Countries with direct governing records | Countries in the inventory | Dated records in the current window |",
        "| --- | ---: | ---: | ---: |",
    ))
    lines.extend(f"| {region} | {recorded} | {total} | {region_bounds.get(region, 'Undated')} |"
                 for region, total, recorded, _ in country_regions)
    lines.extend((
        "",
        "Date bounds are the earliest and latest dated tenure boundaries and can span gaps. "
        "Ongoing tenures have open ends. Direct coverage counts records assigned to the modern jurisdiction. "
        "Regional date bounds include linked historical polities. A governing body can have several tenures. "
        "The averages use completed governing tenures with two unambiguous day-level dates and retain "
        "the full elapsed duration of a tenure that crosses the cutoff.",
    ))
    return "\n".join(lines)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--database", type=Path, default=ROOT / "build" / "world-history.sqlite3")
    parser.add_argument("--check", action="store_true", help="fail if the README summary needs refreshing")
    args = parser.parse_args()
    readme = ROOT / "README.md"
    original = readme.read_text(encoding="utf-8")
    if original.count(START) != 1 or original.count(END) != 1 or original.index(START) >= original.index(END):
        parser.exit(1, "README coverage markers are missing or out of order.\n")
    with closing(sqlite3.connect(f"{args.database.resolve().as_uri()}?mode=ro", uri=True)) as db:
        summary = render_summary(db)
    updated = f"{original.split(START)[0]}{START}\n{summary}\n{END}{original.split(END)[1]}"
    if args.check and updated != original:
        parser.exit(1, "README coverage summary is stale. Run python3 scripts/update_readme_coverage.py.\n")
    if updated != original:
        readme.write_text(updated, encoding="utf-8")


if __name__ == "__main__":
    main()
