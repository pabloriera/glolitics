# Glolitics

Glolitics is building a source-traceable database of who governed each documented territory and how. The current research pass prioritizes covering more territories **from 1526 onward**, working through countries from largest to smallest by surface area. Earlier records remain available as supplemental history.

The database covers modern countries, historical polities, subnational jurisdictions, and individual and collective authorities. It should let a reader answer three questions for a country, territory, or region and a given date.

- **What happened at the polls?** Find the election date and year, what was contested, who competed, the parties or coalitions associated with the entries, and the complete published results at the selected reporting level.
- **Who governed, and for how long?** Find political actors, monarchs, regents, councils, elected officeholders, and other authorities. Record the lands and institutions they governed, how they came to power, and where their authority overlapped or was disputed.
- **What policies did those actors pursue?** Find dated positions by economic and social issue, along with the source and the type of evidence. A campaign platform, a legislative vote, and an enacted policy remain separately queryable.

Every published fact must lead back to its evidence. The database will preserve source wording, original ballot labels, changes in party and coalition names, and uncertainty when sources are incomplete or disagree.

## Historical Governance Atlas

The political compass covers 1800–2026. Its two primary layers plot economic left–right and liberty–authority across 248 inventory areas. All 56,296 area-years have a value for both dimensions, using a source coordinate or an explicitly labeled estimate. The audit counts 11,110 source economic coordinates and 24,283 source authority coordinates. Regional and world priors supply 44,102 economic and 26,557 authority coordinates. Fainter colors and hatching show weaker evidence. A dashed outline identifies present-day reference geography. The evidence panel links the method and sources for each point and includes July WhoGov cabinet observations for 171 areas from 2021 to 2025. [Open the public atlas in 1841](https://pabloriera.github.io/glolitics/index.html?year=1841&layer=economic) · [Political compass rubric](docs/political-compass.md) · [Estimation method and audit](docs/compass-estimates.md) · [Argentina worked case](docs/argentina-compass.md)

The largest-first compass review starts with Russia. It documents when the atlas uses a global series, a local policy programme, or an estimate and identifies gaps in comparable evidence. [Russia compass and feature review](docs/russia-compass-review.md)

The country map and government network share a year slider, 16 features, color scales, and evidence from 1800 onward. Press Space to play or pause. Playback holds the current frame while the next year loads. The network places each available dated polity or administration at its capital, connects shared land borders, and publishes 16 numerical or explicitly missing features per node. The annual graph download includes provenance for the compass, civil liberties, institutional checks, forced labor, sovereignty, and elections. The 1841 graph contains 241 nodes and 257 land links, including 22 dated European polities. The 2026 reference graph contains 253 nodes and 326 links. [Open the public government network](https://pabloriera.github.io/glolitics/index.html?view=network&year=1841&feature=authority) · [Government network method and research](docs/government-network.md)

The territory feature review follows the surface-area queue from 1800 onward. The first 108 sovereign-country reviews span Russia through Portugal and represent 98.4% of sovereign countries’ present-day reference surface area. Germany includes separately scoped East German decisions for 1949–1989. Viet Nam includes separately scoped South Viet Nam decisions for 1954–1974. Italy includes separate decisions for Piedmont–Sardinia, Modena and Parma during their available dated extents. Somaliland has a separate supplemental review for 1800–2026. Taiwan has a separate supplemental review from 1949. The Falkland Islands (Malvinas) have a separate evidence-gap review. These reviews document selected series, competing readings, scoped estimates, and unresolved years. The register covers 403,856 feature-years, including 133,460 unresolved decisions. [Territory feature review procedure](docs/territory-feature-review.md) · [Published decisions and research queue](https://pabloriera.github.io/glolitics/data/feature-reviews.json)

The earlier alignment, institutional, and Territories & rulers layers are available under Optional layers and retain the atlas range from 1526. Historical territory snapshots include Napoleonic France and Nazi Germany. [Build and test the atlas](web/README.md) · [Data sources and licenses](web/reference/SOURCES.md)

The full documentation explains the imported datasets and territory research, lists the controlled vocabulary, and describes the evidence, controls, and downloads. [Open atlas documentation](https://pabloriera.github.io/glolitics/documentation.html)

The Brazil review traces the institutional series through the colonial, imperial and republican periods. The 2020–2022 Bolsonaro and 2024–2026 Lula economic coordinates use scoped federal programme evidence. [Brazil compass and institutional review](docs/brazil-compass-review.md)

The Türkiye review follows Ottoman and republican source scopes, corrects the scope of the 1930–1933 national female suffrage reading, and adds economic programme scores for 2020–2026. [Türkiye compass and institutional review](docs/turkiye-compass-review.md)

## Published coverage

The 2026 audit checks authority records through 6 December. All 195 sovereign countries have a direct authority record in 2026, and 165 have day-level December evidence. Of 53 other areas, 13 have direct records for 2026 and 6 have day-level December evidence. The 2026 compass frame distinguishes source-supported readings from estimates. Afghanistan, Algeria, Angola, Australia, Bangladesh, Belarus, Bolivia, Botswana, Brazil, Bulgaria, Burkina Faso, Cambodia, Cameroon, Canada, Chad, Chile, Colombia, Côte d’Ivoire, Cuba, Ecuador, Egypt, Eritrea, Ethiopia, Finland, France, Gabon, Germany, Ghana, Greece, Guatemala, Guinea, Guyana, Honduras, Hungary, Iceland, Indonesia, Iraq, Italy, Japan, Kazakhstan, Kenya, Laos, Madagascar, Malawi, Malaysia, Mali, Mauritania, Mexico, Mongolia, Morocco, Mozambique, Namibia, Nepal, New Zealand, Nicaragua, Niger, Nigeria, North Korea, Norway, Oman, Papua New Guinea, Paraguay, Peru, Philippines, Poland, Portugal, Republic of the Congo, Romania, Russia, Saudi Arabia, Senegal, Somalia, South Africa, South Korea, Suriname, Sweden, Syria, Tajikistan, Tanzania, Thailand, Tunisia, Türkiye, Uganda, Ukraine, United Kingdom, Uruguay, Uzbekistan, Venezuela, Viet Nam, and Zimbabwe have reviewed economic programme coordinates in the 2026 frame. The liberty–authority readings remain estimates. [Open the 2026 atlas](https://pabloriera.github.io/glolitics/?year=2026) · [Read the December coverage audit and territory gaps](docs/december-2026-coverage.md) · [Download the per-area audit](https://pabloriera.github.io/glolitics/data/coverage-2026.json)

<!-- coverage-summary:start -->
**195 of 195 countries** and **13 of 53 other modern areas** have direct governing records in the current window. The coverage register records initial reviews for **195 countries** and **14 other modern areas**. **0 countries** have been reviewed through their documented source limits.

| Metric | From 1526 onward | All published history |
| --- | ---: | ---: |
| Dated record bounds | 1526 CE to 2026 CE | 1479 BCE to 2026 CE |
| Authority tenures and claims | 52,089 | 52,784 |
| Scopes with governing tenures | 4,248 | 4,351 |
| Distinct authority holders | 40,238 | 40,891 |
| Distinct collective governing bodies | 1,285 | 1,359 |
| Ongoing governing tenures | 2,439 | 2,439 |
| Claims to authority | 825 | 833 |
| Cited source versions | 4,919 | 5,029 |
| Average governing tenure | 3.7 years (25,879 tenures) | 3.8 years (25,930 tenures) |
| Average collective governing tenure | 6.0 years (735 tenures) | 6.0 years (735 tenures) |

| Region | Countries with direct governing records | Countries in the inventory | Dated records in the current window |
| --- | ---: | ---: | ---: |
| Africa | 54 | 54 | 1526 CE to 2026 CE |
| Americas | 35 | 35 | 1526 CE to 2026 CE |
| Asia | 48 | 48 | 1526 CE to 2026 CE |
| Europe | 44 | 44 | 1526 CE to 2026 CE |
| Oceania | 14 | 14 | 1535 CE to 2026 CE |

Date bounds are the earliest and latest dated tenure boundaries and can span gaps. Ongoing tenures have open ends. Direct coverage counts records assigned to the modern jurisdiction. Regional date bounds include linked historical polities. A governing body can have several tenures. The averages use completed governing tenures with two unambiguous day-level dates and retain the full elapsed duration of a tenure that crosses the cutoff.
<!-- coverage-summary:end -->

The [shared data folder](data/world-history/) holds the UTF-8 CSV tables, citations, and schema. Run `python3 scripts/build_world_history.py` to build `build/world-history.sqlite3` offline. The [coverage register](data/world-history/coverage_review.csv) records periods reviewed, remaining gaps, and sources to check.

The published election series contains U.S. presidential election results from 1789 through 2024. The United States authority records include all 47 presidencies, founding events from 1774, early elector-selection returns, and linked sources for party platforms.

- [Worldwide coverage goal, collection procedure, and database](docs/world-history.md)
- [Largest-first country research queue](docs/world-history.md#research-order) and [ranked area data](data/world-history/territory_priority.csv)
- [United States election and presidency queries](docs/us-history.md) and [political compass review](docs/us-compass-review.md)
- [Argentina authority history](docs/argentina-history.md) and [political compass review](docs/argentina-compass-review.md)
- [Relational data model](docs/data-model.md)
- [U.S. pilot and worldwide collection plan](docs/collection-plan.md)
- [Controlled vocabulary](controlled-vocabulary.md) and [taxonomy](taxonomy.md)
- [Project instructions](AGENTS.md) and [progress](todo.md)
