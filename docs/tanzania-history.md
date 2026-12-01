# Tanzania authority history

Tanzania ranks 30th in the surface-area research queue. This initial review covers 1526 through November 2026. It follows the mainland, Zanzibar and Pemba through changes of authority and records places that passed to neighbouring jurisdictions.

| Period | Published authority coverage | Evidence and limits |
| --- | --- | --- |
| 1526–1800 | Portuguese coastal suzerainty and occupation, Omani and local island authorities, the Kilwa sultanate, and customary rulers in Buha, Ihangiro, Karagwe and parts of Kilimanjaro | The coastal chronologies and traditional polity rosters establish selected places and officeholders. Local succession and the reach of individual rulers remain uneven, especially in the 16th and 17th centuries. Portuguese suzerainty over Zanzibar and physical control of particular places are separate records. |
| 1800–1918 | Zanzibar’s sultans and ministers, British protection, local inland monarchies and chiefdoms, the German company and colonial government, and wartime Belgian, British and Portuguese control | The published records distinguish lease rights on the mainland from the Sultanate’s island government. Wissmann’s imperial appointment is dated to 1889 in the text of the commission. Some later rosters give 1888. German control receded at different times by place. The Kionga chronologies disagree on the month of the 1916 change of control, so the record gives the year and retains the competing evidence. |
| 1918–1964 | British mandate and trust administration, surviving customary authority, independent Tanganyika’s monarch and ministers, the Tanganyika republic, and Zanzibar’s independent sultanate and revolutionary government | The 1963 Zanzibar Act gives 10 December as the end of British protection. The official Zanzibar list and World Statesmen use different dates for some presidential transitions. The records cite those differences and preserve the January 1964 overlap between revolutionary and presidential authority. |
| 1964–2026 | The union president and prime ministers, Zanzibar’s continuing presidency, Revolutionary Government and chief ministers, and separate boundary positions on Lake Nyasa / Lake Malawi | The union began on 26 April 1964 and the name United Republic of Tanzania took effect on 11 December. The Constitution assigns union matters and mainland non-union matters to the union government and Zanzibar’s non-union matters to the Revolutionary Government of Zanzibar. The two lake boundary positions are attested in 2012, with their duration and administrative consequences requiring verification. |

The 2021 presidential record dates Samia Suluhu Hassan’s accession to the vacancy on 17 March and records her oath on 19 March. For the 29 October 2025 election, the election commission reported 31,913,866 votes for Hassan, or 97.66% of 32,678,844 valid votes. The African Union observation mission’s preliminary statement concluded that the election failed to meet AU and international standards. The record links the declared result and observer findings separately and uses one continuous presidency. The election commission’s certificate announcement names the slate, winning ticket and national total. Structured results and complete party histories remain open. [Presidency biography](https://www.ikulu.go.tz/president) · [Election commission announcement](https://www.inec.go.tz/news/mwenyekiti-wa-inec-mhe-jaji-wa-mahakama-ya-rufani-jacobs-mwambegele-amekabidhi-hati-kwa-rais-mteule-na-makamu-wa-rais-mteule-wa-jamhuri-ya-muungano-wa-tanzania) · [African Union preliminary statement](https://www.peaceau.org/uploads/preliminary-statement-african-union-elections-obervation-mission-to-the-tanzania-2025-general-elections.pdf)

Policy evidence includes the Sultanate’s 1897 legal abolition of slavery, TANU’s 1967 Arusha Declaration, and the October 2026 announcement allocating four Zanzibar ministerial posts to ACT-Wazalendo in the Government of National Unity. The Arusha Declaration records the party’s position on public ownership and self-reliance. [Zanzibar chronology](https://www.worldstatesmen.org/Tanzania.html) · [Arusha Declaration](https://www.marxists.org/subject/africa/nyerere/1967/arusha-declaration.htm) · [Zanzibar cabinet announcement](https://www.ikuluzanzibar.go.tz/index.php/publications/view/uteuzi-wa-baraza-la-mawaziri-zanzibar)

The [coverage register](../data/world-history/coverage_review.csv) includes open periods and specific leads. Priority follow-up includes earlier inland successions, local governing powers under British indirect rule, customary offices omitted from the initial selection, the Songwe and Kagera frontiers, island and coastal claims and transfers, and Zanzibar’s post-2010 power-sharing offices. Swahili, German and English materials informed the review. Swahili and German Wikipedia and Wikidata helped identify names and source leads.

## Query the two governments under the 1964 union

The union and Zanzibar executive records begin on the same date, with separate authority scopes and a citation to the relevant constitutional provisions.

```sql
SELECT territory, authority_holder, role_label, start_display, source_url, locator
FROM authority_with_source
WHERE tenure_id IN ('tz-united-republic-government', 'tz-zanzibar-revolutionary-government')
  AND source_url = 'https://www.constituteproject.org/constitution/Tanzania_2005'
ORDER BY territory_id;
```

## Core sources

- Coastal and mainland polities. [Traditional polities roster](https://www.worldstatesmen.org/Tanzania_native.html) · [UNESCO Kilwa and Songo Mnara](https://whc.unesco.org/en/list/144/) · [Makumbusho ya Vita ya Majimaji](https://www.nmt.go.tz/pages/majimaji-memorial-museum)
- German colonial, wartime and mandate administrations. [Deutsch-Ostafrika chronology](https://www.deutsche-schutzgebiete.de/wordpress/projekte/kolonien/deutsch-ostafrika/) · [East and Central Africa in the First World War](https://encyclopedia.1914-1918-online.net/article/east-and-central-africa/) · [Tanganyika chronology](https://www.worldstatesmen.org/Tanzania.html)
- Independence and union. [Zanzibar Act 1963](https://www.legislation.gov.uk/ukpga/1963/55/enacted) · [Tanzania polity chronology](https://www.archontology.org/nations/tanzania/01_polity.php) · [Constitution, Articles 4, 34, and 102–104](https://www.constituteproject.org/constitution/Tanzania_2005)
- Executive officeholders. [Tanzania heads of state](https://www.archontology.org/nations/tanzania/00_1964_td_s.php) · [Former prime ministers](https://www.pmo.go.tz/former-pm) · [Zanzibar’s past presidents](https://www.ikuluzanzibar.go.tz/index.php/president/past-presidents)
