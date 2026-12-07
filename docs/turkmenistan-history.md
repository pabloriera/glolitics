# Turkmenistan governing history

Turkmenistan is **52nd** in the surface-area queue. This initial review covers **1526 onward**, with original start dates retained for authorities that cross the cutoff. It follows the oases and pastoral territories that later came within Turkmenistan, the bodies that administered them, and the institutions of the independent republic. The shared database links historical jurisdictions to the relevant modern inventory entries. Russian and Turkmen discovery material helped locate offices and spelling variants. Sources include the Turkmen election commission, appointment decrees, Soviet institutional chronologies, and research based on the Persian and Central Asian chronicles. [Shared tables](../data/world-history/) · [Coverage register](../data/world-history/coverage_review.csv) · [Russian discovery chronology](https://ru.wikipedia.org/wiki/История_Туркменистана) · [Turkmen discovery chronology](https://tk.wikipedia.org/wiki/Türkmenistanyň_taryhy) · [Wikidata](https://www.wikidata.org/wiki/Q874)

| Period or jurisdiction | Evidence in the database | Research still open |
| --- | --- | --- |
| Early modern communities and oases | The Salor confederation, Chaudor union, Khorezm under the Arabshahids, and selected Abu al-Khairid and Safavid authorities and governors around Merv. | Identify local officeholders and their precise jurisdictions in the sixteenth and seventeenth centuries. Verify Salor and Chaudor leadership, related polities across the Caspian and Amu Darya, and the reach of the Khorezm khans. |
| Eighteenth and nineteenth centuries | Qajar and Afsharid governors of Merv, Bukharan and Khivan appointees, local Saryk and Salor authorities, the Yomud khans near Esenguly, and the Akhal and Merv Tekke khans and regency. | Extend named accessions and local successions, verify exact boundaries, and distinguish political allegiance, tax collection and direct control. |
| Imperial and Civil War periods | Transcaspian provincial governors, local and provisional authorities, overlapping Soviet and anti-Bolshevik bodies, British support to the latter and changing effective control in Ashgabat and Krasnovodsk. Panjdeh has separate Afghan and Russian authority records. | Extend district and coastal officers, verify the jurisdiction and membership of the provisional administrations, and check the precise dates of imperial transfers. |
| Soviet republics and independence | Central offices of the Turkestan, Khorezm and Bukharan republics and the districts transferred in 1924. Separate Turkmen SSR revolutionary, party, government and state posts continue through the 1991 declaration. | Verify remaining district and provincial offices, changes in Soviet administrative boundaries, and disputed office dates in the transition to independence. |
| Independent republic | Presidents, the 2006 acting appointment, the two successive forms of the Halk Maslahaty, the chair of the Mejlis, and selected 2026 Ahal and Babadaýhan appointments. | Extend local executive and council rosters, dated party affiliations, and evidence of delegated powers. |
| Elections | Candidate shares for the 2017 and 2022 presidential elections, seat allocations for the 2018 and 2023 Mejlis elections, 2023 constituency winners, and official totals for 2026 parliamentary by-elections and selected local contests. | Recover earlier full results, all candidates’ district votes, the malformed winner count in constituency 36, and elected members’ nominating groups at district level. |

Merv illustrates how to read the geographic scopes. Following the death of Shah Ismail I in 1524, Abu al-Khairid control is documented, with its local endpoint still open. In 1598, Nūr Muḥammad Khān Marvī returned with Iranian support. Biktash Khān Ustājlū followed as a Safavid governor by 1600. In the 1850s, an Iranian-appointed governor was documented at Merv and a Khivan-appointed governor held Qarayab on the oasis fringe. The local Tekke roster begins Qaushīd Khan’s tenure in 1855. The Merv-specific record follows the historical study’s 1858 account of his establishment in the oasis. [Noelle-Karimi, pp. 268 and 273–275](https://austriaca.at/0xc1aa5572_0x003ad053.pdf) · [Local khan chronology](https://www.worldstatesmen.org/Turkmenistan.html)

The 1924 delimitation brought together Turkmen oblast and parts of the former Khorezm and Bukharan republics, including areas around Daşoguz, Kunya-Urgench, Türkmenabat and Kerki. In the Soviet republic, the party first secretary, the state presidium and the government executive could be different authority holders in the same year. The current Halk Maslahaty was constituted in 2023 as a representative body after its predecessor served as the parliamentary upper chamber. The appointment decree and recent state reporting establish Gurbanguly Berdimuhamedow’s chairmanship alongside Serdar Berdimuhamedow’s presidency. [Territorial delimitation](https://www.britannica.com/place/Turkmenistan/Turkmen-tribes-and-Russian-invasion) · [Soviet officeholder chronology](https://www.archontology.org/nations/turkmenistan/) · [IPU on the 2023 reform](https://data.ipu.org/parliament/TM/TM-LC01/election/TM-LC01-E20230326/) · [2023 appointment decree](https://tdh.gov.tm/ru/post/34440/ukaz-prezidenta-turkmenistana-19)

The election commission reported **97.69%** for Gurbanguly Berdimuhamedow in 2017 and **72.97%** for Serdar Berdimuhamedow in 2022. Each contest has nine published candidate shares. ODIHR’s 2022 needs assessment documented restrictions on political pluralism and recommended against deploying an observation activity. In the 2023 Mejlis election, the IPU lists **65 Democratic Party seats, 24 Agrarian Party seats, eight Party of Industrialists and Entrepreneurs seats, and 28 seats for groups of citizens**. ODIHR’s annex reproduces a winner for each of 125 constituencies and a total of **3,185,935 votes** across them. The records preserve the published winning percentages and the malformed vote count for constituency 36. ODIHR reported that polling-station breakdowns were unavailable. [Official 2017 results](https://www.saylav.gov.tm/article/580) · [Official 2022 results](https://www.saylav.gov.tm/article/310) · [2022 ODIHR assessment](https://odihr.osce.org/odihr/elections/turkmenistan/513565) · [2023 IPU results](https://data.ipu.org/parliament/TM/TM-LC01/election/TM-LC01-E20230326/) · [2023 ODIHR final report](https://odihr.osce.org/odihr/elections/turkmenistan/554554)

## Query concurrent Soviet authority

This inclusive year query lists the people holding the party, state presidium and government offices in 1956.

```sql
SELECT authority_holder, role_type, role_label, start_display, end_display, source_url
FROM authority_with_source
WHERE territory_id = 'hist-tm-turkmen-ssr'
  AND role_type IN ('party-leadership-role', 'council-chair', 'head-of-government')
  AND start_max_year <= 1956 AND end_min_year >= 1956
ORDER BY role_type;
```

## Query official constituency winners and their provenance

```sql
SELECT o.id, o.actor_label AS winner, o.summary, s.url AS source_url, o.locator
FROM policy_observation o
JOIN source s ON s.id = o.source_id
WHERE o.id LIKE 'tm-mejlis-2023-constituency-%'
ORDER BY o.id;
```

The [Turkmenistan political feature review](turkmenistan-compass-review.md) documents the compass and related decisions from 1800 through 6 December 2026. The 1990 institutional readings describe the late Soviet republic. Independent national readings, locally reviewed policies, and historical estimates each retain their source scope and dates.
