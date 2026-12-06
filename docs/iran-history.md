# Iran governing history

Iran is seventeenth in the surface-area research queue. This initial review covers present-day Iran from 1526 onward. Tenures that cross the cutoff retain their original dates. Earlier empires, foreign administrations and regional governments have their own geographic scopes. [Research queue](world-history.md#research-order) · [Coverage register](../data/world-history/coverage_review.csv)

The feature review records political compass and institutional evidence from 1800 through 6 December 2026, following the governing jurisdictions described here. [Political compass and institutional review](iran-compass-review.md)

## Periods and evidence

- **Safavid rule and competing dynasties.** Tahmasp I took the throne in 1524 and governed alongside regents during his minority. The Hotak government at Isfahan has a separate record from the rival Safavid restoration. Nader’s regency for Abbas III precedes his own rule as shah. After his death, Afsharid authority fragmented, with a later state based in Khorasan. In Zand Iran the nominal Safavid shah Ismail III and the effective ruler Karim Khan held distinct roles. [Tahmasp I and his regents](https://www.iranicaonline.org/articles/tahmasp-i/) · [Hotak authority](https://www.iranicaonline.org/articles/afghanistan-x-political-history/) · [Afsharid succession](https://www.iranicaonline.org/articles/afsharids-dynasty/) · [Karim Khan](https://www.iranicaonline.org/articles/karim-khan-zand/)
- **Regional and foreign administration.** The register distinguishes the two sides of Gilan, the Russian occupation of the Caspian provinces, and the later Persian Soviet Republic at Rasht. Regional entries include Ardalan governors, khanates in the northwest, the Qawasim at Bandar Lengeh and the sheikhs of Mohammerah. Portuguese captains-major and the local kings of Hormuz have overlapping records. The Abu Musa and Tunb Island records distinguish Iranian administration and United Arab Emirates claims. [Gilan under the Safavids](https://www.iranicaonline.org/articles/gilan-v/) · [Russian occupation](https://www.iranicaonline.org/articles/gilan-vi/) · [Jangali movement](https://www.iranicaonline.org/articles/jangali-movement/) · [Ardalan history in Persian](https://ensani.ir/file/download/article/20100925203950-309.pdf) · [Hormuz](https://www.iranicaonline.org/articles/hormuz-ii/) · [Khazal Khan](https://www.iranicaonline.org/articles/kazal-khan/) · [Gulf disputes](https://www.worldstatesmen.org/United_Arab_Emirates.html)
- **Qajars, constitutional government and the Pahlavis.** The records include Qajar claimants in Tehran and Shiraz, the constitutional cabinet roster, and the provisional government before Reza became shah in 1925. The Fundamental Law of 1906, its 1907 supplement and the 1951 law implementing oil nationalization link to the offices of the monarchs who signed or assented to them. Geographic links record Qajar rule and territorial changes in the Caucasus. Separate entries cover the Soviet and British occupation zones, the autonomous government in Tabriz and the Kurdish republic at Mahabad. [Constitutional Revolution](https://www.iranicaonline.org/articles/constitutional-revolution-iii/) · [Qajar ruler chronology](https://www.archontology.org/nations/iran/00_1796_1925.php) · [Treaty of Golestan](https://www.iranicaonline.org/articles/golestan-treaty/) · [Oil legislation](https://www.iranicaonline.org/articles/oil-agreements-in-iran/) · [Wartime occupation](https://countrystudies.us/iran/16.htm) · [Tabriz and Mahabad](https://www.iranicaonline.org/articles/azerbaijan-v/)
- **The 1979 transition and the Islamic Republic.** The revolutionary provisional government overlapped the monarchy’s last cabinet in February 1979. The republic’s records include the Supreme Leader, elected presidents, prime ministers, and the collective and acting authorities that filled vacancies. Presidential start dates follow the leader’s endorsement in the cited chronology. Mohammad Mokhber’s acting presidency in 2024 follows the succession provisions in Article 131. [1979 provisional government](https://countrystudies.us/iran/23.htm) · [Presidential officeholder chronology](https://www.archontology.org/nations/iran/00_1979_td_pr.php) · [Constitution](https://www.constituteproject.org/constitution/Iran_1989)
- **Leadership succession in 2026.** After Ali Khamenei’s death on 28 February, the Interim Leadership Council exercised the Leader’s functions under Article 111. The Assembly of Experts selected Mojtaba Khamenei on 8 March. Masoud Pezeshkian remained president and served separately as a member of the interim council. Persian-language sources confirm both national officeholders in November 2026. [February reporting](https://www.aljazeera.com/news/2026/2/28/irans-supreme-leader-ali-khamenei-killed-in-us-israeli-attacks-reports) · [8 March selection](https://www.theguardian.com/world/2026/mar/08/ali-khameneis-son-mojtaba-chosen-as-irans-new-supreme-leader) · [Presidential office in Persian](https://president.ir/fa/166953) · [Leader’s message in Persian](https://www.mehrnews.com/news/7028094/)

Wikipedia and Wikidata helped locate names and references. Field-level evidence links to the sources used for the records. [Iran on Wikidata](https://www.wikidata.org/wiki/Q794) · [Ardalan discovery entry in Persian](https://fa.wikipedia.org/wiki/اردلان) · [Azerbaijan government discovery entry in Persian](https://fa.wikipedia.org/wiki/حکومت_خودمختار_آذربایجان)

## Query leadership and presidency in 2026

Build the database with `python3 scripts/build_world_history.py`. This calendar-year query includes the successive leaders, the temporary council and its members, and the continuing presidency. A tenure can appear more than once when it has several scope citations.

```sql
SELECT authority_holder, role_label, capacity, start_display, end_display, source_url
FROM authority_with_source
WHERE territory_id = 'm49-364'
  AND start_min_year <= 2026
  AND (end_max_year >= 2026 OR end_status = 'ongoing')
ORDER BY start_min_year, tenure_id, source_url;
```

Use `authority_evidence` for citations to individual fields and `authority_policy_with_source` to trace the signatures and assent behind the 1906, 1907 and 1951 laws.

## Open research

- Confirm early dynastic dates and geographic jurisdiction with local chronicles and archives. The register identifies Ardalan, Gilan, Mazandaran, the Zagros, Baluchistan and Gulf settlements as research leads.
- Extend provincial and customary governance and review the extent of foreign occupations and autonomous governments. Corroborate dates and individual administrators in British, Russian, Iranian and Portuguese archives where relevant.
- Verify official election returns, party and coalition affiliations, further acting intervals and the changing powers and membership of republican governing bodies.
