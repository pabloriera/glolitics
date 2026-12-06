# Political compass geographic reference

This separate layer locates compass estimates on **present-day reference areas** when dated polygons are unavailable. A fill associates an estimate with an inventory area used for browsing. The date of the estimate belongs to its evidence. The reference outlines describe the map edition's geography. This distinction matters especially in the years before 1886, when the atlas has no CShapes boundary series.

The extract includes polygons for **all 248 M49 inventory areas**. It uses Natural Earth 1:50m Admin 0 Map Units and adds 1:10m map units for Bouvet Island, Gibraltar, and the nine components of United States Minor Outlying Islands. Those nine components have their own inventory key. Jan Mayen is grouped with Svalbard under the UN statistical area. The other groupings compare Natural Earth's ISO codes and geographic unit code against the atlas inventory. Taiwan, Kosovo, Somaliland, Northern Cyprus, and Siachen Glacier retain their source names and geographic codes separately. The map can use these geographic units as reference areas while keeping sovereignty, jurisdiction, and historical source coverage separate. [Natural Earth release v5.1.2](https://github.com/nvkelso/natural-earth-vector/tree/v5.1.2/geojson) · [UN M49 statistical areas](https://unstats.un.org/unsd/methodology/m49/) · [US Interior insular area definitions](https://www.doi.gov/oia/islands/politicatypes)

The 85 optional locator points use Natural Earth label coordinates for small units and the higher-resolution supplements. They give a visible interaction target at global scale. Each point refers to a geographic unit. Its size carries no area or confidence meaning. [Natural Earth terms of use](https://www.naturalearthdata.com/about/terms-of-use/)

An early comparison used the 1841 Chronas data. Chronas supplies licensed province polygons and an annual ruler code for many units. It leaves some assignments empty and labels the year without a day. A historical compass join needs a reviewed identity between each Chronas ruler code and the specific government or institutional series. The reference layer gives a separate, complete geography for the current inventory during that research. [Chronas 1841](https://api.chronas.org/v1/areas/1841) · [Chronas data license](https://github.com/Chronasorg/chronas-api/blob/master/DATA-LICENSE.md)

## Extract and regeneration

`compass-geographic-reference.json.gz` contains a GeoJSON FeatureCollection and a `points` FeatureCollection. Each feature has the following fields.

| Field | Meaning |
| --- | --- |
| `id` | Internal atlas area ID in properties, such as `m49-076` |
| `code` | ISO alpha-3 or a Natural Earth geographic code |
| `m49` | UN statistical code where present in the atlas inventory |
| `label` | Natural Earth map unit label |
| `region` | Atlas inventory region or Natural Earth regional metadata |
| `reference` | Identifies the geographic reference layer |
| `sourceUnit`, `sourceScale` | Natural Earth geographic unit and resolution |

Run `python3 scripts/prepare_compass_geographic_reference.py` from the repository root. The importer downloads both Natural Earth files, checks SHA-256, preserves source coordinates and strips unused attributes. Pass `--cache PATH` to reuse verified source files. The normal atlas build can read the checked-in extract offline.
