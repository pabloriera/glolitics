# Mauritania authority history

Mauritania is 28th in the surface-area research queue. This initial review covers the fixed window from 1526 through 2026. It preserves Arguin’s Portuguese tenure from 1445 because the post remained under Portuguese administration when the window began. Most early records concern identifiable places, offices and political communities whose borders changed.

| Period | Published authority coverage | Sources and limits |
| --- | --- | --- |
| 1526–1700 | Arguin’s Portuguese and later European administrations, earlier Songhai connections, Fuuta Tooro, and the Sharr Bubba coalition | World Statesmen, the Library of Congress country study, and the French-language historical chronology. The local reach of Songhai authority and the precise dates of Nasir al-Din’s leadership require further evidence. Authority at Arguin concerned the outpost and its immediate jurisdiction. |
| 1700–1905 | The Trarza, Brakna, Tagant and Adrar emirates and confederations, Fuuta Tooro’s Deñanke and Almaami rosters, and Arguin and Portendick under changing external administrations | Traditional-polity rosters, studies of the Senegal River Valley and Adrar, and the country study. Tagant’s Abakak and Shratit lines appear in parallel. The four historic caravan towns have separate research entries for local institutions and their officeholders. |
| 1902–1961 | French civil, colonial and overseas administration, continued or restored emirate titles, the autonomous Government Council and the first independent executive | French and international historical accounts, World Statesmen, and Archontology. France and Mauritania exchanged ratifications on 27 November 1960, and independence was publicly proclaimed on 28 November. French representation and the emerging Mauritanian executive had separately dated offices. |
| 1961–2026 | The independent presidency and prime ministers, military and transitional governing councils, Mauritanian administration in Western Sahara, and legal measures addressing slavery | Archontology, the national constitution, Mauritania’s presidency and contemporary sources in Arabic, the International Court of Justice, UN Treaty Series, and published legal texts. Current records distinguish the 2024 presidential vote and oath and the October 2026 prime ministerial decree from the preceding government. |

The Madrid Declaration set out a temporary administration for Western Sahara and entered into force on 19 November 1975. The record for Tiris al-Gharbiyya follows Mauritania’s military presence from December 1975, the creation of the province in April 1976 and the August 1979 withdrawal. A separate record traces the Mauritanian claim through its formal renunciation on 5 August 1979. The Western Sahara advisory opinion found some legal ties and found no tie of territorial sovereignty. La Güera’s garrison is recorded through dated attestations of presence.

Daddah’s 1961 accession is classified using the published national vote return. The official presidency biography attributes his selection to parliament. Both sources are linked to the record while the original electoral instrument and legislative proceedings await review.

The [coverage register](../data/world-history/coverage_review.csv) lists the boundaries of the evidence. Follow-up includes the chronologies of oasis councils and local customary officials, early Fuuta Tooro, the exact administration and geography of Hodh and the Senegal River frontier, municipal officeholders, the extent of local authority under the protectorates, and comprehensive election returns and party ties. The source register includes published material in Arabic, French and English and the Madrid Declaration’s Spanish text. Wikipedia in Arabic and French and Wikidata supported discovery.

## Query competing authority in Tagant

This query shows dated entries from both lineages around 1820. The roster gives partial dates for some of these tenures.

```sql
SELECT a.territory, a.authority_holder, a.role_label, a.authority_basis,
       a.start_display, a.end_display, a.source_url, a.locator
FROM authority_with_source a
WHERE a.territory_id = 'hist-mr-tagant'
  AND a.start_min_year <= 1820
  AND (a.end_max_year IS NULL OR a.end_max_year >= 1820)
ORDER BY a.start_min_year, a.authority_holder;
```

## Core sources

- Regional chronologies, confederations and the river valley. [Mauritanian traditional polities](https://www.worldstatesmen.org/Mauritania_native.html) · [Fuuta Tooro roster](https://www.worldstatesmen.org/Senegal_native.html) · [French-language historical chronology](https://books.openedition.org/iremam/1253?lang=fr)
- Colonial and independent offices. [Mauritania chronology](https://www.worldstatesmen.org/Mauritania.htm) · [Archontology](https://www.archontology.org/nations/mauritania/) · [Library of Congress country study](https://countrystudies.us/mauritania/)
- Western Sahara’s temporary administration and legal claims. [Madrid Declaration](https://treaties.un.org/doc/Publication/UNTS/Volume%20988/volume-988-I-14450-English.pdf) · [ICJ advisory opinion](https://www.icj-cij.org/case/61)
- Current executive and parliamentary context. [2024 presidential oath](https://presidence.mr/ar/node/2555) · [2026 prime ministerial appointment](https://presidence.mr/ar/node/3841) · [2023 parliamentary results](https://data.ipu.org/parliament/MR/MR-LC01/election/MR-LC01-E20230513/)
