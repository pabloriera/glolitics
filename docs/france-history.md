# France governing history

France is **48th** in the surface-area queue. The initial review covers mainland France, Corsica, and the French national executive from **1526 onward**. French Guiana, Guadeloupe, Martinique, Réunion, Mayotte, New Caledonia and the other separately inventoried overseas areas have their own records and research queue entries. The French Constitution describes several forms of overseas government. Earlier dates remain on records that cross 1526. [Shared data](../data/world-history/) · [Coverage register](../data/world-history/coverage_review.csv) · [Constitution, articles 72-3 to 77](https://www.conseil-constitutionnel.fr/le-bloc-de-constitutionnalite/texte-integral-de-la-constitution-du-4-octobre-1958-en-vigueur)

French-language searches identified office titles, regime transitions and regional names. The review used the French Wikipedia chronology and Wikidata identifiers to find records and checked the resulting claims against constitutional decisions, government records and specialist chronologies. [French Wikipedia chronology](https://fr.wikipedia.org/wiki/Liste_des_chefs_d%27%C3%89tat_fran%C3%A7ais) · [Wikidata entry](https://www.wikidata.org/wiki/Q142) · [Specialist chronologies and sources](https://www.archontology.org/nations/france/01_sources.php)

The separate political feature review follows the France series from 1800 through 6 December 2026 and records where original measurements cover specific metropolitan and wartime institutions. [France political features](france-compass-review.md)

| Period or scope | Published coverage | Research still open |
| --- | --- | --- |
| 1526–1792 | Valois and Bourbon kings, selected regents, Catholic League rivals and the suspensions of Louis XVI. | First ministers, provincial and estate offices, and local authority during the religious wars. |
| 1792–1870 | Convention, Committee of Public Safety, Directory, Consulate, both empires, the Bourbon Restoration, July Monarchy and Second Republic. | Local representatives and competing administrations, royalist claims, earlier ministries and plebiscite and election returns. |
| 1870–1940 | National Defence government, Third Republic heads of state and government, the Paris Commune and parallel authority during the 1918 transfer of Alsace-Lorraine. | Municipal officials, coalition affiliations and all election returns. |
| 1940–1947 | Vichy, Free France, the Algiers committee, the Provisional Government, and separate German and Italian administrations, including the Brussels command jurisdictions in northern France. | Local liberation dates, collaboration and resistance institutions, and temporary civil administrations. |
| 1947 onward | Fourth and Fifth Republic heads of state and government, constitutional interim presidencies, selected electoral returns, and the Corsican executive. | Earlier certified returns, nationwide subnational executives, dated party affiliations and the caretaker interval between Lecornu's two appointments. |
| Changing boundaries | Lower Navarre and Béarn, Brittany and Saint-Malo, Lorraine and Bar, Franche-Comté, Roussillon, Calais, Avignon and the Comtat, Savoy, Nice, and successive authorities in Corsica and Alsace-Lorraine. | Complete regional successions, boundary dates by locality, and distinct État, municipal and customary powers. |

The dates distinguish a monarch's title from delegated or contested authority. The entry for François I begins in 1515, and Louise de Savoie's second regency crosses the cutoff. The Catholic League proclaimed the captive Charles de Bourbon as king, while the Duke of Mayenne exercised leadership in its strongholds. Lower Navarre retained separate institutions in personal union with France from 1589 until incorporation in 1620. [Louise of Savoy](https://www.britannica.com/biography/Louise-of-Savoy) · [Bourbon kings and rival leadership](https://www.archontology.org/nations/france/france_roi2/) · [Provincial chronologies](https://www.worldstatesmen.org/France_prov.html)

Several authorities appear in 1944 because they exercised distinct functions in different places. The Provisional Government began in Algiers on 3 June and issued its ordinance restoring republican legality in mainland France on 9 August. The dates for Pétain and Laval follow the documented offices. Military and civil authority under occupation varied between Paris, the northern departments, the southeastern zone, Alsace and Lorraine. [Provisional Government chronology](https://www.archontology.org/nations/france/france_govt08/) · [Polity chronology and ordinance reference](https://www.archontology.org/nations/france/01_polity.php) · [Occupation and regional chronologies](https://www.worldstatesmen.org/France.html)

Charles de Gaulle entered the Fifth Republic presidency through the electoral college in 1958 and won the first direct election in 1965. Alain Poher's two interim presidencies followed the constitutional succession rule. Both rounds of the **2017** and **2022** presidential elections are recorded as linked election observations. The Conseil constitutionnel certified **18,768,639** votes for Emmanuel Macron and **13,288,686** for Marine Le Pen in the 2022 runoff, and declared that Macron's new term began on **14 May 2022**. The 2024 legislative observations preserve the Interior Ministry's candidate labels for all **577** seats, including **178** for *Union de la gauche*, **150** for *Ensemble ! (Majorité présidentielle)* and **125** for *Rassemblement National*. The ministry also publishes totals for each round. [De Gaulle at the Élysée](https://www.elysee.fr/charles-de-gaulle) · [2022 proclamation](https://www.conseil-constitutionnel.fr/decision/2022/2022197PDR.htm) · [2024 legislative returns](https://www.archives-resultats-elections.interieur.gouv.fr/resultats/legislatives2024/ensemble_geographique/index.php)

## Query the August 1944 transition

This query shows dated offices across five wartime authorities on 10 August 1944. Each result includes the jurisdiction documented by its source.

```sql
SELECT t.name AS jurisdiction, p.name AS holder, a.authority_basis,
       a.start_display, a.end_display, s.url AS source_url, e.locator
FROM authority_tenure a
JOIN territory t ON t.id = a.territory_id
JOIN political_actor p ON p.id = a.actor_id
JOIN authority_evidence e ON e.tenure_id = a.id AND e.field = 'role-and-scope'
JOIN source s ON s.id = e.source_id
WHERE a.id IN (
    'fr-petain-chief-state', 'fr-laval-chief-government',
    'fr-gprf-charles-de-gaulle-1944-06-03',
    'fr-german-admin-karl-kitzinger-1944-07-23',
    'fr-lille-occupation-georg-bertram-1943-05-15'
)
AND date('1944-08-10') BETWEEN date(a.start_display) AND date(a.end_display)
ORDER BY t.name, p.name, s.id;
```
