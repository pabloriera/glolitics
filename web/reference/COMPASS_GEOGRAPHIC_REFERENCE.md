# Political compass geographic reference

This separate layer locates compass estimates on **present-day reference areas** when dated polygons are unavailable. A fill associates an estimate with an inventory area used for browsing. The date of the estimate belongs to its evidence. The reference outlines describe the map edition's geography. Worldwide CShapes boundaries begin in 1886, with a regional supplement before then.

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

## Dated European supplement

`compass-europe-geography.json.gz` contains 133 polygon intervals covering 29 reviewed polity codes and 1,459 polity-years between 1816 and 1885. The 1841 frame has 23 dated extents. CShapes-Europe focuses on Europe and includes parts of adjoining territories. Its Russian Empire extends to about 68° E and its Ottoman polygons capture European and Anatolian portions. The geographical reference remains necessary outside the mapped extents. [CShapes-Europe data and license](https://icr.ethz.ch/data/cshapes/) · [Direct GeoJSON](https://icr.ethz.ch/data/cshapes/CShapes-Europe.geojson)

Each shape has string `code`, `label` and `id` properties, plus numeric `from` and `to` for the common atlas date filter. Each retained publisher identifier has a reviewed Gleditsch–Ward equivalent and an unambiguous entry in the annual atlas crosswalk. The importer keeps source records classified as independent with the same entity and holder identifiers. It omits unverified identifier mappings and source polygons where the regional extent would give a misleading impression of a polity's core area, such as Egyptian-held Crete. The `id` is a browsing link to a modern inventory area when available. It carries no claim about the continuity of borders or institutions. The reviewed Piedmont–Sardinia extent uses original CShapes-Europe identifier 10023 and V-Dem unit 373 from 1816 through 1858. The annexations and border changes beginning in 1859 extend beyond that undated outline, so the source series remains separate from the polygon from 1859 onward. [Countrycode reference](https://cran.r-project.org/package=countrycode) · [Atlas compass source methodology](../../docs/political-compass.md)

CShapes-Europe publishes inclusive years. The importer uses 1 January and 31 December to encode each interval for the date filter, at year precision. Labels distinguish Prussia, the Prussian-led North German Confederation and the German Empire, and the Austrian Empire and Austria–Hungary. A shape and its evidence may have different scopes. For example, the Sweden–Norway polygon shows the union's mapped extent, while the V-Dem series from that crosswalk describes Sweden. [German political unification](https://www.britannica.com/place/Germany/The-age-of-Metternich-and-the-era-of-unification-1815-71) · [Austria–Hungary](https://www.britannica.com/place/Austria-Hungary)

Run `python3 scripts/prepare_compass_europe_geography.py --cache PATH` with GDAL `ogr2ogr` installed. It checks SHA-256, applies the year and polity filters, simplifies with a 0.045° tolerance, repairs geometry and rounds coordinates to four decimal places. The simplified extract retains CC BY-NC-SA 4.0. Cite Cederman, Lars-Erik, Luc Girardin, Carl Müller-Crepon, and Yannick Pengl. 2025. *Nationalism and the Transformation of the State: Border Change and Political Violence in the Modern World*. Cambridge University Press. [Publisher citation](https://icr.ethz.ch/publications/nastac/) · [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)
