# Chad governing history

Chad is twentieth in the surface-area queue. This initial review covers the 1526–2026 window. Historical jurisdictions have their own entries, including those that extended into present-day neighbouring countries. [Research queue](world-history.md#research-order) · [Coverage register](../data/world-history/coverage_review.csv)

The feature review follows the jurisdictions described here from 1800 through 6 December 2026 and records the annual scope of the political compass and related measures. [Political compass and institutional review](chad-compass-review.md)

## Periods and evidence

- **Kanem–Bornu and the Lake Chad basin.** The records distinguish Idris Alawma’s rule, the later Sayfawa mais, Muhammad al-Amin al-Kanemi’s effective authority alongside them, and the Shehus who followed. Sources give two chronologies for Alawma’s reign. Rabih Fadlallah’s conquest of Bornu in 1893 and the survival of a reduced authority after his death in 1900 have separate entries. Bornu’s western seats are in present-day Nigeria, and the extent of their authority in Chad changed over time. [Kanem–Bornu history](https://countrystudies.us/chad/6.htm) · [French scholarship on the Bornu chronicles](https://journals.openedition.org/africanistes/8726) · [Idris Alawma](https://www.britannica.com/biography/Idris-Alawma) · [Rabih Fadlallah](https://www.britannica.com/biography/Rabih-az-Zubayr)
- **Bagirmi, Wadai and customary authority.** The Bagirmi records distinguish its Mbangs, a regency, the 1897 French protectorate and restored customary authority. Successors in Wadai appear alongside the separate French administration of Abéché. The register also identifies the earlier Tunjur polity, the judicial authority of the Tibesti derde, and customary offices in Dar Tama and Dar Sila. Recent reporting distinguishes Bagirmi’s Mbang Hadji Woli from his chairmanship of the Chari-Baguirmi oil revenue committee. [Regional history](https://countrystudies.us/chad/7.htm) · [Bagirmi and Wadai rosters](https://www.worldstatesmen.org/Chad_native.html) · [Tibesti customary authority](https://countrystudies.us/chad/23.htm) · [Chari-Baguirmi committee](https://tchadinfos.com/2024/07/24/comite-de-gestion-des-5-des-revenus-petroliers-du-chari-baguirmi-sa-majeste-mbang-hadji-woli-mahamat-prend-fonction/) · [Dar Sila installation](https://tchadinfos.com/2024/05/13/sila-le-sultan-de-darsila-intronise/)
- **French administration and independence.** The roster includes Chad’s governors and the federal officials of French Equatorial Africa, who were based in Brazzaville. The 1911 cession to German Kamerun is recorded as a frontier change. Félix Éboué helped lead the August 1940 decision to rally Chad to Free France and later became governor-general of the federation. Independence began on 11 August 1960. France continued to administer Borkou–Ennedi–Tibesti under Chadian sovereignty until 23 January 1965. The prefecture and Tibesti customary authority have separate entries. [Colonial administration](https://countrystudies.us/chad/8.htm) · [Federal roster and Neukamerun](https://www.worldstatesmen.org/Congo-Brazzaville.html) · [Éboué and Free France](https://www.ordredelaliberation.fr/fr/compagnons/felix-eboue) · [Autonomy and independence](https://www.archontology.org/nations/chad/01_polity.php) · [Northern prefects and handover](https://www.worldstatesmen.org/Chad.html#Borkou-Ennedi-Tibesti)
- **Civil war and disputed territory.** The records include military and civilian executives, the transitional coalition that followed the Lagos Accord, a separate southern administration, Hissène Habré’s government and Goukouni Oueddeï’s later claim. Documented Libyan and allied control in parts of Chad has separate records from the Aouzou dispute. The existing Aouzou entry now preserves alternative occupation start dates and distinguishes the February 1994 judgment from the May withdrawal. [Civil-war and coalition history](https://countrystudies.us/chad/11.htm) · [Aouzou chronology](https://www.worldstatesmen.org/Chad.html) · [International Court of Justice boundary judgment](https://www.icj-cij.org/case/83)
- **Republican and transitional executives.** Idriss Déby’s initial presidency and his tenure after the 1996 multiparty election have separate records. Mahamat Idriss Déby’s military council chairmanship, transitional presidency, and elected presidency are distinct. He took office as elected president on 23 May 2024. Allah Maye Halina was appointed at that investiture and reappointed on 4 February 2025 after his first cabinet resigned. The government names both in their offices in November 2026. The record links Déby’s promulgation of the October 2025 constitutional revision to the presidency. [Idriss Déby’s first election](https://www.britannica.com/biography/Idriss-Deby) · [Election and investiture](https://tchadinfos.com/2024/05/18/linvestiture-de-mahamat-idriss-deby-aura-lieu-le-23-mai-2024/) · [Halina’s reappointment](https://tchadinfos.com/2025/02/04/tchad-allah-maye-halina-reconduit-au-poste-de-premier-ministre/) · [November 2026 government report](https://primature.gouv.td/le-premier-ministre-amb-allah-maye-halina-a-recu-le-president-congolais-felix-antoine-tshisekedi-en-escale-a-ndjamena/) · [Constitutional revision](https://tchadinfos.com/2025/10/08/tchad-le-president-de-la-republique-promulgue-la-constitution-revisee/)

The review uses Chadian French, Arabic and English publications. Wikipedia and Wikidata supplied names and reference leads. Field citations identify the specific publication and passage used. [Chad on Wikidata](https://www.wikidata.org/wiki/Q657) · [Bagirmi discovery entry](https://fr.wikipedia.org/wiki/Royaume_du_Baguirmi) · [November 2026 reporting in Arabic](https://www.aljazeera.net/politics/2026/11/30/فرنسا-تعود-إلى-تشاد-لماذا-لم-تصمد) · [Source register](../data/world-history/source.csv)

The November 2026 appointment decree provides dated records for officials in Dar Tama, Guéréda, Emi-Koussi and Guiliguili. Their dates of taking up duties remain open. [Provincial appointments](https://tchadinfos.com/2026/11/18/tchad-apres-sa-tournee-dans-les-provinces-le-chef-de-letat-procede-a-de-nouvelles-nominations-administratives/)

## Query competing authorities in 1983

Build the database with `python3 scripts/build_world_history.py`. The query shows the national president, a rival claim based in the north, and foreign and allied military authority. The notes on each record explain what its geographic evidence supports.

```sql
SELECT territory, authority_holder, authority_basis, capacity, start_display, end_display, source_url
FROM authority_with_source
WHERE tenure_id IN (
    'td-habre-president',
    'td-gount-salvation-rival',
    'td-libyan-allied-north-1983'
  )
  AND start_min_year <= 1983
  AND (end_max_year >= 1983 OR end_status = 'ongoing')
ORDER BY territory_id, tenure_id, source_url;
```

The `authority_evidence` table supplies sources for each date, role, and accession. The `authority_policy_with_source` view traces the formation of the transitional coalition and the 2025 constitutional promulgation.

## Open research

- Verify the earlier Bornu, Bagirmi and Wadai successions and the extent of their tributary and frontier jurisdictions. Extend historical research in Dar Tama, Dar Sila, the Tibesti and other customary jurisdictions.
- Verify local dates for the colonial and post-independence Borkou–Ennedi–Tibesti administrations, the wartime governments and the stages of the 1994 Aouzou transfer.
- Retrieve full electoral returns, clarify successive party and coalition affiliations, and corroborate constitutional text, appointments and provincial boundaries through official gazettes.
