# The Gambia governing authority history

The Gambia is surface-area rank 158. This initial review covers the territory from 1526 onward in the shared CSV and SQLite database. It retains original dates for documented tenures that cross 1526 and records changing boundaries, authority, selection and sources.

## River kingdoms, colonial offices and independence

Oral histories and historical accounts describe multiple Malinke, Wolof and other authorities along the river. The review includes Barra’s documented Sonko succession, Kombo and Kataba royal authority, Fuladugu head chiefs, and concurrent Marabout authority in Baddibu and Jarra. Earlier personal names and exact boundaries remain open. Shared Kaabu, Saloum and post-Kaabu scopes overlap parts of the river region on distinct dates. The sources give different dates for Maba Diakhou Bâ’s death. His Baddibu and Saloum authorities have separately documented dates and limits. [Gambia chronology](https://www.worldstatesmen.org/Gambia.html) · [Britannica history](https://www.britannica.com/place/The-Gambia/History)

The lower river records distinguish Portuguese trading sites, the Courlander fort network, Dutch occupations, English company agents and French Albreda. The named authorities at Fort James and Bathurst overlap colonial and local offices. The Gambia had a shared British Senegambia stage in the eighteenth century and later periods of oversight from Sierra Leone. The Crown colony and interior protectorate had different scopes, and the protectorate retained recognized local and fiscal authority under Native Authorities. The record separates the combined administration, self-government, independence on 18 February 1965 and the republic on 24 April 1970. [UNESCO’s French-language river sites record](https://whc.unesco.org/fr/list/761/) · [Latvian National Encyclopedia’s Courland entry](https://enciklopedija.lv/skirklis/3911-Kurzemes-un-Zemgales-hercogiste) · [Gambia chronology](https://www.worldstatesmen.org/Gambia.html) · [National Assembly history](https://assembly.gm/about/history)

## Republican succession and elections

The republic's chronology distinguishes Jawara's presidency, the competing 1981 revolutionary council, the separate Senegambia Confederation, the 1994 Armed Forces Provisional Ruling Council and Jammeh's subsequent presidency. The signed 2016 final return provides all 53 constituency results, seven area subtotals, and national figures. The three candidate totals sum to 525,963 while the printed national ballot-cast figure is 525,867. Both are retained, along with the printed invalid column where it is populated and national snapshots for 1996, 2001, 2006 and 2011. [Signed 2016 final return](https://iec.gm/wp-content/uploads/2025/07/Presidential-Election-Results-1st-December-2016.pdf) · [Presidential chronology](https://www.archontology.org/nations/gambia/00_1970_td_s.php)

The 2016–17 transfer records acceptance, rejection, attempted term extension, the Dakar oath, Security Council Resolution 2337, the Senegal-led ECOWAS intervention, Jammeh’s departure and Barrow’s return and local inauguration. Jammeh’s rival claim and actual holdover in Banjul from 19 to 21 January have their own authority records. [English copy of Resolution 2337](https://www.securitycouncilreport.org/atf/cf/%7B65BFCF9B-6D27-4E9C-8CD3-CF6E4FF96FF9%7D/s_res_2337.pdf) · [Contemporary BBC report on the Dakar oath](https://www.bbc.com/news/world-africa-38675741) · [Presidential chronology](https://www.archontology.org/nations/gambia/00_1970_td_s.php)

The original 2021 presidential return provides six candidate totals in each of 53 constituencies, seven areas and the national result. National figures are 962,157 registered and 859,567 cast. The six counts reconcile exactly in every row. The declaration on 5 December, the procedural dismissal of the election petition on 28 December and Barrow’s second-term oath on 19 January 2022 are separately dated. [2021 IEC return](https://iec.gm/wp-content/uploads/2025/07/Presidential-Election-Results-4th-December-2021.pdf) · [Election petition report](https://www.voanews.com/a/gambia-s-supreme-court-dismisses-election-result-challenge/6372907.html) · [Second-term oath report](https://www.africanews.com/2022/01/20/gambia-s-barrow-sworn-in-for-second-presidential-term/)

The 2022 Assembly return records all 246 candidate names and affiliations in 53 district groups, with 492,745 candidate votes. The derived unique top scores in the original match IPU’s seat allocation. The one `SABACK SANJAL` source row is kept with its printed spelling and grouped with Sabach Sanjal. The 14 April first sitting and election of Speaker Fabakary Tombong Jatta are distinct from the presidential nominations. The current directory names 53 constituency representatives and five nominated members in December 2026. Publication-time affiliations are dated independently of electoral affiliations and individual oaths. [2022 IEC return](https://iec.gm/wp-content/uploads/2025/07/RESULTS-OF-NATIONAL-ASSEMBLY-ELECTIONS-9th.-APRIL-2022.pdf) · [IPU legislative sequence](https://data.ipu.org/parliament/GM/GM-LC01/election/GM-LC01-E20220409) · [Official current directory](https://assembly.gm/members/) · [Assembly leadership](https://assembly.gm/members/leadership)

The original May 2023 local return gives all 29 candidate rows in eight municipal and area councils and designates each winner. It records 458,346 in the printed votes-cast totals and 20 invalid votes separately. Individual mayor and chair accessions remain open. The 5 December 2026 presidential election was scheduled as of 2 December. The register captures 1,146,474 electors and 730 polling centres in 53 constituencies. The IEC accepted nine nominees on 14 November, reported the peace pact on 16 November and announced Modou Lamin Sima’s withdrawal on 25 November. The actual ballot and vote remain future in this review. [Local IEC final return](https://iec.gm/wp-content/uploads/2025/07/FINAL-RESULTS-FOR-MAYORAL-AND-CHAIRPERSON-ELECTIONS-20TH-MAY-2023.pdf) · [2026 electoral register](https://iec.gm/registration/registration-statistics/total-number-of-registered-voters-by-constituency-2026/) · [Accepted nominations](https://iec.gm/presidential-election-2026-status-of-nomination-of-candidates-media-briefing/) · [Withdrawal statement](https://iec.gm/withdrawal-of-candidature-of-modou-lamin-sima-of-alliance-of-progressive-citizens/)

The September 2026 official national statement identifies President Adama Barrow and Vice-President Mohammed B.S. Jallow and records the government's stated development, justice and climate actions and positions. The budget submitted on 23 October 2026 establishes Finance Minister Seedy K.M. Keita’s office and the proposal stage of the 2027 budget and rental-income tax measure. Enactment, individual outcomes and longer-term effects remain open. [Original UN national statement](https://gadebate.un.org/sites/default/files/gastatements/81/gm_en.pdf) · [Original budget presentation](https://assembly.gm/news/2027-budget-speech)

## SQLite verification queries

Read authorities for the Gambia and geographically linked jurisdictions.

~~~sql
SELECT territory_id, authority_holder, role_label, authority_basis, capacity,
       start_display, end_display, source_url
FROM authority_with_source
WHERE territory_id = 'm49-270'
   OR territory_id IN (
     SELECT territory_id FROM territory_relation WHERE related_id = 'm49-270'
   )
ORDER BY start_min_year, territory_id, authority_holder;
~~~

Check original presidential and local national totals and the derived parliamentary allocation.

~~~sql
SELECT o.id, o.statement_date, json_extract(o.summary,'$.stage') AS stage,
       o.summary, s.url, o.locator
FROM policy_observation AS o JOIN source AS s ON s.id = o.source_id
WHERE o.id LIKE 'gm-2016-presidential-final-national-%'
   OR o.id LIKE 'gm-2021-presidential-result-national-%'
   OR o.id IN ('gm-2022-na-derived-national','gm-2023-local-national-summary')
ORDER BY o.statement_date, o.id;
~~~

Compare first-session evidence, current accessions and future candidacy stages.

~~~sql
SELECT o.id, o.statement_date, json_extract(o.summary,'$.stage') AS stage,
       json_extract(o.summary,'$.party_as_printed') AS current_party,
       json_extract(o.summary,'$.2022_iec_party') AS election_party,
       s.url, o.locator
FROM policy_observation AS o JOIN source AS s ON s.id = o.source_id
WHERE o.id = 'gm-2022-na-first-session'
   OR o.id LIKE 'gm-2026-na-current-member-%'
   OR o.id LIKE 'gm-2026-presidential-%'
ORDER BY o.statement_date, o.id;
~~~
