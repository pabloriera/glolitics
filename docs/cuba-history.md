# Cuba authority history

Cuba ranks 103rd in the project’s surface-area research queue. This initial review covers 1526 onward. It preserves earlier start dates for tenures that cross 1526 and records concurrent institutions under the geographic scopes where the sources place them. [Research scope](world-history.md#research-order) · [Political feature review for 1800–2026](cuba-compass-review.md)

## Historical and regional authority

- The eastern Cuban records document the Taíno leader Guamá and the named Indigenous leader Juan Pérez. A cited 1530 cabildo letter describes Guamá’s leadership. The dates and territory of both tenures remain qualified. The Spanish governor and captain-general series tracks different colonial offices and the transition from early settlements to government centered in Havana. [Guamá account and quoted document](https://www.ecured.cu/Guam%C3%A1) · [Colonial chronology](https://www.worldstatesmen.org/Cuba.html)
- The British governors of occupied Havana have distinct tenures in 1762–1763. The nineteenth-century República de Cuba en Armas has named and collective records alongside the Spanish captaincy and the 1898 autonomous cabinet. The Treaty of Paris distinguishes Spanish relinquishment and the U.S. occupation, and the database records separate 1899–1902 and 1906–1909 U.S. governments. [Havana history](https://www.britannica.com/place/Havana/History) · [Revolutionary government chronology](https://www.archontology.org/nations/cuba/00_1868_1899_s.php) · [Treaty of Paris](https://avalon.law.yale.edu/19th_century/sp1898.asp)
- The Guantánamo Bay scope records the U.S. lease’s provisions on jurisdiction and control and the agreement’s recognition of Cuban ultimate sovereignty. National records distinguish republican and provisional presidents, the September 1933 commission, Batista’s effective military role, the 1959 revolutionary transition and the separate party and state offices since 1976. [1903 lease](https://avalon.law.yale.edu/20th_century/dip_cuba002.asp) · [1934 treaty](https://avalon.law.yale.edu/20th_century/dip_cuba001.asp) · [National executive chronology](https://www.archontology.org/nations/cuba/00_1902_td_s.php)

## Elections and accessions

| Stage | What the database records |
| --- | --- |
| 26 March 2023 direct Assembly election | All 470 elected names and printed percentages from 20 original CEN scans, across 168 municipalities and numbered districts where shown. The originals publish candidate percentages. The preliminary turnout and final CEN aggregates have separate entries. |
| 2023 final national report | The CEN lists 8,129,321 in the updated register and 6,167,605 voters. The reported valid, blank and annulled categories sum to 6,164,876. The unexplained difference of 2,729 is recorded alongside the printed fields. The 5,565,640 valid ballots reconcile to 4,012,864 unified votes and 1,552,776 selective votes. |
| 19 April 2023 Assembly sitting and selections | The Tenth Legislature convened and re-elected Miguel Díaz-Canel as President, Salvador Valdés Mesa as Vice President and Juan Esteban Lazo as Assembly president. It ratified Manuel Marrero as Prime Minister. The source reports 459 votes for Díaz-Canel and 439 for Valdés Mesa. The state, government, Assembly and party positions have distinct tenure records. |
| 28 May provincial elections and 4 June accessions | Municipal assembly delegates elected 15 governors and 15 vice-governors. The named declarations and percentages are documented. The Assembly separately confirms the 4 June accessions and constitution of the provincial councils in accordance with the Council of State schedule. |
| Later provincial accessions and directory | The dataset traces selected later changes in Cienfuegos, Las Tunas and Camagüey. The Assembly’s public directory retrieved 2 December 2026 shows 466 named profiles and four vacant positions. Office labels and explicit PCC affiliations are attributed to that snapshot. November reporting documents the departure of two officeholders whose former governor titles still appear in the directory. |

[CEN final report](https://www.eleccionesencuba.cu/process/results) · [Original named result scans](https://api.eleccionesencuba.cu/v1/gallery?limit=100&offset=0&filter%5BCategoryPId%5D=4) · [IPU 2023 election and sitting](https://data.ipu.org/parliament/CU/CU-LC01/election/CU-LC01-E20230326/) · [Presidential and vice-presidential results](https://www.radiotrinidad.icrt.cu/2023/04/19/reelecto-miguel-diaz-canel-bermudez-como-presidente-de-la-republica-de-cuba/) · [4 June provincial accessions](https://www.parlamentocubano.gob.cu/en/node/1961) · [Assembly directory](https://www.parlamentocubano.gob.cu/diputados)

The 2019 constitution gives the National Assembly responsibility for choosing the president and establishes separate prime-ministerial and provincial roles. The 2026 government programme records the cabinet’s published goals for food production, the state enterprise system, social protection and recovery of the electricity system. The province-level updates include acting governor appointments in Las Tunas and Camagüey reported in November 2026. [Constitution](https://www.constituteproject.org/constitution/Cuba_2019) · [2026 government programme](https://www.presidencia.gob.cu/media/filer/public/2026/04/01/programa_economico_y_social_del_gobierno_2026.pdf) · [November provincial changes](https://www.infobae.com/cuba/2026/11/12/dos-gobernadores-fuera-del-cargo-en-menos-de-48-horas-lo-que-el-regimen-cubano-no-explico-sobre-los-relevos/)

## Queries

Display authority overlapping 1898–1899 during the transition from Spanish rule.

```sql
SELECT territory, authority_holder, role_label, authority_basis,
       start_display, end_display, source_url
FROM authority_with_source
WHERE territory_id IN ('hist-cu-captaincy', 'hist-cu-liberation',
                       'hist-cu-autonomy-1898', 'hist-cu-us-occupation-one')
  AND start_min_year <= 1899 AND end_max_year >= 1898
ORDER BY start_min_year, territory, tenure_id;
```

Look up the first page of candidate returns from the original CEN scans.

```sql
SELECT o.actor_label AS elected_deputy, o.summary, s.url, o.locator
FROM policy_observation AS o
JOIN source AS s ON s.id = o.source_id
WHERE o.id LIKE 'cu-national-2023-deputy-01-%'
ORDER BY CAST(substr(o.id, length('cu-national-2023-deputy-01-') + 1) AS integer);
```

## Remaining research

Corroborate Indigenous and colonial local offices, the geographic reach of competing administrations, historical election cycles and more complete dated municipal and provincial successions. Verify further Governor and Assembly replacements with dated instruments. Seek numerical candidate vote counts and any official reconciliation of the final 2023 ballot totals.
