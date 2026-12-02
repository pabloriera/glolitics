# Eswatini authority history

This initial review starts in 1526 and is indexed to present-day Eswatini, m49-748. Early Embo-Dlamini and related chiefly names survive in retrospective histories, with uncertain reigns and regional reach. The dated royal and administrative sequences become substantially clearer in later sources. [Early dynastic compilation](https://en.wikipedia.org/wiki/List_of_monarchs_of_Eswatini) · [Eswatini historical chronology](https://www.worldstatesmen.org/Swaziland.html)

## Royal and regional authority

- Earlier Embo-Dlamini, Tembe and Ndwandwe authorities and the later Ngwane Kingdom have distinct scopes. The cross-border evidence covers migration, neighboring chiefs and open questions about practical control. It links the older southern royal seat in Shiselweni and later central Ezulwini royal institutions. The 1745 and circa 1760 dates for Ngwane III’s beginning are recorded as alternatives. [Regional history](https://sahistory.org.za/place/eswatini-formerly-swaziland) · [Tembe historical study](https://newcontree.org.za/index.php/nc/article/download/102/102) · [Royal succession](https://www.worldstatesmen.org/Swaziland.html)
- Named monarchs, queens regent and a designated royal successor have separate entries. The settler committee and tripartite administration, South African Republic protection and British commissioner offices overlapped Swazi royal and customary institutions. Treaty signature, administrative transfer and the dates of individual officeholders remain distinct. The local British residency links to the shared High Commission and Transvaal records. [Chronology and dated offices](https://www.worldstatesmen.org/Swaziland.html) · [Sobhuza II biography](https://www.britannica.com/biography/Sobhuza-II)
- The protected state acquired internal government in 1967 and then became independent on 6 September 1968. The king and prime minister continued in the independent state under separately scoped authority. The register records Sobhuza II’s 1973 constitutional intervention, successive later regencies, Mswati III’s accession in 1986, the 2005–06 constitutional transition, and the 2018 effective date and later gazetting of the Eswatini name. [Independence Act](https://www.legislation.gov.uk/ukpga/1968/56/enacted) · [Independence Order](https://www.legislation.gov.uk/uksi/1968/1377/made) · [Mswati III biography](https://www.britannica.com/biography/Mswati-III)

## 2023 election and Parliament

The archived Elections and Boundaries Commission homepage and SADC’s original preliminary statement support 584,710 registered electors. SADC attributes 313,093 women and 271,617 men to the Commission and reports registration at 91.2% of the 2018 census eligible population. Its report dates special voting to 26 September and the regular election to 29 September. The 159 polling stations across the four regions are the observer sample. The national turnout, constituency candidate tallies and complete named official winner returns remain open. The archived original regional and statistics links are recorded for follow-up. [Archived EBC homepage](https://web.archive.org/web/20231002033713id_/https://www.elections.org.sz/2023/) · [Original SADC preliminary statement](https://www.sadc.int/sites/default/files/2023-10/Eswatini%20SEOM%202023%20PRELIMINARY%20STATEMENT%20-%201st%20October%202023.pdf)

IPU reports 59 directly elected House members, including eight women, and dates Jabulani Mabuza’s selection as Speaker and the first House sitting to 6 October. The royal appointee category has ten seats. Four additional women were indirectly chosen in December to represent the four regions. IPU reports 74 total members after these stages. The current Senate profile distinguishes ten members chosen by the House from 20 royal appointments. Lindiwe Dlamini’s separate re-election as Senate president is dated 6 November. Individual designation and oath dates await further evidence. [House election archive](https://data.ipu.org/parliament/SZ/SZ-LC01/election/SZ-LC01-E20230929) · [House membership profile](https://data.ipu.org/parliament/SZ/SZ-LC01/) · [Senate membership profile](https://data.ipu.org/parliament/SZ/SZ-UC01/) · [2005 Constitution](https://www.constituteproject.org/constitution/Swaziland_2005)

## Executive, local offices and policy

King Mswati III’s announcement of Russell Dlamini’s appointment on 3 November 2023 is separate from the chronology’s 6 November office start. An Eswatini TV item dated 7 November documents the oath through its published citation. The exact date of the oath ceremony remains open. The 13 November Cabinet portfolio announcement is available through a secondary compilation, with the original release and individual oaths still to verify. A November 2026 Times of Eswatini excerpt independently names Russell Dlamini as prime minister. [IPU election and appointment archive](https://data.ipu.org/parliament/SZ/SZ-LC01/election/SZ-LC01-E20230929) · [Current prime minister report excerpt](https://www.times.co.sz/?s=History+will+judge+govt+by+results) · [Cabinet announcement compilation](https://en.wikipedia.org/wiki/Cabinet_of_Eswatini)

The four modern regions, local Tinkhundla institutions and 12 Mbabane municipal wards have distinct scopes. The official Mbabane roster names the twelve councillors and identifies Thulani Mkhonto and Vusi Tembe as mayor and deputy. The September 2026 original UN statement records King Mswati III’s stated priorities on multilateral cooperation, development, and international representation. An address or proposed policy establishes the stated position. Implementation and effects require separate evidence. [Mbabane municipal roster](https://www.mbabane.org.sz/councillors/) · [Original 2026 UN national statement](https://gadebate.un.org/sites/default/files/gastatements/81/sz_en.pdf)

## SQLite examples

Find Eswatini’s national and linked authorities with their source-supported geographic scope.

~~~sql
SELECT territory_id, authority_holder, role_label, capacity,
       start_display, end_display, source_url
FROM authority_with_source
WHERE territory_id = 'm49-748'
   OR territory_id IN (
     SELECT territory_id FROM territory_relation
     WHERE related_id = 'm49-748'
   )
ORDER BY start_min_year, territory_id, role_label, authority_holder;
~~~

Read the original registration report and distinguish it from the observer sample.

~~~sql
SELECT o.id, json_extract(o.summary, '$.registered') AS registered,
       json_extract(o.summary, '$.registered_women') AS registered_women,
       json_extract(o.summary, '$.registered_men') AS registered_men,
       json_extract(o.summary, '$.observed_polling_stations') AS stations_sampled,
       s.url, o.locator
FROM policy_observation AS o
JOIN source AS s ON s.id = o.source_id
WHERE o.id IN ('sz-election-2023-registration', 'sz-election-2023-observer-sample')
ORDER BY o.id;
~~~

Compare elections, representation, appointments and the recorded stages of accessions.

~~~sql
SELECT o.id, o.statement_date, json_extract(o.summary, '$.stage') AS stage,
       o.summary, s.url, o.locator
FROM policy_observation AS o
JOIN source AS s ON s.id = o.source_id
WHERE o.id LIKE 'sz-election-2023-%'
   OR o.id LIKE 'sz-prime-minister-2023-%'
   OR o.id = 'sz-cabinet-2023-announcement'
ORDER BY o.statement_date, o.id;
~~~
