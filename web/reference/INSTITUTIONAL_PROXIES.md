# Liberty–authority estimates from dated institutional evidence

The Lexical Index of Electoral Democracy (LIED) v6.9 covers independent polities and many semisovereign and overseas dependencies through 2025. Its observations describe 31 December. The atlas's fallback uses LIED's recorded electoral arrangements and whether expression, assembly, and association were protected. These characteristics have an empirical association with the V-Dem liberal component index. Legal equality, independent adjudication, and limits on an executive can vary within the same LIED category. [LIED data and codebook](https://doi.org/10.7910/DVN/WPKNIT) · [Published method](https://doi.org/10.1177/0010414015581050) · [V-Dem Country-Year v16](https://www.v-dem.net/data/the-v-dem-dataset/)

The estimate uses the median of institutional series medians for overlapping V-Dem observations on the atlas's −1 to +1 axis. A single series carries equal weight in a comparison group. Match the available observations by the political liberties flag, electoral index, sovereignty flag and period. Broaden the comparison in this order when fewer than five independent institutional series support the estimate.

1. Period, electoral index, political liberties and sovereignty
2. Period, electoral index and political liberties
3. Electoral index, political liberties and sovereignty
4. Electoral index and political liberties
5. Political liberties

The periods are 1800–1918, 1919–1945, 1946–1989, and 1990–2025. They distinguish broad historical contexts of electoral institutions. Governance titles, types of succession and parties play no role in the calculation. The relationships in the atlas's authority records can supply context for each polity and year. [Historical development of democracy measurement](https://doi.org/10.1177/0022343318823866)

Holdout validation excludes the full institutional series, including aliases with the same V-Dem ID. Across 25,276 comparable country-years in 198 institutional series, mean absolute error was **0.250** and the 90th percentile absolute error was **0.506** on the two-unit axis. The wide range reflects sparse evidence about the full institutional dimension. The reported band extends from the estimate by the 90th percentile absolute error for comparable held-out cases where at least 30 exist, or the overall held-out error otherwise. Bands have a minimum half-width of 0.25 before clipping to the axis. Confidence is an opacity weight derived from that width and capped at 0.55. A displayed confidence of 0.44 is a rendering weight for an estimate.

## Geographic and institutional scope

- Prefer an unambiguous date-specific V-Dem ID match in the existing crosswalk. The two sources explicitly use the V-Dem country ID. LIED supplements COW identifiers with its own codes, so the extract retains COW as a source locator.
- An explicit modern reference uses the inventory spelling or a small named geographic crosswalk. The original source name and colonial or sovereign status accompany it. A reference area can include many concurrent or local authorities.
- Unmatched predecessor or contested polities retain a separate LIED key. Colliding assignments for a map key and date are excluded. Existing directly matched V-Dem values have priority. If LIED supplies an unambiguous missing geographic link to an actual V-Dem observation, that record preserves the published value and limits with method `vdem-recovered`. Other rows are `lied-proxy` and include the institutional indicators that supported them.
- In 1841 the extract adds 34 available polity-years. For Morocco and Qajar Iran the estimate is **+0.490**, with a band from **+0.038 to +0.942**. Their matched electoral and political liberties indicators give the same comparison group. Historical differences remain in source chronology and territorial scope. For Morocco, Wikipedia provides a route into accounts of ʿAbd al-Raḥmān's reign, and Britannica describes the Sultan's power and regional pressures. For Qajar Iran, the governing roster and Iranica keep the mid-century monarchy and later constitutional developments distinct. [Morocco governing history](../../docs/morocco-history.md) · [Morocco discovery](https://en.wikipedia.org/wiki/Abd_al-Rahman_of_Morocco) · [Britannica history](https://www.britannica.com/place/Morocco/Decline-of-traditional-government-1830-1912) · [Iran governing history](../../docs/iran-history.md) · [Iranica on the 1906 constitutional settlement](https://www.iranicaonline.org/articles/constitutional-revolution-iii/)

## Extract and reproduction

`compass-institutional-proxies.json.gz` contains 6,965 estimated and 62 recovered published polity-years. Its `years` index is keyed by year and then scoped unit. Each item preserves `value`, `low`, `high`, `confidence`, `method`, `polity`, the modern `reference` where identified, source IDs, coding fields and calibration support. Direct recovered records use null proxy confidence. The `source` and `validation` objects carry version, licence, input hash and validation details.

Install `openpyxl` in a regeneration environment and run `python3 scripts/prepare_institutional_proxies.py`. The command downloads the pinned XLSX file with a checksum check. Use `--lied /path/to/LIED_6.9.xlsx` for a local copy. The atlas reads the checked-in gzip offline.

LIED is CC0 1.0. Calibration and recovered V-Dem data are attributable to V-Dem v16 and redistributed under CC BY-SA 4.0. [LIED release](https://doi.org/10.7910/DVN/WPKNIT) · [V-Dem data terms](https://www.v-dem.net/data/the-v-dem-dataset/) · [Creative Commons Attribution-ShareAlike 4.0](https://creativecommons.org/licenses/by-sa/4.0/)
