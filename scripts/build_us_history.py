"""Build and verify the U.S. presidential history SQLite database from checked-in CSVs."""

from __future__ import annotations

import argparse
import csv
import sqlite3
from contextlib import closing
from pathlib import Path
from tempfile import TemporaryDirectory

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "data" / "us-history"
TABLES = (
    "source",
    "election",
    "election_summary",
    "result_report",
    "result_row",
    "political_actor",
    "officeholding",
    "office_chronology",
    "elector_selection",
    "elector_candidate",
    "elector_vote_return",
    "founding_event",
    "presidential_succession",
    "policy_source_catalog",
    "policy_observation",
)


def records(path, columns):
    with path.open(encoding="utf-8", newline="") as file:
        rows = csv.reader(file)
        if next(rows) != columns:
            raise ValueError(f"Unexpected columns in {path.name}")
        for row_number, row in enumerate(rows, 2):
            if len(row) != len(columns):
                raise ValueError(f"{path.name}, line {row_number}: incorrect column count")
            yield tuple(value if value != "" else None for value in row)


def verify(db):
    def check(condition, message):
        if not condition:
            raise ValueError(message)

    check(db.execute("PRAGMA integrity_check").fetchall() == [("ok",)], "SQLite integrity check failed")
    check(not db.execute("PRAGMA foreign_key_check").fetchall(), "Missing referenced source, actor or report")
    years = [year for (year,) in db.execute(
        "SELECT DISTINCT cycle_year FROM result_report WHERE series = 'electoral-vote' AND scope = 'national' ORDER BY cycle_year"
    )]
    check(years == [1789, *range(1792, 2025, 4)], "Missing national Electoral College cycle")
    presidencies = [number for (number,) in db.execute(
        "SELECT presidency_number FROM officeholding ORDER BY presidency_number"
    )]
    check(presidencies == list(range(1, 48)), "Missing presidency")
    popular_years = [year for (year,) in db.execute(
        "SELECT DISTINCT cycle_year FROM result_report WHERE series = 'popular-vote' AND scope = 'national' ORDER BY cycle_year"
    )]
    check(popular_years == list(range(1824, 2025, 4)), "Missing national popular-vote cycle")
    national = db.execute(
        """SELECT cycle_year, rows_with_votes, published_total, published_minus_listed
           FROM popular_report_coverage WHERE scope = 'national' AND status = 'official' ORDER BY cycle_year"""
    ).fetchall()
    check(national == [
        (2000, 18, 105_396_641, 0), (2004, 19, 122_295_345, 0),
        (2008, 26, 131_313_820, 0), (2012, 30, 129_085_410, 0),
        (2016, 33, 136_669_276, 0), (2020, 38, 158_429_631, 0),
        (2024, 26, 155_238_302, 0),
    ], "FEC national result coverage or reconciliation failed")
    official_state = db.execute(
        """SELECT cycle_year, count(*) FROM popular_report_coverage
           WHERE scope = 'state' AND status = 'official' GROUP BY cycle_year ORDER BY cycle_year"""
    ).fetchall()
    check(official_state == [(year, 51) for year in range(2004, 2025, 4)], "FEC state report coverage changed")
    differences = db.execute(
        """SELECT cycle_year, reporting_unit, published_minus_listed FROM popular_report_coverage
           WHERE scope = 'state' AND status = 'official' AND published_minus_listed <> 0
           ORDER BY cycle_year, reporting_unit"""
    ).fetchall()
    check(differences == [(2020, "Texas", -460), (2020, "Utah", 1)], "Unexpected FEC state reconciliation difference")
    totals = db.execute(
        """SELECT source_label, votes FROM result_with_source
           WHERE cycle_year = 1824 AND series = 'contingent-vote' AND office = 'president'
           ORDER BY votes DESC"""
    ).fetchall()
    check(totals == [("John Quincy Adams", 13), ("Andrew Jackson", 7), ("William H. Crawford", 4)],
          "1824 House contingent result is missing or incorrect")
    check(db.execute(
        "SELECT min(substr(date_as_reported, 1, 4)), count(*) FROM elector_selection"
    ).fetchone() == ("1788", 447), "Early elector-selection coverage changed")
    check(db.execute("SELECT count(*) FROM presidential_succession").fetchone() == (9,),
          "Expected nine presidential successions by death or resignation")
    check(db.execute("SELECT min(event_date), count(*) FROM founding_event").fetchone() == ("1774-09-05", 5),
          "Founding timeline coverage changed")
    check(db.execute(
        "SELECT min(cycle_year), max(cycle_year), count(*) FROM policy_source_catalog"
    ).fetchone() == (1840, 2024, 106), "Party platform catalog coverage changed")


def build(output):
    output.parent.mkdir(parents=True, exist_ok=True)
    with TemporaryDirectory(dir=output.parent) as directory:
        temporary = Path(directory) / "history.sqlite3"
        with closing(sqlite3.connect(temporary)) as db, db:
            db.executescript((DATA / "schema.sql").read_text(encoding="utf-8"))
            for table in TABLES:
                columns = [row[1] for row in db.execute(f"PRAGMA table_info({table})")]
                parameters = ", ".join("?" for _ in columns)
                db.executemany(f"INSERT INTO {table} VALUES ({parameters})", records(DATA / f"{table}.csv", columns))
            verify(db)
        temporary.replace(output)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--output", type=Path, default=ROOT / "build" / "us-history.sqlite3")
    args = parser.parse_args()
    build(args.output)
    print(f"Built and verified {args.output}")


if __name__ == "__main__":
    main()
