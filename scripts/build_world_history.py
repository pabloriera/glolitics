"""Build the worldwide authority dataset, including the U.S. results, from checked-in data."""

from __future__ import annotations

import argparse
import csv
import sqlite3
from contextlib import closing
from pathlib import Path
from tempfile import TemporaryDirectory

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "data" / "world-history"
TABLES = (
    "source",
    "political_actor",
    "territory",
    "territory_priority",
    "territory_relation",
    "authority_tenure",
    "authority_evidence",
    "authority_attestation",
    "policy_observation",
    "authority_policy_link",
    "compass_policy_evidence",
    "coverage_review",
    "feature_review",
    "election",
    "election_summary",
    "result_report",
    "result_row",
    "officeholding",
    "office_chronology",
    "elector_selection",
    "elector_candidate",
    "elector_vote_return",
    "founding_event",
    "presidential_succession",
    "policy_source_catalog",
    "us_electoral_accession",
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


def verify_presidential_election_records(db, check):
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


def add_us_presidencies(db):
    db.execute("""
        INSERT INTO authority_tenure
        SELECT 'us-presidency-' || o.presidency_number, 'm49-840', o.actor_id,
               CASE WHEN e.cycle_year IS NULL THEN 'president' ELSE 'elected-president' END,
               'President of the United States', 'documented-officeholding', 'substantive',
               CASE
                   WHEN s.basis = 'death in office' THEN 'succession-after-death'
                   WHEN s.basis = 'resignation' THEN 'succession-after-resignation'
                   WHEN e.selection_method = 'House contingent election' THEN 'contingent-election'
                   WHEN e.cycle_year IS NOT NULL THEN 'presidential-election'
                   ELSE 'not-coded'
               END,
               CAST(substr(o.start_date, 1, 4) AS INTEGER), CAST(substr(o.start_date, 1, 4) AS INTEGER),
               o.start_date, 'recorded',
               CAST(substr(o.end_date, 1, 4) AS INTEGER), CAST(substr(o.end_date, 1, 4) AS INTEGER),
               o.end_date, o.end_status, NULL
        FROM officeholding o
        LEFT JOIN presidential_succession s ON s.incoming_presidency = o.presidency_number
        LEFT JOIN us_electoral_accession m ON m.presidency_number = o.presidency_number
        LEFT JOIN election e ON e.cycle_year = m.cycle_year
    """)
    db.execute("""
        INSERT INTO authority_evidence
        SELECT 'us-presidency-' || presidency_number, 'role-and-scope', source_id, locator
        FROM officeholding
        UNION ALL
        SELECT 'us-presidency-' || presidency_number, 'start', source_id, 'Inauguration Date'
        FROM officeholding
        UNION ALL
        SELECT 'us-presidency-' || presidency_number, 'end', source_id, 'Date Ended'
        FROM officeholding WHERE end_status <> 'ongoing'
        UNION ALL
        SELECT 'us-presidency-' || o.presidency_number, 'end', h.source_id, h.locator
        FROM officeholding o
        JOIN office_chronology h ON h.presidency_number = o.presidency_number
        WHERE o.end_status = 'ongoing' AND h.service_as_reported LIKE '%present%'
        UNION ALL
        SELECT 'us-presidency-' || incoming_presidency, 'accession', source_id, locator
        FROM presidential_succession
        UNION ALL
        SELECT 'us-presidency-' || m.presidency_number, 'accession', e.source_id, e.locator
        FROM us_electoral_accession m
        JOIN election e ON e.cycle_year = m.cycle_year
    """)


def verify(db):
    def check(condition, message):
        if not condition:
            raise ValueError(message)

    check(db.execute("PRAGMA integrity_check").fetchall() == [("ok",)], "SQLite integrity check failed")
    check(not db.execute("PRAGMA foreign_key_check").fetchall(), "A foreign key does not resolve")
    verify_presidential_election_records(db, check)
    check(db.execute("SELECT count(*) FROM territory WHERE m49 IS NOT NULL").fetchone() == (248,),
          "The current UN M49 inventory must contain 248 countries or areas")
    check(not db.execute("""
        SELECT id FROM territory WHERE m49 IS NOT NULL
        EXCEPT SELECT territory_id FROM territory_priority
    """).fetchall() and not db.execute("""
        SELECT p.territory_id FROM territory_priority p JOIN territory t ON t.id = p.territory_id
        WHERE t.m49 IS NULL
    """).fetchall(), "The research queue must cover the modern M49 inventory")
    check(db.execute("""
        SELECT territory_id FROM territory_research_queue ORDER BY research_priority LIMIT 5
    """).fetchall() == [("m49-643",), ("m49-124",), ("m49-840",), ("m49-156",), ("m49-076",)],
          "The largest country priorities changed")
    check(db.execute("SELECT count(*) FROM authority_tenure WHERE territory_id = 'm49-840'").fetchone() == (47,),
          "U.S. presidential terms are missing")
    check(db.execute("SELECT count(*) FROM election").fetchone() == (60,), "U.S. election history is missing")
    check(db.execute("""
        SELECT role_type, count(*) FROM authority_tenure WHERE territory_id = 'm49-840'
        GROUP BY role_type ORDER BY role_type
    """).fetchall() == [("elected-president", 38), ("president", 9)], "U.S. accession coverage changed")
    check(not db.execute("""
        SELECT m.presidency_number FROM us_electoral_accession m
        JOIN presidential_succession s ON s.incoming_presidency = m.presidency_number
    """).fetchall(), "A U.S. accession is classified as both electoral and a succession")
    check(not db.execute("""
        SELECT id
        FROM authority_tenure a
        WHERE NOT EXISTS (SELECT 1 FROM authority_evidence WHERE tenure_id = a.id AND field = 'role-and-scope')
           OR (a.start_certainty <> 'unknown' AND NOT EXISTS
               (SELECT 1 FROM authority_evidence WHERE tenure_id = a.id AND field = 'start'))
           OR (a.end_status <> 'unknown' AND NOT EXISTS
               (SELECT 1 FROM authority_evidence WHERE tenure_id = a.id AND field = 'end'))
           OR (a.accession <> 'not-coded' AND NOT EXISTS
               (SELECT 1 FROM authority_evidence WHERE tenure_id = a.id AND field = 'accession'))
    """).fetchall(), "An authority tenure is missing field evidence")
    check(not db.execute("""
        SELECT id FROM authority_tenure a
        WHERE NOT EXISTS (SELECT 1 FROM coverage_review WHERE territory_id = a.territory_id)
    """).fetchall(), "An authority tenure's territory lacks a coverage review")
    pairs = db.execute("""
        SELECT authority_holder, capacity FROM authority_with_source
        WHERE territory_id = 'hist-ancient-egypt' AND start_min_year <= -1470 AND end_max_year >= -1470
        ORDER BY authority_holder
    """).fetchall()
    check(pairs == [("Hatshepsut", "joint"), ("Thutmose III", "joint")], "BCE co-rule query failed")
    check(db.execute("""
        SELECT start_min_year, start_max_year, start_certainty, end_status FROM authority_tenure
        WHERE id = 'mali-musa'
    """).fetchone() == (1307, 1312, "alternative-years", "unknown"),
          "Mansa Musa's alternative dates were lost")
    check(db.execute("""
        SELECT accession FROM authority_tenure WHERE id = 'us-presidency-38'
    """).fetchone() == ("succession-after-resignation",), "Ford's non-electoral accession was lost")
    check(db.execute("""
        SELECT count(*) FROM authority_with_source
        WHERE territory_id = 'hist-england' AND capacity = 'joint'
          AND start_min_year <= 1690 AND end_max_year >= 1690
    """).fetchone() == (2,), "William and Mary's joint reign was lost")
    check(db.execute("""
        SELECT actor_id, territory_id, start_display, end_display
        FROM authority_tenure
        WHERE id IN ('de-chancellor-kohl-west', 'de-chancellor-kohl-reunified')
        ORDER BY id
    """).fetchall() == [
        ("world-de-kohl", "m49-276", "3 October 1990", "1998"),
        ("world-de-kohl", "hist-west-germany", "1 October 1982", "3 October 1990"),
    ], "Kohl's continuation across reunification was lost")
    check(db.execute("""
        SELECT authority_basis, start_display, end_display FROM authority_tenure WHERE id = 'mm-sac'
    """).fetchone() == ("effective-control", "February 2021", "31 July 2025"),
          "The State Administration Council interval was lost")
    check(db.execute("""
        SELECT authority_basis, capacity FROM authority_tenure WHERE id = 'mm-nug'
    """).fetchone() == ("claim-to-authority", "claimant"), "The NUG's separate authority claim was lost")
    check(db.execute("""
        SELECT id, authority_basis, start_display, end_display
        FROM authority_tenure
        WHERE id IN ('mm-min-acting-presidency', 'mm-myint-swe-2021')
        ORDER BY id
    """).fetchall() == [
        ("mm-min-acting-presidency", "effective-control", "22 July 2024", None),
        ("mm-myint-swe-2021", "documented-officeholding", "1 February 2021", "7 August 2025"),
    ], "Myanmar's acting duties and reported title were conflated")
    check(db.execute("""
        SELECT a.start_display, s.url
        FROM authority_tenure a
        JOIN authority_evidence e ON e.tenure_id = a.id AND e.field = 'accession'
        JOIN source s ON s.id = e.source_id
        WHERE a.id = 'mm-min-presidency'
    """).fetchone() == (
        "10 April 2026",
        "https://www.aljazeera.com/news/2026/4/3/myanmars-coup-leader-elected-president-by-pro-military-parliament",
    ), "Myanmar's presidential selection and inauguration evidence were conflated")
    check(db.execute("""
        SELECT a.start_display, a.end_display, a.capacity
        FROM authority_tenure a WHERE a.id = 'br-junta-1969'
    """).fetchone() == ("31 Aug 1969", "30 Oct 1969", "joint"),
          "Brazil's 1969 joint military authority was lost")
    check(db.execute("""
        SELECT tenure_id, authority_holder, topic, statement_date, relationship
        FROM authority_policy_with_source WHERE observation_id = 'br-lei-aurea-1888'
    """).fetchone() == (
        "br-regent-isabel-3", "Isabel", "abolition-of-slavery", "1888-05-13", "sanctioned-in-role",
    ), "The abolition law is missing its connection to Isabel's regency")
    check(db.execute("""
        SELECT start_min_year, start_certainty, end_max_year
        FROM authority_tenure WHERE id = 'br-palmares-ganga-zumba'
    """).fetchone() == (None, "unknown", 1678), "Palmares' uncertain chronology was lost")
    check(db.execute("""
        SELECT a.actor_id, a.territory_id, a.start_display, a.end_display
        FROM authority_tenure a
        WHERE a.id IN ('sa-arch-republic-frederik-willem-de-klerk-20-sep-1989', 'sa-de-klerk-transitional')
        ORDER BY a.start_min_year
    """).fetchall() == [
        ("world-sa-frederik-willem-de-klerk", "hist-south-africa-pre-1994", "20 Sep 1989", "27 Apr 1994"),
        ("world-sa-frederik-willem-de-klerk", "m49-710", "27 Apr 1994", "10 May 1994"),
    ], "South Africa's constitutional transition or continuation in office was lost")
    check(db.execute("""
        SELECT count(*) FROM territory_relation
        WHERE related_id = 'm49-710' AND event_year = 1994 AND relation_type = 'territorial-accession'
          AND territory_id IN ('hist-bophuthatswana', 'hist-ciskei', 'hist-transkei', 'hist-venda')
    """).fetchone() == (4,), "South Africa's 1994 territorial links are incomplete")
    check(db.execute("""
        SELECT authority_basis, capacity, start_display, end_display
        FROM authority_tenure WHERE id = 'sa-zar-schalk-burger'
    """).fetchone() == ("effective-control", "acting", "10 Sep 1900", "31 May 1902"),
          "The South African Republic's wartime delegation was lost")
    check(db.execute("""
        SELECT authority_holder, topic, statement_date, relationship
        FROM authority_policy_with_source WHERE observation_id = 'sa-interim-constitutional-assent-1994'
    """).fetchone() == ("Frederik Willem de Klerk", "constitutional-reform", "1994-01-25", "assented-in-role"),
          "The interim constitution is missing its connection to the date and office of assent")
    check(db.execute("""
        SELECT actor_id, territory_id, start_display, end_display
        FROM authority_tenure WHERE id IN ('nz-ministry-joseph-ward-1-colony', 'nz-ministry-joseph-ward-1')
        ORDER BY start_min_year
    """).fetchall() == [
        ("world-nz-joseph-ward", "hist-colony-new-zealand", "6 Aug 1906", "25 Sep 1907"),
        ("world-nz-joseph-ward", "m49-554", "26 Sep 1907", "12 Mar 1912"),
    ], "Ward's first ministry must keep one identity across the Dominion transition")
    check(db.execute("""
        SELECT start_min_year, start_max_year, start_certainty, capacity
        FROM authority_tenure WHERE id = 'kingitanga-te-wherowhero-tawhiao-acting'
    """).fetchone() == (1903, 1910, "approximate", "acting"),
          "Kīngitanga temporary authority lost its uncertainty or capacity")
    check(db.execute("""
        SELECT authority_basis, capacity, start_display, end_display
        FROM authority_tenure WHERE id IN ('ws-fiame-naomi-pm', 'ws-tuilaepa-caretaker-claim')
        ORDER BY id
    """).fetchall() == [
        ("documented-officeholding", "substantive", "24 May 2021", "16 Sep 2025"),
        ("claim-to-authority", "claimant", "24 May 2021", "25 Jul 2021"),
    ], "Samoa's 2021 effective accession and competing caretaker claim must remain distinct")
    check(db.execute("""
        SELECT authority_holder, territory_id, statement_date, relationship
        FROM authority_policy_with_source WHERE observation_id = 'nz-waitangi-first-signing'
    """).fetchone() == ("William Hobson", "hist-nz-nsw-dependency", "1840-02-06", "accepted-signatures-in-role"),
          "The Waitangi signing is missing its connection to Hobson's role")
    check(db.execute("""
        SELECT start_min_year, start_max_year, start_certainty, end_min_year, end_max_year, end_status
        FROM authority_tenure WHERE id = 'in-maurya-ashoka'
    """).fetchone() == (-273, -265, "alternative-years", -238, -232, "alternative-years"),
          "Ashoka's alternative chronologies or BCE bounds were lost")
    check(db.execute("""
        SELECT actor_id, territory_id, start_display, end_display
        FROM authority_tenure WHERE id IN ('in-pm-nehru-dominion', 'in-pm-jawaharlal-nehru-1950')
        ORDER BY start_min_year
    """).fetchall() == [
        ("world-in-jawaharlal-nehru", "hist-dominion-india", "15 Aug 1947", "25 Jan 1950"),
        ("world-in-jawaharlal-nehru", "m49-356", "26 Jan 1950", "27 May 1964"),
    ], "Nehru's continuity in office across the republican transition was lost")
    check(db.execute("""
        SELECT authority_basis, role_label, start_display, end_display
        FROM authority_tenure WHERE id IN ('lk-pm-mahinda-2018', 'lk-wickremesinghe-2018-claim')
        ORDER BY authority_basis
    """).fetchall() == [
        ("claim-to-authority", "Prime Minister (claimed continuation)", "26 Oct 2018", "16 Dec 2018"),
        ("documented-officeholding", "Prime Minister (disputed appointment)", "26 Oct 2018", "15 Dec 2018"),
    ], "Sri Lanka's 2018 appointment and competing claim must remain separately queryable")
    check(db.execute("""
        SELECT capacity, accession, start_display, end_display
        FROM authority_tenure
        WHERE id IN ('lk-wickremesinghe-july-2022-delegation',
                     'lk-arch-pres-ranil-wickremesinghe-15-jul-2022',
                     'lk-arch-pres-ranil-wickremesinghe-21-jul-2022')
        ORDER BY id LIKE '%delegation' DESC, id
    """).fetchall() == [
        ("acting", "delegation-of-duties", "13 Jul 2022", "15 Jul 2022"),
        ("acting", "not-coded", "15 Jul 2022", "21 Jul 2022"),
        ("substantive", "parliamentary-election", "21 Jul 2022", "23 Sep 2024"),
    ], "Delegation, acting service in the vacancy, and parliamentary accession must remain distinct")
    check(db.execute("""
        SELECT authority_holder, statement_date, relationship
        FROM authority_policy_with_source WHERE observation_id = 'in-sikkim-accession-1975'
    """).fetchone() == ("Fakhruddin Ali Ahmed", "1975-05-16", "assented-in-role"),
          "The Sikkim accession amendment is missing its connection to the recorded assent")
    check(db.execute("""
        SELECT capacity, accession, role_label FROM authority_tenure
        WHERE id = 'ru-president-vladimir-putin-31-dec-1999'
    """).fetchone() == ("acting", "succession-after-resignation", "Acting President of the Russian Federation"),
          "Russia's 1999 acting succession was conflated with elected office")
    check(db.execute("""
        SELECT territory_id, actor_id, capacity, start_display
        FROM authority_tenure WHERE id IN ('ru-tsar-peter-joint', 'ru-imperial-peter-i')
        ORDER BY start_min_year
    """).fetchall() == [
        ("hist-russian-tsardom", "world-ru-peter-i", "joint", "23 May/2 Jun 1682"),
        ("hist-russian-empire", "world-ru-peter-i", "substantive", "22 Oct/2 Nov 1721"),
    ], "Peter's joint rule or imperial transition was lost")
    check(db.execute("""
        SELECT territory_id FROM authority_with_source
        WHERE actor_id = 'world-ru-alexei-rykov' AND capacity = 'substantive'
        ORDER BY territory_id
    """).fetchall() == [("hist-russian-sfsr",), ("hist-soviet-union",)],
          "Union and Russian republican government were conflated")
    check(db.execute("""
        SELECT authority_holder, topic, statement_date, relationship
        FROM authority_policy_with_source WHERE observation_id = 'ru-emancipation-manifesto-1861'
    """).fetchone() == ("Alexander II", "abolition-of-serfdom", "1861-03-03", "signed-in-role"),
          "The emancipation legislation is missing its link to Alexander II's imperial tenure")
    check(db.execute("""
        SELECT territory_id, start_display, end_display FROM authority_with_source
        WHERE actor_id = 'world-ca-charles-stanley-monck' ORDER BY start_min_year
    """).fetchall() == [
        ("hist-province-canada", "28 Nov 1861", "30 Jun 1867"),
        ("m49-124", "1 Jul 1867", "2 Feb 1869"),
    ], "Monck's transition from colonial to federal service was lost")
    check(db.execute("""
        SELECT start_display, end_display FROM authority_tenure
        WHERE id IN ('ca-prime-minister-ministry-9', 'ca-prime-minister-ministry-10') ORDER BY start_min_year
    """).fetchall() == [("10 Oct 1911", "16 Dec 1917"), ("17 Dec 1917", "9 Jul 1920")],
          "Borden's two federal ministries were conflated")
    check(db.execute("""
        SELECT role_type, start_display, end_display FROM authority_tenure
        WHERE id = 'ca-newfoundland-commission'
    """).fetchone() == ("collective-authority", "16 Feb 1934", "31 Mar 1949"),
          "Newfoundland's appointed Commission of Government was lost")
    check(db.execute("""
        SELECT start_certainty, end_status, role_type FROM authority_tenure
        WHERE id = 'ca-haudenosaunee-grand-council'
    """).fetchone() == ("unknown", "ongoing", "collective-authority"),
          "The Haudenosaunee Grand Council must preserve its undated origin and continuing scope")
    check(db.execute("""
        SELECT authority_holder, statement_date, relationship FROM authority_policy_with_source
        WHERE observation_id = 'ca-constitution-proclaimed-1982'
    """).fetchone() == ("Elizabeth II", "1982-04-17", "proclaimed-in-role"),
          "The Canadian constitutional proclamation lost its link to the sovereign")
    check(db.execute("""
        SELECT role_type, start_display FROM authority_tenure
        WHERE actor_id = 'world-cn-xi-jinping' ORDER BY start_min_year
    """).fetchall() == [
        ("party-leadership-role", "15 Nov 2012"), ("president", "14 Mar 2013"),
    ], "China's party and state offices were conflated")
    check(db.execute("""
        SELECT end_min_year, end_max_year, end_status FROM authority_tenure
        WHERE id = 'cn-shang-di-xin'
    """).fetchone() == (-1112, -1046, "alternative-years"),
          "The alternative Shang chronologies were lost")
    check(db.execute("""
        SELECT DISTINCT territory_id FROM authority_with_source
        WHERE territory_id IN ('hist-cao-wei', 'hist-shu-han', 'hist-eastern-wu')
          AND start_min_year <= 230 AND end_max_year >= 230
        ORDER BY territory_id
    """).fetchall() == [("hist-cao-wei",), ("hist-eastern-wu",), ("hist-shu-han",)],
          "Concurrent Three Kingdoms authorities were lost")
    check(db.execute("""
        SELECT territory_id, authority_holder, statement_date, relationship
        FROM authority_policy_with_source WHERE observation_id = 'cn-qing-abdication-1912'
    """).fetchone() == ("hist-qing", "Puyi", "1912-02-12", "abdication-of-incumbent"),
          "The Qing abdication lost its link to the incumbent's tenure")
    check(db.execute("""
        SELECT c.territory_id FROM territory_coverage_current_window c
        WHERE c.window_start_year = 1526 AND c.direct_tenure_count > 0
          AND ((c.territory_id = 'hist-shang' AND c.direct_window_tenure_count = 0)
               OR (c.territory_id = 'hist-ming'
                   AND c.direct_window_tenure_count < c.direct_tenure_count
                   AND c.direct_window_tenure_count > (
                       SELECT count(*) FROM authority_tenure a
                       WHERE a.territory_id = c.territory_id AND a.start_min_year >= c.window_start_year
                         AND a.authority_basis <> 'claim-to-authority'
                   )))
        ORDER BY c.territory_id
    """).fetchall() == [("hist-ming",), ("hist-shang",)],
          "The current coverage window missed a crossing tenure or counted supplemental history")
    check(db.execute("""
        SELECT DISTINCT territory_id, authority_holder, authority_basis
        FROM authority_with_source
        WHERE territory_id IN ('hist-au-victoria-colony', 'hist-au-wurundjeri')
          AND start_min_year <= 1880 AND end_max_year >= 1880
          AND actor_id IN ('world-au-george-augustus-constantine-phipps', 'world-au-william-barak')
        ORDER BY territory_id
    """).fetchall() == [
        ("hist-au-victoria-colony", "George Augustus Constantine Phipps", "documented-officeholding"),
        ("hist-au-wurundjeri", "William Barak", "effective-control"),
    ], "Victoria's colonial governor and Wurundjeri authority must retain distinct scopes")
    check(db.execute("""
        SELECT count(*) FROM territory_relation
        WHERE related_id = 'm49-036' AND event_year = 1901 AND relation_type = 'union-successor'
    """).fetchone() == (6,), "Australia's six Federation links are incomplete")
    check(db.execute("""
        SELECT authority_holder, statement_date, relationship FROM authority_policy_with_source
        WHERE observation_id = 'au-australia-act-proclamation-1986'
    """).fetchone() == ("Elizabeth II", "1986-03-02", "proclaimed-in-role"),
          "The Australia Act proclamation lost its link to the sovereign's tenure")
    check(db.execute("""
        SELECT DISTINCT territory_id, authority_holder
        FROM authority_with_source
        WHERE territory_id IN ('hist-ar-confederacion-argentina-1852', 'hist-ar-estado-de-buenos-aires',
                               'hist-ar-ranquel-pampas', 'hist-ar-salinas-grandes-confederation')
          AND tenure_id IN ('ar-federal-justo-jose-de-urquiza-5-mar-1854', 'ar-ba-state-valentin-alsina-5-may-1857',
                            'ar-ranquel-mariano-rosas', 'ar-salinas-calfucura')
          AND start_min_year <= 1858 AND end_max_year >= 1858
        ORDER BY territory_id
    """).fetchall() == [
        ("hist-ar-confederacion-argentina-1852", "Justo José de Urquiza"),
        ("hist-ar-estado-de-buenos-aires", "Valentín Alsina"),
        ("hist-ar-ranquel-pampas", "Mariano Rosas"),
        ("hist-ar-salinas-grandes-confederation", "Juan Calfucurá"),
    ], "Concurrent Argentine, Buenos Aires, and Indigenous authorities were lost")
    check(db.execute("""
        SELECT id, start_display, end_display, capacity, accession
        FROM authority_tenure
        WHERE id IN ('ar-national-eduardo-camano-30-dec-2001', 'ar-national-eduardo-duhalde-2-jan-2002')
        ORDER BY id
    """).fetchall() == [
        ("ar-national-eduardo-camano-30-dec-2001", "30 Dec 2001", "1 Jan 2002", "acting", "not-coded"),
        ("ar-national-eduardo-duhalde-2-jan-2002", "2 Jan 2002", "25 May 2003", "substantive",
         "parliamentary-election"),
    ], "Argentina's interim exercise and legislative selection were conflated")
    check(db.execute("""
        SELECT authority_holder, statement_date, relationship FROM authority_policy_with_source
        WHERE observation_id = 'ar-1853-constitution-promulgation'
    """).fetchone() == ("Justo José de Urquiza", "1853-05-25", "promulgated-in-role"),
          "The 1853 Constitution's promulgation lost its link to the provisional director")
    check(db.execute("""
        SELECT id, authority_basis, capacity FROM authority_tenure
        WHERE id IN ('ar-flk-argentine-constitutional-claim', 'ar-flk-colin-martin-reynolds-2025')
        ORDER BY id
    """).fetchall() == [
        ("ar-flk-argentine-constitutional-claim", "claim-to-authority", "claimant"),
        ("ar-flk-colin-martin-reynolds-2025", "documented-officeholding", "substantive"),
    ], "The Falkland Islands (Malvinas) claim and administration were conflated")
    check(db.execute("""
        SELECT end_min_year, end_max_year, end_status FROM authority_tenure
        WHERE id = 'kz-khan-tauke-khan'
    """).fetchone() == (1715, 1718, "alternative-years"), "Tauke's alternative end dates were lost")
    check(db.execute("""
        SELECT role_type, accession, start_display, end_display
        FROM authority_tenure
        WHERE id IN ('kz-rep-tokayev-succession-2019', 'kz-rep-tokayev-election-2019',
                     'kz-rep-tokayev-election-2022')
        ORDER BY start_min_year, id DESC
    """).fetchall() == [
        ("president", "succession-after-resignation", "20 Mar 2019", "12 Jun 2019"),
        ("elected-president", "presidential-election", "12 Jun 2019", "26 Nov 2022"),
        ("elected-president", "presidential-election", "26 Nov 2022", None),
    ], "Tokayev's succession and separate elected terms were conflated")
    check(db.execute("""
        SELECT territory_id, authority_holder, statement_date, relationship
        FROM authority_policy_with_source
        WHERE observation_id = 'kz-independence-law-1991'
    """).fetchone() == ("m49-398", "Nursultan Nazarbayev", "1991-12-16", "signed-in-role"),
          "Kazakhstan's independence law lost its link to the signing president")
    check(db.execute("""
        SELECT DISTINCT territory_id, authority_holder, start_display, end_display
        FROM authority_with_source
        WHERE tenure_id IN ('dz-fouchet-high-commissioner-1962', 'dz-fares-evian-1962',
                            'dz-gpra-benyoucef-benkhedda')
        ORDER BY territory_id
    """).fetchall() == [
        ("hist-dz-evian-provisional-executive", "Abderrahmane Farès", "7 Apr 1962", "3 Jul 1962"),
        ("hist-dz-french-algeria", "Christian Fouchet", "19 Mar 1962", "3 Jul 1962"),
        ("hist-dz-gpra", "Benyoucef Benkhedda", "29 Aug 1961", "27 Sep 1962"),
    ], "Algeria's concurrent authorities during the 1962 transition were lost")
    check(db.execute("""
        SELECT start_min_year, start_max_year, start_certainty, end_min_year, end_max_year, end_status
        FROM authority_tenure WHERE id = 'dz-ahaggar-moussa-ag-amastane'
    """).fetchone() == (1904, 1905, "alternative-years", 1920, 1921, "alternative-years"),
          "The alternative Ahaggar dates were lost")
    check(db.execute("""
        SELECT tenure_id, authority_holder, statement_date, relationship
        FROM authority_policy_with_source WHERE observation_id = 'dz-constitution-1963'
    """).fetchone() == ("dz-ben-bella-government", "Ahmed Ben Bella", "1963-09-10", "promulgated-in-role"),
          "The 1963 constitution lost its link to Ben Bella's head-of-government tenure")
    check(db.execute("""
        SELECT DISTINCT tenure_id, territory_id, authority_basis, capacity
        FROM authority_with_source
        WHERE tenure_id IN ('cd-commissioners', 'cd-gizenga-stanleyville-head',
                            'cd-kalonji-mulopwe', 'cd-katanga-acting-kibwe')
        ORDER BY tenure_id
    """).fetchall() == [
        ("cd-commissioners", "m49-180", "effective-control", "substantive"),
        ("cd-gizenga-stanleyville-head", "hist-cd-free-republic", "claim-to-authority", "claimant"),
        ("cd-kalonji-mulopwe", "hist-cd-south-kasai", "documented-officeholding", "substantive"),
        ("cd-katanga-acting-kibwe", "hist-cd-katanga-secession", "documented-officeholding", "acting"),
    ], "The Congo Crisis records lost distinct scopes or bases of authority")
    check(db.execute("""
        SELECT start_min_year, start_max_year, end_min_year, end_max_year, end_status
        FROM authority_tenure_current_window WHERE id = 'cd-kongo-afonso-i'
    """).fetchone() == (1506, 1509, 1542, 1543, "alternative-years"),
          "Afonso I's reign lost its original start or alternative end years")
    check(db.execute("""
        SELECT tenure_id, authority_holder, statement_date, relationship
        FROM authority_policy_with_source WHERE observation_id = 'cd-constitution-2006'
    """).fetchone() == ("cd-kabila-transition", "Joseph Kabila", "2006-02-18", "promulgated-in-role"),
          "The 2006 constitution lost its link to Kabila's presidential tenure")
    check(db.execute("""
        SELECT DISTINCT tenure_id, territory_id, authority_basis, capacity
        FROM authority_with_source
        WHERE tenure_id IN ('sa-fahreddin-medina', 'sa-king-hejaz-hussein',
                            'sa-sharif-ali-haidar', 'sa-sharif-hasan-joint')
        ORDER BY tenure_id
    """).fetchall() == [
        ("sa-fahreddin-medina", "hist-sa-ottoman-hejaz", "effective-control", "substantive"),
        ("sa-king-hejaz-hussein", "hist-sa-kingdom-of-hejaz", "documented-officeholding", "substantive"),
        ("sa-sharif-ali-haidar", "hist-sa-meccan-sharifate", "claim-to-authority", "claimant"),
        ("sa-sharif-hasan-joint", "hist-sa-meccan-sharifate", "documented-officeholding", "joint"),
    ], "The Hejaz records lost distinct jurisdictions, joint tenure or competing claims")
    check(db.execute("""
        SELECT start_display, end_display
        FROM authority_tenure_current_window WHERE id = 'sa-sharif-abu-numayy-ii'
    """).fetchone() == ("Sep 1525", "Feb 1583"), "Abu Numayy II's tenure lost its original bounds")
    check(db.execute("""
        SELECT role_type, start_display, end_display FROM authority_tenure
        WHERE id IN ('sa-king-ibn-saud', 'sa-king-salman', 'sa-pm-mohammed') ORDER BY id
    """).fetchall() == [
        ("king", "22 or 23 Sep 1932", "9 Nov 1953"),
        ("king", "23 Jan 2015", None),
        ("head-of-government", "27 Sep 2022", None),
    ], "Saudi records lost the unification date alternatives or concurrent current offices")
    check(db.execute("""
        SELECT tenure_id, topic, statement_date, relationship
        FROM authority_policy_with_source WHERE observation_id = 'sa-treaty-of-jeddah'
    """).fetchone() == ("sa-faisal-dual-viceroy", "diplomatic-recognition", "1927-05-20", "signed-in-role"),
          "The Treaty of Jeddah lost Faisal's viceroyal role or signature date")
    check(db.execute("""
        SELECT DISTINCT tenure_id, territory_id, authority_basis
        FROM authority_with_source
        WHERE tenure_id IN ('mx-republic-benito-juarez-15-jun-1861',
                            'mx-second-imperial-emperor-maximiliano-de-habsburgo-29-may-1864',
                            'mx-carranza-constitutionalist-venustiano-carranza-20-aug-1914',
                            'mx-convention-roque-gonzalez-garza-16-jan-1915')
        ORDER BY tenure_id
    """).fetchall() == [
        ("mx-carranza-constitutionalist-venustiano-carranza-20-aug-1914", "hist-mx-constitutionalist-executive",
         "documented-officeholding"),
        ("mx-convention-roque-gonzalez-garza-16-jan-1915", "hist-mx-aguascalientes-convention", "effective-control"),
        ("mx-republic-benito-juarez-15-jun-1861", "m49-484", "documented-officeholding"),
        ("mx-second-imperial-emperor-maximiliano-de-habsburgo-29-may-1864", "hist-mx-second-mexican-empire",
         "documented-officeholding"),
    ], "Mexico's simultaneous republican, imperial or revolutionary offices lost their separate scopes")
    check(db.execute("""
        SELECT start_min_year, end_max_year FROM authority_tenure_current_window
        WHERE id = 'mx-purepecha-tangaxoan'
    """).fetchone() == (1521, 1529), "The Purépecha reign crossing 1526 lost its source chronology")
    check(db.execute("""
        SELECT tenure_id, statement_date, relationship
        FROM authority_policy_with_source WHERE observation_id = 'mx-1917-constitution'
    """).fetchone() == ("mx-carranza-constitutionalist-venustiano-carranza-20-aug-1914",
                        "1917-02-05", "promulgated-in-role"),
          "The 1917 constitution lost its link to Carranza's pre-constitutional office")
    check(db.execute("""
        SELECT DISTINCT tenure_id, territory_id, capacity
        FROM authority_with_source
        WHERE tenure_id IN ('id-pdri-chair', 'id-pres-assaat-constituent', 'id-pres-sukarno-federal')
        ORDER BY tenure_id
    """).fetchall() == [
        ("id-pdri-chair", "hist-id-pdri", "acting"),
        ("id-pres-assaat-constituent", "hist-id-republic-1945", "acting"),
        ("id-pres-sukarno-federal", "hist-id-republik-indonesia-serikat", "substantive"),
    ], "Indonesia's emergency, constituent republic and federal offices lost their separate scopes")
    check(db.execute("""
        SELECT id, authority_basis, start_min_year, end_max_year
        FROM authority_tenure_current_window
        WHERE id IN ('id-demak-trenggana', 'id-rms-soumokil', 'id-rms-soumokil-claim')
        ORDER BY id
    """).fetchall() == [
        ("id-demak-trenggana", "documented-officeholding", 1521, 1546),
        ("id-rms-soumokil", "effective-control", 1950, 1952),
        ("id-rms-soumokil-claim", "claim-to-authority", 1952, 1963),
    ], "Indonesia lost the Demak tenure crossing 1526 or the distinction between South Moluccan control and claim")
    check(db.execute("""
        SELECT tenure_id, statement_date, relationship
        FROM authority_policy_with_source WHERE observation_id = 'id-unitary-constitution-1950'
    """).fetchone() == ("id-pres-sukarno-federal", "1950-08-15", "signed-in-role"),
          "Indonesia's unitary constitution lost its link to Sukarno's federal presidency")
    check(db.execute("""
        SELECT DISTINCT tenure_id, territory_id, authority_basis
        FROM authority_with_source
        WHERE tenure_id IN ('sd-council-burhan-second', 'sd-tasis-dagalo-claim',
                            'sd-tasis-dagalo-nyala', 'sd-halaib-egypt-control', 'sd-halaib-sudan-claim')
        ORDER BY tenure_id
    """).fetchall() == [
        ("sd-council-burhan-second", "m49-729", "documented-officeholding"),
        ("sd-halaib-egypt-control", "hist-sd-halaib", "effective-control"),
        ("sd-halaib-sudan-claim", "hist-sd-halaib", "claim-to-authority"),
        ("sd-tasis-dagalo-claim", "hist-sd-tasis-claim", "claim-to-authority"),
        ("sd-tasis-dagalo-nyala", "hist-sd-tasis-nyala", "effective-control"),
    ], "Sudan's overlapping authority records lost their scope or basis")
    check(db.execute("""
        SELECT before.territory_id, after.territory_id, before.end_display
        FROM authority_tenure AS before
        JOIN authority_tenure AS after ON after.actor_id = before.actor_id
                                      AND after.start_display = before.end_display
        WHERE before.id = 'sd-bashir-united-republic' AND after.id = 'sd-bashir-after-partition'
    """).fetchone() == ("hist-sd-republic-1956-2011", "m49-729", "9 Jul 2011"),
          "Sudan's 2011 partition lost its boundary within Bashir's presidency")
    check(db.execute("""
        SELECT tenure_id, statement_date, relationship
        FROM authority_policy_with_source
        WHERE observation_id IN ('sd-juba-peace-2020', 'sd-juba-peace-witness-2020')
        ORDER BY observation_id
    """).fetchall() == [
        ("sd-council-2019-hemti", "2020-10-03", "signed-in-role"),
        ("sd-council-burhan-first", "2020-10-03", "witnessed-in-role"),
    ], "The Juba agreement lost the distinction between Sudan's signatory and witness")
    check(db.execute("""
        SELECT DISTINCT tenure_id, territory_id, authority_basis
        FROM authority_with_source
        WHERE tenure_id IN ('ly-jamahiriya-effective-guide', 'ly-ntc-benghazi-jalil',
                            'ly-qaddafi-loyalist-claim', 'ly-sirte-islamic-state')
        ORDER BY tenure_id
    """).fetchall() == [
        ("ly-jamahiriya-effective-guide", "m49-434", "effective-control"),
        ("ly-ntc-benghazi-jalil", "hist-ly-benghazi-ntc", "effective-control"),
        ("ly-qaddafi-loyalist-claim", "hist-ly-jamahiriya-remnant", "claim-to-authority"),
        ("ly-sirte-islamic-state", "hist-ly-sirte-islamic-state", "effective-control"),
    ], "Libya's authority records lost the distinction between national, local and claimant roles")
    check(db.execute("""
        SELECT id, start_display, end_display, accession
        FROM authority_tenure WHERE id IN ('ly-eastern-hor-abdulnabi', 'ly-eastern-hor-saleh')
        ORDER BY id
    """).fetchall() == [
        ("ly-eastern-hor-abdulnabi", "6 Oct 2026", None, "parliamentary-election"),
        ("ly-eastern-hor-saleh", "5 Aug 2014", "6 Oct 2026", "not-coded"),
    ], "Libya's 2026 parliamentary succession lost its documented date")
    check(db.execute("""
        SELECT tenure_id, kind, statement_date, relationship
        FROM authority_policy_with_source
        WHERE observation_id IN ('ly-federal-amendment-1963', 'ly-hor-cash-proposal-2026')
        ORDER BY observation_id
    """).fetchall() == [
        ("ly-king-idris-federal", "enacted-policy", "1963-04-25", "promulgated-in-role"),
        ("ly-eastern-hor-abdulnabi", "policy-proposal", "2026-11-04", "proposed-in-role"),
    ], "Libya's constitutional act and policy proposal lost their distinct evidence")
    check(db.execute("""
        SELECT DISTINCT tenure_id, territory_id, authority_basis
        FROM authority_with_source
        WHERE tenure_id IN ('ir-tahmasp-ii-in-opposition', 'ir-hotak-shah-ashraf-hotak-26-apr-1725',
                            'ir-zand-ismail-iii', 'ir-zand-karim')
        ORDER BY tenure_id
    """).fetchall() == [
        ("ir-hotak-shah-ashraf-hotak-26-apr-1725", "hist-ir-hotak-isfahan", "documented-officeholding"),
        ("ir-tahmasp-ii-in-opposition", "hist-ir-safavid-restoration", "claim-to-authority"),
        ("ir-zand-ismail-iii", "hist-ir-zand-iran", "documented-officeholding"),
        ("ir-zand-karim", "hist-ir-zand-iran", "effective-control"),
    ], "Iran's concurrent dynastic claims and different bases of authority were conflated")
    check(db.execute("""
        SELECT id, capacity, start_display, end_display
        FROM authority_tenure
        WHERE id IN ('ir-supreme-ali-khamenei', 'ir-interim-leadership-council-2026',
                     'ir-supreme-mojtaba-khamenei')
        ORDER BY start_min_year, start_display
    """).fetchall() == [
        ("ir-supreme-ali-khamenei", "substantive", "4 Jun 1989", "28 Feb 2026"),
        ("ir-interim-leadership-council-2026", "acting", "1 Mar 2026", "8 Mar 2026"),
        ("ir-supreme-mojtaba-khamenei", "substantive", "8 Mar 2026", None),
    ], "Iran's 2026 leadership succession lost its interim council or its office dates")
    check(db.execute("""
        SELECT presidency.actor_id, council.actor_id
        FROM authority_tenure AS presidency JOIN authority_tenure AS council
             ON council.actor_id = presidency.actor_id
        WHERE presidency.id = 'ir-president-pezeshkian'
          AND council.id = 'ir-interim-leadership-2026-pezeshkian' AND council.capacity = 'joint'
          AND presidency.end_status = 'ongoing'
    """).fetchone() == ("world-ir-masoud-pezeshkian", "world-ir-masoud-pezeshkian"),
          "Pezeshkian's continuing presidency and interim council membership must coexist")
    check(db.execute("""
        SELECT tenure_id, statement_date, relationship
        FROM authority_policy_with_source WHERE observation_id = 'ir-oil-implementation-1951'
    """).fetchone() == ("ir-pahlavi-mohammad-reza", "1951-05-01", "assented-in-role"),
          "Iran's 1951 oil implementation law lost the date or authority responsible for royal assent")
    check(db.execute("""
        SELECT id, territory_id, authority_basis, start_display, end_display
        FROM authority_tenure
        WHERE id IN ('mn-bogd-khan-bogd-khan-15-feb-1921', 'mn-ungern-military',
                     'mn-altanbulag-provisional')
        ORDER BY id
    """).fetchall() == [
        ("mn-altanbulag-provisional", "hist-mn-altanbulag-government", "documented-officeholding",
         "13 Mar 1921", "10 Jul 1921"),
        ("mn-bogd-khan-bogd-khan-15-feb-1921", "hist-mn-bogd-state", "documented-officeholding",
         "15 Feb 1921", "20 May 1924"),
        ("mn-ungern-military", "hist-mn-ungern-administration", "effective-control",
         "4 Feb 1921", "6 Jul 1921"),
    ], "Mongolia's concurrent governments and military authority in 1921 need distinct scopes")
    check(db.execute("""
        SELECT id, role_type, capacity, accession, start_display, end_status
        FROM authority_tenure
        WHERE territory_id = 'm49-496' AND id IN ('mn-acting-president-byambatsogt', 'mn-modern-pm-uchral')
        ORDER BY id
    """).fetchall() == [
        ("mn-acting-president-byambatsogt", "president", "acting", "constitutional-succession",
         "19 Nov 2026", "ongoing"),
        ("mn-modern-pm-uchral", "head-of-government", "substantive", "parliamentary-election",
         "31 Mar 2026", "ongoing"),
    ], "Mongolia's acting presidency and prime ministership need separate dates and accessions")
    check(db.execute("""
        SELECT DISTINCT tenure_id, statement_date, relationship
        FROM authority_policy_with_source
        WHERE observation_id IN ('mn-first-constitution', 'mn-1992-constitution')
        ORDER BY statement_date
    """).fetchall() == [
        ("mn-republic-first-great-hural", "1924-11", "adopted-in-role"),
        ("mn-republic-constitutional-hural", "1992-01-13", "adopted-in-role"),
    ], "Mongolia's constitutional adoptions need the dates supported by their assembly records")
    check(db.execute("""
        SELECT id, end_min_year, end_max_year, end_display, end_status
        FROM authority_tenure WHERE id = 'pe-huayna-capac'
    """).fetchone() == ("pe-huayna-capac", 1524, 1527, "1524, 1525 or c. 1527", "alternative-years"),
          "The alternative Inca succession dates must preserve both sides of the 1526 cutoff")
    check(db.execute("""
        SELECT id, territory_id, authority_basis
        FROM authority_tenure
        WHERE id IN ('pe-head-lizardo-montero-flores-15-nov-1881',
                     'pe-head-miguel-iglesias-pino-de-arce-1-jan-1883', 'pe-lynch-occupation')
          AND start_min_year <= 1883 AND end_max_year >= 1883
        ORDER BY id
    """).fetchall() == [
        ("pe-head-lizardo-montero-flores-15-nov-1881", "hist-pe-la-magdalena-government",
         "documented-officeholding"),
        ("pe-head-miguel-iglesias-pino-de-arce-1-jan-1883", "hist-pe-iglesias-northern-government",
         "documented-officeholding"),
        ("pe-lynch-occupation", "hist-pe-chilean-occupation-lima", "effective-control"),
    ], "Peru's wartime governments and the Chilean occupation need separate scopes")
    check(db.execute("""
        SELECT id, role_type, accession, start_display, end_display
        FROM authority_tenure
        WHERE territory_id = 'm49-604' AND id IN ('pe-head-jose-maria-balcazar-18-feb-2026',
                     'pe-pm-galarreta', 'pe-president-keiko-fujimori')
        ORDER BY id
    """).fetchall() == [
        ("pe-head-jose-maria-balcazar-18-feb-2026", "president", "constitutional-succession",
         "18 Feb 2026", "28 Jul 2026"),
        ("pe-pm-galarreta", "head-of-government", "not-coded", "28 Jul 2026", None),
        ("pe-president-keiko-fujimori", "elected-president", "direct-election", "28 Jul 2026", None),
    ], "Peru's 2026 succession must preserve the accession method and separate cabinet office")
    check(db.execute("""
        SELECT id, authority_basis, start_display, end_display
        FROM authority_tenure
        WHERE territory_id = 'hist-ly-aozou-strip'
          AND id IN ('ly-aozou-libyan-claim', 'ly-aozou-libyan-control', 'td-aozou-chadian-administration')
        ORDER BY id
    """).fetchall() == [
        ("ly-aozou-libyan-claim", "claim-to-authority", "1975", "1994"),
        ("ly-aozou-libyan-control", "effective-control", "Nov 1972 or 1973", "30 May 1994"),
        ("td-aozou-chadian-administration", "documented-officeholding", "30 May 1994", None),
    ], "Aouzou's occupation, sovereignty claim and administrative handover need distinct records")
    check(db.execute("""
        SELECT territory_id, role_type, accession, start_display, end_display
        FROM authority_tenure
        WHERE id IN ('td-deby-cmt-chair-president', 'td-deby-transition-president', 'td-deby-elected-2024')
        ORDER BY start_min_year
    """).fetchall() == [
        ("hist-td-military-transition", "military-council-chair", "not-coded", "21 Apr 2021", "10 Oct 2022"),
        ("m49-148", "president", "not-coded", "10 Oct 2022", "23 May 2024"),
        ("m49-148", "elected-president", "direct-election", "23 May 2024", None),
    ], "Chad's military, transitional and elected leadership phases need distinct tenures")
    check(db.execute("""
        SELECT DISTINCT tenure_id, statement_date, relationship
        FROM authority_policy_with_source
        WHERE observation_id IN ('td-constitutional-commission-vote-2025', 'td-constitution-revision-2025')
        ORDER BY statement_date
    """).fetchall() == [
        ("td-chad-congress-constitutional-vote", "2025-10-03", "voted-in-role"),
        ("td-deby-elected-2024", "2025-10-08", "promulgated-in-role"),
    ], "Chad's constitutional revision needs its parliamentary vote and presidential promulgation")
    check(db.execute("""
        SELECT id, territory_id, role_type, start_display, end_display
        FROM authority_tenure
        WHERE id IN ('ne-diori-autonomous', 'ne-diori-independent-council', 'ne-diori-president')
        ORDER BY start_min_year, id
    """).fetchall() == [
        ("ne-diori-autonomous", "hist-ne-autonomous-niger", "head-of-government", "18 Dec 1958", "2 Aug 1960"),
        ("ne-diori-independent-council", "m49-562", "head-of-state", "2 Aug 1960", "9 Nov 1960"),
        ("ne-diori-president", "m49-562", "president", "9 Nov 1960", "15 Apr 1974"),
    ], "Niger's autonomous government, independence and first presidency need separate tenures")
    check(db.execute("""
        SELECT id, authority_basis, capacity
        FROM authority_tenure
        WHERE id IN ('ne-bazoum-president', 'ne-bazoum-claim', 'ne-cnsp-takeover')
        ORDER BY id
    """).fetchall() == [
        ("ne-bazoum-claim", "claim-to-authority", "claimant"),
        ("ne-bazoum-president", "documented-officeholding", "substantive"),
        ("ne-cnsp-takeover", "effective-control", "substantive"),
    ], "Niger's elected authority, claim to restoration and military takeover need distinct bases")
    check(db.execute("""
        SELECT DISTINCT tenure_id, topic, statement_date, relationship
        FROM authority_policy_with_source
        WHERE observation_id IN ('ne-refoundation-charter', 'ne-dosso-marriage-costs')
        ORDER BY statement_date
    """).fetchall() == [
        ("ne-tiani-cnsp-chair", "constitutional-reform", "2025-03-26", "promulgated-in-role"),
        ("ne-dosso-current-zarmakoy", "social-policy", "2026-09-30", "issued-in-role"),
    ], "The national charter and the Dosso customary decision need their issuing offices")
    check(db.execute("""
        SELECT a.territory_id, a.authority_basis, a.capacity
        FROM authority_tenure_current_window a
        WHERE a.id IN ('ao-massangano-junta', 'ao-dutch-director-hendrick-van-redinckhoven-jan-1645',
                       'ao-neto-president', 'ao-rival-council', 'ao-cabinda-claim-ranque')
        ORDER BY a.id
    """).fetchall() == [
        ("hist-ao-cabinda-exile-claims", "claim-to-authority", "claimant"),
        ("hist-ao-dutch-coastal-angola", "effective-control", "joint"),
        ("hist-ao-massangano", "documented-officeholding", "substantive"),
        ("m49-024", "documented-officeholding", "substantive"),
        ("hist-ao-rival-fnla-unita", "claim-to-authority", "claimant"),
    ], "Angola's overlapping authorities need their own jurisdiction and authority basis")
    check(db.execute("""
        SELECT a.start_display, a.end_display, a.accession
        FROM authority_tenure a
        WHERE a.territory_id = 'm49-024' AND a.role_type = 'elected-president'
        ORDER BY a.start_min_year
    """).fetchall() == [
        ("26 Sep 2012", "26 Sep 2017", "party-list-election"),
        ("26 Sep 2017", "15 Sep 2022", "party-list-election"),
        ("15 Sep 2022", None, "party-list-election"),
    ], "Angola's elected presidential terms need their office dates and constitutional route to office")
    check(db.execute("""
        SELECT count(*), count(DISTINCT t.id)
        FROM authority_tenure a
        JOIN territory t ON t.id = a.territory_id
        JOIN territory_relation r ON r.territory_id = t.id
        WHERE t.kind = 'subnational-jurisdiction' AND r.related_id = 'm49-024'
          AND a.role_type = 'provincial-governor' AND a.end_status = 'ongoing'
    """).fetchone() == (21, 21), "Each Angolan province needs one current governor")
    check(db.execute("""
        SELECT e.attested_year, a.start_display, a.end_display
        FROM authority_tenure_current_window a
        JOIN authority_attestation e ON e.tenure_id = a.id
        WHERE a.id IN ('ml-mansa-mamudu-1534', 'ml-mansa-mamudu-1599')
        ORDER BY e.attested_year
    """).fetchall() == [(1534, None, None), (1599, None, None)],
          "Mali's late imperial rulers need dated attestations with unknown accession and end dates")
    check(db.execute("""
        SELECT territory_id, authority_basis, start_display, end_display
        FROM authority_tenure WHERE id IN ('ml-azawad-claim-mnla', 'ml-kidal-fla-2026', 'ml-kidal-national-return-2026')
        ORDER BY id
    """).fetchall() == [
        ("hist-ml-azawad-claim", "claim-to-authority", "6 Apr 2012", "14 Feb 2013"),
        ("hist-ml-kidal-city", "effective-control", "26 Apr 2026", "6 Oct 2026"),
        ("hist-ml-kidal-city", "effective-control", "6 Oct 2026", None),
    ], "Mali's northern independence claim and dated city control need separate records")
    check(db.execute("""
        SELECT statement_date, relationship FROM authority_policy_with_source
        WHERE tenure_id = 'ml-goita-charter-2025' AND observation_id = 'ml-transition-charter-2025'
    """).fetchone() == ("2025-07-08", "promulgated-in-role"),
          "The start of the revised transition mandate must trace to the signed charter")
    check(db.execute("""
        SELECT territory_id, authority_basis, start_display, end_display
        FROM authority_tenure
        WHERE id IN ('co-melo-provisional', 'co-herrera-constitutional-claim',
                     'co-deobald-constitutional-claim', 'co-deobald-executive')
        ORDER BY id
    """).fetchall() == [
        ("hist-co-new-granada-1831", "claim-to-authority", "5 Aug 1854", "4 Dec 1854"),
        ("hist-co-new-granada-1831", "documented-officeholding", "4 Dec 1854", "1 Apr 1855"),
        ("hist-co-new-granada-1831", "claim-to-authority", "21 Apr 1854", "5 Aug 1854"),
        ("hist-co-gobierno-melo-1854", "effective-control", "17 Apr 1854", "4 Dec 1854"),
    ], "The 1854 provisional government and constitutional authorities need separate intervals and bases")
    check(db.execute("""
        SELECT e.attested_year, a.start_display, a.end_display
        FROM authority_tenure_current_window a JOIN authority_attestation e ON e.tenure_id = a.id
        WHERE a.id IN ('co-pigoanza', 'co-benkos-bioho')
        ORDER BY e.attested_year
    """).fetchall() == [(1538, None, None), (1605, None, None)],
          "Pigoanza and Biohó need dated attestations with unknown tenure endpoints")

    check(db.execute("""
        SELECT id, authority_basis, capacity, start_display, end_display
        FROM authority_tenure
        WHERE id IN ('et-imru-gore', 'et-selassie-exile', 'et-vittorio-imperial-claim',
                     'et-aoi-viceroy-guglielmo-nasi-6-jul-1941')
        ORDER BY id
    """).fetchall() == [
        ("et-aoi-viceroy-guglielmo-nasi-6-jul-1941", "documented-officeholding",
         "acting", "6 Jul 1941", "27 Nov 1941"),
        ("et-imru-gore", "effective-control", "regency", "2 May 1936", "19 Dec 1936"),
        ("et-selassie-exile", "claim-to-authority", "claimant", "9 May 1936", "18 Jan 1941"),
        ("et-vittorio-imperial-claim", "claim-to-authority", "claimant", "9 May 1936", "8 Sep 1943"),
    ], "The Italian imperial title, occupation administration and Ethiopian regency and exile have distinct dates")
    check(db.execute("""
        SELECT a.start_display, e.field, e.source_id
        FROM authority_tenure a JOIN authority_evidence e ON e.tenure_id = a.id
        WHERE a.id = 'et-abiy-oath-2026' AND e.source_id IN ('et-ena-abiy-appointed', 'et-nebe-2026')
          AND e.field IN ('accession', 'notes')
        ORDER BY e.field
    """).fetchall() == [
        ("5 Oct 2026", "accession", "et-ena-abiy-appointed"),
        ("5 Oct 2026", "notes", "et-nebe-2026"),
    ], "Ethiopia's 2026 parliamentary appointment and the election results need separate provenance")
    check(db.execute("""
        SELECT a.territory_id, a.start_display, a.end_display, e.date_display
        FROM authority_tenure_current_window a JOIN authority_attestation e ON e.tenure_id = a.id
        WHERE a.id IN ('et-tigray-caretaker-2026', 'et-fashaga-sudan-dec-2020')
        ORDER BY a.id
    """).fetchall() == [
        ("hist-sd-fashaga", None, None, "Dec 2020"),
        ("hist-et-tigray-region", None, None, "28 Nov 2026"),
    ], "A dated attestation of authority does not supply the tenure endpoints")

    check(db.execute("""
        SELECT a.authority_basis, a.capacity, a.start_display, a.end_display, e.date_display
        FROM authority_tenure a
        LEFT JOIN authority_attestation e ON a.id = e.tenure_id
        WHERE a.id IN ('bo-lipes-chiri-claim', 'bo-lipes-juan-chiri', 'bo-lipes-pigsa-appointment')
        ORDER BY a.id
    """).fetchall() == [
        ("claim-to-authority", "claimant", None, None, "1649"),
        ("documented-officeholding", "substantive", "27 May 1641", "1649", None),
        ("documented-officeholding", "substantive", "1649", None, None),
    ], "The competing Lípez appointment, prior office and disputed claim must remain distinct")
    check(db.execute("""
        SELECT a.territory_id, a.authority_basis, a.start_display, a.end_display
        FROM authority_tenure a
        WHERE a.id IN ('bo-federal-war-junta', 'bo-national-severo-fernandez-alonso-19-aug-1896')
        ORDER BY a.id
    """).fetchall() == [
        ("hist-bo-federal-war-la-paz", "effective-control", "12 Dec 1898", "25 Oct 1899"),
        ("m49-068", "documented-officeholding", "19 Aug 1896", "12 Apr 1899"),
    ], "The Federal War junta and national presidency must remain independently queryable")
    check(db.execute("""
        SELECT a.start_display, a.accession, e.field, e.source_id
        FROM authority_tenure a JOIN authority_evidence e ON a.id = e.tenure_id
        WHERE a.id = 'bo-rodrigo-paz-2025' AND
              (e.field = 'start' OR (e.field = 'accession' AND e.source_id = 'bo-eu-2025-pdf'))
        ORDER BY e.field
    """).fetchall() == [
        ("8 Nov 2025", "direct-election", "accession", "bo-eu-2025-pdf"),
        ("8 Nov 2025", "direct-election", "start", "bo-paz-bio"),
    ], "Bolivia's 2025 election and presidential accession need separate provenance")

    check(db.execute("""
        SELECT start_display, end_display FROM authority_tenure_current_window
        WHERE id = 'mr-arguin-portuguese'
    """).fetchone() == ("1445", "5 Feb 1633"),
          "The window must retain the original start of Arguin's Portuguese tenure")
    check(db.execute("""
        SELECT authority_basis, start_display, end_display FROM authority_tenure
        WHERE id IN ('mr-tiris-initial-occupation', 'mr-tiris-administration', 'mr-tiris-mauritanian-claim')
        ORDER BY id
    """).fetchall() == [
        ("effective-control", "14 Apr 1976", "Aug 1979"),
        ("effective-control", "20 Dec 1975", "14 Apr 1976"),
        ("claim-to-authority", None, "5 Aug 1979"),
    ], "The initial occupation, provincial administration and legal claim in Tiris must remain distinct")
    check(db.execute("""
        SELECT a.start_display, a.end_display, a.end_status, e.field
        FROM authority_tenure a JOIN authority_evidence e ON a.id = e.tenure_id
        WHERE e.source_id = 'mr-diay-decree-clean' AND
              ((a.id = 'mr-diay-pm-2024' AND e.field = 'end')
               OR (a.id = 'mr-diay-pm-2026' AND e.field = 'start'))
        ORDER BY a.id
    """).fetchall() == [
        ("Aug 2024", "9 Oct 2026", "recorded", "end"),
        ("9 Oct 2026", None, "ongoing", "start"),
    ], "Mauritania's October 2026 decree establishes a separate prime ministerial term")

    check(db.execute("""
        SELECT territory_id, start_display, end_display
        FROM authority_tenure
        WHERE id IN ('eg-nasser-uar', 'eg-nasser-egypt-after-syria')
        ORDER BY id
    """).fetchall() == [
        ("m49-818", "29 Sep 1961", "28 Sep 1970"),
        ("hist-eg-united-arab-republic", "22 Feb 1958", "29 Sep 1961"),
    ], "Egypt's continued use of the UAR name must be distinct from the federal presidency")
    check(db.execute("""
        SELECT DISTINCT territory_id, authority_basis, capacity
        FROM authority_with_source
        WHERE tenure_id IN ('eg-fuad-guardianship-council',
                            'eg-king-egypt-sudan-fuad-ii-26-jul-1952', 'eg-rcc-collective')
          AND start_min_year <= 1952 AND end_max_year >= 1952
        ORDER BY territory_id, capacity
    """).fetchall() == [
        ("hist-eg-kingdom", "documented-officeholding", "regency"),
        ("hist-eg-kingdom", "documented-officeholding", "substantive"),
        ("hist-eg-rcc", "effective-control", "substantive"),
    ], "The king, guardianship and Revolutionary Command Council must coexist in the 1952 records")
    check(db.execute("""
        SELECT territory_id, authority_basis, start_display
        FROM authority_tenure
        WHERE id IN ('eg-gaza-egypt-first', 'eg-gaza-all-palestine-claim')
        ORDER BY id
    """).fetchall() == [
        ("hist-eg-all-palestine-government", "claim-to-authority", "20 Sep 1948"),
        ("hist-eg-gaza-egyptian-administration", "effective-control", "1948"),
    ], "The All-Palestine claim and Egyptian administration of Gaza must remain distinct")

    check(db.execute("""
        SELECT DISTINCT a.territory_id, a.start_display
        FROM authority_tenure a JOIN authority_evidence e ON e.tenure_id = a.id
        WHERE a.id IN ('tz-united-republic-government', 'tz-zanzibar-revolutionary-government')
          AND e.source_id = 'tz-tan-constitution' AND e.field = 'role-and-scope'
        ORDER BY a.territory_id
    """).fetchall() == [
        ("hist-tz-zanzibar-revolutionary-government", "26 Apr 1964"),
        ("m49-834", "26 Apr 1964"),
    ], "The 1964 union and Zanzibar governments must remain separately queryable")
    check(db.execute("""
        SELECT a.authority_basis, a.start_certainty, a.end_status, d.attested_year
        FROM authority_tenure a JOIN authority_attestation d ON d.tenure_id = a.id
        WHERE a.territory_id = 'hist-tz-lake-nyasa-boundary'
        ORDER BY a.id
    """).fetchall() == [
        ("claim-to-authority", "unknown", "unknown", 2012),
        ("claim-to-authority", "unknown", "unknown", 2012),
    ], "The two Lake Nyasa positions have dated evidence and unresolved intervals")

    check(db.execute("""
        SELECT id, authority_basis, end_display
        FROM authority_tenure
        WHERE id IN ('ve-welser-concession-contract', 've-welser-concession-exercise')
        ORDER BY id
    """).fetchall() == [
        ("ve-welser-concession-contract", "documented-officeholding", "1557"),
        ("ve-welser-concession-exercise", "effective-control", "c. 1546"),
    ], "Welser contract litigation and exercise of provincial government require different end dates")
    check(db.execute("""
        SELECT a.id, a.authority_basis, d.attested_year
        FROM authority_tenure a JOIN authority_attestation d ON d.tenure_id = a.id
        WHERE a.territory_id = 'hist-ve-essequibo' AND d.attested_year = 2025
        ORDER BY a.id
    """).fetchall() == [
        ("ve-essequibo-guyana-administration", "effective-control", 2025),
        ("ve-essequibo-venezuela-claim", "claim-to-authority", 2025),
    ], "Guyana's administration and Venezuela's claim in Essequibo must remain distinct")
    check(db.execute("""
        SELECT a.start_display, a.capacity, d.date_display
        FROM authority_tenure a JOIN authority_attestation d ON d.tenure_id = a.id
        WHERE a.id = 've-delcy-acting-president' AND d.source_id = 've-minci-current'
    """).fetchone() == ("3 Jan 2026", "acting", "30 Nov 2026"),
          "Rodríguez's assumption of functions and later attestation have separate dates")

    check(db.execute("""
        SELECT id, authority_basis, start_display, end_display
        FROM authority_tenure WHERE territory_id = 'hist-ng-bakassi'
        ORDER BY id
    """).fetchall() == [
        ("ng-bakassi-cameroon-administration", "effective-control", "14 Aug 2008", None),
        ("ng-bakassi-cameroon-title", "documented-officeholding", "10 Oct 2002", None),
        ("ng-bakassi-nigerian-control", "effective-control", None, "14 Aug 2008"),
    ], "Bakassi's adjudicated title and the final transfer of administration require separate dates")
    check(db.execute("""
        SELECT id, capacity, end_display
        FROM authority_tenure WHERE territory_id = 'hist-ng-biafra'
        ORDER BY id
    """).fetchall() == [
        ("ng-biafra-government", "substantive", "12 Jan 1970"),
        ("ng-effiong-biafra", "acting", "15 Jan 1970"),
        ("ng-ojukwu-biafra", "substantive", "15 Jan 1970"),
    ], "Biafra's cessation of government, acting authority and formal surrender must remain distinct")

    check(db.execute("""
        SELECT id, territory_id, authority_basis, start_display, end_display
        FROM authority_tenure
        WHERE id IN ('na-swa-league-mandate', 'na-swa-sa-effective-after-mandate',
                     'na-un-de-jure-namibia')
        ORDER BY id
    """).fetchall() == [
        ("na-swa-league-mandate", "hist-na-south-west-africa-mandate", "documented-officeholding",
         "17 Dec 1920", "27 Oct 1966"),
        ("na-swa-sa-effective-after-mandate", "hist-na-south-african-post-mandate", "effective-control",
         "27 Oct 1966", "21 Mar 1990"),
        ("na-un-de-jure-namibia", "hist-na-un-administration-namibia", "documented-officeholding",
         "27 Oct 1966", "21 Mar 1990"),
    ], "Namibia's mandate and overlapping legal and effective administrations must remain distinct")
    check(db.execute("""
        SELECT a.role_type, a.capacity, a.start_display, a.end_display, p.name
        FROM authority_tenure a JOIN political_actor p ON p.id = a.actor_id
        WHERE a.territory_id = 'hist-na-walvis-bay'
          AND (a.capacity = 'joint' OR a.id = 'na-walvis-namibia')
        ORDER BY a.id
    """).fetchall() == [
        ("territorial-administrator", "joint", "15 Jan 1993", "28 Feb 1994", "Carl von Hirschberg"),
        ("territorial-administrator", "joint", "15 Jan 1993", "28 Feb 1994", "Nangolo Mbumba"),
        ("collective-authority", "substantive", "1 Mar 1994", None, "Namibian government"),
    ], "Walvis Bay's joint executives and its transfer to Namibia must remain distinct")

    check(db.execute("""
        SELECT id, role_type, accession, start_display, end_display
        FROM authority_tenure
        WHERE id IN ('mz-lusaka-crespo', 'mz-lusaka-transitional-government',
                     'mz-republic-chissano-1986', 'mz-republic-chissano-elected')
        ORDER BY id
    """).fetchall() == [
        ("mz-lusaka-crespo", "territorial-administrator", "not-coded", "12 Sep 1974", "25 Jun 1975"),
        ("mz-lusaka-transitional-government", "collective-authority", "not-coded", "20 Sep 1974", "25 Jun 1975"),
        ("mz-republic-chissano-1986", "president", "not-coded", "6 Nov 1986", "9 Dec 1994"),
        ("mz-republic-chissano-elected", "elected-president", "direct-election", "9 Dec 1994", "2 Feb 2005"),
    ], "Mozambique's Lusaka authorities and Chissano's mandates must remain distinct")
    check(db.execute("""
        SELECT a.id, a.authority_basis, a.capacity, e.source_id
        FROM authority_tenure a JOIN authority_evidence e ON e.tenure_id = a.id
        WHERE (a.id = 'mz-mondlane-2024-electoral-claim' AND e.field = 'role-and-scope')
           OR (a.id = 'mz-republic-chapo' AND e.field = 'accession')
        ORDER BY a.id
    """).fetchall() == [
        ("mz-mondlane-2024-electoral-claim", "claim-to-authority", "claimant", "mz-election-aj"),
        ("mz-republic-chapo", "documented-officeholding", "substantive", "mz-election-court-direct"),
    ], "Mozambique's 2024 rival election claim must remain distinct from officeholding")
    check(db.execute("""
        SELECT count(DISTINCT a.territory_id)
        FROM authority_tenure a
        JOIN authority_evidence e ON e.tenure_id = a.id AND e.field = 'start'
        WHERE a.id LIKE 'mz-province-%-governor-2025' AND a.role_type = 'provincial-governor'
          AND a.accession = 'party-list-election' AND a.start_display = '22 Jan 2025'
          AND e.source_id = 'mz-governors-oath'
    """).fetchone() == (10,), "Mozambique's ten provincial inaugurations require dated evidence")

    check(db.execute("""
        SELECT id, role_type, authority_basis, start_display, end_display
        FROM authority_tenure WHERE id IN ('pk-president-fazal', 'pk-zia-mla', 'pk-president-zia')
        ORDER BY id
    """).fetchall() == [
        ("pk-president-fazal", "president", "documented-officeholding", "14 Aug 1973", "16 Sep 1978"),
        ("pk-president-zia", "president", "documented-officeholding", "16 Sep 1978", "17 Aug 1988"),
        ("pk-zia-mla", "individual-authority-holder", "effective-control", "5 Jul 1977", "24 Mar 1985"),
    ], "Pakistan's presidency and overlapping martial-law authority must remain distinct")
    check(db.execute("""
        SELECT territory_id, authority_basis, capacity
        FROM authority_tenure WHERE id IN ('pk-kashmir-india-position', 'pk-kashmir-india-effective',
                                          'pk-kashmir-pakistan-position')
        ORDER BY id
    """).fetchall() == [
        ("hist-pk-kashmir-india-administration", "effective-control", "substantive"),
        ("hist-pk-jammu-kashmir-princely", "claim-to-authority", "claimant"),
        ("hist-pk-jammu-kashmir-princely", "claim-to-authority", "claimant"),
    ], "The Kashmir sovereignty positions require separate records from territorial administration")
    check(db.execute("""
        SELECT id, territory_id, capacity
        FROM authority_tenure
        WHERE id IN ('pk-bangladesh-1971-acting-president', 'pk-bangladesh-1971-proclaimed-president',
                     'pk-east-pakistan-effective-amir-abdullah-khan-niazi-31-aug-1971')
        ORDER BY id
    """).fetchall() == [
        ("pk-bangladesh-1971-acting-president", "hist-pk-bangladesh-provisional-1971", "acting"),
        ("pk-bangladesh-1971-proclaimed-president", "hist-pk-bangladesh-provisional-1971", "substantive"),
        ("pk-east-pakistan-effective-amir-abdullah-khan-niazi-31-aug-1971",
         "hist-pk-east-bengal-east-pakistan", "substantive"),
    ], "The 1971 transition requires distinct presidential and wartime administration records")

    check(db.execute("""
        SELECT id, territory_id, authority_basis, start_display, end_display
        FROM authority_tenure
        WHERE id IN ('tr-ankara-assembly', 'tr-istanbul-allied-formal',
                     'tr-ottoman-vizier-ahmed-tevfik-pasa-21-oct-1920')
        ORDER BY id
    """).fetchall() == [
        ("tr-ankara-assembly", "hist-tr-ankara-government", "documented-officeholding", "23 Apr 1920", "29 Oct 1923"),
        ("tr-istanbul-allied-formal", "hist-tr-istanbul-occupation", "effective-control", "16 Mar 1920", "Oct 1923"),
        ("tr-ottoman-vizier-ahmed-tevfik-pasa-21-oct-1920", "hist-tr-ottoman-empire",
         "documented-officeholding", "21 Oct 1920", "4 Nov 1922"),
    ], "The Assembly, occupying authorities, and last Ottoman cabinet require separate records")
    check(db.execute("""
        SELECT territory_id, related_id, relation_type, event_year FROM territory_relation
        WHERE id IN ('tr-alexandretta-hatay', 'tr-hatay-incorporation')
        ORDER BY id
    """).fetchall() == [
        ("hist-tr-alexandretta-mandate", "hist-tr-hatay-state", "regime-transition", 1938),
        ("hist-tr-hatay-state", "m49-792", "territorial-accession", 1939),
    ], "Hatay's creation and incorporation require distinct territorial transitions")
    check(db.execute("""
        SELECT p.end_display, e.start_display, e.end_status, a.date_display, a.source_id
        FROM authority_tenure p JOIN authority_tenure e ON e.territory_id = p.territory_id
        JOIN authority_attestation a ON a.tenure_id = e.id
        WHERE p.id = 'tr-republic-prime-minister-binali-yildirim-24-may-2016'
          AND e.id = 'tr-erdogan-executive-presidency'
          AND a.source_id = 'tr-incumbent'
    """).fetchall() == [("9 Jul 2018", "9 Jul 2018", "ongoing", "28 Nov 2026", "tr-incumbent")],
          "Türkiye's executive transition requires coinciding boundaries and a sourced incumbent")

    check(db.execute("""
        SELECT territory_id, authority_basis, start_display, end_display
        FROM authority_tenure
        WHERE id IN ('cl-congressional-junta-1891',
                     'cl-president-early-jose-manuel-balmaceda-fernandez-18-sep-1886')
        ORDER BY id
    """).fetchall() == [
        ("hist-cl-congressional-government-1891", "effective-control", "12 Apr 1891", "10 Nov 1891"),
        ("m49-152", "documented-officeholding", "18 Sep 1886", "29 Aug 1891"),
    ], "Chile's rival 1891 governments require separate scoped records")
    check(db.execute("""
        SELECT authority_basis, start_display, end_display
        FROM authority_tenure
        WHERE id IN ('cl-military-junta-1973', 'cl-military-junta-legislative', 'cl-pinochet-president')
        ORDER BY id
    """).fetchall() == [
        ("effective-control", "11 Sep 1973", "27 Jun 1974"),
        ("documented-officeholding", "27 Jun 1974", "11 Mar 1990"),
        ("documented-officeholding", "17 Dec 1974", "11 Mar 1990"),
    ], "Chile's junta and presidential authority must remain distinct across the 1974 transition")
    check(db.execute("""
        SELECT a.id, a.accession, a.start_display, e.field, e.source_id
        FROM authority_tenure a JOIN authority_evidence e ON a.id = e.tenure_id
        WHERE a.id = 'cl-president-kast-2026' AND e.field IN ('accession', 'start', 'end')
        ORDER BY e.field
    """).fetchall() == [
        ("cl-president-kast-2026", "direct-election", "11 Mar 2026", "accession", "cl-servel-proclaimed"),
        ("cl-president-kast-2026", "direct-election", "11 Mar 2026", "end", "cl-incumbent-1"),
        ("cl-president-kast-2026", "direct-election", "11 Mar 2026", "start", "cl-servel-inaugurated"),
    ], "Chile's election, inauguration and later incumbent observation require separate evidence")

    check(db.execute("""
        SELECT territory_id, authority_basis, capacity, start_display, end_display
        FROM authority_tenure
        WHERE id IN ('zm-ngoni-mpezeni-iv', 'zm-ngoni-mpezeni-v-claimed')
        ORDER BY id
    """).fetchall() == [
        ("hist-zm-jere-ngoni", "documented-officeholding", "substantive", "19 Jun 1982", "30 May 2026"),
        ("hist-zm-jere-ngoni", "claim-to-authority", "claimant", "28 Nov 2026", None),
    ], "Zambia's disputed 2026 Ngoni nomination must remain a claim separately from officeholding")
    check(db.execute("""
        SELECT a.start_display, a.end_display, e.source_id
        FROM authority_tenure a JOIN authority_evidence e ON e.tenure_id = a.id
        WHERE a.id IN ('zm-president-hichilema-first', 'zm-president-hichilema-second')
          AND e.field = 'accession'
        ORDER BY a.id
    """).fetchall() == [
        ("24 Aug 2021", "1 Sep 2026", "zm-ecz-2021-pdf"),
        ("1 Sep 2026", None, "zm-ecz-2026-pdf"),
    ], "Hichilema's successive terms require separate Electoral Commission evidence")
    check(db.execute("""
        SELECT start_min_year, start_max_year, start_certainty, count(DISTINCT source_id)
        FROM authority_tenure a JOIN authority_evidence e ON e.tenure_id = a.id
        WHERE a.id = 'zm-litunga-lewanika-first' AND e.field = 'start'
        GROUP BY a.id
    """).fetchall() == [(1876, 1878, "alternative-years", 2)],
          "Lewanika's alternative accession dates require both dated sources")

    check(db.execute("""
        SELECT id, start_display, end_display
        FROM authority_tenure
        WHERE territory_id = 'm49-728'
          AND id IN ('ss-president-kiir', 'ss-unity-tgonu-2016', 'ss-unity-rtgonu', 'ss-caretaker-2026')
        ORDER BY start_min_year
    """).fetchall() == [
        ("ss-president-kiir", "9 Jul 2011", None),
        ("ss-unity-tgonu-2016", "28 Apr 2016", "22 Feb 2020"),
        ("ss-unity-rtgonu", "22 Feb 2020", "22 Sep 2026"),
        ("ss-caretaker-2026", "22 Sep 2026", None),
    ], "South Sudan's continuing presidency and executive transitions require distinct terms")
    check(db.execute("""
        SELECT a.authority_basis, e.attested_year
        FROM authority_tenure a JOIN authority_attestation e ON a.id = e.tenure_id
        WHERE a.territory_id = 'hist-ss-ilemi'
        ORDER BY a.authority_basis
    """).fetchall() == [("claim-to-authority", 2026), ("effective-control", 2026)],
          "Ilemi Triangle claims and documented administration must remain separately queryable")

    check(db.execute("""
        SELECT count(*), count(DISTINCT a.territory_id),
               count(*) FILTER (WHERE a.start_certainty = 'unknown' AND a.end_status = 'unknown')
        FROM authority_tenure a
        JOIN authority_attestation e ON a.id = e.tenure_id
        WHERE e.source_id = 'af-afghanweb-governors' AND e.attested_year = 2021
    """).fetchone() == (34, 34, 34),
          "Afghanistan's 2021 provincial roster is a dated snapshot with unknown term bounds")
    check(db.execute("""
        SELECT id, authority_basis, start_display, end_display
        FROM authority_tenure
        WHERE id IN ('af-first-emirate-kabul', 'af-rabbani-remaining-government')
        ORDER BY id
    """).fetchall() == [
        ("af-first-emirate-kabul", "effective-control", "27 Sep 1996", "7 Dec 2001"),
        ("af-rabbani-remaining-government", "documented-officeholding", "27 Sep 1996", "22 Dec 2001"),
    ], "Afghanistan's overlapping governments after the 1996 fall of Kabul require distinct records")

    check(db.execute("""
        SELECT authority_basis, count(*)
        FROM authority_tenure
        WHERE territory_id = 'hist-so-ssc-khaatumo'
          AND id IN ('so-somaliland-eastern', 'so-puntland-eastern',
                     'so-ssc-las-anod-2023', 'so-ssc-federal-2025')
        GROUP BY authority_basis
        ORDER BY authority_basis
    """).fetchall() == [
        ("claim-to-authority", 2), ("documented-officeholding", 1), ("effective-control", 1),
    ], "Somalia's eastern territorial claims, local control and state administration must remain separate")
    check(db.execute("""
        SELECT a.accession, a.start_display, e.source_id
        FROM authority_tenure a
        JOIN authority_evidence e ON a.id = e.tenure_id
        WHERE a.id = 'so-somaliland-irro' AND e.field = 'accession'
          AND e.source_id = 'so-nec-president-pdf'
    """).fetchall() == [("direct-election", "12 Dec 2024", "so-nec-president-pdf")],
          "Somaliland's 2024 presidential accession requires the official direct-election return")

    check(db.execute("""
        SELECT count(*) FILTER (WHERE a.id LIKE 'cf-region-governor-%'),
               count(*) FILTER (WHERE a.id LIKE 'cf-prefect-%'),
               count(*) FILTER (WHERE a.id LIKE 'cf-subprefect-%'),
               count(*) FILTER (WHERE a.start_certainty = 'unknown')
        FROM authority_tenure a
        JOIN authority_attestation e ON a.id = e.tenure_id
        WHERE a.id LIKE 'cf-%' AND e.date_display = '30 May 2024'
    """).fetchone() == (7, 20, 85, 106),
          "Central African Republic appointment decrees must preserve the distinct roles and open installation dates")
    check(db.execute("""
        SELECT a.start_display, a.accession, e.source_id
        FROM authority_tenure a
        JOIN authority_evidence e ON a.id = e.tenure_id
        WHERE a.id = 'cf-touadera-2026' AND e.field = 'accession'
    """).fetchall() == [("30 Mar 2026", "direct-election", "cf-rn-court-4")],
          "Touadéra's third inauguration must remain linked to the final presidential election declaration")

    check(db.execute("""
        SELECT a.authority_basis, a.start_display, x.attested_year, x.source_id
        FROM authority_tenure a
        LEFT JOIN authority_attestation x ON x.tenure_id = a.id AND x.attested_year = 2025
        WHERE a.id IN ('ua-donetsk-ukraine-constitutional', 'ua-donetsk-russian-claim',
                       'ua-donetsk-russian-occupation')
        ORDER BY a.authority_basis
    """).fetchall() == [
        ("claim-to-authority", "5 Oct 2022", None, None),
        ("documented-officeholding", None, 2025, "ua-ohchr-report-pdf"),
        ("effective-control", None, 2025, "ua-ohchr-report-pdf"),
    ], "Donetsk's constitutional jurisdiction, annexation claim and dated occupation must remain distinct")
    check(db.execute("""
        SELECT a.start_display, a.accession, a.end_status, p.statement_date, l.source_id
        FROM authority_tenure a
        JOIN authority_policy_link l ON l.tenure_id = a.id
        JOIN policy_observation p ON p.id = l.observation_id
        WHERE a.id = 'ua-zelenskyy-president' AND l.relationship = 'established-accession'
    """).fetchall() == [("20 May 2019", "direct-election", "ongoing", "2019-04-30", "ua-osce-2019")],
          "Ukraine's result announcement and the 2019 presidential accession need separate sourced dates")

    check(db.execute("""
        SELECT count(DISTINCT a.territory_id), count(*) FILTER (WHERE a.start_certainty = 'unknown')
        FROM authority_tenure a
        JOIN authority_attestation x ON x.tenure_id = a.id
        WHERE a.id LIKE 'ke-county-%-governor-directory' AND x.source_id = 'ke-cog-current'
    """).fetchone() == (47, 47),
          "Kenya's county directory must preserve the coverage and open installation dates of all 47 entries")
    check(db.execute("""
        SELECT count(*)
        FROM authority_policy_link
        WHERE observation_id LIKE 'ke-county-%-result-2022' AND source_id = 'ke-gazette-2022-county'
    """).fetchone() == (45,), "Kenya's August 2022 gazette recorded 45 county winners")
    check(db.execute("""
        SELECT p.name, l.observation_id, x.source_id
        FROM authority_tenure a
        JOIN political_actor p ON p.id = a.actor_id
        LEFT JOIN authority_policy_link l ON l.tenure_id = a.id
        LEFT JOIN authority_attestation x ON x.tenure_id = a.id
        WHERE a.territory_id = 'hist-ke-county-012'
        ORDER BY p.name
    """).fetchall() == [
        ("Isaac Mutuma M’Ethingia", None, "ke-cog-current"),
        ("Kawira Mwangaza", "ke-county-012-result-2022", None),
    ], "Meru's 2022 winner and the later governor's officeholding have distinct sources")

    check(db.execute("""
        SELECT a.authority_basis, count(DISTINCT a.territory_id)
        FROM authority_tenure a
        JOIN authority_attestation x ON x.tenure_id = a.id
        WHERE a.territory_id LIKE 'hist-mg-iles-eparses-%'
        GROUP BY a.authority_basis
        ORDER BY a.authority_basis
    """).fetchall() == [("claim-to-authority", 4), ("effective-control", 4)],
          "The four Îles Éparses scopes require distinct evidence for the claim and the administering authority")
    check(db.execute("""
        SELECT o.statement_date, l.relationship, l.source_id
        FROM authority_policy_link l
        JOIN policy_observation o ON o.id = l.observation_id
        WHERE l.tenure_id = 'mg-rajoelina-2023-president'
        ORDER BY o.statement_date
    """).fetchall() == [
        ("2023-11-25", "reported-before-accession", "mg-2023-ceni"),
        ("2023-12-01", "established-accession", "mg-hcc-2023-final"),
    ], "Madagascar's 2023 provisional and final presidential results have distinct dates and sources")

    check(db.execute("""
        SELECT a.start_display, a.accession, l.source_id
        FROM authority_tenure a
        JOIN authority_policy_link l ON l.tenure_id = a.id
        WHERE a.territory_id = 'm49-072' AND l.relationship = 'established-accession'
        ORDER BY a.start_min_year
    """).fetchall() == [
        ("28 Oct 2014", "legislative-endorsement-election", "bw-ipu-2014"),
        ("25 Oct 2019", "legislative-endorsement-election", "bw-ipu-2019"),
        ("1 Nov 2024", "legislative-endorsement-election", "bw-ipu-election"),
    ], "Botswana's presidential accessions must preserve the constituency endorsement rule and dates")
    check(db.execute("""
        SELECT a.authority_basis, a.end_display
        FROM authority_tenure a
        WHERE a.id IN ('bw-seretse-bangwato-accepted', 'bw-seretse-bangwato-claim')
        ORDER BY a.authority_basis
    """).fetchall() == [
        ("claim-to-authority", "26 Sep 1956"),
        ("documented-officeholding", "8 Mar 1950"),
    ], "Seretse Khama's local selection and later claim have distinct ending dates")


def build(output):
    output.parent.mkdir(parents=True, exist_ok=True)
    with TemporaryDirectory(dir=output.parent) as directory:
        temporary = Path(directory) / "world-history.sqlite3"
        with closing(sqlite3.connect(temporary)) as db, db:
            db.executescript((DATA / "schema.sql").read_text(encoding="utf-8"))
            db.execute("BEGIN")
            # Policy rows may cite presidential tenures derived from officeholding below.
            db.execute("PRAGMA defer_foreign_keys = ON")
            for table in TABLES:
                columns = [row[1] for row in db.execute(f"PRAGMA table_info({table})")]
                parameters = ", ".join("?" for _ in columns)
                db.executemany(f"INSERT INTO {table} VALUES ({parameters})",
                               records(DATA / f"{table}.csv", columns))
            add_us_presidencies(db)
            verify(db)
        temporary.replace(output)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--output", type=Path, default=ROOT / "build" / "world-history.sqlite3")
    args = parser.parse_args()
    build(args.output)
    print(f"Built and verified {args.output}")


if __name__ == "__main__":
    main()
