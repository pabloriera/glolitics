# Spain governing history

Spain is **51st** in the surface-area queue. The initial review starts in **1526** and keeps earlier start dates where a reign crosses that boundary. It follows the composite monarchy, competing claims and wartime governments, and the development of regional and national institutions. The shared database also contains a separate partial review of Gibraltar. Spanish, Catalan and Basque sources supplement English-language chronologies. Wikipedia and Wikidata helped identify titles, institutions and citations to check. [Shared tables](../data/world-history/) · [Coverage register](../data/world-history/coverage_review.csv) · [Spanish officeholder index](https://es.wikipedia.org/wiki/Anexo:Presidentes_del_Gobierno_de_Espa%C3%B1a) · [Wikidata](https://www.wikidata.org/wiki/Q29)

The separate political feature review follows Spain’s original national and related observations from 1800 through 6 December 2026, with policy evidence and documented geographic caveats. [Spain political features](spain-compass-review.md)

| Period or jurisdiction | Evidence in the database | Research still open |
| --- | --- | --- |
| Composite monarchy and crown jurisdictions | The Castilian and Aragonese monarchies, Juana I’s retained title, Carlos I’s authority, Mariana de Austria’s regency, Navarre’s rulers and selected viceroys, French-backed authority in Catalonia, and rivals during the War of the Spanish Succession. | Verify early local offices, the scope of each crown and viceroy, and the timing of institutional changes under the Nueva Planta decrees. |
| Islands and bordering jurisdictions | Early Canary captains-general, regional succession, successive governors of Menorca, and the takeover and cession of Gibraltar with selected governors and the chief ministers. | Extend island councils, Gibraltar’s pre-1704 and intervening appointments, treaty evidence and geographic bounds, and Spanish, British and French authority in Menorca. |
| 1808 to 1931 | Joseph Bonaparte’s government, the Cádiz juntas and regencies acting for Fernando VII, monarchs and ministers, Carlist claimants, Cartagena’s cantonal authorities, and the Restoration. | Verify local wartime authority, Carlist administration in individual towns, and the details of early parliamentary and ministerial succession. |
| Second Republic, Civil War and dictatorship | Separate Republican, insurgent and Francoist records, regional governments in Catalonia and Euskadi, and national and regional offices in exile. | Map changing areas of effective authority, extend earlier election returns, and verify local and provincial officeholders through the war and dictatorship. |
| Constitutional monarchy and autonomy | Kings and national executives, executive records for all 17 autonomous communities and two autonomous cities, and the 2017–2018 delegation of Catalan presidential functions under Article 155. | Verify interim terms and dated party affiliations, earlier offices in Ceuta and Melilla, and sources for all provincial and municipal authorities. |
| Elections and investiture | Certified 2023 Congress of Deputies lists, provisional November 2026 lists, and selected parliamentary votes, appointment decrees and caretaker transitions. | Check the 2026 certification and next investiture. Extend Senate, constituency, historical parliamentary and regional returns. |

The Castilian and Aragonese crowns shared monarchs and retained distinct institutions until the Bourbon reorganization. The records separate the Portuguese crown during the Iberian Union and distinguish Carlos I’s Spanish and imperial roles. In the Catalan revolt, the viceroys appointed under French-backed authority and the Spanish monarchy appear in their documented jurisdictions. In the Civil War, the Second Republic and the insurgent authorities have separate records, as do their regional and exiled institutions. Modern geographic links identify the relevant inventory territory and carry no claim about historical boundaries. [Habsburg Spain](https://www.britannica.com/place/Spain/Spain-under-the-Habsburgs) · [Spain, historical jurisdictions](https://www.worldstatesmen.org/Spain.html) · [Generalitat history](https://www.enciclopedia.cat/gran-enciclopedia-catalana/generalitat-de-catalunya) · [Spanish Civil War](https://www.britannica.com/event/Spanish-Civil-War)

The 1978 Constitution specifies congressional confidence and subsequent royal appointment in Article 99. Articles 113 and 114 govern constructive no confidence. The successful 2018 motion received **180 votes for, 169 against and one abstention**. In 2023, two Feijóo investiture ballots failed. Congress then granted Sánchez confidence by **179 votes to 171** on 16 November. The appointment decree was published on 17 November. [Constitution](https://www.boe.es/buscar/act.php?id=BOE-A-1978-31229) · [Congress motions](https://www.congreso.es/es/cem/mociones-de-censura) · [Investiture votes](https://www.congreso.es/es/cem/sesiones-de-investidura) · [Appointment decree](https://www.boe.es/diario_boe/txt.php?id=BOE-A-2023-23302)

For 2023, the Junta Electoral Central’s **59 lists** sum to **24,487,414 list votes and 350 seats**. PSOE and the Partit dels Socialistes de Catalunya appear on separate rows, with 102 and 19 seats. For **29 November 2026**, the provisional national table attributed to the Interior Ministry has **48 lists**, totaling **27,931,307 list votes and 350 seats**. Royal Decree 1084/2026 declares Sánchez’s cessation and continuation in a caretaker capacity. The 1 December agenda confirms that capacity. [2023 certified returns](https://www.boe.es/buscar/doc.php?id=BOE-A-2023-18907) · [2026 provisional returns](https://resultados-elecciones.rtve.es/generales/2026/congreso/) · [Caretaker decree](https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-25185) · [Government agenda](https://www.lamoncloa.gob.es/gobierno/agenda/paginas/agenda.aspx?d=20261201)

## Query competing wartime authorities

This inclusive year query lists the individual state authorities recorded for each side during 1937 and provides the citations for their roles.

```sql
SELECT territory, authority_holder, role_label, start_display, end_display, source_url
FROM authority_with_source
WHERE territory_id IN ('hist-es-second-republic', 'hist-es-francoist')
  AND role_type = 'head-of-state'
  AND start_min_year <= 1937
  AND (end_max_year >= 1937 OR end_status = 'ongoing')
ORDER BY territory, authority_holder;
```

## Query national election evidence and caretaker service

```sql
SELECT o.statement_date AS election_date, o.summary, s.url AS result_source,
       a.role_label, a.start_display AS caretaker_since
FROM policy_observation o
JOIN source s ON s.id = o.source_id
LEFT JOIN authority_policy_link l ON l.observation_id = o.id
LEFT JOIN authority_tenure a ON a.id = l.tenure_id
WHERE o.id IN ('es-congress-2023-national', 'es-congress-2026-national')
ORDER BY o.statement_date;
```
