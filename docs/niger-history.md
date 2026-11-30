# Niger governing history

Niger is twenty-first in the surface-area queue. This initial review covers 1526 through November 2026. Historical territories have separate entries and geographic references, including where their jurisdiction crossed modern borders. [Research queue](world-history.md#research-order) · [Coverage register](../data/world-history/coverage_review.csv)

## Periods and evidence

- **Songhai and its successors.** Askia Muhammad’s reign crosses the 1526 cutoff. The imperial government centred on Gao preceded the post-1591 succession in Dendi. The records distinguish Dendi and the smaller Askia authorities at Téra, Gorouol, Kokoro and Dargol, where early successions are still uncertain. The Agadez heritage dossier documents Songhai’s conquest of the city in 1515 and the tribute that continued until 1591. [Songhai history](https://www.britannica.com/place/Songhai-empire) · [Dendi and local chronologies](https://www.worldstatesmen.org/Niger_native.html) · [Agadez nomination dossier](https://whc.unesco.org/uploads/nominations/1268.pdf)
- **Hausa states, Aïr and Dosso.** The database separates the Damagaram and Katsina-Maradi sultanates, precolonial and customary authority in Gobir, and the broader dependencies of Sokoto and Kebbi. In Aïr, local succession and tribute overlapped with imperial and later colonial authority. The register preserves the disagreement over the recent Aïr succession. The Gobir Inna’s delegated authority and the Dosso Djermakoye’s 2026 decision on customary marriage costs have their own records. [Aïr sultanate history](https://anp.ne/agadez-le-sultanat-de-lair-de-1405-a-nos-jours-du-sultan-younous-a-oumarou-ibrahim-oumarou/) · [Katsina-Maradi succession](https://anp.ne/maradi-ahmed-ali-zaki-elu-24eme-sultan-de-katsina-maradi/) · [Gobir Inna installation](https://anp.ne/intronisation-de-habsou-oumarou-inna-du-gobir-a-tibiri/) · [Dosso customary decision](https://anp.ne/dosso-le-sultanat-fixe-les-frais-de-mariage-et-proscrit-les-pratiques-ostentatoires/)
- **French administration, autonomy and independence.** Territorial commandants and governors of Niger have separate records from the governors-general of French West Africa. Colonial administrations of the Gao and Tibesti circles and former Upper Volta territories appear as historical scopes. The independence agreement took effect on 2 August 1960, the public proclamation followed on 3 August, and Diori assumed the republican presidency on 9 November. His earlier Council of Ministers tenure covers the intervening period. [Colonial roster](https://www.worldstatesmen.org/Niger.htm) · [Federation roster](https://www.worldstatesmen.org/Senegal.html) · [Independence chronology](https://www.archontology.org/nations/niger/01_polity.php) · [Diori’s offices](https://www.archontology.org/nations/niger/00_1958_td_s.php)
- **Republican and military government.** The records distinguish the military councils, their individual chairs, elected executives and cabinet offices. Ibrahim Assane Mayaki exercised state duties ex officio for two days in April 1999, alongside the separately documented military authority under Djibrilla Hamidou Hima. The Niger–Benin river boundary entries preserve the competing claims submitted to the International Court of Justice and the 2005 decision assigning Lété to Niger. [National executive chronology](https://www.archontology.org/nations/niger/00_1958_td_s.php) · [April 1999 military authority](https://www.worldstatesmen.org/Niger.htm) · [Niger–Benin boundary decision](https://www.icj-cij.org/case/125) · [Niger–Burkina Faso case](https://www.icj-cij.org/case/149)
- **The July 2023 coup and the 2025 charter.** The database records Bazoum’s loss of effective office, the military council, the elected government’s appeals for Bazoum’s reinstatement, and Tiani’s succession from council chair to President of the Republic under the 2025 charter. The CNSP continued to participate in government after the charter. The ANP confirms Tiani and Prime Minister Ali Mahamane Lamine Zeine in November 2026. [Bazoum’s election](https://www.britannica.com/biography/Mohamed-Bazoum) · [Coup and detention](https://www.hrw.org/world-report/2025/country-chapters/niger) · [Appeals by the elected government’s representatives](https://apnews.com/article/niger-coup-mohamed-bazoum-starve-united-states-8b268a4e9167c0979647dfb799060e1a) · [Charter decree](https://www.lesahel.org/decret-n-2025-160-p-cnsp-du-26-mars-2025-portant-promulgation-de-la-charte-de-la-refondation/) · [Presidency, 30 November](https://anp.ne/journee-nationale-du-jeune-leader-le-comite-dorganisation-recu-par-le-president-de-la-republique/) · [Prime minister, 24 November](https://anp.ne/1ere-edition-du-f2in-n2if-le-niger-ouvre-ses-portes-aux-investisseurs-nationaux-et-internationaux/)

Nigerien French, Arabic and English publications supplied evidence. Wikipedia and Wikidata helped locate names and references. Field citations identify the publication and passage behind each record. [Niger on Wikidata](https://www.wikidata.org/wiki/Q1032) · [Dendi discovery entry](https://fr.wikipedia.org/wiki/Royaume_de_Dendi) · [Source register](../data/world-history/source.csv)

## Query authority after the July 2023 coup

Build the database with `python3 scripts/build_world_history.py`. The query returns elected officeholding, the council’s exercised authority, and the claim made on behalf of the elected government. Dates and authority bases preserve the difference between these records.

```sql
SELECT DISTINCT territory, authority_holder, authority_basis, capacity, start_display, end_display
FROM authority_with_source
WHERE tenure_id IN (
    'ne-bazoum-president',
    'ne-bazoum-claim',
    'ne-cnsp-takeover',
    'ne-tiani-cnsp-chair'
)
ORDER BY start_min_year, start_display, authority_basis;
```

Use `authority_evidence` for dates, role and accession evidence. The `authority_policy_with_source` view traces the 2025 charter and the Dosso customary rules.

## Open research

- Verify the earlier Dendi and local Askia successions, Aïr ruler dates, northern confederations and boundaries across the Lake Chad and Hausa regions.
- Extend colonial, customary and subnational office rosters. Verify the boundaries and local officials of the Tibesti, Gao and former Upper Volta circles and the implementation of the modern boundary judgments.
- Retrieve full election returns and party and coalition affiliations. Check dates and terms of regional appointments and verify the later duties of the CNSP and other transition institutions.
