# Japan governing history

Japan is **61st** in the [surface-area queue](world-history.md#research-order). The initial review covers **1526 through 2026**. It adds 704 sourced records of officeholding, effective authority and related claims, including 703 within the current window. The review extends the existing Japanese imperial and shogunal records and adds 25 linked jurisdictions. Imperial, shogunal, and domain offices could operate concurrently. [Shared tables](../data/world-history/) · [Coverage register](../data/world-history/coverage_review.csv)

| Period or jurisdiction | Evidence in the database | Research still open |
| --- | --- | --- |
| Imperial court and late Muromachi | Imperial succession from the reign crossing 1526, later kampaku, Hirohito’s regency, and the final Ashikaga shoguns. | Compare Japanese reign and enthronement calendars, verify the early Ashikaga dates with specialist sources, and complete earlier regencies and court offices. |
| Sengoku, Azuchi–Momoyama and Tokugawa | Oda and Toyotomi effective authority, concurrent court appointment, the Council of Five Elders, Tokugawa shoguns, regents and senior councillors, and nine daimyo domains and selected successor offices. | Extend other regional and rival authorities, local offices, tributary relations and dated boundaries. |
| Meiji through postwar constitutional Japan | The early Meiji executive, national premiership from the first cabinet in 1885, imperial-era and postwar constitutional changes, and Allied and Commonwealth occupation authorities. | Verify cabinet-by-cabinet and interim executive dates, military jurisdictions, the imperial dependencies, and earlier parliamentary elections. |
| Ryukyu and Okinawa | Second Shō dynasty monarchs, regents and councillors, Satsuma’s authority, the later Ryukyu Domain, U.S. and local administrations, and Okinawa governors. | Compare succession dates and tables, extend island-level offices and geographic changes, and verify 2026 election and inauguration records with the prefectural commission. |
| Hokkaido, Tokyo and local authority | Matsumae, the Ezo provisional administration, selected Indigenous leadership in Hidaka, and Hokkaido and Tokyo governors from 1947. | Expand Ainu histories through community-based sources and identify more Indigenous, prefectural and municipal authorities and boundaries. |
| 2026 election and cabinet | Definitive national returns, all 289 elected district candidates, party returns in all 11 proportional blocs, both ballot counts for all 47 prefectures, and published seat totals and Diet designations. | Add named proportional representatives and losing district candidates, earlier and subnational election returns, full ministerial appointments, and policy and party records. |

Emperor Go-Yōzei and Shogun Tokugawa Ieyasu held separate offices in 1604. Ieyasu formally relinquished the shogunate in 1605 and retained political authority while Hidetada served as shogun. Toyotomi Hideyoshi exercised military authority and held court appointments. The database separately records his land survey and disarmament policy. The 1889 charter vested sovereignty in the emperor. The postwar Constitution places sovereign power with the people and designates the emperor as symbol of the State. The Imperial Household Agency dates Naruhito’s accession to 1 May 2019. Archontology lists the transition on 30 April. [Imperial chronology](https://www.archontology.org/nations/japan/00_1392_td_s.php) · [Ieyasu](https://www.britannica.com/biography/Tokugawa-Ieyasu/Mastery-of-Japan) · [Hideyoshi](https://www.britannica.com/biography/Toyotomi-Hideyoshi) · [Imperial constitution](https://www.ndl.go.jp/constitution/e/etc/c02.html) · [Postwar Constitution](https://www.ndl.go.jp/constitution/e/etc/c01.html) · [Imperial Household Agency](https://www.kunaicho.go.jp/en/learn/about/history/history01.html)

Satsuma asserted authority over Ryukyu after 1609 while the Shuri court and its relations with China continued. The central government appointed the last king, Shō Tai, as head of the new domain in 1872 and reorganized it as Okinawa Prefecture in 1879. The 1830s records separate Shō Iku’s regency from his royal tenure and cite sources that use different succession dates. The later Ryukyu civilian offices operated under U.S. administration, which continued for Okinawa after the mainland Allied occupation ended in 1952. In Hokkaido, Shakushain’s allied leadership in 1669 and Onibishi’s local chiefship have separate records linked to the Matsumae domain. [Naha City Museum of History](https://www.rekishi-archive.city.naha.okinawa.jp/en/history) · [Japan and Ryukyu chronology](https://www.worldstatesmen.org/Japan.htm) · [U.S. occupation](https://history.state.gov/milestones/1945-1952/japan-reconstruction) · [Hidaka leadership](https://www.jstage.jst.go.jp/article/tgkt/1/0/1_KJ00004265913/_pdf/-char/en)

In the **8 February 2026** House of Representatives election, the LDP won **315 of 465 seats**, including 248 single-member district seats and 67 proportional seats. Its coalition partner, the Japan Innovation Party, won 36 seats. The final Ministry report counts **57,259,957** valid proportional votes, eight more than the expedited report. The reported single-member district party totals use fractional allocation of ambiguous ballots, and the database preserves the printed precision. The IPU seat allocations were checked against the 289 named district winners. [Definitive results](https://www.soumu.go.jp/senkyo/senkyo_s/data/shugiin51/index.html) · [Full definitive report](https://www.soumu.go.jp/main_content/001061492.pdf) · [Expedited report](https://www.soumu.go.jp/main_content/001055230.pdf) · [IPU results](https://data.ipu.org/parliament/JP/JP-LC01/election/JP-LC01-E20260208/)

On 18 February the House of Representatives designated Sanae Takaichi with 354 of 464 ballots. The House of Councillors designated her after a runoff. The February designation and the September cabinet reshuffle have separate evidence. A sourced policy entry records Takaichi’s proposal for a temporary food consumption tax exemption. The wider economic and social policy record for governments and parties remains sparse. [House of Representatives](https://kokkai.ndl.go.jp/txt/122105254X00120260218) · [House of Councillors](https://www.sangiin.go.jp/eng/featurednews/2026/260218en.htm) · [Cabinet reshuffle](https://english.cctv.com/2026/09/18/ARTI1nCPSbKlgNdHELgvfknP260918.shtml) · [Policy briefing](https://www.europarl.europa.eu/RegData/etudes/BRIE/2026/782667/EPRS_BRI(2026)782667_EN.pdf)

The [Japan political compass review](japan-compass-review.md) connects governing history with all 16 atlas features across 1800–2026. It documents source scope, the occupation-era electoral evidence and the recent economic programme decisions.

## Query imperial and shogunal authority in 1604

```sql
SELECT DISTINCT authority_holder, role_label, start_display, end_display
FROM authority_with_source
WHERE territory_id = 'hist-japan'
  AND role_type IN ('emperor', 'shogun')
  AND start_max_year <= 1604
  AND end_min_year >= 1604
ORDER BY role_label;
```

## Query the 2026 district winners in Okinawa

```sql
SELECT p.actor_label, p.summary, s.url, p.locator
FROM policy_observation AS p
JOIN source AS s ON s.id = p.source_id
WHERE p.id LIKE 'jp-hor-2026-district-winner-%'
  AND p.summary LIKE 'Elected in district 沖縄県%'
ORDER BY p.id;
```
