# Switzerland authority history

Switzerland (`m49-756`) is number 131 in the project’s surface-area queue. This initial review traces governing authority across present Swiss territory from 1526, including older institutions active inside the window and cross-border administrations documented in the sources. The shared database records changes in jurisdiction alongside a selection of named officeholders and collective institutions. [Project scope](world-history.md)

## Jurisdictions and governing authority

- The Old Swiss Confederacy combined cantonal and allied governments, the Federal Diet, and shared subject bailiwicks. The records distinguish Bern and Zürich, Bernese Vaud, the Appenzell division, Geneva’s city and episcopal authorities, Valais, the Three Leagues, Ticino’s jointly held bailiwicks, the Prince-Bishopric of Basel, and Saint Gall. The Peace of Westphalia link records the formal imperial transition. [Historical source and territorial chronologies](https://www.worldstatesmen.org/Switzerland.html)
- The Three Leagues’ Italian dependencies, Savoyard claims, Neuchâtel’s dynastic and republican authority, and French Léman, Simplon and Mont-Terrible illustrate borders and institutions that changed at different times. Neuchâtel’s surviving Prussian claim and the Prince-Bishopric of Basel’s authority in exile are documented separately from effective local rule. [Former Swiss territories](https://www.worldstatesmen.org/Swiss_terr.html)
- The Helvetic Republic has successive collective bodies and dated members and chairs. The Act of Mediation and the later Federal Treaty have their own offices, with the Sonderbund kept as a concurrent authority in seven cantons. The current federal structure begins with the 1848 constitution. [Constitutional chronology and office titles](https://archontology.org/nations/switzerland/01_polity.php)
- Federal Council membership combines adjacent date ranges in the parliamentary source. Flavio Cotti’s two published ranges retain the source’s January–November 1992 gap, which is an archival follow-up. The annual presidential chronology records the chair within the seven-member executive. Guy Parmelin is attested as president in 2026 after the 10 December 2025 selection. Ignazio Cassis is vice president. Viktor Rossi has served as Federal Chancellor since 1 January 2024. The current cantonal sample documents both seven-person executives, their chair rotation and their legislative institutions in Zürich and Geneva. [Current federal membership](https://www.admin.ch/en/members-federal-council) · [Federal presidency](https://www.admin.ch/en/federal-presidency-2026) · [Federal Chancellor](https://www.bk.admin.ch/en/federal-chancellor-viktor-rossi) · [Zürich](https://www.zh.ch/de/regierungsrat.html) · [Geneva](https://www.ge.ch/organisation/conseil-etat-ce)

## Elections, accessions and policy

- The original Swiss Federal Statistical Office releases contain all 200 named National Council mandates and all 46 named Council of States mandates across the 26 cantons. Both chambers have original national party allocations and canton summaries. The National Council named roster gives 27 members the FDP code and one Basel-Stadt member, Patricia von Falkenstein, the LPS code. The national party table allocates 28 seats to FDP and the separate grouped table lists 28 as FDP/LPS. Both turnout fields in the original National Council party data are `46.657368569` percent. The Council of States was elected under cantonal rules and calendars. [National Council election](https://www.wahlen.admin.ch/data/sd-b-17.02-20231022-CH-gewaehlte.json) · [Council of States election](https://www.wahlen.admin.ch/data/sd-b-17.02-20231022-CH-gewaehlte-sr.json)
- The parliamentary history endpoint provides 262 records with a 4 December 2023 oath-register date, or 246 public member identities after grouping repeated rows. The opening transcripts separately document the National Council’s constitution and replacements for people choosing the other chamber, and the Council of States’ notices and newly elected members’ oaths. The active directory is a separate 2 December 2026 observation of 200 members of the National Council and 46 members of the Council of States. The 30 November 2026 transcripts record 155 votes for National Council president Katja Christ and 45 for Council of States president Werner Salzmann. [Parliamentary open data](https://www.parlament.ch/en/services/open-data-webservices) · [National Council presidency](https://www.parlament.ch/de/organe/nationalrat/praesident-nr) · [Council of States presidency](https://www.parlament.ch/de/organe/staenderat/praesident-sr)
- The 2023 United Federal Assembly selected seven councillors and the chancellor and administered their oaths on 13 December. Selection, oath and start of tenure are retained where independently dated, including Beat Jans on 1 January 2024 and Martin Pfister on 1 April 2025 following the 12 March vote and oath. The constitutional allocation of authority and current departmental assignments have their own observations. [Federal Constitution](https://www.fedlex.admin.ch/eli/cc/1999/404/en) · [Federal election history](https://www.admin.ch/en/federal-council-elections-since-1848)
- The Federal Supreme Court annulled Simon Stocker’s November 2023 election in Schaffhausen with immediate effect on 24 March 2025. The 29 June 2025 rerun elected Severin Brüngger with 17,064 votes and a stated majority threshold of 16,434. The Council of States recorded finality and administered the oath on 8 September 2025. The dataset preserves the original 2023 return alongside the later court decision, replacement poll and accession. The rerun participation estimate comes from contemporaneous reporting attributed to the canton chancery. [Court judgment](https://entscheidsuche.ch/docs/CH_BGer/CH_BGer_001_1C-467-2024_2025-03-24.html) · [Federal election archive](https://www.elections.admin.ch/en/sh/standerat/)
- Geneva’s 2 December 2026 minutes identify service-agreement and family-allowance bills submitted to the Grand Council and a separate executive decision to extend district heat network rates. These observations record the government action and its stage. [Council of State communiqué](https://www.ge.ch/document/communique-hebdomadaire-du-conseil-etat-du-2-decembre-2026)

## Verify in the shared database

```sql
SELECT territory, authority_holder, role_label, capacity, start_display, end_display
FROM authority_with_source
WHERE tenure_id LIKE 'ch-%' AND territory_id LIKE 'hist-ch-%'
ORDER BY territory, start_min_year, tenure_id;
```

```sql
SELECT kind, json_extract(summary, '$.chamber') AS chamber, count(*) AS records
FROM policy_observation
WHERE id LIKE 'ch-%' AND kind IN (
    'swiss-fso-original-named-mandate', 'swiss-opening-oath-register-entry',
    'swiss-active-parliamentary-directory-entry'
)
GROUP BY kind, chamber
ORDER BY kind, chamber;
```

```sql
SELECT p.statement_date, p.kind, p.summary, s.url, p.locator
FROM policy_observation AS p
JOIN source AS s ON s.id = p.source_id
WHERE p.id LIKE 'ch-2025-sh-%'
ORDER BY p.statement_date, p.id;
```

Further research includes cantonal delegates, bailiff and municipal chronologies, jurisdictional boundaries and exact historical handovers, federation-level referendum results, systematic cantonal offices beyond Zürich and Geneva, and issue-specific policy and party or government programme histories.
