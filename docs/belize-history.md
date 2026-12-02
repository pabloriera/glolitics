# Belize authority history

This initial review starts in 1526 and is indexed to present-day Belize, m49-084. It preserves the changing geography of Maya and other local jurisdictions, cross-border influence and colonial settlements. It records both locally exercised authority and legal claims. Early government boundaries and many named accessions remain open.

## Historical and territorial coverage

- Tipu, Holpatin and Zaczuz have separate evidence for Maya offices and resistance. The 1641 mission itinerary records the leaders Pedro Noh and Francisco Yam and the military representative Gaspar Chuc. Earlier local authority appears in the source without a complete named succession. The published Yalain and Itza records cover overlapping geographical links. Spanish Bacalar and colonial Yucatán were separately scoped, and their claims and local enforcement varied. [Tipu and its sources](https://en.wikipedia.org/wiki/Tipu,_Belize) · [1641 itinerary and cited archival research](https://en.wikipedia.org/wiki/1638_Tipu_rebellion) · [Elizabeth Graham’s research on Tipu and Lamanai](https://floridapress.org/9780813036663/)
- The Bay settlers, local magistrates and Black River supervisors preceded separately appointed British superintendents. Temporary Spanish occupation and timber-cutting arrangements are documented with their local scope. The governors of the British Honduras colony, shifts in Jamaica’s supervision, successive internal governments and 1981 independence have separate records. The independent Belizean monarch, governor-general and prime minister hold different offices. [Colonial and national succession](https://www.worldstatesmen.org/Belize.html) · [Belize Independence Order](https://www.legislation.gov.uk/uksi/1981/1107/made)
- Icaiché authority and Marcos Canul’s 1870 Corozal episode appear alongside the colonial chronology. The Toledo Maya alcaldes and named Golden Stream alcalde are documented in the Caribbean Court of Justice’s account of the land tenure litigation. The 2015 consent order and the Cabinet’s 2024 consideration of a draft customary land policy have distinct stages. [Historical account](https://en.wikipedia.org/wiki/History_of_Belize) · [CCJ judgment summary](https://ccj.org/wp-content/uploads/2021/02/2015-CCJ-15-AJ-1.pdf) · [Cabinet brief](https://www.pressoffice.gov.bz/cabinet-brief-97/)

The boundary chronology records 30 April 1859 as the reported signature of the Wyke–Aycinena Treaty and separately preserves the differing date printed by WorldStatesmen. The Guatemala territorial, insular and maritime proceedings and the separate Sapodilla Cayes proceedings receive individually sourced scopes. The ICJ’s 19 March 2026 judgment authorized Guatemala’s intervention as a non-party in Belize v. Honduras. The case record keeps that procedural step distinct from sovereignty claims and administration. [1859 treaty history](https://en.wikipedia.org/wiki/Wyke%E2%80%93Aycinena_Treaty) · [ICJ case 177](https://www.icj-cij.org/case/177) · [ICJ case 185](https://www.icj-cij.org/case/185)

## 2025 election, Parliament and Cabinet

The 12 March official return contains 90 names across 31 divisions. The 29 contested returns reconcile to 197,018 registered electors and 128,002 cast ballots, of which 125,299 were votes for candidates and 2,703 were rejected. Pickstock and Fort George were unopposed. Their official turnout and ballot fields remain blank. The 31 mandates divide into 26 PUP, three UDP (T) and two UDP (S). The database retains the printed local labels UDP(S), UPD (S), UDP (Boots) and IND as well as their reconciled national categories. The nine 2024 municipal returns provide 25 mayoral candidate rows and nine declared winners. [Official general election returns](https://elections.gov.bz/wp-content/uploads/2025/03/GENERAL-ELECTION-12TH-MARCH-2025.pdf) · [Municipal returns archive](https://elections.gov.bz/municipal-election-results/)

The 9 May first sitting, selection of House Speaker Valerie Woods and selection of Senate President Carolyn Trench-Sandiford have distinct sources. The Senate’s 13 appointments include six government, three opposition and four sector nominees. The President was selected from outside the Senate and became an additional member by virtue of the office. The May 9 ceremony included separate Senate and House oaths. The government’s 20 March Senate announcement and Christopher Coye’s 24 March oath establish earlier stages. The named original May roll and most individual oath dates remain open. [House election and first session](https://data.ipu.org/parliament/BZ/BZ-LC01/election/BZ-LC01-E20250312/) · [Senate composition and first sitting](https://data.ipu.org/parliament/BZ/BZ-UC01/election/BZ-UC01-E20250509/) · [Separate oath proceedings](https://amandala.com.bz/news/bntu-calls-for-8-5-raise-outside-inaugural-house-meeting/) · [Government Senate nominees](https://www.pressoffice.gov.bz/the-office-of-the-prime-minister-announces-the-appointment-of-government-senators/) · [Coye oath](https://www.pressoffice.gov.bz/the-office-of-the-prime-minister-announces-the-swearing-in-of-hon-christopher-coye-as-senator/)

Prime Minister John Briceño took his second-term oath on 13 March 2025. The initial Cabinet advice and portfolio appointments are reported separately on 15 March. The 11 November notice set a 17 November effective date, and a further announcement changed portfolios on 18 November. The 6 October 2026 changes and 8 October portfolio report provide later office evidence. These records distinguish assignments, effective dates where explicit, and oaths. [Prime minister’s oath and assignments](https://amandala.com.bz/news/prime-minister-john-briceno-names-cabinet/) · [Official 15 March announcement](https://www.pressoffice.gov.bz/the-office-of-the-prime-minister-announces-cabinet-appointments-2/) · [11 November announcement](https://www.pressoffice.gov.bz/prime-minister-announces-cabinet-adjustments/) · [18 November announcement](https://www.pressoffice.gov.bz/prime-minister-announces-cabinet-adjustments-2/) · [6 October 2026 announcement](https://www.pressoffice.gov.bz/cabinet-adjustments-announced/)

Policy records distinguish Senate approval of the Sugar Industry and Cogeneration Project bill, signature or announcement of specific agreements, and stated priorities. They include the Greater Maya Forest agreement, Turneffe conservation deed, a small-business development agreement for women and youth, and climate and financing statements. Passage in both chambers, assent, implementation and measurable effects require their own sources. [Senate debate and bill approval](https://amandala.com.bz/news/business-senator-calls-2026-2027-budget-unrealistic-and-wishful-thinking/) · [Greater Maya Forest MoU](https://www.pressoffice.gov.bz/belize-guatemala-and-mexico-sign-mou-to-protect-the-greater-maya-forest/) · [Turneffe deed](https://www.pressoffice.gov.bz/gob-secures-landmark-agreement-to-protect-turneffe-atoll/) · [MSME signed project](https://www.pressoffice.gov.bz/belize-and-taiwan-sign-women-and-youth-msmes-development-project-agreement/) · [UN General Debate](https://gadebate.un.org/en/81/belize)

## SQLite examples

Find Belize’s national and linked historical authority tenures, with the original geographic qualifications in the links.

~~~sql
SELECT territory_id, authority_holder, role_label, capacity,
       start_display, end_display, source_url
FROM authority_with_source
WHERE territory_id = 'm49-084'
   OR territory_id IN (
     SELECT territory_id FROM territory_relation
     WHERE related_id = 'm49-084'
   )
ORDER BY start_min_year, territory_id, role_label, authority_holder;
~~~

Reconcile every district ballot count from the original return.

~~~sql
SELECT count(*) AS divisions,
       count(json_extract(o.summary, '$.registered')) AS printed_denominators,
       sum(json_extract(o.summary, '$.registered')) AS registered,
       sum(json_extract(o.summary, '$.cast')) AS ballots_cast,
       sum(json_extract(o.summary, '$.valid_candidate_votes')) AS valid_candidate_votes,
       sum(json_extract(o.summary, '$.rejected')) AS rejected_ballots,
       s.url
FROM policy_observation AS o
JOIN source AS s ON s.id = o.source_id
WHERE o.id LIKE 'bz-election-division-%'
GROUP BY s.url;
~~~

Compare constituency, parliamentary and Cabinet accessions.

~~~sql
SELECT o.id, o.statement_date, json_extract(o.summary, '$.stage') AS stage,
       o.summary, s.url, o.locator
FROM policy_observation AS o
JOIN source AS s ON s.id = o.source_id
WHERE o.id LIKE 'bz-election-mandate-%'
   OR o.id LIKE 'bz-parliament-2025-%'
   OR o.id LIKE 'bz-senate-announced-%'
   OR o.id = 'bz-senate-coye-early-oath'
   OR o.id = 'bz-prime-minister-2025-oath'
   OR o.id LIKE 'bz-cabinet-2025-%'
   OR o.id LIKE 'bz-cabinet-2026-%'
ORDER BY o.statement_date, o.id;
~~~
