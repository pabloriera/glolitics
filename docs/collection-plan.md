# U.S. pilot and worldwide collection plan

The [worldwide governing history plan](world-history.md) expands this pilot to historical territories and all forms of authority. The [U.S. dataset](us-history.md) extends the initial example across the full presidential timeline.

Start with the 2020 U.S. presidential election and the presidential tenure that followed. The first import will cover the complete national popular-vote summary as published, the official electoral-vote totals, the relevant party identities and ballot labels, the presidential transition and tenure, and one documented policy position. The examples below are a source-checked subset for testing the design. A New York example exercises party-line reporting before broader subnational collection.

## Source register for the pilot

| ID | Publisher and source | Locator and use |
| --- | --- | --- |
| US-01 | Federal Election Commission, [Federal Elections 2020](https://www.fec.gov/resources/cms-content/documents/federalelections2020.pdf) | Printed pp. 5–6, national popular-vote summary and inclusion note. The presidential results section gives the polling date. Printed p. 34 covers the New York party-line example. The party abbreviation key on p. 184 identifies `WF`. |
| US-02 | U.S. National Archives, [2020 Electoral College Results](https://www.archives.gov/electoral-college/2020) | President and Vice President summary and the state table's Total row. Use linked certificates if collecting elector counts or ticket details at finer granularity. |
| US-03 | Archived White House, [President Biden](https://bidenwhitehouse.archives.gov/administration/president-biden/) | “The 46th President of the United States” section, paragraph beginning “In 2020,” for the officeholder and swearing-in date. |
| US-04 | Joint Congressional Committee on Inaugural Ceremonies, [60th Inaugural Ceremonies](https://www.inaugural.senate.gov/60th-inaugural-ceremonies/) | January 20, 2025 heading and the paragraph beginning “Donald J. Trump was sworn-in” for the successor's inauguration. |
| US-05 | U.S. Government Publishing Office, [Constitution Annotated, Twentieth Amendment](https://www.govinfo.gov/content/pkg/GPO-CONAN-2017/pdf/GPO-CONAN-2017-10-21.pdf) | Printed p. 2295, Section 1, for the legal transition between presidential terms. |
| US-06 | Democratic Party, [2020 Democratic Party Platform](https://www.presidency.ucsb.edu/documents/2020-democratic-party-platform), archived by the American Presidency Project at UC Santa Barbara | August 17, 2020 document date and “Raising Wages and Promoting Workers' Rights” section for the minimum-wage commitment. |
| US-07 | UN Statistics Division, [Standard country or area codes for statistical use](https://unstats.un.org/unsd/methodology/m49/) | “United States of America” row in the M49 table for the statistical code `840`. |

In the database each source ID resolves to a specific retrieved edition. The register identifies where to look. During ingestion, retain a retrieval timestamp, permitted snapshot and checksum, and field-level evidence links at the locators above. Record the issuing organization separately from an archive host. Confirm terms of use before sharing full source copies.

## Source-checked examples

**Election.** United States presidential general election, cycle year 2020, popular voting date November 3, 2020. Link the contest to the presidency and retain the popular and Electoral College counts as distinct stages. The FEC's national percentages below use its published popular-vote total of 158,429,631. Preserve the FEC's name and party labels as printed. Link confirmed party identities separately. [US-01](#source-register-for-the-pilot)

| FEC result row | FEC ballot labels | Popular votes | Published share | Locator in US-01 |
| --- | --- | ---: | ---: | --- |
| Joseph R. Biden | Democrat, Working Families | 81,283,501 | 51.31% | p. 5 |
| Donald J. Trump | Republican, Conservative | 74,223,975 | 46.85% | p. 5 |
| Jo Jorgensen | Libertarian, Independent | 1,865,535 | 1.18% | p. 5 |
| Howie Hawkins | Green, Green-Rainbow, Independent, Mountain, Pacific Green, Statehood Green | 407,068 | 0.26% | p. 5 |
| Write-In (Miscellaneous) | | 179,740 | 0.11% | p. 5 |
| None of These Candidates (Nevada) | | 14,079 | 0.01% | p. 5 |

**Party-line reporting.** In New York, Biden received 4,858,273 votes on the `D` line and 386,613 on the `WF` line. The FEC reports 5,244,886 as his New York combined total. Keep the two lines and the combined total with their own grain and evidence. Reconcile the two lines to the combined total and exclude the detail lines when summing candidate totals. Treat `WF` (Working Families) as a ballot-line affiliation for this contest and jurisdiction. [US-01, pp. 34 and 184](#source-register-for-the-pilot)

**Electoral outcome.** The National Archives reports 306 electoral votes for Joseph R. Biden Jr. and 232 for Donald J. Trump, out of 538 for president. It identifies Kamala D. Harris as the vice-presidential winner. Use the report's identification of the winners as outcome evidence and keep presidential and vice-presidential measures tied to their respective offices. [US-02](#source-register-for-the-pilot)

**Governing period and officeholding.** Record the Biden presidency and the officeholding for Joseph R. Biden Jr. as separate records spanning January 20, 2021 to January 20, 2025 (exclusive end at day precision). Link the start to Biden's swearing-in, the end to the succeeding term, and the start to the 2020 election outcome. Record the Democratic Party affiliation with its own evidence. The pilot covers the presidency and leaves cabinet membership and other offices for later collection. [US-02 to US-05](#source-register-for-the-pilot)

**Policy observation.** Code the Democratic Party's 2020 platform commitment to reach a federal minimum wage of USD 15 per hour by 2026 as a platform position on minimum wage, within labor and economic policy. The date is the platform's date and 2026 is the commitment's target year. An enacted change would require a separate record and source. Evidence locator for the party, topic, amount, and target is the dated platform and its “Raising Wages and Promoting Workers' Rights” passage. [US-06](#source-register-for-the-pilot)

## U.S. pilot implementation and acceptance

1. Capture the cited source editions and exact locators. Assign stable IDs for the jurisdiction, offices, actors, contest, and entries. Review party joins, including the raw labels used for individual state ballot lines.
2. Transcribe and review all 38 result rows on the national summary's two pages, including minor candidates and residual lines. Preserve source scope and note the inclusion of write-in votes in named candidate totals where documented. Import electoral votes as their own series. Use the New York lines to test a detail report with a combined total.
3. Enter the governing period, officeholding, transitions, and the platform observation. Attach evidence separately to each date, actor role, and policy claim. Run a second-pass review against the sources.
4. Reconcile the national popular-vote rows to 158,429,631 and the presidential elector counts to 538. Reimport the same source edition and verify that it adds no duplicate records. Test a corrected edition and verify the prior edition remains auditable.
5. Verify three queries: the complete results and citations for the 2020 election; who governed the United States on a specified day within Biden's tenure; and the Democratic Party's dated minimum-wage position and evidence. Also verify that the election date falls outside Biden's tenure, and that both the date and status of any uncertain record can be retrieved.

## Worldwide collection plan

| Phase | Coverage and exit criteria |
| --- | --- |
| U.S. pilot | Complete the acceptance checks above. Publish a coverage statement by jurisdiction, office, reporting level, and years. |
| Parliamentary pilot | Use Germany's 2021 federal election to test constituency votes, second votes, seat allocation, parliamentary selection of the chancellor, and named coalition partners with separate effective dates. Require records from the election authority and the relevant parliamentary, appointment, and coalition documents. [Federal Returning Officer results](https://www.bundeswahlleiterin.de/en/bundestagswahlen/2021/ergebnisse/bund-99.html), [Bundestag procedure](https://www.bundestag.de/en/parliament/function/chancellor) |
| Non-electoral pilot | Use Myanmar’s February 2021 military takeover as a candidate case. Exercise a governing body, individual officeholder, takeover, and separate legal and effective authority records. Require dated primary documentation where accessible, independent corroboration, and explicit records of unresolved claims and boundary dates. [Human Rights Watch country report](https://www.hrw.org/world-report/2022/country-chapters/myanmar) |
| Broader rollout | Add national executive tenures and nationally significant elections in batches. Prioritize coverage across regions and government systems, data availability, and languages with reviewer capacity. Extend to territories and subnational governments after national imports can be repeated and audited. Track coverage and gaps for each jurisdiction and time window. |

For each jurisdiction, make a source inventory before collecting data.

- Start election results with electoral authorities, official gazettes, or court-certified records. Use parliamentary records, appointment instruments, government archives, and gazettes for transitions and officeholding. Consult [IPU Parline](https://data.ipu.org/) to discover national parliamentary data and cross-check relevant records.
- Use party platforms, coalition agreements, legislative records, and laws for policy evidence. Keep the language and original wording or a locator. Attach translations and normalized values to the original evidence and identify their translator or method.
- Compare secondary datasets to primary material when both are available. Use reputable independent accounts where primary records are unavailable or contested. Record what each source supports, whether it is independent, and how conflicts were resolved or marked unresolved.
- Register each edition and its usage terms. Capture the source's coverage, units, names, and limitations. Stage raw data before mapping it to common fields. Review actor identity, reconcile result counts, and audit evidence before publication. Retain corrections as new editions or revisions.
- Keep a coverage log with jurisdiction, years, offices, government types, source availability, reviewer, and import status. Mark unavailable records as gaps. Publish coverage alongside any totals or comparisons.

Read the [data model](data-model.md) for table definitions and the [controlled vocabulary](../controlled-vocabulary.md) for field terminology.
