"""Normalize the U.S. presidential source snapshots documented in docs/us-history.md."""

from __future__ import annotations

import argparse
import csv
import re
from collections import defaultdict
from datetime import datetime, timezone
from hashlib import sha256
from pathlib import Path

from lxml import html

YEARS = (1789, *range(1792, 2025, 4))
NARA = "https://www.archives.gov/electoral-college/"
APP = "https://www.presidency.ucsb.edu/statistics/elections/"
MILLER = "https://millercenter.org/president/"
TUFTS = "https://elections.lib.tufts.edu/catalog/"
FEC = "https://www.fec.gov/resources/cms-content/documents/"
FEC_DOCUMENTS = {
    2000: "https://www.fec.gov/documents/1556/federalelections00.pdf",
    2004: "https://www.fec.gov/documents/1632/federalelections2004.pdf",
    2008: "https://www.fec.gov/documents/1665/federalelections2008.pdf",
    2012: "https://www.fec.gov/documents/1689/federalelections2012.pdf",
    2016: "https://www.fec.gov/documents/1889/federalelections2016.pdf",
    2020: f"{FEC}federalelections2020.pdf",
}
POLL_DATES = {2000: "2000-11-07", 2004: "2004-11-02", 2008: "2008-11-04", 2012: "2012-11-06",
              2016: "2016-11-08", 2020: "2020-11-03", 2024: "2024-11-05"}
HOUSE = "https://history.house.gov/Institution/Presidents-Coinciding/Presidents-Coinciding/"
PLATFORM = "https://www.presidency.ucsb.edu/documents/2020-democratic-party-platform"


def text(element):
    pieces = element.xpath(".//text()[not(ancestor::sup)]")
    return " ".join(" ".join(pieces).split())


def cells(row):
    return [text(cell) for cell in row.xpath("./th|./td")]


def table_rows(table):
    return table.xpath("./thead/tr|./tbody/tr|./tfoot/tr|./tr")


def number(raw):
    raw = raw.strip().replace(",", "")
    match = re.fullmatch(r"(\d+)[*†‡#]*", raw)
    return int(match[1]) if match else None


def share(raw):
    match = re.fullmatch(r"(\d+(?:\.\d+)?|\.\d+)\s*%?[*†‡#]*", raw)
    return match[1] if match else None


def date(raw):
    return datetime.strptime(raw, "%B %d, %Y").date().isoformat()


def without_marks(raw):
    return re.sub(r"\s*\[[^]]+\]|\s*\((?:\d+|[xX])\)\s*$|[*†‡#]+$", "", raw).strip()


def result_kind(label):
    return "residual" if re.match(r"^(others?|othes|various|scattering|scattered|none of|write[- ]?in)", label, re.I) else "entry"


