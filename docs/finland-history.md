# Finland governing history

Finland is **64th** in the surface-area research queue. This initial review covers **1526 onward**. The first Vyborg office in the batch retains its accession in 1525 because it crosses the cutoff. The earlier Swedish-period records remain on the existing Finland-under-Sweden scope. This batch adds separate regional and wartime jurisdictions and tracks changes in the relationship between Finnish territory and Swedish, Russian and Soviet authority. [Shared tables](../data/world-history/) · [Coverage register](../data/world-history/coverage_review.csv) · [Swedish-language discovery chronology](https://sv.wikipedia.org/wiki/Finlands_historia) · [Wikidata](https://www.wikidata.org/wiki/Q33)

| Jurisdiction or period | Evidence in the database | Research still open |
| --- | --- | --- |
| Swedish rule and wartime occupation | The previously recorded Crown and provincial administrations, additional Crown officials at Turku and Vyborg, military commanders and Russian wartime administrations in the eighteenth century and Finnish War. | Verify castle officials' jurisdiction, local court records, the boundaries of each occupation, and the full local and provincial rosters. |
| Grand Duchy and 1917 | Imperial grand princes, governors-general, the Senate’s Economy Department and Saint Petersburg offices. The 1917 records distinguish the end of the Grand Prince’s reign, the Russian Provisional Government and the Finnish Diet's steps toward sovereign authority and independence. | Add Diet and provincial officeholders, verify incomplete or acting appointments, and extend local policy and autonomy records with original sources. |
| Civil war and constitutional transition | Senate government, the People’s Delegation and Central Workers’ Council in parts of southern Finland, Svinhufvud’s exercise of supreme authority, Mannerheim’s regency, and the election and refusal of the prospective king. | Extend municipal and military authorities on both sides, the geographic evolution of control, and the short-lived legislative arrangements. |
| Independent republic | The presidents, selected acting presidencies, all 77 executive government periods from November 1917, selected party compositions, and the certified 2023 and 2024 elections. | Add full cabinet memberships and historical electoral returns, check interim assignments and code additional appointment routes, and compare economic and social policies across governments. |
| Åland, the Sámi Parliament and changing eastern borders | Swedish and Russian local offices in Åland, its autonomous legislature and executive, Finnish state governors, and current Sámi representative institutions and officers. Vyborg, Petsamo, the Hanko and Porkkala leases, and the rival government at Terijoki have separate historical scopes. The 2023 Åland election includes the party-list results. | Extend earlier Åland elections and speakers, earlier Sámi and Skolt governance, cross-border local administration, and the wartime changes in Karelia. |

The Grand Duchy chronology uses Gregorian date equivalents and provides the paired Julian dates in the source locators where applicable. Russia asserted annexation during the Finnish War, incorporated the grand-princely title in January 1809, and received the provinces under the Treaty of Fredrikshamn effective on exchange of ratifications in October. In 1917 the Diet exercised sovereign authority de facto on 9 November and assumed it de jure on 15 November. It approved the independence declaration on 6 December. [Grand Princes](https://www.archontology.org/nations/finland/00_1809_1917_s.php) · [Treaty and transition chronology](https://www.archontology.org/nations/finland/01_polity.php)

The civil-war records place the People’s Delegation in southern Finland alongside the Senate government, which operated from Vaasa during part of the war. The Delegation and its Central Workers’ Council left Finnish territory in April 1918. The Diet elected Friedrich Karl of Hesse in October. His refusal meant he never assumed the crown. The sources distinguish Svinhufvud’s delegated supreme authority from Mannerheim’s later regency. The Soviet-backed 1939–1940 government at Terijoki is documented separately as a claim to national authority during the Winter War. [People’s Delegation](https://www.archontology.org/nations/finland/00_1918_1.php) · [Central Workers’ Council](https://www.archontology.org/nations/finland/00_1918_2.php) · [Senate and Council of State](https://www.archontology.org/nations/finland/00_1917_18_s.php) · [Regency](https://www.archontology.org/nations/finland/00_1918_19_s.php)

The 2023 parliamentary records cover **13 electoral districts and the national total**, with each published party, local list and residual group, the advance and election-day votes, ballot totals and **200 elected members**. The national tables recorded **3,095,604 valid votes** and **14,434 rejected ballots**. The Ministry’s **2024 presidential results** cover both rounds for the same districts and the national total, including all **nine first-round candidates**, the two runoff candidates and ballot totals. Alexander Stubb won the runoff with **1,575,444 votes (51.6%)** and took office on **1 March 2024**. [2023 results](https://tulospalvelu.vaalit.fi/EKV-2023/en/lasktila.html) · [2023 elected members](https://tulospalvelu.vaalit.fi/EKV-2023/en/kokomaaval.html) · [2024 first round](https://tulospalvelu.vaalit.fi/TPV-2024_1/en/lasktila.html) · [2024 runoff](https://tulospalvelu.vaalit.fi/TPV-2024_2/en/lasktila.html) · [President’s biography](https://www.presidentti.fi/en/curriculum-vitae/cai-goran-alexander-stubb/)

Åland’s autonomous legislature and executive operate alongside the Finnish state governor. The regional 2023 election returned 30 legislators from 14,044 valid votes. The database preserves each list’s advance and election-day votes and seat totals. The Sámi Parliament and its predecessor are documented as distinct institutions for cultural self-government and representation. [Åland Parliament](https://www.lagtinget.ax/alands-lagting-parliament-aland) · [Åland election report](https://www.asub.ax/sv/statistik/lagtings-och-kommunalvalet-2023) · [Sámi Parliament](https://samediggi.fi/en/the-sami-parliament/)

The [Finland political compass review](finland-compass-review.md) checks all 16 atlas features from 1800 through 2026. It documents the Grand Duchy’s electoral transition, wartime cabinet-source conflicts and recent programme assessments.

## Query the Civil War governments

```sql
SELECT DISTINCT territory, authority_holder, role_label, start_display, end_display
FROM authority_with_source
WHERE tenure_id IN (
  'fi-cabinet-1-svinhufvud', 'fi-civil-war-delegation',
  'fi-civil-war-workers-council', 'fi-civil-war-chair-kullervo-akilles-manner'
)
ORDER BY start_min_year, start_display, authority_holder;
```

## Query the nationwide 2024 runoff

```sql
SELECT o.actor_label, o.summary, s.url, o.locator
FROM policy_observation o
JOIN source s ON s.id = o.source_id
WHERE o.id LIKE 'fi-president-2024-round-2-national-%'
ORDER BY o.actor_label;
```
