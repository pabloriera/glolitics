# Madagascar governing history

Madagascar is **46th** in the surface-area queue. This initial review follows documented authority from **1526 onward**. Records that cross the cutoff retain their original dates and uncertainty. The [shared data tables and SQLite schema](../data/world-history/) and [coverage register](../data/world-history/coverage_review.csv) contain the cited records, supported periods and gaps.

| Period or scope | Published coverage | Research still open |
| --- | --- | --- |
| Sixteenth to eighteenth centuries | Selected Ambohidratrimo, Imamo, Imerina, Antankarana, Antemoro and Antanosy authorities, five Betsileo kingdoms, and coastal trading posts | Reconcile early genealogies and uncertain dates. Find named rulers and councils, especially among southeastern and southern communities. |
| Seventeenth to nineteenth centuries | Iboina and Menabe, Bemazava and Bemihisatra successions, the Betsimisaraka confederation, Imerina reunification, and the monarchs and ministers of the Kingdom of Madagascar | Verify concurrent Sakalava, Merina and overseas authorities and the limits of tribute, protectorates and annexations. |
| 1642–1960 | Fort-Dauphin, Tamatave, Nosy Be, Sainte-Marie, Diégo-Suarez, the French residency and colony, overlapping British and French wartime administration, and the autonomous republic | Trace each coastal post and district, corroborate the legal changes, and extend local civil and customary records and those from the 1947 uprising. |
| 1960 onward | Presidents, prime ministers, acting and military authorities, rival presidencies and delegations in 2002, the 2009 transition, and national officeholders in the 2025–2026 refoundation | Verify earlier election returns, constitutional and party changes, and the outcomes of pending legal challenges and electoral preparations. |
| Provinces and regions | Six historical autonomous provinces, four short-lived provincial claims in 2002, the split of Vatovavy-Fitovinany, recent chiefs in 23 regions, and the first recorded chief of Ambatosoa | Verify installation and departure dates, predecessors, Mananjary’s separate administrative status, and Ambatosoa’s next appointment. |
| Four disputed Îles Éparses | Separate records of French effective administration and Malagasy sovereignty claims for Bassas da India, Europa, the Glorieuses and Juan de Nova | Verify detachment instruments, administrative changes and the status of bilateral discussions. |

Ambohimanga, Ambohidratrimo and Tananarive had separate royal successions before reunification. The French annexation proclamation in **September 1896** and the abolition of the remaining kingship in **February 1897** have separate dates. The cited chronologies differ on the ending of royal authority, and the database preserves those differences. [Colline royale d’Ambohimanga](https://whc.unesco.org/fr/list/950/) · [Traditional states](https://www.worldstatesmen.org/Madagascar_native.html) · [Royal chronology and abolition order](https://www.archontology.org/nations/madagascar/00_monarchs.php)

The High Constitutional Court declared **2,586,938 votes (55.66%)** for Andry Rajoelina and **2,060,847 (44.34%)** for Marc Ravalomanana in the **19 December 2018** runoff. The court’s final declaration for **16 November 2023** gives **2,858,947 (58.96%)** to Rajoelina, **697,691 (14.39%)** to Siteny Randrianasoloniaiko, and **586,282 (12.09%)** to Ravalomanana. All 13 final candidate totals are recorded, along with the CENI’s earlier provisional share of **58.95%** for Rajoelina. [2018 court declaration](https://www.hcc.gov.mg/?p=4760) · [2023 court declaration](https://www.hcc.gov.mg/?p=8619) · [CENI provisional report](https://www.ceni-madagascar.mg/wp-content/uploads/2024/01/VF-du-RAPPORT-DE-LELECTION-PRESIDENTIELLE-2023.pdf)

The October 2025 council and Michaël Randrianirina’s **17 October** swearing-in have separate records. The sources identify him as head of state at a November 2026 event. In the National Assembly, reporting documents Marco Tsaradia taking up the presidency on **30 November 2026** and Siteny Randrianasoloniaiko challenging his removal before the court. The coverage register leaves the outcome of that challenge open. [October 2025 oath](https://www.aljazeera.com/video/newsfeed/2025/10/17/military-leader-sworn-in-as-madagascars-new-president) · [Head of state attestation](https://www.lexpress.mg/2026/12/assises-nationales-le-chef-de-letat.html) · [Assembly handover and challenge](https://newsmada.com/2026/12/01/passation-a-lassemblee-nationale-siteny-r-absent-marco-tsaradia-prend-fonction/)

The political compass review checks the governing jurisdiction of each annual source and records implemented cash transfers, public utility operations and recent changes to published institutional indicators. [Madagascar political compass review](madagascar-compass-review.md)

## Query competing authority in the Îles Éparses

This query retrieves the two kinds of evidence for Europa. The dates indicate when the cited source reports or lists the authority and claim.

```sql
SELECT t.name AS territory, p.name AS actor, a.authority_basis,
       x.date_display AS attested, s.url AS source_url, x.locator
FROM authority_tenure a
JOIN territory t ON t.id = a.territory_id
JOIN political_actor p ON p.id = a.actor_id
JOIN authority_attestation x ON x.tenure_id = a.id
JOIN source s ON s.id = x.source_id
WHERE a.territory_id = 'hist-mg-iles-eparses-europa'
ORDER BY a.authority_basis;
```
