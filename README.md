# Glolitics

Glolitics is building a source-traceable database of who governed each documented territory and how. The current research pass prioritizes covering more territories **from 1526 onward**, working through countries from largest to smallest by surface area. Earlier records remain available as supplemental history.

The database covers modern countries, historical polities, subnational jurisdictions, and individual and collective authorities. It should let a reader answer three questions for a country, territory, or region and a given date.

- **What happened at the polls?** Find the election date and year, what was contested, who competed, the parties or coalitions associated with the entries, and the complete published results at the selected reporting level.
- **Who governed, and for how long?** Find political actors, monarchs, regents, councils, elected officeholders, and other authorities. Record the lands and institutions they governed, how they came to power, and where their authority overlapped or was disputed.
- **What policies did those actors pursue?** Find dated positions by economic and social issue, along with the source and the type of evidence. A campaign platform, a legislative vote, and an enacted policy remain separately queryable.

Every published fact must lead back to its evidence. The database will preserve source wording, original ballot labels, changes in party and coalition names, and uncertainty when sources are incomplete or disagree.

## Published coverage

<!-- coverage-summary:start -->
**134 of 195 countries** and **9 of 53 other modern areas** have direct governing records in the current window. **0 countries** have been reviewed through their documented source limits.

| Metric | From 1526 onward | All published history |
| --- | ---: | ---: |
| Dated record bounds | 1526 CE to 2026 CE | 1479 BCE to 2026 CE |
| Authority tenures and claims | 42,477 | 43,032 |
| Scopes with governing tenures | 3,461 | 3,525 |
| Distinct authority holders | 32,857 | 33,383 |
| Distinct collective governing bodies | 1,033 | 1,071 |
| Ongoing governing tenures | 1,342 | 1,342 |
| Claims to authority | 697 | 702 |
| Cited source versions | 4,019 | 4,103 |
| Average governing tenure | 3.9 years (21,805 tenures) | 3.9 years (21,856 tenures) |
| Average collective governing tenure | 6.3 years (626 tenures) | 6.3 years (626 tenures) |

| Region | Countries with direct governing records | Countries in the inventory | Dated records in the current window |
| --- | ---: | ---: | ---: |
| Africa | 41 | 54 | 1526 CE to 2026 CE |
| Americas | 22 | 35 | 1526 CE to 2026 CE |
| Asia | 36 | 48 | 1526 CE to 2026 CE |
| Europe | 31 | 44 | 1526 CE to 2026 CE |
| Oceania | 4 | 14 | 1788 CE to 2025 CE |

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
