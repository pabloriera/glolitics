# Honduras authority history

Honduras ranks 100th in the project's surface-area research queue. This initial review covers 1526 onward, retaining earlier start dates for tenures that cross 1526. The records use geographic scopes alongside the national executive to show where authorities overlapped. [Research scope](world-history.md#research-order)

The [Honduras political feature review](honduras-compass-review.md) records the annual scope and policy evidence through 6 December 2026.

## Historical and regional authority

- The batch records Lempira’s leadership in the Cerquín resistance as an attested role with uncertain tenure dates. The shared Miskitu kingdom and Mosquito Coast scopes now link to present-day Honduras. Local government at Black River has a dated roster of British superintendents and a separate record of Matías de Gálvez’s Spanish occupation. [Biographical account of Lempira](https://es.wikipedia.org/wiki/Lempira_(cacique)) · [Lenca background](https://www.britannica.com/topic/Lenca) · [Miskitu background](https://www.britannica.com/topic/Miskito) · [Black River chronology](https://www.worldstatesmen.org/Honduras.htm)
- The Spanish governorship, Comayagua and Tegucigalpa have separately dated offices. The records connect the older jurisdictions to the shared Captaincy General and track the provinces’ separate incorporation into Mexico and eventual merger into the federal State of Honduras. The wider Central American federation remains a shared scope. [Colonial and provincial chronology](https://www.worldstatesmen.org/Honduras.htm) · [Federal-era state heads](https://www.archontology.org/nations/honduras/00_1824_1840_s.php)
- The Bay Islands records distinguish British claims, military and civil offices, the 1859 treaty and the 1861 handover. The Swan Islands records retain the United States’ administration and Honduran claims before the transfer took effect in 1972. Separate records identify the El Salvador land and maritime judgment, the 2007 Caribbean ruling with Nicaragua and the Sapodilla Cayes proceedings. [Islands chronology](https://www.worldstatesmen.org/Honduras.htm) · [El Salvador–Honduras judgment](https://www.icj-cij.org/case/75) · [Nicaragua–Honduras judgment](https://www.icj-cij.org/case/120) · [Sapodilla Cayes proceedings](https://www.icj-cij.org/case/185)
- National records cover nineteenth-century presidents, acting councils, rival claims, twentieth-century provisional and military executives, and the civilian presidency from 1982. The 2009 crisis has separate records for the Micheletti government’s effective domestic authority and Zelaya’s continuing internationally recognized claim. Selected municipal records cover the Distrito Central and San Pedro Sula. [Executive chronology](https://www.archontology.org/nations/honduras/00_1903_1982_s.php) · [Modern succession](https://www.worldstatesmen.org/Honduras.htm)

## 2025 elections and 2026 offices

| Stage | What the database records |
| --- | --- |
| 30 November election and 24 December presidential proclamation | Five candidate rows from page 4 of the certified national table, totaling 3,674,476 candidate votes. The table prints Asfura’s 1,479,822 and Nasralla’s 1,452,796. Page 7 records 18,820 consistent tally sheets (98.18%). Page 8 prints a different Asfura count of 1,479,748 based on 18,757 tally sheets (97.86%). Both entries retain their original locators. |
| 24 December presidential designates and PARLACEN | The same CNE instrument proclaims Asfura, three presidential designates, 20 titular Central American Parliament deputies and 20 alternates. The PARLACEN allocation is eight seats each for the National and Liberal parties and four for LIBRE. |
| 30 December Congressional and municipal declarations | Congress had 128 seats, with 49 for the National Party, 41 for the Liberal Party, 35 for LIBRE, two for PINU and one for the Christian Democratic Party. The municipal declaration allocated 298 mayoralties. The dataset includes 128 named Congressional candidates and their reported marks at the preliminary 15:30 cutoff on 30 December. |
| Post-declaration and accession | Three presidential challenges were rejected on procedural grounds or timing. The Distrito Central challenge had separate electoral and constitutional proceedings. The EU observation report dates commencement of the Congress to 21 January. The IPU dates the first session and Zambrano’s Speaker election to 23 January. Article 189 sets 25 January as the date for ordinary congressional sessions. Asfura took office on 27 January 2026. |
| Current Congressional directory | The official Congress directory lists 128 titulares and 128 alternates across 18 departments as retrieved on 2 December 2026. These entries are filed as an office roster. |

[CNE certification and reproduced pages](https://www.latribuna.hn/2025/12/24/certificacion-de-declaratoria-del-cne-a-nivel-presidencial/) · [EU mission final report, pp. 36–42](https://www.eeas.europa.eu/sites/default/files/2026/documents/EU%20EOM%20HND%202025%20FR%20-%20EN.pdf) · [Departmental marks reported by La Tribuna](https://www.latribuna.hn/2025/12/30/asi-queda-conformado-congreso-nacional-tras-declaratoria/) · [Congressional directory](https://congresonacional.hn/congresistas) · [IPU, first session and Speaker](https://data.ipu.org/parliament/HN/HN-LC01/election/HN-LC01-E20251130/) · [Asfura’s inauguration](https://www.laprensa.hn/honduras/discurso-completo-nasry-asfura-toma-de-posesion-presidente-2026-2030-DD29086014)

The EU mission reports the same counts for the two leading presidential candidates as the certified national table. Its published shares are 40.26% and 39.5%, while the CNE table prints 40.27% and 39.53%. Candidate marks in the Congressional snapshot count selections under the legislative ballot rules. The recorded cabinet appointments and inauguration priorities provide evidence for specific officeholders and policy announcements, including decentralization, health, education, employment and infrastructure. [EU mission final report, p. 42](https://www.eeas.europa.eu/sites/default/files/2026/documents/EU%20EOM%20HND%202025%20FR%20-%20EN.pdf) · [Cabinet appointments](https://www.elheraldo.hn/honduras/gobierno-oficializa-nuevo-gabinete-nasry-asfura-periodo-2026-2030-AC29096565) · [Constitution, Arts. 189 and 237](https://www.tsc.gob.hn/web/leyes/Constitucion_de_la_republica.pdf)

## Queries

Display executive records overlapping the 2009 crisis in the country and its contested authority scope.

```sql
SELECT DISTINCT authority_holder, role_label, authority_basis,
       start_display, end_display
FROM authority_with_source
WHERE territory_id IN ('m49-340', 'hist-hn-international-claims-2009')
  AND start_min_year <= 2009 AND end_max_year >= 2009
ORDER BY start_min_year, authority_holder;
```

Look up the five entries from the certified national presidential table.

```sql
SELECT o.actor_label AS candidate, o.summary, s.url, o.locator
FROM policy_observation AS o
JOIN source AS s ON s.id = o.source_id
WHERE o.id LIKE 'hn-presidential-2025-national-%'
ORDER BY o.actor_label;
```

## Remaining research

Corroborate Indigenous community tenures and jurisdiction, local colonial offices, the legal reach of competing executives and subnational office accessions. Retrieve the complete 30 December CNE certifications for Congress and municipal offices and any later seat-specific electoral judgments. Extend the historical election cycles, cabinet terms and evidence of policy implementation.
