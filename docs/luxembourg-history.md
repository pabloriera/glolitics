# Luxembourg authority history

This initial review follows governing authority from 1526 on land indexed to present-day Luxembourg, `m49-442`. Charles V's ducal tenure keeps its original 1506 start. The first dated governor within the window is attested in 1528. The reused historical duchy covers land on both sides of today's Luxembourg–Belgium border. [Duchy and governor chronology](https://www.worldstatesmen.org/Luxembourg.htm) · [Luxembourg's history](https://www.britannica.com/place/Luxembourg/History)

## Territorial and governing changes

- In the Habsburg, Spanish and Austrian periods, the duke, regents and civil officials had overlapping roles. The French occupations beginning in 1542, 1543, 1684 and 1701 have separate records for the fortress or documented area of effective control. The late seventeenth-century dynastic and garrison dates differ. The inherited Maximilien Emmanuel tenure remains in the shared duchy records. The allied Dutch occupation and Austrian accession are separately documented, as are the Austrian governors' transition to a military role and the Luxembourg civil council. [Territorial and office chronology](https://www.worldstatesmen.org/Luxembourg.htm) · [Fortress and historical geography](https://whc.unesco.org/en/list/699/)
- The French Département des Forêts, the Allied Lorraine and Rhine administrations, and the Luxembourg fortress during the 1814–1815 transition have distinct geographic scopes. The 1815 title, territorial transfer and Vienna treaty stages, the Dutch personal union and federal fortress, and Belgian authority in much of the former territory outside the fortress from 1830 appear separately. The 1839 settlement fixed a new boundary. In 1890 the Dutch personal union ended and Adolphe succeeded to the Luxembourg throne. [Luxembourg's official history](https://luxembourg.public.lu/fr/societe-et-culture/histoire.html) · [Territorial chronology](https://www.worldstatesmen.org/Luxembourg.htm)
- Luxembourg's heads of government are documented from the first constitutional cabinet in 1848. The official roster preserves changes in the name of the office and reports deaths during continuing cabinet periods. The First World War occupation overlapped local civilian office. For the Second World War, the records distinguish military and civil occupation, the Luxembourg Administrative Commission, the exiled grand-ducal and government offices, resistance and Allied authorities, and the later German reoccupation of parts of the north. A current municipal sample records the capital's official executive college. [Official historical governments](https://data.public.lu/fr/datasets/gouvernements-du-grand-duche-de-luxembourg-depuis-1848/) · [Occupation and liberation chronology](https://www.worldstatesmen.org/Luxembourg.htm) · [Luxembourg City executive college](https://www.vdl.lu/fr/la-ville/vie-politique/college-echevinal)

## Legislative election and current membership

- The 8 October 2023 election filled 60 seats across Centre, Est, Nord and Sud. The results site and the timestamped unofficial government transmission agree on national and constituency list counts, corresponding to 12 lists nationally and 43 constituency list entries. They report 3,763,680 combined list and individual selections. The unofficial data preserve 649 individual candidate scores, joined to their registered ballot identifiers. The 60 seats went to CSV 21, DP 14, LSAP 11, ADR 5, déi gréng 4, PIRATEN 3 and déi Lénk 2. Weighted shares and raw selection counts use different denominators. [Government election results](https://elections.public.lu/fr/elections-legislatives/2023/resultats.html) · [Timestamped unofficial results](https://data.public.lu/fr/datasets/elections-legislatives-2023-donnees-officieuses/) · [Original candidate listing](https://data.public.lu/fr/datasets/liste-des-candidats-pour-les-elections-legislatives-2023/)
- The four independently signed canvasses give 250,034 paper ballots found or recorded as voters, 231,343 valid ballots, 7,905 blank ballots, 10,786 invalid ballots and 3,763,400 list and individual selections when summed. The electronic transmission instead gives 249,968 ballots in its `urne` field and 231,344 in its valid-ballot field. IPU separately labels its 231,344 figure as voters. The 60 signed proclamations include candidate scores, with several changes from the transmitted figures. The database also includes the complete signed Sud list table. Sud's proclamation page 8 prints PIRATEN for list 1 above six candidates, while page 2's list table, page 9 and the original registration identify list 1 as LSAP. Page 8 identifies PIRATEN as list 7. The six records retain the printed anomaly and the reconciled list identity. [Four signed canvasses](https://data.public.lu/fr/datasets/elections-legislatives-2023-resultats-officiels-parliamentary-elections-2023-official-results/) · [IPU election dossier](https://data.ipu.org/parliament/LU/LU-LC01/election/LU-LC01-E20231008/)
- The first parliamentary session was on 24 October 2023 and the Chamber elected Claude Wiseler as its president on 21 November. The 60 current official member profiles preserve the directory's exact group names and roles separately from 2023 ballot-list affiliation. They include Ben Polidori, proclaimed elected for PIRATEN in Nord in 2023 and listed in the Socialist group in the current directory. Individual substitutions and mandate dates need further verification. [IPU session and Speaker dates](https://data.ipu.org/parliament/LU/LU-LC01/election/LU-LC01-E20231008/) · [Current Chamber directory](https://www.chd.lu/fr/deputies)

## Executive and policy evidence

- Grand Duke Henri commissioned Luc Frieden to form a government on 9 October 2023. CSV and DP signed their coalition agreement on 16 November. The appointment decrees were signed at the beginning of the ceremony on 17 November, followed by the actual cabinet oaths. In the 11 December 2025 reshuffle Georges Mischo left his labour and sports ministries, Marc Spautz took the oath as a new labour minister, and Martine Hansen added the sports portfolio. The 20 October 2026 directory gives current roles independently. The coalition agreement and the 22 November 2023 programme address document commitments on affordable housing and taxation. Follow-up work can link those commitments to subsequent laws, administration and outcomes. [Government formation](https://gouvernement.lu/fr/dossiers/2023/formation-gouvernement-2023.html) · [Original cabinet oaths](https://gouvernement.lu/fr/actualites/toutes_actualites/articles/2023/11-novembre/17-assermentation-ministres.html) · [2025 cabinet reshuffle](https://gouvernement.lu/fr/actualites/toutes_actualites/communiques/2025/12-decembre/11-remaniement-gouvernemental.html) · [Current cabinet](https://gouvernement.lu/fr/gouvernement.html) · [Original coalition agreement](https://gouvernement.lu/dam-assets/documents/dossier/formation-gouvernement-2023/accord-coalition.pdf)
- Guillaume's appointment as Lieutenant-Représentant on 8 October 2024 preceded Henri's signed act of abdication on 3 October 2025. Guillaume took his constitutional oath before the Chamber that day and succeeded as head of state. The original UN record independently attests his office on 22 September 2026. [Guillaume's official biography](https://monarchie.lu/fr/la-famille-grand-ducale/le-grand-duc) · [Henri's actual abdication](https://monarchie.lu/fr/actualites/trounwiessel-ceremonie-dabdication-du-grand-duc-henri) · [Guillaume's actual oath](https://monarchie.lu/fr/actualites/trounwiessel-ceremonie-dassermentation) · [UN title and statement](https://gadebate.un.org/en/81/luxembourg)

## SQLite examples

Review scoped authority and evidence from the earliest ducal tenure through the current institutions.

~~~sql
SELECT territory_id, authority_holder, role_label, start_display, end_display, source_url
FROM authority_with_source
WHERE tenure_id LIKE 'lu-%' OR tenure_id = 'be-duchy-luxembourg-maximilian'
ORDER BY start_min_year, territory_id, authority_holder;
~~~

Compare four signed ballot and selection totals.

~~~sql
SELECT actor_label AS district, statement_date,
       json_extract(summary, '$.ballots_found_or_voters') AS ballots,
       json_extract(summary, '$.valid_ballots') AS valid_ballots,
       json_extract(summary, '$.valid_list_and_candidate_selections') AS selections,
       locator
FROM policy_observation
WHERE id LIKE 'lu-2023-signed-summary-%'
ORDER BY district;
~~~

Count each current parliamentary group as displayed in the Chamber's official directory.

~~~sql
SELECT json_extract(summary, '$.group_as_printed') AS parliamentary_group,
       count(*) AS members
FROM policy_observation
WHERE id LIKE 'lu-2026-current-member-%'
GROUP BY parliamentary_group
ORDER BY members DESC, parliamentary_group;
~~~

## Follow-up priorities

Verify earlier local and fortress successions and contested boundaries directly from archives. Transcribe the remaining signed constituency list and candidate counts, obtain full earlier legislative, municipal and referendum series, and document individual mandates, oaths, substitutions and additional changes to government portfolios. Trace the implementation and outcomes of the coalition commitments.
