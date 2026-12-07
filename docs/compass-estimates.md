# Political compass estimates from 1800

The atlas publishes both coordinates for every inventory area and every year from 1800 onward. Observations from the previous release retain their values and attribution. Estimated coordinates carry separate evidence metadata and an evidence-strength weight. Fainter colors indicate weaker evidence. A hatch marks reference priors and other very weak estimates. An approximate reading is displayed with **≈**. [Political compass rubric](political-compass.md)

## Reading the map

The year slider starts at 1800 on the compass layers. Optional historical and indicator layers keep their earlier time window. Present-day Natural Earth map units supply the geographic reference for all 248 inventory areas, including small areas with locator points. Dated polygons take precedence where a supported historical identity and date join exists. CShapes-Europe contributes 22 dated extents in 1841 and regional coverage from 1816 to 1885. CShapes 2.0 provides the wider historical coverage from 1886 to 2019. Dashed outlines represent geographic references. A score shown on a modern outline is a reading for that map area and year, with the historical source scope shown separately. Separate map units such as Taiwan and Somaliland retain their own reference keys. Non-sovereign and uninhabited references do not imply a national government. [Reference geography](../web/reference/COMPASS_GEOGRAPHIC_REFERENCE.md)

## Estimation order

| Evidence | Rule and scope | Display weight |
| --- | --- | --- |
| Source coordinate | Preserve reviewed government programmes and the published leadership, party, or institutional method from the atlas. Recover a published V-Dem observation where its unit join is established. | 1.00 |
| Documented proxy | Use a reviewed, dated economic signal or a calibrated institutional proxy where the underlying historical source supports the unit. These observations can cover a narrow policy domain. | The published proxy weight, capped at 0.65 |
| Reviewed compass extrapolation | Carry an earlier observed coordinate at most four years when a territory feature review cites evidence of continuity in the same scope and dimension. | 0.34 |
| Interpolation | Interpolate between two observations or documented proxies in the same unit's series and method, at most 16 years apart. A government transition can occur between comparable source points. Enacted programme readings supply forward estimates only. | 0.39 |
| Same-tenure extrapolation | Carry a nearby observation or documented proxy up to four years when the same unique senior national tenure is documented at both year ends. A programme can support this estimate in subsequent years. | 0.34 |
| Regional reference prior | Take the median of the nearest observed or proxy value per unit, within 25 years. Require at least three eligible units in the same reference region. | 0.20 |
| World reference prior | Use the equivalent pooled median across available source units when the regional sample is insufficient. | 0.13 |
| Uninformed reference prior | Use zero as the numerical starting point when the era has no eligible sample. The evidence record gives the sample size as zero. | 0.10 |

A tenure identifies timing and scope. The model uses a separate economic or institutional observation to estimate a position. A regional value describes a reference prior for an area and year. It cannot establish the position of a particular ruler. Interpolation and priors use only source observations or documented proxies as inputs. They never use outputs of preceding imputations. Weights communicate evidence strength on the map. They are ordinal presentation weights and have no probability interpretation.

The reference priors use the nearest eligible observation from each source unit for the selected year. The audit preserves the observation or proxy identifiers, sample counts, dates, and geographic scope. They can draw on later records within their stated window. The selection rule estimates history retrospectively. In the ongoing calendar year it can also estimate dates beyond the available source horizon. The evidence detail shows the input dates and distinguishes the method from an observed value.

The economic reference pool uses the published GLI and ParlGov series plus documented proxies. It uses GLI when both published series cover the same area and year. A territory’s reviewed source preference or programme can change its local reading and nearby local estimates. The reference pool used for other territories stays independent of those choices. Withheld sources are excluded when a review establishes that their date or scope is incompatible.

The institutional proxy draws on LIED electoral, liberty, and sovereignty fields. When a review withholds one of those inputs, the atlas skips the proxy and nearby-year interpolation for that locality and year. It retains any independently observed V-Dem coordinate and preserves the original LIED value in the evidence panel. A reference estimate remains available when the selected scope lacks a suitable reading.

A territory review can limit an unresolved compass axis to a reference prior when dated evidence makes a local extrapolation unsuitable. The atlas also uses a reference prior for a withheld economic year if both neighboring observations have explicit reviews assigning them to different governing scopes. The affected year keeps its withheld observation in the evidence panel. The source and rationale for the review appear beside the estimate in both atlas views.

## Research sources and coverage audit

The economic extract uses scoped policy evidence, including historical trade measures and dated social-protection laws. A tariff change or a welfare law is specific evidence for one policy domain. The methodology assigns such records a weaker weight than a reviewed multi-domain government programme. The institutional extract uses LIED v6.9 observations of political liberties, electoral institutions, and related scope to calibrate a proxy to V-Dem. Its held-out mean absolute error is 0.250 on the −1 to +1 scale. Its 90th-percentile absolute error is 0.506. Reported ranges describe proxy uncertainty. [Economic evidence](compass-economic-proxy-evidence.md) · [Institutional evidence and validation](../web/reference/INSTITUTIONAL_PROXIES.md)

The public coverage JSON preserves the original 1526–present audit of source-coordinate gaps. Its `model` section covers 1800 onward and reports counts of source and estimated coordinates separately, by year, axis, and method. The globe also includes five separately keyed Natural Earth geography references. The public model-evidence JSON retains locators and contributing source unit-years. Regional and world priors remain a research backlog for replacing estimates with local policy and institutional evidence.

Regenerate the atlas offline from the pinned geographic and evidence extracts and the shared SQLite build with `npm run build` in `web/`. [Source releases and licenses](../web/reference/SOURCES.md)
