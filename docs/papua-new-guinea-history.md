# Papua New Guinea governing history

Papua New Guinea is **54th** in the surface-area queue. This initial review assesses sources for **1526 onward** across the present country and the jurisdictions that preceded it. Tok Pisin and German histories and Wikidata guided discovery. The shared database includes local and customary government, overlapping colonial and wartime authorities, and the national and autonomous governments. [Shared tables](../data/world-history/) · [Coverage register](../data/world-history/coverage_review.csv) · [Tok Pisin chronology](https://tpi.wikipedia.org/wiki/Papua_Niugini) · [German chronology](https://de.wikipedia.org/wiki/Deutsch-Neuguinea) · [Wikidata](https://www.wikidata.org/wiki/Q691)

| Period or scope | Evidence in the database | Research still open |
| --- | --- | --- |
| Customary and village authorities | A dated account of To’uluwa, the Tabalu chief at Omarakana, identifies villages in Kiriwina subject to his authority alongside colonial administration. North Mekeo and Tolai research entries describe local governing structures. | Find dated officeholders and territorial evidence, especially from 1526 through the nineteenth century. Extend named village and clan authorities in the Highlands, the mainland coastal areas and the islands. |
| German and British colonial administration | The Port-Breton settlement and its sponsor’s wider claim, the German chartered company and imperial authorities, British New Guinea, and the Australian Territory of Papua. | Verify early district boundaries and officers, company transfers and local political relationships. |
| Australian administration and occupation | Australian military, mandate and trusteeship authorities, the separate legal status of Papua and New Guinea within the joint administration, and wartime commands in the mainland sectors, New Britain and Bougainville. | Locate wartime civil and district rosters and evidence for changing areas of control. |
| Independence and national government | Self-government from 1973, independence in 1975, sovereigns, governors-general and acting holders, prime ministers, and the competing claims during the 2011 constitutional crisis. | Extend earlier assembly elections, provincial and local-level government, and appointment notices. |
| Bougainville and local government | North Solomons provincial and claimant authorities, the 2001 peace settlement, autonomous presidents, the 2019 referendum, the 2025 election and executive council, and the 2026 framework for a possible transition. Motu Koita Assembly records include the 2025 chair and the named elected members. | Verify village authorities, earlier and complete regional and local returns, and the parliamentary division in the final proceeding record. |

The **Papua and New Guinea Act 1949** established one administration for the Territory of Papua and the Territory of New Guinea. New Guinea remained a UN trust territory while Papua retained its separate status. The database preserves that legal overlap until independence on 16 September 1975. During the Second World War, separate records cover Japanese and Allied sectors and the Australian New Guinea Administrative Unit’s civil duties. [Australian Act, Part III](https://www.legislation.gov.au/C1949A00009/asmade/1949-03-25/text/original/epub/OEBPS/document_1/document_1.html) · [UN trusteeship records](https://research.un.org/en/docs/tc/newguinea) · [Independence Act](https://www.legislation.gov.au/C2004A01408/asmade/1975-09-09/text/original/epub/OEBPS/document_1/document_1.html) · [Australian War Memorial campaign history](https://www.awm.gov.au/collection/RCDIG1070206)

The 2019 Bougainville referendum commission recorded **176,928 votes for independence**, **3,043 for greater autonomy** and **1,096 informal ballots**. Independence received **97.71% of all ballots** and **98.31% of votes for the two options**. The 2001 agreement reserves the final decision to Papua New Guinea’s National Parliament after consultation. The joint body endorsed the Melanesian Framework on 5 August 2026, with implementation conditional on Parliament’s approval. On 2 December 2026 the National Parliament voted against ratification according to the report of the division and the autonomous officials’ contemporaneous statements. The detailed account records 25 in favor, 81 against and an affirmative threshold of 89. A separate PM Media transcript states that the threshold was met. The source conflict and the government’s proposed 15-year enhanced self-government pathway are documented in the political feature review. [Commission’s final figures](https://bougainville-referendum.org/brc-says-farewell-with-handover-of-final-report/index.html) · [Peace Agreement, paragraph 311](https://abg.gov.pg/uploads/documents/BOUGAINVILLE_PEACE_AGREEMENT_2001.pdf) · [Melanesian Framework](https://abg.gov.pg/uploads/documents/7_Melanesian_Framework.pdf) · [Reported division](https://www.pmnec.gov.pg/pm-marape-assures-bougainville-that-peace-process-will-continue-following-historic-parliamentary-vote-proposes-15-year-pathway-towards-enhanced-self-government/) · [Official autonomous response](https://abg.gov.pg/index.php?/news/read/statement-from-president-on-ratification-by-national-parliament) · [Political feature review and conflicting account](papua-new-guinea-compass-review.md)

Papua New Guinea’s public broadcaster reported **90,448 first-preference votes** for Ishmael Toroama at his 26 September 2025 declaration. The declaration and later quality-check reports give different majority thresholds. The records retain both figures with their sources. Toroama was sworn in on 6 October, the day the commission returned the 45 regional writs. The full executive council followed the caretaker council later in October. [Declaration report](https://www.nbc.com.pg/post/26962/toroama-secures-second-term-renews-mandate-for-bougainville-independence) · [Quality-check report](https://www.rnz.co.nz/news/pacific/574420/ishmael-toroama-secures-second-term-as-bougainville-president-after-strong-election-win) · [Autonomous government’s swearing-in report](https://abg.gov.pg/index.php?/news/read/president-toroama-announces-caretaker-government) · [Electoral commission’s writ return](https://abg.gov.pg/index.php?/news/read/obec-returns-45-writs-marks-completion-of-2025-abg-general-election)

The national election records include the **3,625 candidate rows and 118 invalid-ballot rows** from the ANU workbook’s 2022 general election and its recorded constituency winners for past general elections from **1972 through 2017**. The workbook compiles electoral commission data and other original results. It identifies missing returns, recounts and special declarations. Candidate rows distinguish first preferences from votes in the final preference round and retain reported affiliations where supplied. The IPU’s separately sourced table identifies **115 of 118 seats**, including 39 for PANGU Pati and 15 for the People’s National Congress. The prime minister’s inaugural address dates the new Parliament’s selection of James Marape to **9 August 2022**. [ANU data and documentation](https://pngelections.devpolicy.org/datasets/) · [IPU tabulated results](https://data.ipu.org/parliament/PG/PG-LC01/election/PG-LC01-E20220704/) · [Inaugural address](https://apngbc.org.au/wp-content/uploads/2022/08/20220809-Marape-Inaugural-Address-to-Parliament.pdf)

## Query concurrent Bougainville authority

This inclusive year query shows provincial, interim and autonomous authorities whose source-supported dates reach 2005. The authority basis identifies the claims.

```sql
SELECT territory, authority_holder, role_label, authority_basis, start_display, end_display, source_url
FROM authority_with_source
WHERE territory_id IN (
    'pg-bougainville', 'hist-pg-north-solomons-province',
    'hist-pg-bougainville-interim-government', 'hist-pg-meekamui'
)
  AND start_max_year <= 2005 AND (end_min_year >= 2005 OR end_status = 'ongoing')
ORDER BY territory_id, authority_holder;
```

## Query a 2022 constituency return and its provenance

```sql
SELECT o.actor_label, o.summary, s.url AS source_url, o.locator
FROM policy_observation o
JOIN source s ON s.id = o.source_id
WHERE o.id LIKE 'pg-parliament-2022-%' AND o.summary LIKE '% in Abau Open, 2022.%'
ORDER BY o.id;
```
