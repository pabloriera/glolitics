# Bolivia authority history

Bolivia is 27th in the surface-area research queue. The initial review starts in 1526 with the Inca and local Indigenous jurisdictions. It follows colonial and independence-era governments, territorial changes, and the national executive through 2026. Links to present-day places let readers find historical jurisdictions whose borders and institutions changed.

| Period | Published authority coverage | Sources and limits |
| --- | --- | --- |
| 1526–1559 | The Inca sphere in Kollasuyo, early Spanish governors and lieutenant governors in Charcas, and dated local authority in Lípez | UNESCO’s Qhapaq Ñan inventory, the Library of Congress country study, World Statesmen, and Francisco M. Gil García’s archival research. The available dates describe named offices and geographic anchors. Annual local successions remain open. |
| 1559–1809 | Audiencia presidents and the Audiencia’s conditional executive powers, Indigenous holders of office in Pocoata and the Yampara communities, the Alcaldía Mayor of the Marcanis, the Lípez and Calacoto disputes, the intendancies, Aymara rebel authority near La Paz and Chayanta, and Ava Guaraní authority in Ingre | Archival studies and transcriptions, the country study, and the compiled chronological rosters. Use the cited dates of office, appointment or attestation. The Audiencia’s creation and its first published presidency have distinct dates. |
| 1809–1826 | The La Paz junta, rival administrations in Charcas, local republiquetas, the royalist command that survived Ayacucho, and the 1825 assembly and executive authority of Sucre and Bolívar | Studies in Spanish, Archontology and the country study. The 1809 records disagree on the junta’s first day in July. Upper Peru’s 1825 military and assembly powers preceded the permanent constitutional presidency. |
| 1826–1982 | Interim and constitutional rulers and collective juntas, the period of the Peru–Bolivian Confederation, Pacific and Acre territorial changes, the Federal War, the Chaco War and postwar settlement, and Kuruyuki | Archontology, World Statesmen, the Library of Congress, the *Caravelle* study of Kuruyuki, and the sources cited for the border changes. During the Federal War the La Paz junta’s authority overlapped Severo Fernández Alonso’s national presidency. Andrés de Santa Cruz’s Bolivian presidency, his confederal office, and the authority of Calvo in his absence have separate records. |
| 1982–2026 | National presidential succession, constitutional changes, military and party transitions affecting accession, and autonomous governance in Charagua Iyambae from 2017 | Archontology, the national constitution and legal decrees, Bolivia’s Ministry of the Presidency, IPU, EU election observers, the UN General Debate, and Guaraní-language office titles on the autonomous government’s site. The 2019 record tracks Jeanine Áñez’s exercise of the office and cites the disputed procedure separately. |

Rodrigo Paz Pereira competed for the Partido Demócrata Cristiano and defeated the LIBRE alliance’s Jorge Quiroga in the presidential runoff on 19 October 2025. Paz took office on 8 November. The EU observation report gives the presidential and legislative results in Annex I. The IPU also publishes the legislative results. The national record links the election and accession sources. Structured nationwide and departmental election returns and dated party and coalition affiliations remain follow-up work.

The [coverage register](../data/world-history/coverage_review.csv) identifies gaps for each place. Follow-up includes named precolonial rulers, the day-level boundaries of colonial and independence administrations, local authority during the Pacific and Chaco conflicts, roster dates for Charagua Iyambae’s six zones, and full regional successions. Wikipedia in Spanish and English and Wikidata helped identify alternate names and discover the cited sources.

## Query a disputed local office

This query separates the dated 1641 grant, the rival appointment in 1649, and the litigation in which Juan Chiri asserted his right to the office. The lawsuit provides an attestation date for the claim.

```sql
SELECT a.territory, a.authority_holder, a.role_label, a.authority_basis,
       a.start_display, a.end_display, e.date_display AS attested_date,
       a.source_url, a.locator
FROM authority_with_source a
LEFT JOIN authority_attestation e ON e.tenure_id = a.tenure_id
WHERE a.tenure_id IN (
    'bo-lipes-juan-chiri',
    'bo-lipes-pigsa-appointment',
    'bo-lipes-chiri-claim'
)
ORDER BY coalesce(a.start_min_year, e.attested_year), a.tenure_id;
```

## Core sources

- Lípez local authority and disputes, Qaraqara and Yampara offices, and regional Guaraní authority. [Gil García](https://journals.openedition.org/nuevomundo/70267) · [Qaraqara-Charka](https://www.academia.edu/14382740/Qaraqara_Charka_Mallku_Inca_y_Rey_en_la_Provincia_de_Charcas_siglos_XV_XVII_) · [Saignes](https://books.openedition.org/ifea/5338) · [Combès](https://journals.openedition.org/caravelle/934)
- Charcas, independence and national succession. [Library of Congress country study](https://countrystudies.us/bolivia/) · [World Statesmen](https://www.worldstatesmen.org/Bolivia.html) · [Archontology](https://www.archontology.org/nations/bolivia/)
- Charagua Iyambae institutions and their formation. [Guaraní autonomous government](https://charagua.gob.bo/organo-ejecutivo/) · [Revista Catalana de Dret Ambiental](https://revistes.urv.cat/index.php/rcda/article/view/2944)
- Contemporary constitutional succession, election and accession. [GIEI Bolivia](https://gieibolivia.org/informe/) · [2025 results, Inter-Parliamentary Union](https://data.ipu.org/parliament/BO/BO-LC01/election/BO-LC01-E20250817/) · [Presidency of Bolivia](https://presidencia.gob.bo/index.php/presidente-de-bolivia/)
