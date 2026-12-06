# Glolitics

Glolitics is building a source-traceable database of who governed each documented territory and how. The current research pass prioritizes covering more territories **from 1526 onward**, working through countries from largest to smallest by surface area. Earlier records remain available as supplemental history.

The database covers modern countries, historical polities, subnational jurisdictions, and individual and collective authorities. It should let a reader answer three questions for a country, territory, or region and a given date.

- **What happened at the polls?** Find the election date and year, what was contested, who competed, the parties or coalitions associated with the entries, and the complete published results at the selected reporting level.
- **Who governed, and for how long?** Find political actors, monarchs, regents, councils, elected officeholders, and other authorities. Record the lands and institutions they governed, how they came to power, and where their authority overlapped or was disputed.
- **What policies did those actors pursue?** Find dated positions by economic and social issue, along with the source and the type of evidence. A campaign platform, a legislative vote, and an enacted policy remain separately queryable.

Every published fact must lead back to its evidence. The database will preserve source wording, original ballot labels, changes in party and coalition names, and uncertainty when sources are incomplete or disagree.

## Historical Governance Atlas

The full-screen atlas covers 1526–2026. The primary political compass layers plot economic left–right and liberty–authority. The atlas distinguishes reviewed government programmes, published leader or party positions, and country-year institutions. The 248-area inventory audit identifies 10,448 area-years with both coordinates, 14,427 with one coordinate, and 99,373 with neither. Sources and uncertainty are visible in the evidence panel, along with dated WhoGov cabinet observations for 171 areas from 2021 to 2025. [Open the public atlas](https://rawcdn.githack.com/pabloriera/glolitics/a777a5d70e1b1853c22714fc6093e1eef243e26d/index.html) · [Political compass method](docs/political-compass.md) · [Argentina worked case](docs/argentina-compass.md)

The earlier alignment, institutional, and Territories & rulers layers are available under Optional layers. Historical territory snapshots include Napoleonic France and Nazi Germany. [Build and test the atlas](web/README.md) · [Data sources and licenses](web/reference/SOURCES.md)

## Published coverage

<!-- coverage-summary:start -->
**172 of 195 countries** and **11 of 53 other modern areas** have direct governing records in the current window. The coverage register records initial reviews for **173 countries** and **12 other modern areas**. **0 countries** have been reviewed through their documented source limits.

| Metric | From 1526 onward | All published history |
| --- | ---: | ---: |
| Dated record bounds | 1526 CE to 2026 CE | 1479 BCE to 2026 CE |
| Authority tenures and claims | 52,032 | 52,727 |
| Scopes with governing tenures | 4,219 | 4,322 |
| Distinct authority holders | 40,196 | 40,849 |
| Distinct collective governing bodies | 1,285 | 1,359 |
| Ongoing governing tenures | 2,438 | 2,438 |
| Claims to authority | 824 | 832 |
| Cited source versions | 4,900 | 5,010 |
| Average governing tenure | 3.7 years (25,878 tenures) | 3.8 years (25,929 tenures) |
| Average collective governing tenure | 6.0 years (735 tenures) | 6.0 years (735 tenures) |

| Region | Countries with direct governing records | Countries in the inventory | Dated records in the current window |
| --- | ---: | ---: | ---: |
| Africa | 53 | 54 | 1526 CE to 2026 CE |
| Americas | 29 | 35 | 1526 CE to 2026 CE |
| Asia | 44 | 48 | 1526 CE to 2026 CE |
| Europe | 38 | 44 | 1526 CE to 2026 CE |
| Oceania | 8 | 14 | 1535 CE to 2026 CE |

Date bounds are the earliest and latest dated tenure boundaries and can span gaps. Ongoing tenures have open ends. Direct coverage counts records assigned to the modern jurisdiction. Regional date bounds include linked historical polities. A governing body can have several tenures. The averages use completed governing tenures with two unambiguous day-level dates and retain the full elapsed duration of a tenure that crosses the cutoff.
<!-- coverage-summary:end -->

The [shared data folder](data/world-history/) holds the UTF-8 CSV tables, citations, and schema. Run `python3 scripts/build_world_history.py` to build `build/world-history.sqlite3` offline. The [coverage register](data/world-history/coverage_review.csv) records periods reviewed, remaining gaps, and sources to check.

The published election series contains U.S. presidential election results from 1789 through 2024. The United States authority records include all 47 presidencies, founding events from 1774, early elector-selection returns, and linked sources for party platforms.

- [Worldwide coverage goal, collection procedure, and database](docs/world-history.md)
- [Largest-first country research queue](docs/world-history.md#research-order) and [ranked area data](data/world-history/territory_priority.csv)
- [United States election and presidency queries](docs/us-history.md)
- [Relational data model](docs/data-model.md)
- [U.S. pilot and worldwide collection plan](docs/collection-plan.md)
- [Controlled vocabulary](controlled-vocabulary.md) and [taxonomy](taxonomy.md)
- [Project instructions](AGENTS.md) and [progress](todo.md)
