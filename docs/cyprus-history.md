# Cyprus governing authority history

Cyprus is surface-area rank 161. This initial review covers the territory from 1526 onward using the shared CSV files and SQLite database. It keeps historical and present jurisdictions, electoral geography, claims, and exercised authority distinct.

## Historical and territorial authority

The Venetian lieutenants and superintendents include terms crossing 1526. The sources describe the island’s relationship to Venice and the tribute paid to the Ottoman sultan as distinct from provincial government. Ottoman control began at Nicosia in 1570 while Venice retained Famagusta into 1571. The sources give 1 and 5 August for the end of that local stage. Legal cession under the treaty followed in 1573. Provincial, naval and fiscal authorities, the Orthodox community’s changing privileges and the Egyptian military intervention of the 1820s have separate records. [Venetian and Ottoman office chronology](https://worldstatesmen.org/Cyprus.html) · [TDV history in Turkish](https://islamansiklopedisi.org.tr/kibris)

The British Convention and assumption of administration in 1878, annexation proclamation in 1914, Lausanne recognition and Crown Colony from 1925 have separate dates. The Republic began on 16 August 1960 under the constitutional and treaty arrangements. Its elected offices, communal chambers and their delegated municipal powers have distinct scopes. The 1960 Treaty of Establishment retains Akrotiri and Dhekelia as two separate British sovereign areas with a common administration. [UK historical account](https://www.gov.uk/guidance/british-forces-overseas-posting-cyprus) · [Lausanne treaty](https://treaties.un.org/doc/Publication/UNTS/LON/Volume%2028/v28.pdf) · [1960 treaty series](https://treaties.un.org/doc/Publication/UNTS/Volume%20382/v382.pdf) · [UK Sovereign Base Areas Order](https://www.legislation.gov.uk/uksi/1960/1369/contents/made)

The governing chronology distinguishes Makarios’s constitutional continuity and exile, Sampson’s coup administration and Clerides’s acting presidency. It also records the post-1963 Turkish Cypriot enclave, provisional, autonomous and federated institutions. The 1983 declaration and the de facto northern administration, Turkey’s military presence, the Republic’s sovereignty and the international positions in Security Council resolutions 541 and 550 are individually sourced. UNFICYP’s 1964 start, its later ceasefire scope, and the protected area around the former Nicosia airport are separate from state authority. Varosha’s proposed transfer to UN administration remains a separate recorded position. [Presidential chronology](https://www.archontology.org/nations/cyprus/00_1960_td_s.php) · [Security Council Resolution 541](https://digitallibrary.un.org/record/58970/files/S_RES_541%281983%29-EN.pdf) · [Resolution 550](https://digitallibrary.un.org/record/67600/files/S_RES_550%281984%29-EN.pdf) · [UNFICYP and protected-area geography](https://www.gov.uk/guidance/british-forces-overseas-posting-unficyp-nicosia-cyprus)

## Elections, mandates and officeholding

The Republic’s Ministry of the Interior returns for 24 May 2026 reconcile across two original exports. The dataset preserves all 33,923 list scores grouped by 1,289 uniquely identified ballot boxes, 156 district list rows, and 735 named preference rows. The boxes record 569,182 registered, 372,060 valid, 6,621 invalid and 2,170 blank ballots, totaling 380,851 votes cast. The preference file and district table use a different Patriotic Front label, preserved as printed. IPU reports 753 registered candidates. The source files and IPU use distinct counts and the 18-record difference remains open. [Republic of Cyprus Open Data Portal](https://www.data.gov.cy/el/dataset/episima-apotelesmata-boyleytikon-eklogon-2026) · [IPU legislative results](https://data.ipu.org/parliament/CY/CY-LC01/election/CY-LC01-E20260524/)

IPU records 56 seats filled for the Greek Cypriot community and 24 vacant Turkish Cypriot seats. It dates the first sitting and the election of Annita Demetriou as House President to 4 June 2026. Parliament’s official December 2026 directory independently identifies all 56 current members. Fifty-one of its names link to a corresponding district and list preference record. The official Greek directory gives three separate elected religious-group representatives with speaking rights and no plenary vote. Original individual declarations and oaths remain open. [IPU legislative sequence](https://data.ipu.org/parliament/CY/CY-LC01/election/CY-LC01-E20260524/) · [Official House directory](https://www.parliament.cy/easyconsole.cfm/id/186) · [Religious group representatives](https://www.parliament.cy/el/general-information/composition/representatives-of-the-religious-groups)

The Northern Cyprus 19 October 2025 YSK archive provides all eight candidates across 777 boxes and six district returns. The station records reconcile to 218,313 registered, 141,504 voted, 138,839 valid and 2,665 invalid. Tufan Erhürman received 87,137 and Ersin Tatar received 49,714. The national PDF print timestamp is 20 October. The chronology dates Erhürman’s accession to 24 October, with the personal oath instrument open. The poll concerns offices of the Turkish Cypriot administration. [Original YSK result entry](https://ysk.gov.ct.tr/2025/10/19/secim-sonuclari-6/) · [Original YSK national, district and station archive](https://ysk.gov.ct.tr/wp-content/uploads/2025/10/SecimSonuclari-1.zip) · [Northern succession chronology](https://worldstatesmen.org/Cyprus.html)

The Republic’s 2023 presidential first-round and runoff portals give independently reconciled national figures. The runoff’s comparison columns give different first-round figures for its two candidates. Both stages and comparison figures remain traceable. Christodoulides’s accession in February 2023 and his September 2026 UN attestation are separately sourced. The address records the Republic’s official negotiating position and reported regional humanitarian cooperation. The settlement, crossings, local administration and individual policy outcomes require further evidence. [First-round official return](https://results.elections.moi.gov.cy/english/presidential_elections_2023_154/islandwide) · [Runoff official return](https://results.elections.moi.gov.cy/english/presidential_runoff_elections_2023_157/islandwide) · [Cyprus national statement](https://gadebate.un.org/sites/default/files/gastatements/81/cy_en.pdf)

Remaining research includes earlier village and communal authorities, original provincial and cabinet accessions, local council and mayoral terms, original election proclamations and member oaths, and finer effective scope for military and peacekeeping institutions. The coverage register records these gaps by jurisdiction.

## SQLite verification queries

Read national and linked geographical authorities with exact cited scope.

~~~sql
SELECT territory_id, authority_holder, role_label, authority_basis, capacity,
       start_display, end_display, source_url
FROM authority_with_source
WHERE territory_id = 'm49-196'
   OR territory_id IN (
       SELECT territory_id FROM territory_relation WHERE related_id = 'm49-196'
   )
ORDER BY start_min_year, territory_id, authority_holder;
~~~

Expand stored original box arrays for aggregate and ballot accounting checks.

~~~sql
SELECT o.kind, o.topic, COUNT(DISTINCT o.id) AS ballot_boxes,
       COUNT(*) AS candidate_or_list_entries,
       SUM(CAST(json_extract(b.value,'$[1]') AS INTEGER)) AS valid_votes
FROM policy_observation AS o,
     json_each(o.summary, CASE o.topic
         WHEN 'parliamentary-election' THEN '$.list_rows'
         ELSE '$.candidate_lines' END) AS b
WHERE o.id LIKE 'cy-2026-roc-box-%' OR o.id LIKE 'cy-2025-northern-box-%'
GROUP BY o.kind, o.topic
ORDER BY o.topic;
~~~

Read national result, candidate-preference, first-session and current roster stages with their source locators.

~~~sql
SELECT o.id, o.statement_date, json_extract(o.summary,'$.stage') AS stage,
       s.url, o.locator
FROM policy_observation AS o JOIN source AS s ON s.id = o.source_id
WHERE o.id LIKE 'cy-2026-roc-preferences-%'
   OR o.id LIKE 'cy-2026-roc-mp-directory-%'
   OR o.id IN ('cy-2026-roc-national-reconciliation','cy-2026-roc-opening-speaker',
               'cy-2025-northern-result-06','cy-2025-north-accession')
ORDER BY o.statement_date, o.id;
~~~
