# Nigeria authority history

Nigeria ranks 32nd in the surface-area research queue. This initial review covers 1526 through November 2026. It adds local, colonial and federal authorities and uses the Sokoto Caliphate and Kanem–Bornu records already published with Niger and Chad. [Political compass and institutional review](nigeria-compass-review.md)

| Period | Published authority coverage | Evidence and limits |
| --- | --- | --- |
| 1526–1800 | Benin’s Obas and the Iyoba Idia, Oyo and its regencies, early Nupe and Onitsha authority, and later Hausa and delta successions | The reference works and traditional chronologies document some early leaders with approximate dates. Idia’s powers are attested by the Metropolitan Museum’s catalogue. The dates and jurisdictions of several early rulers and councils remain open. |
| 1800–1914 | The Sokoto emirates, the Adamawa partition, the relocated Oyo court, Egba, delta city-states, the Royal Niger Company and the British protectorates | State and local titles continued under different Crown and company arrangements. Separate records cover Lagos’s Obas and its British administrators. Investigate treaty boundaries and how colonial rule changed individual customary offices. |
| 1914–1966 | The amalgamated colony, the pre-independence federation, independent Nigeria’s Commonwealth monarchy, the First Republic and the regional governors and premiers | The federal succession distinguishes the monarch, governor-general, president and prime minister. Northern and Southern British Cameroons held separate votes and joined Nigeria and Cameroon respectively in 1961. Regional and district rosters remain incomplete. |
| 1966–2026 | Federal military and civilian governments, Biafra and the 1967 Mid-West, the 1993 electoral claim, Bakassi, and selected regional authorities | The records distinguish formal office, actual administration and claims. Selected examples include Jonathan’s acting presidency during Yar’Adua’s incapacity, the 2024 Kano emirate dispute, and the 2025 temporary administrator of Rivers State. |

Biafra’s secession proclamation on 30 May 1967 asserted authority over the Eastern Region. Its actual control changed during the war. The records preserve Ojukwu’s formal tenure and Effiong’s acting role in the closing days. The published chronology dates acting authority from 8 January 1970. The country study documents the transfer and the 12 January ceasefire, and the roster gives 15 January for formal surrender. The brief Republic of Benin declaration in September 1967 has its own claim record within the history of the Mid-West. [Declaration of Biafra](https://web.archive.org/web/20081211171325/http://www.citizensfornigeria.com/index.php?option=com_content&task=view&id=52&Itemid=63) · [Country study on the civil war](https://countrystudies.us/nigeria/23.htm) · [Mid-Western State chronology](https://www.worldstatesmen.org/Nigeria_federal_states.htm)

The International Court of Justice’s 10 October 2002 judgment recognized Cameroonian sovereignty over Bakassi. Nigerian administration continued in parts of the peninsula until the final handover on 14 August 2008. The record keeps adjudicated title and exercised authority separately queryable. Local government powers and the details of phased implementation need further research. [Court docket and case summary](https://www.icj-cij.org/case/94) · [Final handover report](https://web.archive.org/web/20190903034828/http://news.bbc.co.uk/2/hi/africa/7559895.stm)

Moshood Abiola’s claim arose from the annulled June 1993 election. It appears alongside the interim and military administrations that exercised power. In the February 2023 election, the electoral commission declared Bola Ahmed Tinubu the winner with roughly 8.8 million votes, or 37%. The BBC report gives the declared results and describes challenges from the opposition. The State House attests Tinubu’s presidency on 30 November 2026. Full election returns and dated party affiliations remain open. [Abiola biography](https://www.britannica.com/biography/Moshood-Kashimawo-Olawale-Abiola) · [2023 result reporting](https://www.bbc.com/news/world-africa-64760226) · [State House release](https://statehouse.gov.ng/president-tinubu-congratulates-amaju-pinnick-on-his-birthday/)

Esigie and Idia are dated broadly to the early part of the 16th century. Their date bounds straddle 1526 and their end dates remain open, so those two records appear in the all-history totals.

The [coverage register](../data/world-history/coverage_review.csv) identifies gaps in early successions, governing councils, customary offices, and district boundaries. It also records the unresolved scope of the Eze Nri’s authority, local administration around Lake Chad, and the evidence needed to establish later developments in the Kano dispute. Hausa and Yoruba Wikipedia, English and Nigerian Pidgin reporting, historical studies, and Wikidata informed discovery and review.

## Query adjudicated title and effective administration in Bakassi

```sql
SELECT authority_holder, role_label, authority_basis, start_display, end_display,
       source_url, locator
FROM authority_with_source
WHERE territory_id = 'hist-ng-bakassi'
ORDER BY tenure_id, source_url;
```

## Core sources

- Kingdoms, emirates and customary institutions. [Nigerian traditional polities](https://www.worldstatesmen.org/Nigeria_native.html) · [Benin kingdom](https://www.britannica.com/place/Benin-historical-kingdom-West-Africa) · [Portrait of Ìyọ́bà Idià](https://www.metmuseum.org/art/collection/search/318622) · [Oyo Empire](https://www.britannica.com/place/Oyo-empire)
- Company, colony and federation. [Royal Niger Company](https://countrystudies.us/nigeria/13.htm) · [1914 unification](https://countrystudies.us/nigeria/18.htm) · [Nigeria Independence Act](https://www.legislation.gov.uk/ukpga/Eliz2/8-9/55/enacted) · [UN Trusteeship Council records on British Cameroons](https://research.un.org/en/docs/tc/britishcameroons)
- Federal and regional authorities. [Heads of State](https://www.archontology.org/nations/nigeria/00_1963_td_s.php) · [Nigeria’s regional offices](https://www.worldstatesmen.org/Nigeria_regions.html) · [Kano court reporting in Nigerian Pidgin](https://www.bbc.com/pidgin/articles/cq8k2540ny5o)
