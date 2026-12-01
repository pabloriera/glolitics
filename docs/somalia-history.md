# Somalia governing history

Somalia is **42nd** in the surface-area queue. This initial review follows governing authority from **1526 onward** across present-day Somalia and linked historical jurisdictions. The [shared CSV tables and SQLite schema](../data/world-history/) record offices, exercised authority and competing claims, with citations and dates for each where the evidence supports them.

| Period or scope | Published coverage | Research still open |
| --- | --- | --- |
| Sixteenth to eighteenth centuries | Shared Adal records, Ajuran and the Mudaffar dynasty in Mogadishu, Ottoman and Meccan-linked authority at Zeila, and early customary successions | Identify named officeholders for the earliest periods and the boundaries and effective dates of authority at ports and inland settlements. The sources date Ottoman occupation and incorporation of Zeila differently. |
| Eighteenth to twentieth centuries | Geledi, Majeerteen and Hobyo sultanates, Habar Yoonis, Isaaq and Warsangeli customary authorities, the Dervish government in Nugaal, and the Omani, Zanzibari and Egyptian coastal administrations | Verify local powers, customary succession, wider Dervish authority and each port’s dates of transfer. |
| Colonial and independence periods | Italian company and colonial authority, Trans-Juba, British Somaliland, wartime occupation, UN trusteeship, and the independent northern state that joined the former trust territory in July 1960 | Compare treaties, declarations, district authority and practical dates of transfer with the published rosters. |
| 1960–2012 | National presidents and prime ministers, the Supreme Revolutionary Council, rival interim claims, the Arta and Nairobi governments, the Islamic Courts administration and evidence of local Al-Shabaab governance in 2010 | Verify the territories each authority administered during the civil wars, the interim institutional successions, and changes in local control. |
| 1991–2026 | Somaliland’s presidents and separate sovereignty claims, the authorities in Puntland, Jubaland, South West, Galmudug, Hirshabelle, Khaatumo and successors, and the local administrations of Maakhir, Himan and Heeb, Hiiraan and Banaadir | Verify the terms and affiliations of regional officers, diplomatic recognition, court and municipal jurisdictions, and the reach of concurrent authorities. |
| 2012–2026 | The federal presidency, prime ministers, the provisional constitution and later electoral proposals | Gather structured national, regional and local election returns. Verify constitutional amendments, the disputed presidential mandate and the dates of caretaker arrangements. |

The earliest records connect Somalia to the existing [Adal and Italian East Africa records](ethiopia-history.md) and the [Zanzibar sultanate](tanzania-history.md). The government declared in Somaliland in 1991 has separate records from the British protectorate and from the northern State of Somaliland that existed between 26 June and 1 July 1960. [British Somaliland and the trust territory](https://countrystudies.us/somalia/14.htm) · [Somali independence and union](https://history.state.gov/countries/somalia)

Recent reports identify the federal executive in November 2026 alongside a dispute over the presidential mandate under the original four-year constitutional rule. The South West and North Eastern State data distinguish recorded officeholding or local control from competing claims. Federal recognition of the North Eastern State is recorded separately from practical control in Las Anod and Somaliland and Puntland’s overlapping claims. [Federal office and constitutional dispute](https://www.garoweonline.com/en/news/somalia/somalia-us-uk-led-quartet-plans-december-talks-between-hassan-sheikh-and-opposition) · [South West authority](https://www.garoweonline.com/en/news/somalia/somalia-southwest-somalia-leader-holds-security-talks-as-laftagareen-loyalists-challenge-his-control) · [North Eastern State formation](https://www.hiiraan.com/news4/2025/Sept/202750/somalia_announces_official_formation_of_northeastern_federal_state.aspx)

## Somaliland presidential election, 13 November 2024

The Somaliland National Electoral Commission published **638,126 valid votes** across the three parties. The election evidence is linked to the incoming president’s accession in the shared tables. The commission report supplies district and region totals as well as the overall return. [Official presidential return in Somali](https://cdn.prod.website-files.com/66b09749e166275ae23e499c/6808cc6090a27ab2e54a93e3_Tirada%20Codadka%20Doorashada%20Madaxtooyadda%20ee%2013%20Nov%202024.pdf) · [Commission results archive](https://www.slnec.net/election-results)

| Candidate | Party | Valid votes |
| --- | --- | ---: |
| Abdirahman Mohamed Abdullahi Irro | Waddani | 407,908 |
| Muse Bihi Abdi | Kulmiye | 225,519 |
| Faisal Ali Warabe | UCID | 4,699 |

## Query concurrent authorities

The query shows the two eastern territorial claims alongside reported local authority in Las Anod and officeholding in the North Eastern State. A tenure with multiple citations comes back once per citation.

```sql
SELECT territory, authority_holder, authority_basis, start_display, end_display,
       source_url, locator
FROM authority_with_source
WHERE tenure_id IN ('so-somaliland-eastern', 'so-puntland-eastern',
                    'so-ssc-las-anod-2023', 'so-ssc-federal-2025')
ORDER BY authority_basis, authority_holder, source_url;
```

Use `authority_attestation` for sources that establish an authority’s presence at a particular date. See the [worldwide coverage register](world-history.md#current-build) for the definitions, query limitations and review status.
