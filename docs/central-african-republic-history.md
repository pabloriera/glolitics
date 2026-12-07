# Central African Republic governing history

The Central African Republic is **43rd** in the surface-area queue. This initial review follows governing authority from **1526 onward** in the present-day country and linked historical jurisdictions. The earliest approximately dated individual succession in this batch begins around 1780. Earlier settlement and local political organization are documented as research leads. The [shared CSV tables and SQLite schema](../data/world-history/) preserve the sources, dates and limits of each record.

| Period or scope | Published coverage | Research still open |
| --- | --- | --- |
| Sixteenth to nineteenth centuries | Banda, Gbaya and riverine research leads, Bandia and Nzakara authority at Bangassou and Rafaï, the Voungara succession at Zémio, and the Dar el-Kouti sultanate | Find named local officeholders before roughly 1780, document village authority and resolve competing dates for dynastic origins and territorial reach. |
| 1890s–1960 | Competing French and Congo Free State authority, Haut-Oubangui, Haut-Chari and Oubangui-Chari, the Neukamerun transfer, changing offices within French Equatorial Africa, and autonomous government before independence | Verify the transfers and administration of each district, the bounds of authority on both sides of the rivers, and the continuation of customary roles. |
| 1960–2016 | Presidents, prime ministers and interim officials, Bokassa’s presidency and imperial title, the military committee, and the 2013–2016 transition | Verify the exact date of each elected mandate, intermediate offices, party affiliations and local authority during the conflict. |
| 2016–2026 | Three elected presidential terms, the May 2026 national cabinet, the National Assembly presidency, constitutional changes and selected policy decisions | Gather complete presidential, legislative and local election returns and trace ministry and regional successions. |
| Regional and local authority | The 2024 decrees designate seven governors, 13 separately appointed prefects and 85 subprefects. The seven governors also hold prefectural responsibilities at their regional seats. Separate records cover the 2026 Bangui mayoral vote and overlapping local authority in Zémio. | Verify dates of assumption and succession. The decrees take effect from entry into service. The August 2024 installation of the Bangui governor and four subprefects has separate evidence. |
| Concurrent and disputed authority | The 2010s Logone or Dar el-Kouti claim, reported local administration by UPC in Zémio in October 2021, and the state and customary officials described alongside it | Confirm geographic reach, dates of local transfers and the practical effects of peace agreements. |

The coverage links to the existing [French Equatorial Africa records](chad-history.md) and the [Congo Free State records](dr-congo-history.md). French and Congolese protection arrangements and control north of the Mbomou sometimes overlapped with a sultan’s rule. The later claim using the name Dar el-Kouti has its own records, including the December 2015 proclamation at Ndélé. [Traditional chronologies](https://www.worldstatesmen.org/Central_African_Rep_native.html) · [December 2015 proclamation](https://www.radiondekeluka.org/24042-nourredine-adam-proclame-la-republique-de-dar-el-kouti)

The Constitutional Council’s reported final results for the **28 December 2025** presidential election were **77.90%** for Faustin-Archange Touadéra, **13.5%** for Anicet-Georges Dologuélé and **2.97%** for Henri-Marie Dondra. The election authority’s initial announcement gave Touadéra **76.15%**. The database links the final declaration to the third term, which began on 30 March 2026. The other candidates’ final totals and the full official return remain open. [Final declaration](https://www.radiondekeluka.org/95809-presidentielle-en-centrafrique-le-conseil-constitutionnel-confirme-la-reelection-de-faustin-archange-touadera) · [Inauguration](https://www.radiondekeluka.org/98744-investiture-de-touadera-le-gouvernement-salue-une-ceremonie-reussie)

On **17 June 2026**, Bangui’s municipal council elected Prisca Roseline Mano as mayor by **30 votes to 29** over Adrienne Portia Deya-Abazène. Both candidates belonged to the Mouvement Cœurs Unis. Municipal authority has a separate scope from the governor and the subprefects appointed under the state’s territorial administration. [Municipal vote and succession](https://www.radiondekeluka.org/101595-municipalite-prisca-roseline-mano-elue-maire-de-bangui) · [2024 appointment decrees](https://oubanguimedias.com/2024/06/03/centrafrique-decrets-portant-nomination-des-gouverneurs-des-prefets-et-des-sous-prefets/) · [Bangui installation report](https://www.radiondekeluka.org/72828-centrafrique-installation-du-gouverneur-et-des-sous-prefets-de-la-region-de-bangui)

The political feature review follows the dated jurisdictions from 1800, preserves the exact scopes of colonial and national comparative sources, and documents the verified 2023 economic programme and other open comparisons. [Central African Republic political feature review](central-african-republic-compass-review.md)

## Query concurrent local authority

This query shows the October 2021 observations of local authority in Zémio. The attestation date identifies the source’s observation, while tenure dates remain open where the study gives no start or end.

```sql
SELECT t.name AS territory, p.name AS authority_holder, a.authority_basis,
       e.date_display AS observed, s.url AS source_url, e.locator
FROM authority_tenure a
JOIN territory t ON t.id = a.territory_id
JOIN political_actor p ON p.id = a.actor_id
JOIN authority_attestation e ON e.tenure_id = a.id
JOIN source s ON s.id = e.source_id
WHERE a.territory_id = 'hist-cf-zemio-modern' AND e.attested_year = 2021
ORDER BY a.authority_basis, p.name;
```
