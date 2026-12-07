# Poland authority history

This is Poland’s initial review for the 1526–2026 collection window. The historical records follow the authority that held the office and the territory it governed or claimed at the time. The review includes mandates that began before 1526 and continued into the window. Cross-territory links connect the Commonwealth to the Grand Duchy of Lithuania and areas in present-day Lithuania, Belarus and Ukraine, and reuse existing records for Swedish Pomerania, Galicia and the German occupation of Galicia. These links support research across changing boundaries. [Poland chronology](https://www.worldstatesmen.org/Poland.htm) · [Commonwealth history](https://www.britannica.com/place/Poland/The-Commonwealth)

The political feature review compares annual economic and institutional sources with the governing history from 1800 to 6 December 2026. [Poland political feature review](poland-compass-review.md)

## Authority and territory

- The Crown, late Mazovian duchy, the 1569 union, the Commonwealth’s elected monarchs, interreges, and rival claimants have separate records. Anna Jagiellonka’s co-rule, the succession disputes and the three partitions are documented. [Polish History Museum on Mazovia](https://muzhp.pl/kalendarium/inkorporacja-mazowsza) · [Union of Lublin](https://www.britannica.com/event/Union-of-Lublin) · [Partitions](https://www.britannica.com/event/Partitions-of-Poland)
- The partition period covers selected Prussian, Austrian and Russian authorities, the Duchy of Warsaw, Congress Poland, Kraków and Danzig, and insurgent governments. The First World War records retain concurrent German and Austro-Hungarian occupations, the Regency Council and 1918 transitional authorities. [Poland chronology](https://www.worldstatesmen.org/Poland.htm) · [Duchy of Warsaw](https://www.britannica.com/place/Duchy-of-Warsaw)
- The Second Republic’s heads of state and government are followed by separate wartime records for the exile government and its rival Council of Three, the Polish Underground State, German civil and annexed administrations, and Soviet occupation in the east. The Polish Committee of National Liberation and the State National Council are recorded as separate bodies during the transition. [Interwar republic](https://www.britannica.com/place/Poland/The-Second-Republic) · [Poland chronology](https://www.worldstatesmen.org/Poland.htm) · [Institute of National Remembrance on the underground administration](https://ipn.gov.pl/strony-zewnetrzne/wystawy/ruch_ludowy_w_sluzbie_rp/html/plansza03a.html)
- Postwar and contemporary records cover state and cabinet leadership, the Council of State, the ruling party’s leadership and martial-law authority, the 1989–1990 transition and acting presidents. The National Security Bureau records Karol Nawrocki’s oath on 6 August 2025. The government identifies Donald Tusk as prime minister and publishes its ministerial roster, used here to attest 19 additional cabinet portfolios as of 2 December 2026. Individual appointment dates remain open where the roster supplies only the officeholder. [Communist Poland](https://www.britannica.com/place/Poland/Communist-Poland) · [President’s oath](https://en.bbn.gov.pl/en/news/901%2CThe-swearing-in-of-Karol-Nawrocki-President-of-the-Republic-of-Poland.html) · [Council of Ministers](https://www.gov.pl/web/primeminister/council-of-ministers1)

## Elections and policy

- The 2023 parliamentary returns include 12 national Sejm list and seat totals, 303 district list returns, 6,335 candidate entries across all 41 Sejm districts and 359 candidate entries across all 100 Senate districts. Senate winners and national Senate seat totals by committee are included. The two Sejm list totals with struck-off rows exceed the sum of published individual counts by 2,439 and 129 votes respectively. Those differences are retained at the list level and the individual counts remain unreported. The Sejm elected Donald Tusk on 11 December 2023. A presidential decision formally appointed him on 13 December. [PKW Sejm announcement](https://pkw.gov.pl/uploaded_files/1697617008_obwieszczenie-sejm.pdf) · [PKW Senate announcement](https://sejmsenat2023.pkw.gov.pl/sejmsenat2023/statics/PKW_AKTUALNOSCI/uploaded_files/1697634760_obwieszczenie-senat.pdf) · [Donald Tusk’s official biography](https://www.gov.pl/web/primeminister/donald-tusk) · [Presidential appointment](https://api.sejm.gov.pl/eli/acts/MP/2023/1382/text.pdf)
- The 2025 presidential returns include all 13 candidates on 18 May and both runoff candidates on 1 June at the national level and for all 49 district electoral commissions. Nawrocki won the runoff with 10,606,877 votes (50.89%). Rafał Trzaskowski received 10,237,286 votes (49.11%). The authority entry records the later oath. [Official first-round notice and annexes](https://api.sejm.gov.pl/eli/acts/DU/2025/652/text.pdf) · [Official runoff announcement](https://pkw.gov.pl/uploaded_files/1748873119_obwieszczenie-pkw-o-wynikach-ponowne-glosowanie.pdf) · [Runoff district annex](https://wybory.pkw.gov.pl/uploaded_files/1748858606_protokol-zalacznik-nr-2-ponowne-glosowanie.pdf)
- Selected actions and statements include the Commonwealth and modern constitutions, martial law, Tusk’s 2023 address on European Union cooperation and recovery funds, and Nawrocki’s February 2026 judiciary bill veto and alternative proposal. The observations preserve the source’s distinction between proposals and enacted measures. [Commonwealth history](https://www.britannica.com/place/Poland/The-Commonwealth) · [Modern constitution](https://www.sejm.gov.pl/prawo/konst/angielski/kon1.htm) · [Tusk’s parliamentary address](https://www.gov.pl/web/primeminister/expose-donalda-tuska) · [Justice Ministry’s veto account](https://www.gov.pl/web/justice/draft-bill-announced-by-karol-nawrocki-president-of-the-republic-of-poland)

## Queries

From the repository root, build the shared database with `python3 scripts/build_world_history.py`. Run these queries against `build/world-history.sqlite3`.

Compare selected concurrent authorities during the Second World War.

```sql
SELECT territory, authority_holder, role_label, authority_basis, start_display,
       end_display, source_url
FROM authority_with_source
WHERE territory_id IN ('hist-pl-government-in-exile', 'hist-pl-underground-state',
                       'hist-pl-general-government', 'hist-pl-pkwn')
  AND start_min_year <= 1944
  AND coalesce(end_max_year, 1944) >= 1944
ORDER BY territory, start_min_year, authority_holder;
```

Find national results, the first-round candidate returns for one district commission, and the corresponding runoff results.

```sql
SELECT o.statement_date, o.actor_label, o.summary, s.url, o.locator
FROM policy_observation o
JOIN source s ON s.id = o.source_id
WHERE o.id IN ('pl-2025-first-national', 'pl-2025-runoff-national',
               'pl-2025-runoff-okw-01')
   OR o.id LIKE 'pl-2025-first-okw-01-%'
ORDER BY o.statement_date, o.id;
```

Retrieve a district’s official Sejm list and candidate results.

```sql
SELECT o.actor_label, o.summary, s.url, o.locator
FROM policy_observation o
JOIN source s ON s.id = o.source_id
WHERE o.id = 'pl-2023-sejm-d01-l01' OR o.id LIKE 'pl-2023-sejm-d01-l01-%'
ORDER BY o.id;
```

## Remaining research

Verify provincial and municipal succession and jurisdiction, particularly for the Crown’s constituent areas, the Prussian and Habsburg partitions, the Free Cities and wartime district administrations. Check precise Commonwealth electoral, coronation and effective-control boundaries where sources differ. Add earlier elections and referendums, municipal and regional returns, precinct returns, government and party profiles, individual cabinet appointments, and policy evidence across the window. Check Polish historical editions, provincial archives and the national election commission’s downloadable data. [PKW presidential downloads](https://prezydent2025.pkw.gov.pl/prezydent2025/en/dane_w_arkuszach) · [PKW parliamentary downloads](https://sejmsenat2023.pkw.gov.pl/sejmsenat2023/en/dane_w_arkuszach)
