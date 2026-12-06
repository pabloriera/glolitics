# United States presidential history

The worldwide database includes the federal presidency across its full history. The data starts with a short founding timeline in 1774, includes elector selections from the 1788–1789 cycle, and reaches the 2024 presidential election and the presidency that began in 2025.

The federal political compass review traces economic and institutional evidence through 6 December 2026. It locates the published country-year series, identifies which periods use reviewed enacted programmes, and documents gaps by governing scope. [United States political compass review](us-compass-review.md)

## Build and query

Run from the repository root with Python 3 and SQLite 3.37 or later. Python's standard-library SQLite driver is sufficient.

```sh
python3 scripts/build_world_history.py
```

This builds `build/world-history.sqlite3` from the shared [CSV tables and schema](../data/world-history/) and checks the resulting database. The build works offline. Use `--output path/to/file.sqlite3` to select a different destination.

```sh
python3 - <<'PY'
import sqlite3

with sqlite3.connect("build/world-history.sqlite3") as db:
    for row in db.execute("""
        SELECT source_label, party_label, votes, source_url, row_locator
        FROM result_with_source
        WHERE cycle_year = 2024 AND series = 'popular-vote' AND scope = 'national'
        ORDER BY votes DESC
        LIMIT 5
    """):
        print(row)
PY
```

The main query views are `presidency_with_source`, `result_with_source`, `early_return_with_source`, and `popular_report_coverage`. The `election` table identifies the selected president and vice president and their selection methods. The `presidential_succession` table links presidents who left office by death or resignation to the next president. The `policy_source_catalog` table links to party platform documents. The [logical model](data-model.md) describes how this U.S. implementation can expand.

## Coverage

| Records | Period and scope | Source |
| --- | --- | --- |
| Founding events | Five milestones since the First Continental Congress convened on September 5, 1774, including independence and the Articles of Confederation | [Office of the Historian](https://history.state.gov/milestones/1776-1783/continental-congress), [Declaration of Independence](https://www.archives.gov/founding-docs/declaration-transcript), [Articles of Confederation](https://www.archives.gov/milestone-documents/articles-of-confederation) |
| Presidential tenures | All 47 numbered presidencies, involving 45 people, with dated service and nine successions by death or resignation. The House chronology preserves the vice-president labels and dates it publishes. | [U.S. House chronology](https://history.house.gov/Institution/Presidents-Coinciding/Presidents-Coinciding/), [Miller Center biographies](https://millercenter.org/president) |
| Electoral College | All 60 cycles from 1789 through 2024, with national results, state tables, and the House and Senate contingent results for 1800, 1824, and 1836 | [National Archives Electoral College Results](https://www.archives.gov/electoral-college/results) |
| Early elector selections | 447 archival records for 1788–1824, with named electors, recorded affiliations and declared candidates, and reported votes at available geographic levels | [A New Nation Votes, Electoral College](https://elections.lib.tufts.edu/catalog?f%5Boffice_id_ssim%5D%5B%5D=ON056) |
| Presidential popular vote | National summaries and state tables for all 51 cycles from 1824 through 2024. Historical compilations have partial candidate-level coverage. FEC national results cover 2000–2024 and FEC state results cover 2004–2024. | [American Presidency Project election results](https://www.presidency.ucsb.edu/statistics/elections), [Federal Election Commission election results](https://www.fec.gov/introduction-campaign-finance/election-results-and-voting-information/) |
| Policy evidence | 106 linked platform or related documents from 1840–2024 and one coded example from the 2020 Democratic platform | [American Presidency Project's party platform catalog](https://www.presidency.ucsb.edu/node/324129), [2020 Democratic Party Platform](https://www.presidency.ucsb.edu/documents/2020-democratic-party-platform) |

## How to read the data

- Before the Twelfth Amendment, electors voted without separate ballots for president and vice president. Those counts use the `undifferentiated` office. Early elector selections show how electors were chosen. The Tufts records preserve final returns and subunits that can overlap, so use the individual source and level when summing votes.
- Electoral College fields preserve grouped candidates and raw marks from the archive. The `election_summary` table also keeps the archive’s notes and named breakdowns of grouped votes when the source provides them. When the archive provides two totals, as in 1868 for Georgia's disputed votes, both are present under their own report IDs. The Electoral College's reported total can represent the number of electors, with separately reported ballots cast or counted. Contingent results use votes of House state delegations or votes of senators.
- Popular-vote reports retain ballot labels, candidate totals, and residual groups as printed. Detail rows marked `ballot-line` under a candidate subtotal are excluded from the reconciliation view. Historical tables may show only the leading candidates, and some early legislatures chose electors directly. Blank counts remain missing. Election years are available throughout. Exact popular-vote dates are populated for the FEC editions used here, and early elector-selection dates are stored as reported.
- The official national popular-vote rows reconcile to the published totals in all seven FEC editions used here. State detail in the 2020 FEC compilation differs from the published state totals by 460 votes in Texas and one vote in Utah. Both source values remain available in the database. The `popular_report_coverage` view shows the differences. Some FEC editions explicitly exclude categories from their totals. Consult the cited edition's notes before comparing totals across editions.
- The tenure date columns use the Miller Center's inauguration and end dates. The separate House chronology preserves its own service dates, which can differ around oaths, successions, and changes in counting convention. Treat dates as day-level observations and consult both sources for a transition-day question. Career party labels summarize the Miller Center's biographical classifications and can list several parties. Establish dated party membership or governing affiliation with its own evidence.

Each imported report or fact row resolves to a source URL and a table, page, row, or section locator. `source.csv` records the retrieved edition's publisher, retrieval time, and SHA-256 fingerprint. Raw labels and source totals are retained where they affect interpretation. The catalog documents where to find party positions. Policy coding and linking historical party aliases to stable identities remain separate collection work.

## Refreshing or extending the collection

Run `python3 scripts/collect_us_history.py /path/to/snapshots --output /path/to/staging` to normalize source snapshots into a fresh staging directory. Review the staged rows and merge the changed records into the shared CSV tables before building. The collector requires `lxml` and expects PDF text generated with `pdftotext -layout`. Keep source snapshots outside the checkout.

| Path | Snapshot |
| --- | --- |
| `nara/YEAR`, `app/YEAR` | National Archives electoral pages for each cycle and APP historical popular-vote pages from 1824 through 2000 |
| `miller-pages/SLUG`, `house` | Miller Center profiles by site slug and the House chronology |
| `tufts-pages/ID` | Individual Tufts catalog entries identified in the source register |
| `fec-YEAR`, `fec-YEAR.txt` | FEC PDF and layout text from 2000 through 2020 at four-year intervals |
| `fec-2024-small`, `fec-2024.txt` | FEC 2024 presidential results PDF and its layout text |
| `continental`, `declaration`, `articles` | Office of the Historian and National Archives founding documents |
| `platform-2020`, `platform-chronology` | Archived 2020 platform and the APP national party platform catalog |

Use the URLs in the [source register](../data/world-history/source.csv). Preserve the retrieval time on each snapshot when copying it. For an exact refresh of the current release, verify snapshot checksums against the register before rebuilding. For newer source editions, review changed raw values, result totals, and citations in a work branch before publishing.

The remaining U.S. collection is tracked in [todo.md](../todo.md). Priorities include historical minor-candidate returns, documented party identities and policy coding, congressional and state offices, and wider pre-constitutional coverage. The [worldwide collection plan](collection-plan.md) describes the next cross-country tests.
