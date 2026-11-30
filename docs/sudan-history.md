# Sudan governing history

Sudan is fifteenth in the surface-area research queue. The initial review covers the territory of present-day Sudan from 1526 onward, including records for earlier tenures that cross the cutoff. Governments that also held authority within present-day South Sudan have separate historical scopes. [Research queue](world-history.md#research-order) · [Coverage register](../data/world-history/coverage_review.csv)

## Periods and evidence

- **Regional kingdoms and sultanates.** The register begins with the Funj sultanate at Sennar and a published chronology for the Tunjur state in Darfur. The Sennar records distinguish monarchs from the later Hamaj regents and preserve conflicting dates. The Keira chronology includes the Darfur sultans, their challengers, and Ali Dinar’s restoration and recognition. Dates for the early Keira rulers and for Muhammad Tayrab’s reign differ between published chronologies. Separate scopes cover the Musabbaat, Funj and Keira authorities of Kordofan, Taqali and Tagoi in the Nuba Mountains, and Dar al-Masalit and Dar Qimr near the western border. [Funj history](https://www.britannica.com/place/Sudan/Islamic-encroachments) · [Funj chronologies](https://archive.org/details/ahistoryarabsin00macmgoog) · [Darfur research chronology](https://www.academia.edu/72167661/Darfur_Historical_and_Contemporary_Aspects) · [Traditional authorities](https://www.worldstatesmen.org/Sudan_states.html) · [Tagoi study](https://journals.openedition.org/ema/3634)
- **Egyptian-Ottoman, Mahdist and condominium authorities.** The 1841 Ottoman decree gave Muhammad Ali a nonhereditary grant naming several provinces. Darfur retained its own sultanate until the Egyptian conquest in 1874. Separate tenures cover Egyptian governors in the central administration, Dongola, Darfur and the Red Sea region, and the Mahdist state of Muhammad Ahmad and his successor Abd Allah al-Taaishi. The Khalifa’s continued claim after the loss of Omdurman overlaps the British military administration and the first year of the Anglo-Egyptian condominium. The condominium records extend through Sudanese self-government and independence. [1841 decree in Arabic](https://modernegypt.bibalex.org/TxtViewer/TextViewer.aspx?ID=20038&type=Document) · [Egyptian provincial rosters](https://www.worldstatesmen.org/Sudan_Egyptian_provinces.html) · [The Mahdiyya](https://www.britannica.com/place/Sudan/The-Mahdiyyah) · [British conquest and condominium](https://www.britannica.com/place/Sudan/The-British-conquest)
- **National government, southern autonomy and partition.** The independent Sudan record includes collective heads of state, their members and chairs, military governments, presidents and prime ministers. The July 1971 entries distinguish Babikr al-Nur’s designation from Hashim al-Atta’s acting authority. Southern self-government has separate records for the High Executive Council from 1972 to 1983 and the Government of Southern Sudan from 2005 to 2011. Omar al-Bashir’s continuous presidency spans both the pre-partition and the post-partition scopes. [Sudan’s officeholder chronologies](https://www.archontology.org/nations/sudan/) · [Southern officeholder chronology](https://www.worldstatesmen.org/South_Sudan.html) · [2005 interim constitution](https://www.constituteproject.org/constitution/Sudan_2005) · [Independence of South Sudan](https://history.state.gov/countries/south-sudan)
- **Civilian transition and wartime governments.** The 2019 and 2021 Sovereignty Councils have distinct records. The 2020 Juba agreement records Mohamed Hamdan Dagalo’s signature for the Government of Sudan and Abdel Fattah al-Burhan’s signature as witness. Arabic reporting distinguishes Kamil Idris’s appointment in May 2025 from his oath on 31 May. The Tasis coalition’s national claim announced in July 2025 and the Nyala administration documented from August 2025 have separate scopes. The database also records an East Darfur civilian official and the continuation of customary Masalit authority through documented attestations. [2019 draft charter](https://www.constituteproject.org/constitution/Sudan_2019) · [2020 Juba agreement](https://constitutionnet.org/sites/default/files/2021-03/Juba%20Agreement%20for%20Peace%20in%20Sudan%20-%20Official%20ENGLISH.PDF) · [Idris’s oath in Arabic](https://sudantribune.net/article/301479) · [Nyala meeting and appointments](https://sudantribune.com/article/304533) · [November 2026 reporting in Arabic](https://sudantribune.net/article/321694) · [Masalit sultan in Arabic](https://sudantribune.net/article/294812)
- **Disputed border areas.** The Abyei records distinguish customary authority, modern administration and the period of Sudanese occupation in 2011. The 2009 arbitral award delimited the area under the terms of the arbitration. In Halaib the Egyptian administration and the Sudanese sovereignty claim carry separate bases of authority. [Abyei arbitral award](https://pcacases.com/web/sendAttach/18820) · [Abyei appointment](https://sudantribune.com/article/297635) · [Halaib dispute in Arabic](https://sudantribune.net/article/269316)

Wikipedia and Wikidata guided discovery of polity names and references. The dataset links factual fields to the historical works, legal texts or reporting used to verify them. [Sudan on Wikidata](https://www.wikidata.org/wiki/Q1049) · [Sennar discovery entry in Arabic](https://ar.wikipedia.org/wiki/السلطنة_الزرقاء) · [Darfur discovery entry in Arabic](https://ar.wikipedia.org/wiki/سلطنة_دارفور)

## Query concurrent authority in 2025

Build the database with `python3 scripts/build_world_history.py`. The calendar-year filter returns offices and claims evidenced during at least part of 2025. Check the displayed dates for actual overlap and the authority basis for the nature of each record. A tenure with several scope citations can appear more than once.

```sql
SELECT territory, authority_holder, role_label, authority_basis,
       start_display, end_display, source_url
FROM authority_with_source
WHERE territory_id IN ('m49-729', 'hist-sd-darfur-regional',
                       'hist-sd-tasis-claim', 'hist-sd-tasis-nyala')
  AND start_min_year <= 2025
  AND (end_max_year >= 2025 OR end_status = 'ongoing'
       OR (end_status = 'unknown' AND start_max_year = 2025))
ORDER BY territory_id, tenure_id, source_url;
```

Use `authority_evidence` for field-level locators and `authority_policy_with_source` for the government’s signature and the council chair’s witness signature in the Juba agreement.

## Open research

- Corroborate early reigns, the extent of local and customary authority, and the changes in Nubia, Darfur, Kordofan and the Red Sea region. The register identifies the Shayqiyya, Kashifs, Abdallab and Beja as leads.
- Extend provincial and wartime offices, including the Nuba Mountains, Blue Nile, Abyei, Halaib and Al-Fashaga. Record which authority exercised each administrative function, where, and on which dates.
- Verify election returns, dated party and coalition affiliations, and remaining transitional appointments. Carry the pre-2011 southern scopes into a separate review of South Sudan.