class History:
    def __init__(self, snapshots):
        self.snapshots = snapshots
        self.tables = defaultdict(list)

    def source(self, source_id, filename, url, publisher, title):
        path = self.snapshots / filename
        captured = datetime.fromtimestamp(path.stat().st_mtime, timezone.utc).isoformat(timespec="seconds")
        self.tables["source"].append((
            source_id, url, publisher, title, captured, sha256(path.read_bytes()).hexdigest(),
        ))
        return source_id

    def doc(self, filename):
        return html.parse(str(self.snapshots / filename))

    def report(self, report_id, year, series, unit, scope, status, total, total_label, source, locator):
        self.tables["result_report"].append((
            report_id, year, series, unit, scope, status, total, total_label, source, locator,
        ))

    def result(self, report, row, office, label, raw_votes, raw_share, party, running_mate, locator, kind=None):
        count = number(raw_votes.strip("[]"))
        self.tables["result_row"].append((
            report, row, office, kind or result_kind(label), label, party, running_mate, count,
            share(raw_share.strip("[]")), raw_votes, raw_share, locator,
        ))

    def electoral_college(self, year):
        source = self.source(f"nara-{year}", f"nara/{year}", f"{NARA}{year}", "U.S. National Archives", f"{year} Electoral College Results")
        tables = self.doc(f"nara/{year}").xpath("//table")
        summary_rows = {re.sub(r"[*:]$", "", values[0]): values[1:] for row in table_rows(tables[0])
                        if len(values := cells(row)) >= 2}
        summary = {label: values[0] for label, values in summary_rows.items()}
        president = without_marks(summary["President"])
        vice_president = without_marks(summary["Vice President"])
        # The summary heading shows the plurality leader in 1824.
        if year == 1824:
            president = "John Quincy Adams"
        method = "House contingent election" if year in (1800, 1824) else "Electoral College"
        vp_method = "Senate contingent election" if year == 1836 else "Electoral College"
        polling_date = POLL_DATES.get(year)
        date_source = f"fec-{year}" if polling_date else None
        date_locator = None
        if polling_date:
            date_locator = ("p. 1, General Election Date" if year == 2024
                            else "Official General Election Results for United States President title page")
        self.tables["election"].append((
            year, president, vice_president, method, vp_method, polling_date,
            source, "Summary and Notes" if year in (1800, 1824, 1836) else "Summary", date_source, date_locator,
        ))
        for field, values in summary_rows.items():
            raw = " | ".join(values)
            party = re.search(r"\[([^]]+)\]", raw) if field in {
                "President", "Main Opponent", "Vice President", "V.P. Opponent",
            } else None
            self.tables["election_summary"].append((
                year, field, raw, party[1] if party else None, source, f"Summary, {field} row",
            ))
        rows = [cells(row) for row in table_rows(tables[1])]
        if year == 1789:
            columns = rows[0][1:]
            totals = rows[-1][1:]
            for index, (unit, raw_total) in enumerate(zip(columns, totals, strict=True), 1):
                report = f"{source}-{index}"
                scope = "national" if unit == "Total" else "state"
                self.report(report, year, "electoral-vote", unit, scope, "official", number(raw_total),
                            "electors (NARA total)", source, f"Electoral vote table, {unit} column")
                for row, values in enumerate(rows[1:-1], 1):
                    self.result(report, row, "undifferentiated", values[0], values[index], "", "", "",
                                f"{unit} column, {values[0]} row")
            return
        header = table_rows(tables[1])[0].xpath("./th|./td")
        offices = []
        for group in header[2:]:
            heading = text(group).lower()
            office = "undifferentiated" if " and " in heading else (
                "vice-president" if "vice" in heading else "president"
            )
            offices.extend([office] * int(group.get("colspan", "1")))
        candidates = rows[1]
        if len(offices) != len(candidates):
            raise ValueError(f"{year}: Electoral College header mismatch")
        for index, values in enumerate(rows[2:], 1):
            if len(values) != len(candidates) + 2:
                if len(values) < 3 or not values[0] or values[0].startswith("Notes"):
                    continue
                raise ValueError((year, values))
            unit, raw_total, *votes = values
            scope = "national" if unit.lower().startswith("total") else "state"
            report = f"{source}-{index}"
            locator = f"Electoral vote table, {unit} row"
            self.report(report, year, "electoral-vote", unit, scope, "official", number(raw_total),
                        "electors (NARA total)", source, locator)
            for row, (label, office, raw) in enumerate(zip(candidates, offices, votes, strict=True), 1):
                self.result(report, row, office, label, raw, "", "", "", f"{label} column")
        contingent = {
            1800: ("president", "state delegations", (("Thomas Jefferson", 10), ("Aaron Burr", 4), ("No choice", 2))),
            1824: ("president", "state delegations", (("John Quincy Adams", 13), ("Andrew Jackson", 7), ("William H. Crawford", 4))),
            1836: ("vice-president", "senators voting", (("Richard M. Johnson", 33), ("Francis Granger", 16))),
        }.get(year)
        if contingent:
            office, unit, totals = contingent
            report = f"{source}-contingent"
            self.report(report, year, "contingent-vote", "United States", "national", "official",
                        sum(value for _, value in totals), unit, source, "Summary, Notes")
            for row, (label, total) in enumerate(totals, 1):
                self.result(report, row, office, label, str(total), "", "", "", f"Notes, {label}",
                            "residual" if label == "No choice" else "entry")

    def popular(self, year):
        doc = self.doc(f"app/{year}")
        table_elements = [table_rows(table) for table in doc.xpath("//table")]
        tables = [[cells(row) for row in table] for table in table_elements]
        summary = next((rows for rows in reversed(tables) if rows and "Popular Vote" in rows[0]), None)
        if summary is None:
            return False
        source = self.source(f"app-{year}", f"app/{year}", f"{APP}{year}", "American Presidency Project, UC Santa Barbara", f"{year} presidential election")
        for rows, elements in zip(tables, table_elements, strict=True):
            self.app_state_results(year, source, rows, elements)
        if year in FEC_DOCUMENTS:
            return True
        totals = [number(row[1]) for rows in tables for row in rows if len(row) >= 2 and row[0].lower() in ("total", "totals")]
        totals = [value for value in totals if value is not None]
        total = totals[-1] if totals else None
        report = f"{source}-national"
        self.report(report, year, "popular-vote", "United States", "national", "historical-compiled",
                    total, "APP published total" if total is not None else "", source,
                    "National nominees table and state Totals row where present")
        for index, row in enumerate(summary[2:], 1):
            if len(row) < 7 or number(row[-2]) is None or share(row[-1]) is None:
                break
            if year <= 2012:
                _, party, _, nominee, mate, *_ = row
            else:
                party, _, nominee, *rest = row
                mate = rest[0] if len(row) == 8 else ""
            self.result(report, index, "president", nominee, row[-2], row[-1], party, mate,
                        f"National nominees table, {nominee} row")
        return True

    def app_state_results(self, year, source, rows, elements):
        for index, headings in enumerate(rows):
            if len(headings) < 3 or headings[0].upper() not in ("STATE", "STATES"):
                continue
            if headings[2] == "Votes":
                columns = elements[index - 1].xpath('./td[strong or .//strong]|./th[strong or .//strong]')
                candidates = [(text(col.xpath(".//strong")[0]), text(col.xpath(".//em")[0])) for col in columns]
            else:
                party_heading = rows[index - 1] if headings[1] == "Votes" else headings
                if headings[1] == "Votes":
                    names = rows[index - 2]
                elif rows[index + 1][:1] == ["Votes"]:
                    names = rows[index - 1]
                else:
                    names = rows[index + 1]
                candidates = list(zip(names, party_heading[2:], strict=True))
            if not candidates:
                raise ValueError(f"{year}: APP state candidate columns missing")
            for row_index, row in enumerate(rows[index + 1:], index + 2):
                if not row or not row[0] or row[0].lower() in ("total", "totals"):
                    continue
                if len(row) != 2 + 3 * len(candidates):
                    continue
                unit, raw_total, *values = row
                total = number(raw_total)
                if total is None and all(number(v) is None for v in values[::3]):
                    continue
                report = f"{source}-state-{row_index}"
                locator = f"State popular-vote table, {unit} row"
                self.report(report, year, "popular-vote", unit, "state", "historical-compiled", total,
                            "APP published state total" if total is not None else "", source, locator)
                for col, (label, party) in enumerate(candidates, 1):
                    raw_count, raw_share, _ = values[(col - 1) * 3:col * 3]
                    self.result(report, col, "president", label, raw_count, raw_share, party, "",
                                f"{unit} row, {label} column")
            break

    def collect_tenures(self):
        house = self.source("house-presidents", "house", HOUSE, "U.S. House History, Art & Archives",
                            "Presidents, Vice Presidents, & Coinciding Sessions of Congress")
        by_number = {}
        current_number = None
        succession_reasons = {"4": "death in office", "12": "resignation"}
        for row in table_rows(self.doc("house").xpath("//table")[0])[1:]:
            ordinal, name, vp, years, congresses = cells(row)
            if ordinal:
                current_number = int(ordinal.rstrip("."))
            by_number[current_number] = name
            footnotes = [mark.text_content().strip() for mark in row.xpath("./td[2]//sup")]
            for mark in footnotes:
                if mark in succession_reasons:
                    self.tables["presidential_succession"].append((
                        current_number, current_number + 1, succession_reasons[mark], house,
                        f"{name} row and footnote {mark}; successor row",
                    ))
            self.tables["office_chronology"].append((
                len(self.tables["office_chronology"]) + 1, current_number, name, vp, years, congresses,
                house, f"{name}, Years of Service {years}",
            ))
        for path in sorted((self.snapshots / "miller-pages").iterdir()):
            if not path.is_file():
                continue
            slug = path.name
            doc = self.doc(f"miller-pages/{slug}")

            def label_values(label):
                return doc.xpath(f'//label[normalize-space()="{label}"]/following-sibling::div')

            starts = [date(text(cell)) for node in label_values("Inauguration Date") for cell in node.xpath(".//time")]
            ends = [date(text(cell)) for node in label_values("Date Ended") for cell in node.xpath(".//time")]
            ordinals = [int(value) for node in label_values("President Number") for value in text(node).split()]
            parties = [text(node) for node in label_values("Political Party")]
            source = self.source(f"miller-{slug}", f"miller-pages/{slug}", f"{MILLER}{slug}", "Miller Center, University of Virginia", by_number[ordinals[0]])
            self.tables["political_actor"].append((f"us-president-{slug}", by_number[ordinals[0]], "person", house, f"President {ordinals[0]} row"))
            if len(ends) < len(starts):
                if ordinals[-1] != 47 or len(ends) != len(starts) - 1:
                    raise ValueError(f"{slug}: unexpected missing end date")
                ends.append(None)
            for ordinal, start, end in zip(ordinals, starts, ends, strict=True):
                self.tables["officeholding"].append((
                    ordinal, f"us-president-{slug}", start, end, "ongoing" if end is None else "recorded",
                    parties[0] if parties else None, source, "Inauguration Date, Date Ended, President Number, Political Party",
                ))

    def fec_results(self, year):
        source = self.source(f"fec-{year}", f"fec-{year}", FEC_DOCUMENTS[year],
                             "Federal Election Commission", f"Federal Elections {year}")
        pages = (self.snapshots / f"fec-{year}.txt").read_text().split("\f")
        summary = [(p, block) for p, block in enumerate(pages, 1)
                   if f"{year} PRESIDENTIAL POPULAR VOTE SUMMARY" in block and "Candidate (Party Label)" in block]
        summary = [item for index, item in enumerate(summary) if item[0] == summary[0][0] + index]
        total = re.search(r"^\s*Total:\s*([\d,]+)", summary[-1][1], re.M)
        if not total:
            raise ValueError(f"FEC {year}: summary total missing")
        page_range = f"PDF p. {summary[0][0]}" if len(summary) == 1 else f"PDF pp. {summary[0][0]}–{summary[-1][0]}"
        report = f"{source}-national"
        self.report(report, year, "popular-vote", "United States", "national", "official", number(total[1]),
                    "FEC published popular vote total", source, f"{page_range}, Presidential Popular Vote Summary")
        index = 0
        for page, block in summary:
            data = re.split(r"[Pf]ercent of Popular Vote", block, maxsplit=1)[1]
            pending = ""
            for line in data.splitlines():
                line = line.strip()
                if not line:
                    continue
                if line.startswith(("Total:", "(Continued on Next Page)")):
                    break
                match = re.fullmatch(r"(.+?)\s{2,}([\d,]+)\*?\s+((?:\d*\.\d+)%?)", line)
                if not match:
                    pending = " ".join((pending, line)).strip()
                    continue
                label = " ".join((pending, match[1])).strip()
                if year == 2000:
                    label = label.replace("J ames", "James").replace("J .", "J.").replace("F .", "F.")
                pending = ""
                party = ""
                designation = re.fullmatch(r"(.+) \(([^()]*)\)", label)
                if designation and result_kind(label) == "entry":
                    label, party = designation.groups()
                index += 1
                self.result(report, index, "president", label, match[2], match[3], party, "",
                            f"PDF p. {page}, {label} row")
        if year >= 2004:
            self.fec_state_results(year, source, pages)

    def fec_state_results(self, year, source, pages):
        sections = {}
        unit = None
        for page, block in enumerate(pages, 1):
            if f"{year} PRESIDENTIAL GENERAL ELECTION RESULTS" not in block:
                continue
            lines = block.splitlines()
            for index, line in enumerate(lines):
                line = line.strip()
                following = lines[index + 1].strip() if index + 1 < len(lines) else ""
                if line.isupper() and following.startswith("(") and "Electoral Vote" in following:
                    unit = line.title()
                    sections[unit] = {"rows": [], "total": None, "total_locator": None}
                    continue
                if unit is None:
                    continue
                section = sections[unit]
                total = re.fullmatch(r"Total (?:State |District )?Votes:\s*([\d,]+)[*†‡]?", line, re.I)
                if total:
                    section["total"] = number(total[1])
                    section["total_locator"] = f"PDF p. {page}, {unit} Total State Votes"
                    continue
                if not re.search(r"\d\.\d\d%\]?[*†‡]*$", line):
                    continue
                match = re.fullmatch(
                    r"(.+?)\s{2,}(?:(Combined Parties:|[A-Z0-9-]+)\s+)?(\[?[\d,]+\]?)\s+(\[?[\d.]+%\]?)[*†‡]*",
                    line,
                )
                if not match:
                    raise ValueError((year, page, unit, line))
                section["rows"].append((page, *match.groups()))
        if year == 2016:
            # Idaho's detail subtotal is blank. Its value appears in the FEC summary grid.
            section = sections["Idaho"]
            for page, block in enumerate(pages, 1):
                if "2016 PRESIDENTIAL ELECTORAL AND POPULAR VOTE" not in block:
                    continue
                row = next(line for line in block.splitlines() if line.split()[:1] == ["ID"])
                section["total"] = number(row.split()[-1])
                section["total_locator"] = f"PDF p. {page}, Presidential Electoral and Popular Vote, Idaho total"
                break
        if len(sections) != 51 or any(s["total"] is None for s in sections.values()):
            raise ValueError(f"FEC {year}: incomplete state result coverage")
        for unit, section in sections.items():
            report = f"{source}-state-{unit.lower().replace(' ', '-')}"
            self.report(report, year, "popular-vote", unit, "state", "official", section["total"],
                        "FEC published state total", source, section["total_locator"])
            for index, (page, label, party, raw_count, raw_share) in enumerate(section["rows"], 1):
                detail = raw_count.startswith("[")
                kind = "ballot-line" if detail else "subtotal" if party == "Combined Parties:" else None
                self.result(report, index, "president", label, raw_count, raw_share, party, "",
                            f"PDF p. {page}, {unit}, {label}", kind)

    def modern(self):
        for year in FEC_DOCUMENTS:
            self.fec_results(year)
        self.fec_2024()

    def policy_sources(self):
        catalog = self.source(
            "app-platform-catalog", "platform-chronology", "https://www.presidency.ucsb.edu/node/324129",
            "American Presidency Project, UC Santa Barbara", "National Political Party Platforms, 1840–2024",
        )
        year = None
        for row in table_rows(self.doc("platform-chronology").xpath("//table")[0])[1:]:
            values = row.xpath("./td")
            if len(values) == 6:
                year = int(text(values.pop(0)))
            if len(values) != 5:
                continue
            party, _, nominee, _, _ = values
            url = party.xpath(".//a/@href")
            if url:
                self.tables["policy_source_catalog"].append((
                    len(self.tables["policy_source_catalog"]) + 1, year, text(party), text(nominee), url[0],
                    catalog, f"{year} section, {text(party)} row",
                ))

        policy_source = self.source("app-platform-2020", "platform-2020", PLATFORM,
                                    "Democratic Party (archived by UC Santa Barbara)", "2020 Democratic Party Platform")
        self.tables["policy_observation"].append((
            "us-dem-2020-minimum-wage", "Democratic Party", "minimum-wage", "platform-position",
            "2020-08-17", "Raise the federal minimum wage to USD 15 per hour by 2026.",
            2026, policy_source, "Raising Wages and Promoting Workers’ Rights",
        ))

    def fec_2024(self):
        source = self.source("fec-2024", "fec-2024-small", f"{FEC}2024presgeresults.pdf",
                             "Federal Election Commission", "Official 2024 Presidential General Election Results")
        report = f"{source}-national"
        self.report(report, 2024, "popular-vote", "United States", "national", "official", 155238302,
                    "FEC published popular vote total", source, "pp. 2–6, Total and Percentage rows")
        pages = (self.snapshots / "fec-2024.txt").read_text().split("\f")
        # The name and party lines in pp. 7–8 expand the surname headers in pp. 2–6.
        candidates = (
            (("Shiva Ayyadurai", "IND, NPY"), ("Jay J Bowman", "IND"), ("Claudia De La Cruz", "IND, PAF, PSL, SLF, SLP, UN, WP"), ("Richard Duncan", "NON"), ("Laura Ebke", "LPU")),
            (("Lucifer “Justin Case” Everylove", "UN"), ("Rachele Fruit", "IND, SWP"), ("Chris Garrity", "IND"), ("Kamala D. Harris", "D, DFL, DNL, WF"), ("Blake Huber", "APV"), ("Robert F. Kennedy, Jr.", "AIP, IDE, IND, NLP, NPA, PC, PET, TK, UN, WTP")),
            (("Joseph Kishore", "NPA, SEP"), ("Chase Oliver", "IND, LBF, LIB, LPN"), ("Mattie Preston", "GTJ"), ("Joel Skousen", "CON, IAP"), ("Peter Sonski", "ASF, ASP, IND, OTH, SOL"), ("Jill Stein", "BP, GPF, GR, GRE, IND, KYP, MTP, OTH, PET, PG, WG")),
            (("William P. Stodden", "SOC"), ("Vermin Supreme", "C"), ("Randall A. Terry", "AMC, CON, CPF, IND, MSC, USC, UST"), ("Donald J. Trump", "R, C"), ("Robert “Robby” Wells", "PTY")),
            (("Cornel West", "AUR, IND, JFA, LMN, NPA, PAJ, PRO, UC, UN, UPC"), ("Michael Wood", "P"), ("None of These Candidates", ""), ("Write-In Votes (Scattered)", "")),
        )
        row = 0
        states = defaultdict(list)
        totals_by_state = {}
        for page, labels in enumerate(candidates, 2):
            block = pages[page - 1]
            total_row = re.search(r"^Total:.*$", block, re.M)[0]
            columns = list(re.finditer(r"[\d,]+", total_row))
            percentages = re.search(r"^Percentage:\s+(.*)$", block, re.M)[1].split()
            for (label, party), count, percent in zip(labels, columns[:len(labels)], percentages, strict=True):
                row += 1
                extra = "; pp. 7–8, ballot designations" if party else ""
                self.result(report, row, "president", label, count[0], percent, party, "",
                            f"p. {page}, Total and Percentage rows{extra}")
            for line in block.splitlines():
                if not re.match(r"^[A-Z]{2}\s", line):
                    continue
                state = line[:2]
                indexes = set()
                for raw in re.finditer(r"[\d,]+", line):
                    index = min(range(len(columns)), key=lambda i: abs(columns[i].end() - raw.end()))
                    if index in indexes or abs(columns[index].end() - raw.end()) > 6:
                        raise ValueError((page, state, raw[0]))
                    indexes.add(index)
                    if page == 6 and index == len(labels):
                        totals_by_state[state] = number(raw[0])
                    else:
                        label, _ = labels[index]
                        states[state].append((page, label, raw[0]))
        if len(states) != 51 or set(states) != set(totals_by_state):
            raise ValueError("FEC 2024: incomplete state result coverage")
        for state, results in sorted(states.items()):
            report = f"{source}-state-{state.lower()}"
            self.report(report, 2024, "popular-vote", state, "state", "official", totals_by_state[state],
                        "FEC published state total", source, f"p. 6, {state} Total Votes")
            for index, (page, label, raw) in enumerate(results, 1):
                self.result(report, index, "president", label, raw, "", "", "", f"p. {page}, {state} row")

    def early_electors(self):
        for path in sorted((self.snapshots / "tufts-pages").iterdir()):
            slug = path.name
            doc = self.doc(f"tufts-pages/{slug}")
            title = text(doc.xpath("//h1[normalize-space()]")[0])
            metadata = {text(dt).rstrip(":"): text(dt.getnext()) for dt in doc.xpath("//dt")
                        if dt.getnext() is not None and dt.getnext().tag == "dd"}
            event_year = int(re.search(r"\b\d{4}\b", title)[0])
            cycle = max(1789, event_year)
            source = self.source(f"tufts-{slug}", f"tufts-pages/{slug}", f"{TUFTS}{slug}",
                                 "A New Nation Votes, Tufts University and American Antiquarian Society", title)
            self.tables["elector_selection"].append((
                slug, cycle, title, metadata.get("Date"), metadata.get("State"),
                metadata.get("Type"), metadata.get("Iteration"), source, "Election metadata",
            ))
            table = doc.xpath('//table[contains(@class,"election-results-table")]')[0]
            candidates = table.xpath('.//tr[@class="candidate-row"]/th[position() > 1]')
            affiliations = table.xpath('.//tr[@class="affiliation-row"]/td')
            declarations = table.xpath('.//tr[@class="declared-for-row"]/td')

            def clean(cell):
                return " ".join(" ".join(cell.xpath('.//text()[not(ancestor::a[contains(@class,"link4")])]')).split())

            for index, candidate in enumerate(candidates, 1):
                link = candidate.xpath('./a[not(contains(@class,"link4"))]/@href')
                self.tables["elector_candidate"].append((
                    slug, index, clean(candidate), clean(affiliations[index - 1]) if index <= len(affiliations) else None,
                    clean(declarations[index - 1]) if index <= len(declarations) else None, link[0] if link else None,
                ))
            for row, unit_row in enumerate(table.xpath('.//tr[@class="overview-row" or starts-with(@class,"sub-unit-row")]'), 1):
                unit_cell = unit_row.find("th")
                unit = clean(unit_cell)
                depth = re.search(r"sub-unit-row(\d+)", unit_row.get("class", ""))
                for col, cell in enumerate(unit_row.xpath("./td"), 1):
                    raw = clean(cell)
                    value = number(raw)
                    if value is None and raw in ("", "-"):
                        continue
                    if col > len(candidates):
                        raise ValueError((title, unit, col, raw))
                    self.tables["elector_vote_return"].append((
                        slug, row, col, unit, int(depth[1]) if depth else None, value, raw,
                    ))

    def founding_events(self):
        continental = self.source(
            "state-continental-congress", "continental",
            "https://history.state.gov/milestones/1776-1783/continental-congress",
            "U.S. Department of State, Office of the Historian", "The Continental Congress",
        )
        declaration = self.source(
            "nara-declaration", "declaration", "https://www.archives.gov/founding-docs/declaration-transcript",
            "U.S. National Archives", "Declaration of Independence: A Transcription",
        )
        articles = self.source(
            "nara-articles", "articles", "https://www.archives.gov/milestone-documents/articles-of-confederation",
            "U.S. National Archives", "Articles of Confederation (1777)",
        )
        self.tables["founding_event"].extend((
            ("us-first-continental-congress", "1774-09-05", "First Continental Congress convenes",
             "Colonial delegates meet in Philadelphia.", continental, "Paragraph beginning ‘The Congress first met’"),
            ("us-second-continental-congress", "1775-05-10", "Second Continental Congress convenes",
             "The Continental Congress later acts as the de facto national government during the Revolution.",
             continental, "Paragraphs beginning ‘On October 21’, ‘By the time Congress met again’, and ‘As British authority crumbled’"),
            ("us-declaration", "1776-07-04", "Declaration of Independence adopted",
             "The Continental Congress declares independence from Great Britain.", declaration, "Transcription, heading and final paragraph"),
            ("us-articles-adopted", "1777-11-15", "Articles of Confederation adopted",
             "The Continental Congress adopts the Articles.", articles, "Introduction to the Articles"),
            ("us-articles-in-force", "1781-03-01", "Articles of Confederation take effect",
             "The Congress of the Confederation comes into being after Maryland's ratification.", articles, "Paragraph beginning ‘By 1779’"),
        ))

    def write(self, output):
        output.mkdir(parents=True, exist_ok=True)
        for table, rows in sorted(self.tables.items()):
            with (output / f"{table}.csv").open("x", encoding="utf-8", newline="") as file:
                header = COLUMNS[table].split()
                if any(len(row) != len(header) for row in rows):
                    raise ValueError(f"{table}: incorrect column count")
                writer = csv.writer(file, lineterminator="\n")
                writer.writerow(header)
                writer.writerows(rows)


