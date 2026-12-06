# Atlas data sources

The public site combines separate geographic, authority, and scoring layers. Geographic reference links support navigation across periods. They do not establish which government controlled a polygon.

| Extract | Pinned input | Terms and changes |
| --- | --- | --- |
| `cshapes.json.gz` | [CShapes 2.0, Gleditsch–Ward edition](https://icr.ethz.ch/data/cshapes/) · [Direct archive](https://icr.ethz.ch/data/cshapes/CShapes-2.0.zip) | [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/). Simplified geometry, selected source attributes, coordinate rounding and validity repair. The site draws the shape active on 1 January. Derived CShapes geometry in the noncommercial prototype remains under CC BY-NC-SA 4.0. |
| `land.json.gz` and `reference.json.gz` | [Natural Earth 1:110m, v5.1.2](https://github.com/nvkelso/natural-earth-vector/tree/v5.1.2/geojson) | [Public domain](https://www.naturalearthdata.com/about/terms-of-use/). Selected fields. The 2020-and-later outlines are a reference layer and do not imply the dataset distinguishes boundary changes within that period. |
| `scores.json.gz` | [V-Dem Country-Year v16](https://www.v-dem.net/data/the-v-dem-dataset/) · [Pinned R package dataset](https://github.com/vdeminstitute/vdemdata/tree/f4dd26922e658442524dfd954bf14f7ebe622d5d/data) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Selected country-year series, trimmed to match supported map periods, rounded to three decimal places. Atlas labels map to `v2x_polyarchy`, `v2x_civlib`, and `v2x_jucon`. The prototype has no economic or composite ideology score. |
| `alignment.json.gz` | [ParlGov 2024](https://doi.org/10.7910/DVN/2VZ5ZC) | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/). [Coverage, crosswalk and category thresholds](ALIGNMENT.md) |
| `historical-extents.json` | [Chronas annual provinces](https://github.com/Chronasorg/chronas-api/blob/master/DATA-LICENSE.md) and reviewed sources | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Selected and dissolved provinces with feature-specific citations. [Historical geography and reproducibility](HISTORICAL_EXTENTS.md) |
| `compass-leaders.json.gz` | [Global Leader Ideology replication](https://doi.org/10.7910/DVN/RTLDXF) | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/). Year-end leadership records with categorized economic positions. |
| `compass-institutions.json.gz` | [V-Dem Country-Year v16](https://www.v-dem.net/data/the-v-dem-dataset/) | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Liberal component, transformed with source uncertainty. |
| `compass-parties.json.gz` | [V-Party v2 in the vdemdata distribution](https://github.com/vdeminstitute/vdemdata/tree/f4dd26922e658442524dfd954bf14f7ebe622d5d) | [GPL-3 package terms](https://www.gnu.org/licenses/gpl-3.0.en.html). Selected election-time positions. |
| `compass-crosswalk.json.gz` | [Countrycode dated identifier panel](https://cran.r-project.org/package=countrycode) | [GPL-3](https://www.gnu.org/licenses/gpl-3.0.en.html). Factual code correspondences and dates extracted from the pinned panel. |

CShapes citation. Schvitz, Guy, Luc Girardin, Seraina Rüegger, Lars-Erik Cederman, Nils B. Weidmann and Kristian Skrede Gleditsch. 2022. “Mapping the International System, 1886–2017. The CShapes 2.0 Dataset.” *Journal of Conflict Resolution* 66(1), 144–161. [Article](https://doi.org/10.1177/00220027211013563)

V-Dem citation. Coppedge, Michael, et al. 2026. “V-Dem Country-Year Dataset v16.” Varieties of Democracy Project. [Dataset and codebook](https://www.v-dem.net/data/the-v-dem-dataset/)

The web build uses the validated Glolitics SQLite build and exports records by present-day territory group. Each group includes direct authority records and historical scopes explicitly linked by a modern geographic reference. These records retain dated evidence and link to the original source locator. Early dates can have authority evidence without mapped boundaries or governance scores. Unknown ends stop at the documented start or attestations. Co-rulers, disputed scopes and consecutive officeholders in one year may all be shown.

Rebuild the four extracts with `python3 scripts/prepare_atlas_sources.py` from the repository root in an environment with GDAL (`ogr2ogr`), pandas and pyreadr. The script checks source hashes before processing. The regular site build uses the checked-in extracts and needs only Python's standard library for data generation. See [the run instructions](../README.md).
