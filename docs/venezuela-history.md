# Venezuela authority history

Venezuela ranks 31st in the surface-area research queue. This initial review covers 1526 through November 2026. It follows governing authority across changing provincial jurisdictions, independently governed communities, and disputed territories.

| Period | Published authority coverage | Evidence and limits |
| --- | --- | --- |
| 1526–1777 | Manaure’s authority around Coro, Guacaipuro and the chiefs around Caracas, Tamanaco in the Caracas valley, and the governors of the Province of Venezuela | The Diccionario de Historia de Venezuela identifies Indigenous titles, communities and episodes of authority. Many dates and boundaries remain unresolved. The 1528 Welser concession, the company’s exercise of government around 1529–1546, and its legal dispute through 1557 have separately documented bounds. Crown and Audiencia appointments also operated during the concession. Margarita has separate records for Aldonza de Villalobos Manrique’s inherited title and for authority exercised through deputies. |
| 1777–1830 | The Captaincy General and selected provincial offices, Caracas’s junta, republican executives, royalist strongholds, Gran Colombia and its regional government under Páez | The Captaincy General grouped provincial jurisdictions that retained distinct administrations. The records distinguish republican and royalist control as it changed by place, Bolívar’s authority and the competing executive at Cariaco, and Páez’s regional office from his executive role in the separate State of Venezuela. Puerto Cabello’s royalist control continued to November 1823. |
| 1830–1958 | The national succession, the Federal War, joint executives, formal presidencies and military government | The chronologies preserve overlaps between formal accession, acting office and the exercise of power. Juan Vicente Gómez’s effective authority during the formal presidencies of Victorino Márquez Bustillos and Juan Bautista Pérez has separate records. |
| 1958–2026 | The 1958 junta, presidents and executive vice presidents, the April 2002 transfer of power, and rival presidential claims | The national chronology includes constitutional, electoral, interim and contested stages. In 2026 the acting presidency followed a court order. Official reporting attests that Delcy Rodríguez continued exercising presidential functions through November. |

The [coverage register](../data/world-history/coverage_review.csv) records gaps in Indigenous succession, colonial and republican local offices, and provincial boundaries. The Wayuu territory record is shared with the Colombia batch. Further work includes individual Wayuu clan authorities, Jirahara and Andean communities, provincial and municipal successions, and the relationship between formal titles and authority in practice. Published sources are in Spanish and English. Spanish and German Wikipedia and Wikidata helped identify names, places and source leads.

## Contested presidential authority

The 2019–2023 Guaidó record captures the interim presidency claimed with support from the opposition-controlled National Assembly and recognition abroad. Maduro continued to exercise executive authority domestically. The opposition Assembly voted to end the interim government on 30 December 2022. The officeholder chronology ends Guaidó’s claim interval on 4 January 2023. [Officeholder chronology](https://www.worldstatesmen.org/Venezuela.html) · [Assembly vote reporting](https://elpais.com/internacional/2022-12-30/la-oposicion-venezolana-pone-fin-al-gobierno-interino-de-juan-guaido.html)

The electoral council’s first announcement for the 28 July 2024 vote reported 51.2% for Nicolás Maduro and 44.2% for Edmundo González Urrutia. The Carter Center found that the council had yet to release polling-station results when it published its final report. Its analysis of 24,532 available tally sheets, covering 81.7% of the returns, reported 67.1% for González Urrutia and 30.4% for Maduro among those returns. The database preserves González Urrutia’s electoral claim separately from Maduro’s exercise of the office. Full structured returns and dated party affiliations remain open. [Carter Center final report](https://www.cartercenter.org/publication/final-report-observation-of-the-2024-presidential-election-in-venezuela/)

After Maduro’s forced removal on 3 January 2026, the Supreme Tribunal’s Constitutional Chamber ordered Executive Vice President Delcy Rodríguez to assume presidential functions. The act of assumption is dated to 3 January in Archontology and 4 January in World Statesmen. Rodríguez took the oath on 5 January. The record uses 3 January and cites the date difference. The communication ministry’s 30 November report identifies Rodríguez as president. [Officeholder chronology](https://www.archontology.org/nations/venezuela/00_1958_td_s.php) · [Oath report](https://www.cbsnews.com/news/nicolas-maduro-replaced-venezuela-president-delcy-rodriguez-who-is-she/) · [November attestation](https://mippci.gob.ve/presidenta-delcy-rodriguez-recibio-en-caracas-a-amy-pope-directora-de-la-organizacion-internacional-para-las-migraciones/)

## Territorial disputes

The Essequibo records distinguish Guyana’s effective administration from Venezuela’s sovereignty claim. The 1966 Geneva Agreement records Venezuela’s contention about the 1899 arbitral award. Venezuela’s 2023 referendum and its 2025 election for claimed offices are attested under the Venezuelan claim. The International Court of Justice lists provisional measures from 2023 and 2025 and merits hearings in May 2026. Isla de Aves has a separate record for historical claims, the 1865 arbitral award, and documented Venezuelan presence from 1978. Historical extent, local offices and maritime claims remain partly documented. [Geneva Agreement](https://treaties.un.org/doc/Publication/UNTS/Volume%20561/volume-561-I-8192-English.pdf) · [ICJ case docket](https://www.icj-cij.org/case/171) · [2025 election reporting](https://edition.cnn.com/2025/05/25/americas/venezuela-election-essequibo-guyana-intl-latam) · [Isla de Aves chronology](https://www.worldstatesmen.org/Venezuela.html#Aves)

## Query claims and administration in Essequibo

Each row gives a governing basis and dated evidence for that record. Attestation dates can fall within a longer interval whose exact bounds remain unresolved.

```sql
SELECT p.name, a.authority_basis, t.attested_year, t.date_display, s.url, t.locator
FROM authority_tenure a
JOIN political_actor p ON p.id = a.actor_id
JOIN authority_attestation t ON t.tenure_id = a.id
JOIN source s ON s.id = t.source_id
WHERE a.territory_id = 'hist-ve-essequibo'
ORDER BY t.attested_year, p.name;
```

## Core sources

- Indigenous and provincial authority. [Manaure](https://bibliofep.fundacionempresaspolar.org/dhv/entradas/m/manaure/) · [Guacaipuro](https://bibliofep.fundacionempresaspolar.org/dhv/entradas/g/guacaipuro/) · [Welser](https://bibliofep.fundacionempresaspolar.org/dhv/entradas/w/welser/) · [Capitanía general](https://bibliofep.fundacionempresaspolar.org/dhv/entradas/c/capitania-general/)
- Independence and republican successions. [Archontology](https://www.archontology.org/nations/venezuela/) · [Library of Congress country study](https://countrystudies.us/venezuela/)
- Policy observations. [Abolition of slavery in 1854](https://bibliofep.fundacionempresaspolar.org/dhv/entradas/e/esclavitud/) · [Petroleum nationalization in 1975](https://countrystudies.us/venezuela/30.htm) · [1999 Constitution](https://www.constituteproject.org/constitution/Venezuela_2009?lang=es) · [2026 hydrocarbons reform](https://www.pbs.org/newshour/world/venezuelas-acting-president-signs-overhaul-easing-state-control-of-oil-industry-into-law)