COLUMNS = {
    "source": "id url publisher title retrieved_at sha256",
    "election": "cycle_year president vice_president selection_method vice_president_method popular_poll_date source_id locator poll_source_id poll_locator",
    "election_summary": "cycle_year source_field source_value party_label source_id locator",
    "result_report": "id cycle_year series reporting_unit scope status total total_label source_id locator",
    "result_row": "report_id row_number office row_kind source_label party_label running_mate votes share_percent votes_raw share_raw locator",
    "political_actor": "id name kind source_id locator",
    "officeholding": "presidency_number actor_id start_date end_date end_status career_party_label source_id locator",
    "elector_selection": "id cycle_year title date_as_reported state election_type iteration source_id locator",
    "elector_candidate": "selection_id column_number elector_name party_label declared_for profile_path",
    "elector_vote_return": "selection_id report_row column_number reporting_unit subunit_depth votes votes_raw",
    "presidential_succession": "outgoing_presidency incoming_presidency basis source_id locator",
    "founding_event": "id event_date label summary source_id locator",
    "policy_source_catalog": "id cycle_year party_label nominee_label document_url source_id locator",
    "policy_observation": "id actor_label topic kind statement_date summary target_year source_id locator",
    "office_chronology": "id presidency_number president vice_president service_as_reported congresses source_id locator",
}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("snapshots", type=Path)
    parser.add_argument("--output", type=Path, required=True, help="directory for staged CSVs")
    args = parser.parse_args()
    if args.output.exists() and (not args.output.is_dir() or any(args.output.iterdir())):
        parser.error("--output must be a new or empty staging directory")
    history = History(args.snapshots)
    for year in YEARS:
        history.electoral_college(year)
        if 1824 <= year <= 2000 and not history.popular(year):
            raise ValueError(f"{year}: missing popular result table")
    history.collect_tenures()
    history.modern()
    history.early_electors()
    history.founding_events()
    history.policy_sources()
    history.write(args.output)


if __name__ == "__main__":
    main()
