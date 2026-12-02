# Cambodia authority history, 1526–2026

Cambodia ranks 87th in the surface-area research queue. Modern Cambodia is `m49-116`. This initial review records governing authorities in the shared database, including periods when the Crown, foreign administrations, military authorities and rival governments exercised different functions.

## Historical and geographic coverage

- **Longvek and Oudong courts.** The roster begins with Chan Reachea, whose reign started before 1526. Late-sixteenth-century Cambodian monarchs and rival courts overlap the Siamese conquest of Longvek. The Oudong-era records include regencies, rival monarchs, and evidence for Ang Mey and Ang Duong under shifting Vietnamese and Siamese influence. Early court periods are mostly at year precision. [Post-Angkor history](https://countrystudies.us/cambodia/8.htm) · [Regional authority](https://countrystudies.us/cambodia/9.htm)
- **Regional authorities and protectorate.** Vietnamese-backed authority in the southeast, Siamese interventions, the Nguyễn administration and joint suzerainty have their own scope. The 1863 protectorate retained the Cambodian Crown and had French representatives, residents and commissioners. The records reuse the French Indochinese union and the shared Preah Vihear judgment scope. Japanese and Allied military authorities are distinct from the Cambodian government that declared independence in 1945 and the later French return. [Authority chronology](https://www.worldstatesmen.org/Cambodia.html) · [French protectorate](https://countrystudies.us/cambodia/10.htm) · [Preah Vihear](https://www.icj-cij.org/case/151)
- **Independence, republic and rival governments.** The 1953 declaration of independence preceded the 1954 settlements. The records cover the 1960 throne vacancy, the Khmer Republic and its competition with Sihanouk’s government in exile, Democratic Kampuchea, the Vietnamese-backed People’s Republic of Kampuchea, the continued Khmer Rouge claim after 1979 and the later three-party opposition coalition. Vietnamese military administration and the Cambodian executive are recorded separately. [Independence](https://countrystudies.us/cambodia/14.htm) · [Khmer Rouge period](https://countrystudies.us/cambodia/27.htm) · [Coalition](https://countrystudies.us/cambodia/72.htm)
- **Paris settlement and restoration.** The State of Cambodia government, the Supreme National Council and civilian and military UNTAC officers operated concurrently. The 1993 election led to interim coequal prime ministers and the restoration of the constitutional monarchy. The separate first and second prime ministerships continued into the late 1990s. [UNTAC history](https://en.wikipedia.org/wiki/United_Nations_Transitional_Authority_in_Cambodia) · [Constitution](https://www.constituteproject.org/constitution/Cambodia_2008)
- **Current executive.** The King designated Hun Manet to form a government on 7 August 2023. Assembly confidence and the oath followed on 22 August, the date used for the start of his term. One secondary office chronology records 23 August. Hun Manet’s service is attested by Canada’s government on 16 November 2026 and Cambodia’s government on 2 December. Norodom Sihamoni’s selection by the Royal Council of the Throne on 14 October 2004 preceded his coronation on 29 October. Hun Sen’s 2024 Senate presidency and his reported February 2026 acting head-of-state assignment are separate offices. The end of that acting period remains open. [Hun Manet](https://www.britannica.com/biography/Hun-Manet) · [Executive attestation](https://pressocm.gov.kh/en/archives/128727) · [Norodom Sihamoni](https://www.britannica.com/biography/Norodom-Sihamoni) · [Senate presidency](https://data.ipu.org/parliament/KH/KH-UC01/election/KH-UC01-E20240225/)

## Election returns

| Event | Published evidence |
| --- | --- |
| National Assembly, 23 July 2023 | All 18 party lists and 25 constituency areas appear in the data. The NEC announced 7,774,276 valid votes and 440,154 invalid votes, totaling 8,214,430 ballots cast. The Cambodian People’s Party won 120 seats and FUNCINPEC won five. IPU reports the exclusion of the Candlelight Party and UN concerns about restrictions and election credibility. [NEC table](https://data.opendevelopmentcambodia.net/en/library_record/table-of-official-results-of-the-7th-national-assembly-election) · [ODC dataset](https://data.opendevelopmentcambodia.net/dataset/results-on-the-national-assembly-s-election-2023) · [IPU](https://data.ipu.org/parliament/KH/KH-LC01/election/KH-LC01-E20230723/) |
| Senate, 25 February 2024 | Commune councillors and members of the National Assembly indirectly chose 58 senators. The NEC final counts announced on 5 March give 10,052 votes and 55 seats to the Cambodian People’s Party, 1,394 votes and three seats to the Khmer Will Party, 234 votes and no seats to the Nation Power Party, and 19 votes and no seats to FUNCINPEC. The four counts sum to 11,699 valid votes. Two additional seats were selected by the National Assembly and two appointed by the King. [Final counts](https://phnompenhpost.com/national/politics/senate-election-results-officiated-landslide-for-cpp/) · [Preliminary NEC report](https://www.nec.gov.kh/english/content/preliminary-result-election-members-senate-5th-legislature-2024-25-february-2024) · [IPU](https://data.ipu.org/parliament/KH/KH-UC01/election/KH-UC01-E20240225/) |

The 25 constituency totals and 18 national party totals reconcile against the scanned NEC table. The ODC geographic database places Kep, Pailin and Oddar Meanchey in a different order. The source locators retain both the geographic code and the printed table row. The 450 constituency–party cells include each source blank. A blank represents the published presentation of the cell. The 125-seat total uses ODC’s seat fields, which cite NEC Decision No. 346, and the two national seat totals match IPU. [NEC table](https://data.opendevelopmentcambodia.net/en/library_record/table-of-official-results-of-the-7th-national-assembly-election) · [ODC field definitions](https://data.opendevelopmentcambodia.net/dataset/results-on-the-national-assembly-s-election-2023)

The first policy records cover the protectorate agreement, the Geneva and Paris settlements, agricultural and monetary measures under Democratic Kampuchea, and the 1993 Constitution. Recent records include Hun Manet’s Pentagonal Strategy, rice-seed distribution after floods in Pursat and directions to inspect overseas labour recruitment. [Strategy](https://pressocm.gov.kh/en/archives/83960) · [Flood relief](https://pressocm.gov.kh/en/archives/127930) · [Overseas recruitment](https://pressocm.gov.kh/en/archives/128727)

## Query the shared database

Build `build/world-history.sqlite3` with `python3 scripts/build_world_history.py`. Inspect Cambodian and UN offices whose stated intervals touch 1992.

```sql
SELECT territory, authority_holder, role_label, start_display, end_display, source_url
FROM authority_with_source
WHERE territory_id IN ('hist-kh-state-of-cambodia', 'hist-kh-supreme-national-council', 'hist-kh-untac')
  AND start_min_year <= 1992 AND end_max_year >= 1992
ORDER BY territory_id, tenure_id, source_url;
```

Compare the Preah Vihear constituency’s party cells with the final national Senate counts.

```sql
SELECT p.id, p.statement_date, p.summary, s.url, p.locator
FROM policy_observation AS p
JOIN source AS s ON s.id = p.source_id
WHERE p.id LIKE 'kh-assembly-2023-local-preah-vihear-%'
   OR p.id LIKE 'kh-senate-2024-final-%'
ORDER BY p.statement_date, p.id;
```

Read the current prime minister’s dated attestations.

```sql
SELECT a.authority_holder, a.start_display, e.date_display, s.url
FROM authority_with_source AS a
JOIN authority_attestation AS e ON a.tenure_id = e.tenure_id
JOIN source AS s ON s.id = e.source_id
WHERE a.tenure_id = 'kh-hun-manet-pm'
ORDER BY e.date_display;
```

## Coverage gaps

Corroborate early successions against Khmer, Vietnamese and Thai records. Extend western provincial government, exact wartime transfer dates and the local scope of concurrent governments. The source scan verifies the Assembly aggregates. Independently transcribe the companion seat-allocation instrument, retrieve certified Senate constituency tables and the current cabinet’s full appointment instruments, and extend earlier election returns and consistent policy coverage.
