# Norway governing history

Norway is **67th** in the surface-area research queue. This initial review covers **1526 onward**. Frederik I’s Norwegian authority began in 1524, and the original accession date remains in the database. The batch reuses the already published Sweden–Norway union records and adds separate Norwegian offices and territorial jurisdictions. [Shared tables](../data/world-history/) · [Coverage register](../data/world-history/coverage_review.csv) · [Discovery chronology](https://snl.no/Norges_historie) · [Wikidata](https://www.wikidata.org/wiki/Q20)

| Jurisdiction or period | Evidence in the database | Research still open |
| --- | --- | --- |
| Denmark–Norway | The Norwegian Crown and a concurrent claim, the Council of the Realm, the chancellor and the governors-general. The records cover changes in the royal style and include treaty links for Jämtland, Härjedalen, Bohuslän and the North Atlantic dependencies. | Verify early local and customary offices, county jurisdictions, and the timing and implementation of constitutional changes. |
| Constitutional transition and union | Christian Frederik’s regency, election and oath, the interim Council of State, and the separately documented First Secretaries of State in Christiania and Norwegian prime ministers in Stockholm. The 1905 records cover the Storting’s declaration, referendum and transition to Haakon VII. | Extend the Stockholm division’s ministerial roster, local authority and electoral returns. Verify additional acting and interim appointments. |
| Occupation and constitutional government | The Crown and the Nygaardsvold government in London, German military and civil occupation, the Administrative Council approved by the Norwegian Supreme Court, two Quisling administrations, and the May 1945 restoration. The Soviet military presence in eastern Finnmark is tied to its own scope. | Extend wartime municipal and resistance authorities, the composition of temporary bodies and precise dates of territorial control. |
| Independent institutions | The independent prime ministers, selected acting appointments, the Crown and regencies, the current ministry and leadership of the Storting. The Government’s 2025 coalition change is recorded separately from the prime minister’s continuing tenure. | Extend cabinet composition by period, policy positions and implementation, earlier parliamentary and local elections, and historical governors. |
| Svalbard, Jan Mayen and Sámi authority | The Svalbard Treaty and the 1925 incorporation, civilian governors and wartime station commands, the elected Longyearbyen Council, and separate Jan Mayen administration. The Sámi Parliament’s institutional records include its 2025 election. | Extend Longyearbyen’s historical officeholders and elections, station and company governance, and Sámi self-government and customary jurisdictions before 1989. |

In 1814 the Constituent Assembly elected Christian Frederik on 17 May, and he accepted and took the oath on 19 May. The Swedish and Norwegian Crowns were subsequently united, with separate Norwegian constitutional and executive institutions. In 1905 the Storting declared the union dissolved on 7 June. The 13 August referendum recorded **368,208 votes in favour and 184 against**. Oscar II formally abdicated the Norwegian Crown in October. In November a separate referendum endorsed inviting Prince Carl of Denmark to take the Crown. Haakon VII took the oath on 27 November, after election by the Storting on 18 November. [1814 succession](https://www.archontology.org/nations/norway/00_1814_s.php) · [Union chronology](https://www.archontology.org/nations/norway/00_1814_1905_s.php) · [1905 referendum](https://snl.no/folkeavstemningen_om_unionsoppl%C3%B8sning_i_1905) · [November referendum](https://snl.no/kongevalget_i_1905) · [1905 succession](https://www.archontology.org/nations/norway/00_1905_40_s.php)

The constitutional Crown and Nygaardsvold government left for London on 7 June 1940. The domestic records distinguish the German military command and Reich Commissioner, the Norwegian Supreme Court’s short-lived Administrative Council, and Quisling’s April 1940 claim and later occupation-backed government. In May 1945 chief officers and a delegation resumed administration in Oslo during the phased return of the ministers and the King. The Government’s two archival accounts differ by one day on Nygaardsvold’s return. The records use 31 May from the delegation chronology and cite the alternative date. [Nygaardsvold government](https://www.regjeringen.no/en/the-government/previous-governments/regjeringer-siden-1814/historiske-regjeringer/norways-governments-1940-1945/johan-nygaardsvolds-government/id438691/) · [German occupation](https://www.archontology.org/nations/norway/00_1940_45_occ.php) · [Oslo delegation](https://www.regjeringen.no/en/the-government/previous-governments/regjeringer-siden-1814/historiske-regjeringer/norways-governments-1940-1945/the-chief-officers-in-oslo-may-1945/id438698/)

Harald V’s reign ended on **28 August 2026** and Haakon VIII acceded the same day. The Royal Court documents Haakon VIII’s opening of the Storting on 2 October 2026. Crown regencies and changes to the constitutional executive appear as separate records. Jonas Gahr Støre’s prime-ministerial tenure began on 14 October 2021 and remained open at the review. [Postwar Crown chronology](https://www.archontology.org/nations/norway/00_1945_td_s.php) · [Royal Court’s 2026 Storting report](https://www.royalcourt.no/news/king-haakon-opened-the-171st-session-of-the-storting) · [Current ministry](https://www.regjeringen.no/en/the-government/stores-government/members-of-the-government/id543170/)

The **8 September 2025 Storting election** includes national and all **19 district** returns, with each published party list, advance and election-day votes, separately labelled blank ballots and presentation aggregates, and all **169 elected members**. The official JSON reports **3,246,318 counted ballots including 26,430 blanks**. Labour won **902,296 votes and 53 seats**, and the Progress Party won **767,903 votes and 47 seats**. The **Sámi Parliament** results are recorded at national and all **seven district** levels, covering **39 seats**. [Storting returns](https://valgresultat.no/valg/2025/st) · [Storting elected-member workbook](https://www.valg.no/globalassets/dokumenter-2025/om-valg/valgdata/valgte_kandidater_stortingsvalget_2025---komplett.xlsx) · [Sámi Parliament returns](https://valgresultat.no/valg/2025/sa)

The [Norway political compass review](norway-compass-review.md) checks all 16 atlas features from 1800 through 2026, including the Norwegian legislature under the union, domestic occupation and recent economic programmes.

## Query overlapping wartime authority

```sql
SELECT DISTINCT territory, authority_holder, role_label, authority_basis
FROM authority_with_source
WHERE tenure_id LIKE 'no-%'
  AND territory_id IN ('hist-no-government-in-exile', 'hist-no-german-occupied')
  AND start_max_year <= 1943 AND end_min_year >= 1943
ORDER BY territory, authority_holder, role_label;
```

## Query the 2025 nationwide Storting party results

```sql
SELECT o.actor_label, o.summary, s.url, o.locator
FROM policy_observation o
JOIN source s ON s.id = o.source_id
WHERE o.id LIKE 'no-storting-2025-national-%'
  AND o.kind = 'election-return'
  AND o.id <> 'no-storting-2025-national-totals'
ORDER BY o.actor_label;
```
