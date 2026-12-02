# Belgium authority history

Belgium (`m49-056`) is number 135 in the project’s surface-area queue. This initial review covers authorities in present Belgian territory from 1526, including older officeholders whose tenure crosses the window and administrations whose jurisdiction crossed modern borders. The records use the shared world-history database. [Project scope](world-history.md)

## Historical and federal authorities

- The Habsburg Low Countries and the 1815 Kingdom of the Netherlands reuse existing database scopes. Southern Spanish and Austrian administrations, the Prince-Bishopric of Liège and its civic rivals, Bouillon, Stavelot–Malmedy, Ostend, and older provincial jurisdictions have separate records. The Belgian States’ 1790 federation, French administration and selected prefectures, and allied governors in 1814–1815 retain their own dates and geographic reach. [Belgium and Low Countries chronologies](https://www.worldstatesmen.org/Belgium.html) · [Allied governors-general](https://archontology.org/nations/belgium/00_1814_15_s.php)
- The 1830 Provisional Government and National Congress declarations precede the February 1831 constitution and regency, Léopold’s June election, July oath and the Netherlands’ 1839 recognition. The record distinguishes royal, regency and ministerial exercise, and cabinet chiefs from prime ministers. The 1832–1834 cabinet-chief attribution differs between consulted chronologies and remains flagged. [Constitutional chronology](https://archontology.org/nations/belgium/01_polity.php) · [Royal and interregnum offices](https://archontology.org/nations/belgium/00_1830_1940_s.php)
- First World War records distinguish German authorities, the Council of Flanders claim and Belgian authority at the Yser and Sainte-Adresse. Second World War records preserve the German military and civilian phases, the domestic Committee of Secretaries-General, the Belgian government in exile and the return and regency. The northern France occupation and Belgian Congo records are also linked across country scopes. [Occupation chronology](https://archontology.org/nations/belgium/00_1940_44_occ.php) · [Royal powers after liberation](https://archontology.org/nations/belgium/00_1944_td_s.php)
- Federal, three regional and three community jurisdictions have distinct scopes. The Flemish government exercises region and community powers through shared institutions. The batch records the executive formations in Flanders, Wallonia, Brussels and the French and German-speaking Communities. Boris Dilliès took the Brussels oaths on 14 February 2026 and a separate French Community oath on 4 March for the scientific research portfolio. [Constitution](https://www.senate.be/doc/const_fr.html) · [Flemish government](https://www.vlaanderen.be/vlaamse-regering) · [Walloon government](https://www.wallonie.be/fr/acteurs-et-institutions/wallonie/gouvernement-de-wallonie/composition) · [Brussels oath](https://www.rtl.be/actu/belgique/politique/le-gouvernement-bruxellois-est-officiellement-forme-boris-dillies-nouveau/2026-02-14/article/779788) · [French Community oath](https://www.rtbf.be/article/le-ministre-president-bruxellois-boris-dillies-rejoint-officiellement-le-gouvernement-de-la-federation-wallonie-bruxelles-11689178)

## 2024 federal returns and subsequent offices

- The original Interior Ministry workbooks cover 25 national groups and 129 list returns from 11 constituencies. All 230 reporting canton rows reconcile to 8,368,029 registered, 7,401,483 cast, 416,577 blank or invalid and 6,984,906 valid ballots. Registration is summed from four published columns because the printed totals column is unpopulated. The four constituency list ballot classes reconcile to valid votes. The national group printed as `Parti.j BLANCO` has 75,683 valid votes, recorded separately from blank and invalid ballots. [Original official workbooks](https://elections.fgov.be/elections-du-9-juin-2024-tableaux-des-resultats) · [Participation workbook](https://elections.fgov.be/sites/2024.elections.fgov.be/files/inline-files/CK_TauxParticip_2024.xlsx)
- The eleven candidate workbooks contain 2,380 public candidate entries, including 150 elected principals, 1,242 unallocated principals, 530 ranked alternates and 458 unranked alternates. East Flanders has blank seat totals for lists 16, 17, 19, 20 and 21 in `Seat_C44021`. The separate candidate workbook gives two elected principals for cd&v and zero for the four other lists. Both sources’ stages remain visible in the data. [Seat calculations](https://elections.fgov.be/sites/2024.elections.fgov.be/files/inline-files/CK_CEListes_2024.xlsx) · [East Flanders named allocation](https://elections.fgov.be/sites/2024.elections.fgov.be/files/inline-files/CK_C44021_2024.xlsx)
- The current Chamber directory independently lists 150 deputies and their groups. MR’s own July 10 report covers 19 lower-house oaths. The Senate’s July 18 notice names 47 designated senators taking the oath, a different selection class from the 10 senators the Constitution provides for co-option. Peter De Roover’s July 2024 Chamber presidency and the Senate’s unanimous election of Vincent Blondel on 21 February 2025 are separately sourced. The full nominal lower-house oath and subsequent replacements and Senate co-option remain follow-up. [Chamber directory](https://www.lachambre.be/kvvcr/showpage.cfm?section=/depute&language=fr&cfm=/site/wwwcfm/depute/cvlist54.cfm) · [MR oath report](https://www.mr.be/actu/actualites-2/prestation-de-serment-a-la-chambre-des-representants-266) · [Senate oaths](https://www.senate.be/web/fr/article/973/raw) · [Blondel selection](https://www.senate.be/web/fr/article/1278/raw)
- Bart De Wever and his 14 ministers swore their oaths on 3 February 2025. The initial ministerial designations, the later decree amending portfolios with effect from 3 February, and the reported 81–66 confidence vote with three abstentions are distinct observations. October 2026 executive decisions record the proposal stages for the Social Heating Fund, the general expenditure adjustment and the employer incapacity contribution. [Prime minister’s biography](https://premier.be/fr/biographie) · [Appointment decree reproduction](https://etaamb.openjustice.be/fr/arrete-royal-du-03-fevrier-2025_n2025001155.html) · [Ministerial oaths](https://www.vrt.be/vrtnws/fr/2025/02/03/les-quinze-nouveaux-ministres-du-gouvernement-federal-ont-prete/) · [Council of Ministers](https://news.belgium.be/fr/conseil-des-ministres-du-23-octobre-2026)

## Verify in the shared database

```sql
SELECT territory, authority_holder, role_label, capacity, start_display, end_display
FROM authority_with_source
WHERE tenure_id LIKE 'be-%' AND territory_id LIKE 'hist-be-%'
ORDER BY territory, start_min_year, tenure_id;
```

```sql
SELECT count(*) AS national_groups,
       sum(json_extract(summary, '$.votes')) AS valid_votes,
       sum(json_extract(summary, '$.seats_from_constituency_named_allocations')) AS seats
FROM policy_observation
WHERE id LIKE 'be-%' AND kind = 'belgian-official-chamber-national-list-result';
```

```sql
SELECT kind, count(*) AS records
FROM policy_observation
WHERE id LIKE 'be-2024-chamber-candidate-%'
   OR id LIKE 'be-2024-senate-oath-%'
   OR (id LIKE 'be-2026-chamber-active-%' AND kind = 'belgian-chamber-active-directory-entry')
GROUP BY kind
ORDER BY kind;
```

```sql
SELECT actor_label, json_extract(summary, '$.seat_workbook_raw') AS printed_seats,
       json_extract(summary, '$.seats_from_named_roster') AS elected_principals
FROM policy_observation
WHERE id LIKE 'be-2024-chamber-c44021-list-%'
  AND json_type(summary, '$.seat_workbook_raw') = 'null'
ORDER BY CAST(json_extract(summary, '$.district_list_number') AS INTEGER);
```

Further research includes original sources for early provincial and town authority, fuller departmental and wartime chronology, federal chamber oaths and membership changes, regional and municipal election series, and party programmes and policy implementation by government.
