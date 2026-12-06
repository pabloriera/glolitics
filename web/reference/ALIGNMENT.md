# Government alignment data

The atlas assigns an annual category to the documented party of the head of government. It uses the cabinet in office at year-end or at the earlier source cutoff and the party's general left–right score from the stable ParlGov 2024 release. The scale runs from 0 to 10. The atlas displays scores below 4 as Left, scores from 4 to 6 as Center, and scores above 6 as Right. These thresholds are the atlas's display rules. The resulting color describes the party on that scale. Cabinet partners, enacted policy, and public opinion have separate evidence. [ParlGov 2024](https://doi.org/10.7910/DVN/2VZ5ZC) · [Codebook](https://dataverse.harvard.edu/api/access/datafile/10437085)

ParlGov averages scores from several expert surveys and uses the party-family mean when the expert position is missing. ParlGov assigns the same score throughout a party's history. The SQLite extract carries numeric values without the source's full precision markers, so the atlas does not label individual rows as direct or imputed. An unaffiliated or unscored head, a collective cabinet without a designated head, and years outside the source's coverage have no alignment color. The latest annual view uses 30 June 2023. [Stable release announcement](https://www.parlgov.org/2024/08/12/parlgov-2024-released/)

The cabinet view uses the source's start dates and ends the display interval before the next cabinet begins. The script clips the last interval to the source cutoff of July 1, 2023. It also clips documented interruptions in governing scope, including the end of Austria's Dollfuss cabinet, German surrender in 1945, and interruptions to territorial control during occupation in Belgium, Denmark, Luxembourg, the Netherlands, and Norway. Government-in-exile records remain evidence about that government, distinct from the territorial map layer. Czech and Slovak national views start at the dissolution of Czechoslovakia. [ParlGov codebook](https://dataverse.harvard.edu/api/access/datafile/10437085) · [World War II in Europe](https://encyclopedia.ushmm.org/content/en/article/world-war-ii-in-europe) · [German invasion of Western Europe](https://encyclopedia.ushmm.org/content/en/article/german-invasion-of-western-europe-may-1940)

The data covers 2,598 classified country-years across 36 countries from 1900 to 2023. The extract retains the observation date, cabinet ID, and party ID for checking a result against the pinned SQLite tables. The historical crosswalk recognizes the CShapes Gleditsch–Ward codes for the corresponding jurisdictions. It leaves separate dependencies and unrelated successor geometries without a propagated score. [CShapes 2.0](https://icr.ethz.ch/data/cshapes/) · [ParlGov stable SQLite](https://dataverse.harvard.edu/api/access/datafile/10437086)

| Annual view | Country | Cabinet | Governing party | Score | Category |
| --- | --- | --- | --- | --- | --- |
| 2023 | Australia | Albanese | Australian Labor Party | 3.8833 | Left |
| 2023 | France | Borne II | The Republic Onwards! / Renaissance | 6.0 | Center |
| 2023 | United Kingdom | Sunak | Conservatives | 7.4261 | Right |
| 1940 | Germany | Hitler | National Socialist German Workers' Party | 8.7 | Right |
| 1946 | Germany | — | — | — | Unavailable |

Döring, Holger and Philip Manow. 2024. *Parliaments and governments database (ParlGov). Information on parties, elections and cabinets in established democracies.* Harvard Dataverse, version 1.0, CC0 1.0. [Release and license](https://doi.org/10.7910/DVN/2VZ5ZC) · [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)

Regenerate the checked-in extract with `python3 scripts/prepare_atlas_alignment.py`. The script downloads the pinned stable SQLite database, verifies its SHA-256, and preserves stable output order. Run it with `--database /path/to/parlgov-stable.db` to reuse a local copy. The atlas build uses the resulting extract offline.
