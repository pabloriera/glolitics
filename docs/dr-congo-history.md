# Democratic Republic of the Congo governing history

The Democratic Republic of the Congo is eleventh in the surface-area queue. This initial review begins at 1526 and includes earlier accession dates for rulers already in office then. The shared coverage register describes the national record and each linked jurisdiction reviewed. [Research queue](world-history.md#research-order) · [Coverage register](../data/world-history/coverage_review.csv)

The feature review traces the political compass and institutional sources from 1800 through 6 December 2026, following the governing jurisdictions recorded here. [Political compass and institutional review](dr-congo-compass-review.md)

## Periods and sources

- **Kingdoms and local authorities.** Selected rulers span Kongo, Lunda, Luba, Kuba, Mangbetu and Garanganze. Kongo and Lunda extended into present-day Angola. Kongo’s divided succession includes rival seats, and the end of Garcia II’s reign has alternative years. Afonso I’s accession has two approximate dates, both before the research window. The French translation of his letter of 18 October 1526 attests a royal order requiring checks on captives’ status before export. The letter supplies the observation date. [Kongo history](https://www.britannica.com/place/Kongo-historical-kingdom-Africa) · [South African History Online](https://www.sahistory.org.za/article/kingdom-kongo-1390-1914) · [Kongo royal chronology](https://www.worldstatesmen.org/Angola_native.html) · [Afonso I’s letter in French](https://www.nofi.media/2017/08/manikongo-funsu-nzinga-mbemba/41973) · [Traditional states and royal chronologies](https://www.worldstatesmen.org/Congo-Kinshasa_native.html)
- **Association, Free State, and Belgian Congo.** The chronology distinguishes the International Association of the Congo administration, Léopold II’s sovereignty, the Free State and Belgian colonial governors, and the transfer to the republic in June 1960. Théophile Wahis stayed in office across the 1908 annexation. In the east, Tippu Tip’s earlier claim and appointment as wali appear alongside later competing authority. The dates of offices and claims describe the roles presented in the sources, with practical territorial extent subject to further research. [Colonial and national chronology](https://www.worldstatesmen.org/Congo-Kinshasa.html) · [AfricaMuseum in French](https://www.africamuseum.be/fr/discover/history) · [Tippu Tib](https://www.britannica.com/biography/Tippu-Tib)
- **Independence and the Congo Crisis.** The contested 1960 premiership and the College of Commissioners-General have direct national records. Gizenga’s government at Stanleyville, Katanga and South Kasai each have their own scope. Three officials shared acting authority in Katanga during Tshombe’s imprisonment. The 1964 People’s Republic at Stanleyville has separate records for local authority and leadership claims in exile. [Congo decolonization](https://history.state.gov/milestones/1961-1968/congo-decolonization) · [Katanga and South Kasai](https://www.worldstatesmen.org/Congo-K_Provinces_1960-1966.html) · [Rival governments chronology](https://www.worldstatesmen.org/Congo-Kinshasa.html#Stanleyville)
- **National executive and wartime authorities.** The presidency and premiership series include Mobutu’s 1965 coup, the administration under Zaire, the postwar power-sharing government, disputed successions and election-based terms. RCD and MLC authorities have descriptions of their headquarters or areas of operation. Kabila’s promulgation of the 2006 constitution is linked to his term. The Primature gives 26 April 2021 for the transfer to Sama Lukonde, and World Statesmen gives 27 April. The dated tenure fields keep both days in their display text. The Primature also distinguishes Suminwa’s appointment in April 2024 from taking office in June. [Modern republic](https://www.britannica.com/place/Democratic-Republic-of-the-Congo/The-Democratic-Republic-of-the-Congo) · [Second Congo War, Human Rights Watch](https://www.hrw.org/reports/2002/drc/Congo0602-03.htm) · [2006 official gazette in French](https://www.wipo.int/wipolex/en/legislation/details/7449) · [Primature’s roster](https://www.primature.gouv.cd/primature/anciens-premiers-ministres/) · [Suminwa biography](https://www.primature.gouv.cd/primature/birographie-de-la-premiere-ministre/)

French-language research included the national gazette, Presidency and Primature, AfricaMuseum, and Radio Okapi. English-language research included specialist chronologies, Britannica, Human Rights Watch and contemporary news accounts. Wikipedia and Wikidata helped identify names, rival governments and references. The data links to the publications checked for each claim. [Kongo discovery entry in French](https://fr.wikipedia.org/wiki/Royaume_du_Kongo) · [Democratic Republic of the Congo on Wikidata](https://www.wikidata.org/wiki/Q974) · [Kingdom of Kongo on Wikidata](https://www.wikidata.org/wiki/Q796583)

## Query concurrent authorities

Build the database from the repository root with `python3 scripts/build_world_history.py`. Run this query on `build/world-history.sqlite3` to inspect selected overlapping offices and claims in 1961. The search includes the full calendar year, so councils, offices and claims can appear even when their exact dates differ within that year.

```sql
SELECT territory, authority_holder, role_label, authority_basis, capacity,
       start_display, end_display, source_url
FROM authority_with_source
WHERE territory_id IN (
    'm49-180', 'hist-cd-free-republic', 'hist-cd-katanga-secession', 'hist-cd-south-kasai'
)
  AND start_min_year <= 1961
  AND end_max_year >= 1961
ORDER BY territory_id, tenure_id, source_url;
```

Use `authority_evidence` joined to `source` by `source_id` for the citations behind start dates, end dates, accession, capacity and notes. `territory_relation` identifies historical scopes geographically linked to the modern country. `authority_policy_with_source` provides the source and relationship for the two linked policy observations.

## Open research

- Verify interrupted and alternate royal successions and the changing extent of kingdoms and customary authorities. Compare the colonial gazettes, local records, and Portuguese diplomatic and mission papers. Independent confirmation is especially useful where a single compiled roster supplies exact dates.
- Review provincial administrations, later customary jurisdictions, and government continuity in areas affected by conflict. Local reports in November 2026 provide leads about AFC/M23 and FRN movements and the provincial government operating from Uvira. Dated appointments and the extent of rival administration remain open. [Radio Okapi on proposed parallel institutions](https://www.radiookapi.net/2026/11/30/actualite/politique/le-gouvernement-denonce-un-projet-dinstallation-dinstitutions) · [Radio Okapi on South Kivu and Uvira](https://www.radiookapi.net/2026/11/30/actualite/securite/le-gouvernement-provincial-du-sud-kivu-dement-le-depart-du-gouverneur)
- Verify acting appointments from decrees and distinguish appointment, approval and assumption of office. Add official election returns and dated party or coalition affiliations when the results tables support multiple countries. [Independent National Electoral Commission](https://www.ceni.cd/)
