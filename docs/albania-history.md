# Albania authority history

This initial review starts in 1526 and is indexed to the present-day Albanian territory `m49-008`. It links earlier authorities to their documented geographic reach. The oldest named officeholder in this batch is Ulama Bey, attested at Ottoman İşkodra in 1539 following an imperial assignment. The sanjak and its successors predate that attestation. [TDV İşkodra](https://islamansiklopedisi.org.tr/iskodra)

## Historical authorities and scope

- Ottoman İşkodra and Avlonya, the Shkodër and Berat pashaliks, and Venetian, French and Ottoman stages at Butrint establish overlapping coastal and inland authority. The linked Yanya and Corfu records apply to specified regional relationships. [TDV Arnavutluk](https://islamansiklopedisi.org.tr/arnavutluk) · [TDV Avlonya](https://islamansiklopedisi.org.tr/avlonya) · [UNESCO Butrint](https://whc.unesco.org/en/list/570/) · [Regional authority chronologies](https://www.worldstatesmen.org/Albania.html)
- The 1912 Vlorë declaration and provisional government, Serbian Drač, central Albania, the International Commission and the Prince of Albania have separately dated scopes. First World War records preserve the overlaps at Shkodër, Korçë, Vlorë and in parts of eastern and southern Albania, including the Northern Epirus episode. The Durrës Congress, Lushnjë High Council and temporary Mirditë government receive separate entries. [Independent heads of state, 1912–16](https://www.archontology.org/nations/albania/00_1912_1916_s.php) · [Regional authority chronologies](https://www.worldstatesmen.org/Albania.html)
- Separate tenures identify republican and monarchical institutions, Zog's exile claim, the Italian personal union, local Greek wartime control, German occupation and Albanian regency, and the parallel national liberation government. The later records cover socialist heads of state, heads of government and party leadership, then elected and appointed republican executives. [Historical account](https://www.britannica.com/place/Albania/History) · [Regional authority chronologies](https://www.worldstatesmen.org/Albania.html)

## 2025 election and accessions

The 11 May election records preserve all 11 national list rows as printed in the ODIHR final report. The annex heading says “Final Election Results” and footnote 131 explicitly credits preliminary CEC results. The list votes add to 1,607,347, including 1,407,401 in-country and 199,946 abroad. The headline declares 1,607,593 valid votes, 246 more in-country. Reported voters exceed valid plus invalid votes by 110 in-country and 268 abroad. IPU separately attributes 1,664,873 voters to the CEC, 628 fewer than in the ODIHR annex. Both report 3,713,897 registered voters. The six seat allocations reconcile to 140 in both sources. [ODIHR final report and annex](https://odihr.osce.org/odihr/elections/albania/600028) · [IPU election report](https://data.ipu.org/parliament/AL/AL-LC01/election/AL-LC01-E20250511)

The 28 August finalization, approved 3–2 by the Regulatory Commission, is dated separately from initial tabulation, recounts and publication. ODIHR documents the separately held Greek overseas ballots and the Fier candidate change before a withdrawal restored the original candidate. A 17 May media projection names candidates connected to all 140 seats, including an alternative on the same seat. It is dated to a point when Greek overseas returns were still outstanding. The Assembly's first sitting and Speaker Niko Peleshi's selection are verified on 12 September. The original district returns, named final certifications and individual oaths remain follow-up items. The indexed KQZ certification announcement did not return a readable copy during this review. [ODIHR election review](https://odihr.osce.org/odihr/elections/albania/600028) · [BalkanWeb 17 May names](https://www.balkanweb.com/emrat-kush-jane-140-deputetet-e-kuvendit-te-shqiperise-te-dale-nga-zgjedhjet-e-11-majit-ne-parlament-edhe-adriatik-lapaj-e-levizja-bashke-e-arlind-qorit/) · [IPU election and accession report](https://data.ipu.org/parliament/AL/AL-LC01/election/AL-LC01-E20250511) · [KQZ certification announcement](https://www.kqz.gov.al/lajme/komisioni-rregullator-certifikon-rezultatin-perfundimtar-te-zgjedhjeve-per-kuvend-te-dates-11-maj-2025)

## Recent national and local government

Edi Rama's continuing tenure and fourth cabinet formation are recorded separately. The programme passed on 18 September 2025 and Bajram Begaj presided over the oaths of the prime minister and 16 ministers on 19 September. Seven portfolio changes have separately recorded 5 March 2026 approval votes and 6 March oaths. The EU Council identifies Rama as prime minister at the 13 October 2026 accession conference. The August 2026 Tirana records distinguish Erion Veliaj's mayoral title from Anuela Ristani's delegated duties and their reported withdrawal. [Cabinet oath](https://www.koha.net/en/arberi/rama-dhe-ministrat-betohen-para-presidentit-begaj) · [Reshuffle oaths](https://english.gazetatema.net/politics/seven-new-ministers-sworn-in-after-cabinet-reshuffle-i344449) · [October accession conference](https://www.consilium.europa.eu/en/meetings/international-ministerial-meetings/2026/10/13/albania/)

Policy observations trace four EU accession conferences and their opening, benchmark and provisional closure stages. They also document Diella's September 2025 parliamentary presentation and Rama's description of its purpose and constitutional responsibility in September 2026. Patronage ties, full party and coalition programmes, later portfolio continuity and the measurable effects of these initiatives remain open. [November 2025 accession conference](https://www.consilium.europa.eu/en/meetings/international-ministerial-meetings/2025/11/17/) · [May 2026 accession conference](https://www.consilium.europa.eu/en/meetings/international-ministerial-meetings/2026/05/26/) · [July 2026 accession conference](https://www.consilium.europa.eu/en/meetings/international-ministerial-meetings/2026/07/14/albania/) · [October 2026 accession conference](https://www.consilium.europa.eu/en/meetings/international-ministerial-meetings/2026/10/13/albania/) · [UN General Debate](https://gadebate.un.org/en/81/albania)

Further collection priorities include Ottoman registers and named local succession, Catholic and customary institutions, precise wartime territorial and civic authority, historical election returns, the complete national oath roll and replacements, and later municipal and executive accessions. Geographic links and dated facts retain their source locators, and unverified periods remain visible in the coverage register.

## SQLite examples

Find Albania's national and linked historical authority records. Territorial links retain their individual geographic qualifications.

```sql
SELECT territory_id, authority_holder, role_label, capacity,
       start_display, end_display, source_url
FROM authority_with_source
WHERE territory_id = 'm49-008'
   OR territory_id IN (
     SELECT territory_id FROM territory_relation
     WHERE related_id = 'm49-008'
   )
ORDER BY start_min_year, territory_id, role_label, authority_holder;
```

Reproduce the published list-row aggregates and source provenance.

```sql
SELECT count(*) AS list_rows,
       sum(json_extract(o.summary, '$.in_country_votes')) AS in_country,
       sum(json_extract(o.summary, '$.out_of_country_votes')) AS out_of_country,
       sum(json_extract(o.summary, '$.reported_total_votes')) AS votes,
       sum(json_extract(o.summary, '$.reported_seats')) AS seats,
       s.url
FROM policy_observation AS o
JOIN source AS s ON s.id = o.source_id
WHERE o.id LIKE 'al-leg-2025-odihr-list-%'
GROUP BY s.url;
```

Read the stages and source-specific figures individually.

```sql
SELECT o.id, o.statement_date, json_extract(o.summary, '$.stage') AS stage,
       o.summary, s.url, o.locator
FROM policy_observation AS o
JOIN source AS s ON s.id = o.source_id
WHERE o.id LIKE 'al-leg-2025-%'
   OR o.id LIKE 'al-government-2025-%'
   OR o.id LIKE 'al-government-2026-approval-%'
ORDER BY o.statement_date, o.id;
```
