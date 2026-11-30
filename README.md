# Glolitics

Glolitics is building a source-traceable database of who governed each documented territory and how. The current research pass prioritizes covering more territories **from 1526 onward**, working through countries from largest to smallest by surface area. Earlier records remain available as supplemental history.

The database covers modern countries, historical polities, and individual and collective authorities. It should let a reader answer three questions for a country, territory, or region and a given date.

- **What happened at the polls?** Find the election date and year, what was contested, who competed, the parties or coalitions associated with the entries, and the complete published results at the selected reporting level.
- **Who governed, and for how long?** Find political actors, monarchs, regents, councils, elected officeholders, and other authorities. Record the lands and institutions they governed, how they came to power, and where their authority overlapped or was disputed.
- **What policies did those actors pursue?** Find dated positions by economic and social issue, along with the source and the type of evidence. A campaign platform, a legislative vote, and an enacted policy remain separately queryable.

Every published fact must lead back to its evidence. The database will preserve source wording, original ballot labels, changes in party and coalition names, and uncertainty when sources are incomplete or disagree.

## Published coverage

<!-- coverage-summary:start -->
**14 of 195 countries** and **3 of 53 other modern areas** have direct governing records in the current window. **0 countries** have been reviewed through their documented source limits.

| Metric | From 1526 onward | All published history |
| --- | ---: | ---: |
| Dated record bounds | 1526 CE to 2026 CE | 1479 BCE to 2026 CE |
| Authority tenures and claims | 1,327 | 1,514 |
| Scopes with governing tenures | 114 | 140 |
| Distinct authority holders | 988 | 1,158 |
| Distinct collective governing bodies | 16 | 16 |
| Ongoing governing tenures | 35 | 35 |
| Claims to authority | 12 | 14 |
| Cited source versions | 469 | 512 |
| Average governing tenure | 4.4 years (1,071 tenures) | 4.8 years (1,120 tenures) |
| Average collective governing tenure | 0.4 years (12 tenures) | 0.4 years (12 tenures) |

| Region | Countries with direct governing records | Countries in the inventory | Dated records in the current window |
| --- | ---: | ---: | ---: |
| Africa | 1 | 54 | 1652 CE to 2018 CE |
| Americas | 4 | 35 | 1536 CE to 2026 CE |
| Asia | 4 | 48 | 1526 CE to 2026 CE |
| Europe | 2 | 44 | 1526 CE to 2025 CE |
| Oceania | 3 | 14 | 1788 CE to 2025 CE |

Date bounds are the earliest and latest dated tenure boundaries and can span gaps. Ongoing tenures have open ends. Direct coverage counts records assigned to the modern jurisdiction. Regional date bounds include linked historical polities. A governing body can have several tenures. The averages use completed governing tenures with two unambiguous day-level dates and retain the full elapsed duration of a tenure that crosses the cutoff.
<!-- coverage-summary:end -->

The data and citations are published as UTF-8 CSV files. Build the queryable SQLite database offline with `python3 scripts/build_world_history.py`. The [coverage register](data/world-history/coverage_review.csv) records periods reviewed, remaining gaps, and sources to check.

## Election pilot

The first dataset covers U.S. presidential elections from 1789 through 2024 and all 47 presidencies. It includes founding events from 1774, early elector-selection returns, historical vote counts, and a party platform catalog. The expansion plan describes parliamentary coalitions, non-electoral transitions, and additional jurisdictions.

- [Worldwide coverage goal, collection procedure, and database](docs/world-history.md)
- [Largest-first country research queue](docs/world-history.md#research-order) and [ranked area data](data/world-history/territory_priority.csv)
- [Build and query the U.S. presidential history database](docs/us-history.md)
- [Relational data model](docs/data-model.md)
- [U.S. pilot and worldwide collection plan](docs/collection-plan.md)
- [Controlled vocabulary](controlled-vocabulary.md) and [taxonomy](taxonomy.md)
- [Project instructions](AGENTS.md) and [progress](todo.md)
