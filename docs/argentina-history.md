# Argentina authority history

This batch adds 127 sourced records across 14 governing scopes. The first dated tenure in the batch begins at the Spanish settlement of Buenos Aires in 1536. Later records include colonial, Indigenous, provincial, confederal, national, and disputed island authorities. The coverage register identifies intervals and governing institutions still to review. [Coverage register](../data/world-history/coverage_review.csv)

The compass review compares original laws with the scoped economic and institutional series through 6 December 2026. It covers the Fernández and Milei records along with evidence gaps in Argentina and the Falkland Islands (Malvinas). [Argentina political compass review](argentina-compass-review.md)

## Colonial government and independence

- Pedro de Mendoza’s expeditionary authority covers the first settlement at Buenos Aires. The later Buenos Aires governorate and the Virreinato del Río de la Plata have separate records. The viceroyalty was created in 1776 and included jurisdictions in present-day Argentina, Bolivia, Paraguay, and Uruguay. British commander William Carr Beresford’s authority in the city during the 1806 occupation has a separate scope. The reviewed chronology gives 12 and 13 August as alternative end dates for the occupation or command. [Mendoza](https://www.britannica.com/biography/Pedro-de-Mendoza) · [Viceroyalty](https://www.britannica.com/place/Viceroyalty-of-the-Rio-de-la-Plata) · [Colonial chronology](https://www.worldstatesmen.org/Argentina.html)
- The Cabildo, provisional juntas, triumvirates, and Supreme Directors have distinct tenures after the May Revolution in 1810. Entries distinguish Pueyrredón’s appointment from the interim authorities who exercised the office pending his arrival. The chronology identifies 14 or 15 April 1815 as the possible dates for the acceptance of Alvear’s resignation. [Provisional governments](https://www.archontology.org/nations/argentina/00_1810_14_s.php) · [Supreme Directors](https://www.archontology.org/nations/argentina/00_1814_20_s.php)

## Concurrent authority and national succession

- Juan Manuel de Rosas’s provincial governorship and his exercise of the confederation’s delegated foreign relations are recorded separately. In the 1850s, the records distinguish the government of Buenos Aires from the federal executive at Paraná. Urquiza’s 25 May 1853 promulgation of the federal constitution is linked to his tenure as provisional director. Pedernera’s delegated authority in 1861 and Mitre’s later exercise of the national executive have their own entries. [Provincial chronology](https://www.worldstatesmen.org/Argentine_Provinces.html) · [Federal chronology](https://www.archontology.org/nations/argentina/00_1852_1943_state.php) · [Promulgation](https://www.archontology.org/nations/argentina/01_polity.php)
- Toki Juan Calfucurá and his successor Manuel Namuncurá have separate records for the confederation centered at Salinas Grandes. The published letters describe each leader’s diplomacy and the territories under discussion. Mariano Rosas’s Ranquel authority in the Pampas is recorded in a separate scope. The reviewed sources leave the exact bounds of these jurisdictions open. [Letters of Calfucurá and Namuncurá](https://continuemosestudiando.abc.gob.ar/contenido/aportes-para-conocer-mas-sobre-calfucura/) · [Review of the edited correspondence](https://www.scielo.org.ar/scielo.php?script=sci_arttext&pid=S1852-14792016000100012) · [Ranquel chronology](https://www.worldstatesmen.org/Argentina.html)
- The national entries cover the succession from Mitre to Milei. They include the military juntas’ direct exercise of executive functions in 1955, 1966 and 1976, selected acting offices, and election and succession routes where verified. Juan Domingo Perón, Carlos Menem and Cristina Fernández de Kirchner have separate records for consecutive mandates. For the 2001–2002 handover, the data distinguishes legislative selection of Adolfo Rodríguez Saá and Eduardo Duhalde from the interim exercise of authority by Ramón Puerta and Eduardo Camaño. The Casa Rosada dates Duhalde’s assumption to 2 January 2002. The specialist chronology uses 1 January. [Military-period chronology](https://www.archontology.org/nations/argentina/00_1943_1983_state.php) · [Chronology since 1983](https://www.archontology.org/nations/argentina/00_1983_todate_state.php) · [Duhalde’s official biography](https://www.casarosada.gob.ar/nuestro-pais/presidentes/47086-eduardo-alberto-duhalde-2002-2003) · [Milei’s inauguration](https://www.casarosada.gob.ar/informacion/discursos/50258-palabras-del-presidente-de-la-nacion-javier-milei-en-el-acto-de-asuncion-presidencial)
- The Falkland Islands (Malvinas) records distinguish effective military authority during the 1982 war, the current UK-appointed governor, and Argentina’s continuing sovereignty claim. The claim date refers to its constitutional restatement in 1994. The date range for Mario Benjamín Menéndez concerns his exercise of authority on these islands. [War chronology](https://www.britannica.com/event/Falkland-Islands-War) · [UK appointment](https://www.gov.uk/government/news/change-of-governor-of-the-falkland-islands-colin-martin-reynolds) · [Argentine Constitution](https://www.argentina.gob.ar/normativa/nacional/ley-24430-804/texto) · [Argentine foreign ministry](https://cancilleria.gob.ar/es/politica-exterior/cuestion-malvinas)

## Research gaps

Coverage remains partial. The 1526–1535 interval has no direct tenure in this batch. The Inca road network provides a geographic research lead for the northwest. Other open areas include early and concurrent Indigenous governance, the government at Montevideo during the independence wars, provincial and territorial executives, later junta institutions, party and coalition transitions, and the election returns. The CSV preserves party and coalition names where the reviewed biographies report them. [Qhapaq Ñan](https://whc.unesco.org/en/list/1459/) · [Coverage register](../data/world-history/coverage_review.csv) · [Electoral records](https://www.electoral.gob.ar/nuevo/paginas/btn/elecc2023.php)

This query retrieves the recorded authorities in four distinct scopes during 1858.

```sql
SELECT DISTINCT territory, authority_holder, role_label, source_url
FROM authority_with_source
WHERE territory_id IN ('hist-ar-confederacion-argentina-1852',
                       'hist-ar-estado-de-buenos-aires',
                       'hist-ar-salinas-grandes-confederation',
                       'hist-ar-ranquel-pampas')
  AND start_min_year <= 1858 AND end_max_year >= 1858
ORDER BY territory, authority_holder, source_url;
```
