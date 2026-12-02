# Zimbabwe governing history

Zimbabwe is **60th** in the surface-area research queue. This initial review covers **1526 onward**. The first Mutapa tenure retains its estimated accession in 1493 or 1494 because it crosses the cutoff. The modern boundary links the historical jurisdictions described below to Zimbabwe. The documented territorial reach changed over time. [Shared tables](../data/world-history/) · [Coverage register](../data/world-history/coverage_review.csv) · [Discovery chronology](https://en.wikipedia.org/wiki/History_of_Zimbabwe) · [Wikidata](https://www.wikidata.org/wiki/Q954)

| Jurisdiction or period | Evidence in the database | Research still open |
| --- | --- | --- |
| Mutapa and Manyika | Named Mutapa rulers from Chikuyo Chisamarengu to the 1690s, within the shared Zimbabwe–Mozambique jurisdiction. Two reigns each of Nyambo Kapararidze and Mavhura Mhande are retained. The Manyika records add the Chikanga displaced in 1695 and the Mutasa foundation tradition. | Reconcile dates and rival successions, clarify historical boundaries and verify the Manyika succession before and immediately after 1695. |
| Butua, Rozvi and Shona jurisdictions | The Torwa center at Khami, links to the Butua outposts in present Botswana, an early attestation of Changamire Dombo, a later Rozvi succession, and selected rulers of eight Shona jurisdictions. | Verify named Torwa holders, competing Rozvi genealogies, the extent of authority under local rulers, and chiefly successions and functions. |
| Ndebele kingdom and early company rule | Mzilikazi, the acting king Nkulumane, a regency, Lobengula and a restoration attempt to 1896. The Mashonaland and Matabeleland company administrations and the combined Southern Rhodesian authority occupy separate scopes. | Verify the reach of the mobile Ndebele polity before settlement, local resistance networks, charter instruments, and company administration at district level. |
| Southern Rhodesian colony, federation and UDI | Governors, local premiers, a connection to the separately recorded Central African Federation, and the effective Rhodesian and Zimbabwe Rhodesian executives after the unilateral declaration of independence. The continuing British legal position and December 1979 transfer are represented alongside the effective administrations. | Extend the federal and colonial constitution sources, historical electoral results, liberation movement institutions and local government. |
| Independent Zimbabwe | National presidents, prime ministers, the 2009–2013 inclusive government, military authority in November 2017, and the elected presidency and parliamentary chambers returned in 2023. Policy records include the Global Political Agreement, land reform, constitutional changes and litigation. | Extend cabinets, vice-presidential and parliamentary rosters, historical election returns, and policy evidence on economic and social affairs. |

The distinction between Southern Rhodesia and the UDI administrations records overlapping authority. The UK maintained that Southern Rhodesia remained within the Crown's dominions. Humphrey Vicary Gibbs continued in British office after UDI while Ian Smith’s government exercised local power. In the UDI period the constitution purported to govern in Elizabeth II's name. She did not accept the purported role. Christopher Soames assumed local gubernatorial authority in December 1979, and Zimbabwe became independent on 18 April 1980. [Southern Rhodesia Act 1965](https://www.legislation.gov.uk/ukpga/1965/76/enacted) · [Zimbabwe Act 1979](https://www.legislation.gov.uk/ukpga/1979/60/enacted) · [Officeholder chronology](https://www.worldstatesmen.org/Zimbabwe.html)

The 2023 presidential workbook covers **210 constituencies, 10 provinces and the national total**, with vote counts for **11 candidates** in each return. The national figures are **4,468,668 valid votes**, **92,553 rejected ballots**, and **4,561,221 ballots cast**. The ZEC declared Emmerson Mnangagwa the winner with **2,350,711 votes (52.6%)**. The opposition rejected the result, and the EU observation mission reported restrictions and transparency concerns. The ZEC's party-list schedule supplies the results for 60 Senate, 60 National Assembly women's quota, 10 youth and 100 metropolitan or provincial council seats. The EU EOM and IPU published conflicting National Assembly constituency-plus-quota totals. Their figures are retained with their own sources, and the initial batch leaves the full reconciliation open. [Official presidential workbook](https://www.zec.org.zw/download/2presidential-results-2023-harmonised-elections/?wpdmdl=8210) · [Official party-list schedule](https://www.zec.org.zw/download/results-of-party-list-elections/?wpdmdl=8421) · [EU observation report](https://www.eeas.europa.eu/sites/default/files/documents/2023/EU%20EOM%20ZWE%202023%20FR.pdf) · [IPU National Assembly results](https://data.ipu.org/parliament/ZW/ZW-LC01/election/ZW-LC01-E20230823/)

The 2026 amendment was signed on 7 July and published as **Act No. 6 of 2026**. Its text provides for presidential election by a joint sitting of Parliament and changes presidential and parliamentary terms from five to seven years, with provisions applying those changes to incumbents. Veritas disputes whether the amendment was validly enacted without a referendum. November reports document reserved judgments on two applications and the adjournment of separate cases. This review found no later disposition of those November proceedings. The 2023 presidential accession remains coded as direct election with an open tenure end. [Published Act](https://www.veritaszim.net/node/8027) · [Assent reporting](https://www.hrw.org/news/2026/07/08/zimbabwe-constitution-amended-to-extend-presidents-term) · [Veritas legal analysis](https://www.zimbabwesituation.com/news/constitution-watch-8-2026/) · [November hearings](https://allafrica.com/stories/202611190059.html)

## Query overlapping authority in 1966

```sql
SELECT DISTINCT territory, authority_holder, role_label, authority_basis
FROM authority_with_source
WHERE tenure_id LIKE 'zw-%'
  AND territory_id IN ('hist-zw-southern-rhodesia', 'hist-zw-rhodesia-udi')
  AND start_max_year <= 1966 AND end_min_year >= 1966
ORDER BY territory, authority_holder;
```

## Query national presidential returns and source cells

```sql
SELECT o.actor_label, o.summary, s.url, o.locator
FROM policy_observation o
JOIN source s ON s.id = o.source_id
WHERE o.id LIKE 'zw-president-2023-national-grand-total-%'
ORDER BY o.actor_label;
```
