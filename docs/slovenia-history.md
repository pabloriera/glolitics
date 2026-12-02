# Slovenia authority history

This initial review starts in 1526 and is indexed to Slovenia’s present territory, m49-705. The documented Carniolan captaincy of Johann von Auersperg crosses the cutoff from 1503 to 1527. Territorial links retain the documented scope of older institutions as their borders changed. [Slovenia authority chronology](https://www.worldstatesmen.org/Slovenia.html) · [Carniola’s historical geography](https://www.britannica.com/place/Carniola)

## Changing jurisdictions and offices

- Carniolan Land captains, imperial officers and elected or acting estate leaders have different offices. Lower Styria, Gorizia and Gradisca, Venetian Koper and Hungarian Prekmurje cover different areas. Published Inner Austria, Austrian Littoral and Austrian and Hungarian half-monarchy records provide common institutions alongside their distinct local authorities. [Slovenia authority chronology](https://www.worldstatesmen.org/Slovenia.html) · [History of Koper](https://visitkoper.si/en/history/) · [Istrian geography](https://www.britannica.com/place/Istria)
- French Upper, Lower and unified Carniola intendant records connect to the common Illyrian Provinces. The later Austrian Illyria administration at Laibach is separate. The 1918 National Council and regional government, the short-lived Prekmurje Republic and later Drava Banovina are dated to their own authority and wider affiliations. [Regional chronology and office series](https://www.worldstatesmen.org/Slovenia.html)
- The Italian, Hungarian and German wartime administrations and Slovene Liberation Front overlapped with wider claims. The designation of an Italian Social Republic commissioner whom the German command blocked is a claim. The May 1945 rival declaration, the subsequent constituent Yugoslav republic and its legislature, executive and party leadership have separate records. The 1991 declaration of independence and temporary deferral of implementation are dated to their own stages. [Occupation and regional chronology](https://www.worldstatesmen.org/Slovenia.html) · [Slovenian heads of state](https://www.archontology.org/nations/slovenia/00_1990_td_s.php)
- The Croatia–Slovenia arbitration links both territories and the 2017 award separately from later implementation. Early municipal succession, exact local wartime reach, and changes on individual land and maritime boundaries remain follow-up areas. [Permanent Court of Arbitration case](https://pca-cpa.org/en/cases/3/)

## The 2026 National Assembly

The final 7 April State Election Commission application and Gazette document the 22 March election. General election counts include 1,695,249 eligible electors, 1,190,932 reported participants, 1,190,819 counted ballots, 1,179,769 valid votes and 11,050 invalid ballots. They preserve the difference of 113 between participation and counted ballots. The database includes list returns for the 17 national lists, eight regional units and 88 districts, and the 1,179 general candidate results. The source publication provides 88 general mandates. [State Election Commission’s actual final dataset](https://volitve.dvk-rs.si/dz2026/data/data.json) · [Official 7 April Gazette](https://pisrs.si/api/uradni-list/objava/u20260197.pdf)

The two separate national community elections had six candidates. Felice Ziza won the Italian community seat with 802 of 1,935 valid votes, and Ferenc Horváth won the Hungarian community seat with 2,336 of 3,224. The Gazette’s 90 elected names are recorded individually with their public electoral details. The first sitting and Zoran Stevanović’s selection as Assembly president were reported on 10 April. Individual accessions and later replacements warrant separate evidence. [Official Gazette](https://pisrs.si/api/uradni-list/objava/u20260197.pdf) · [IPU election and chamber opening](https://data.ipu.org/parliament/SI/SI-LC01/election/SI-LC01-E20260322/)

## Governments and policies

The official government archive dates the earlier 15 cabinets and publishes appointment detail where it is available. The first Executive Council continued after the 25 June 1991 declaration, with its constituent and independent scopes recorded as consecutive intervals. The 15th cabinet page prints a 3 March 2020 election date beside Robert Golob, while his separate official biography identifies his 1 June 2022 accession. The register keeps this difference visible and uses the dated cabinet and biography evidence for his tenure. [Earlier governments archive](https://www.gov.si/drzavni-organi/vlada/o-vladi/pretekle-vlade/) · [Former prime minister’s official biography](https://www.gov.si/drzavni-organi/vlada/o-vladi/pretekle-vlade/15-vlada-republike-slovenije-od-1-junija-2022-do-4-junija-2026/nekdanji-predsednik-vlade-dr-robert-golob-mandat-2022-2026/)

The coalition agreement was signed on 21 May 2026. Janez Janša’s 51-vote parliamentary election on 22 May precedes the 4 June appointment and oath of the 16th government. The government’s official page lists Janša and 15 ministers. That page and the signed agreement list five parties. The official prime minister biography names three of those parties. The separately elected National Council also has dated evidence of its president Marko Lotrič in office on 1 December. [Signed coalition agreement](https://www.gov.si/assets/vlada/Razno/2026/Koalicijska-pogodba-za-mandat-2026-2030.pdf) · [Prime minister biography](https://www.gov.si/drzavni-organi/predsednik-vlade/janez-jansa/) · [Government and ministers](https://www.gov.si/drzavni-organi/vlada/o-vladi/) · [National Council release](https://www.ds-rs.si/sl/novice/predsednik-drzavnega-sveta-marko-lotric-sprejel-veleposlanika-republike-malte-nj-eksc)

The policy register records separate cabinet actions on healthcare concessions, hail recovery and a research project in the later development plan. Cabinet adoption and inclusion in a plan have their own sources. Actual disbursements, implementation and measurable outcomes require further evidence. [21st regular cabinet meeting, 26 November](https://www.gov.si/novice/2026-11-26-21-redna-seja-vlade-republike-slovenije/)

## SQLite examples

Find Slovenian authority records and the original source for each interval or dated institutional role.

~~~sql
SELECT territory_id, authority_holder, role_label, capacity,
       start_display, end_display, source_url
FROM authority_with_source
WHERE territory_id = 'm49-705'
   OR territory_id IN (
     SELECT territory_id FROM territory_relation
     WHERE related_id = 'm49-705'
   )
ORDER BY start_min_year, territory_id, role_label, authority_holder;
~~~

Reproduce the official 2026 list denominators and national seats by reporting level.

~~~sql
SELECT json_extract(o.summary, '$.geographic_level') AS level,
       count(*) AS rows,
       sum(json_extract(o.summary, '$.votes')) AS votes,
       sum(json_extract(o.summary, '$.seats_if_printed')) AS printed_seats,
       s.url
FROM policy_observation AS o
JOIN source AS s ON s.id = o.source_id
WHERE o.id LIKE 'si-dz-2026-list-%'
GROUP BY level, s.url
ORDER BY level;
~~~

Trace certification, opening, coalition and Cabinet accessions through their own sources.

~~~sql
SELECT o.id, o.statement_date, json_extract(o.summary, '$.stage') AS stage,
       o.summary, s.url, o.locator
FROM policy_observation AS o
JOIN source AS s ON s.id = o.source_id
WHERE o.id LIKE 'si-dz-2026-certified-mandate-%'
   OR o.id IN ('si-dz-2026-final-certification', 'si-dz-2026-opening-assembly')
   OR o.id LIKE 'si-coalition-%'
   OR o.id LIKE 'si-government-2026-%'
ORDER BY o.statement_date, o.id;
~~~
