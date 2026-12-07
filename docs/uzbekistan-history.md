# Uzbekistan governing history

Uzbekistan is **55th** in the [surface-area queue](world-history.md#research-order). The initial review covers **1526 onward**, with earlier starts retained for authorities that cross the cutoff. The review reuses the shared records for Bukhara, Khorezm, Russian Turkestan, and the Turkestan Autonomous Soviet Socialist Republic. It connects those records to separately documented jurisdictions and offices. Uzbek and Russian Wikipedia and Wikidata supported discovery. [Shared tables](../data/world-history/) · [Coverage register](../data/world-history/coverage_review.csv) · [Uzbek discovery chronology](https://uz.wikipedia.org/wiki/O%CA%BBzbekiston_tarixi) · [Russian discovery chronology](https://ru.wikipedia.org/wiki/История_Узбекистана) · [Wikidata](https://www.wikidata.org/wiki/Q265)

| Period or jurisdiction | Evidence in the database | Research still open |
| --- | --- | --- |
| Shaybanid, Janid, and Manghit authorities | Separate dynastic appanages at Bukhara and Samarkand, selected khans and emirs, joint and effective rule, regents and chief ministers. | Verify gaps in the sixteenth- and seventeenth-century succession and identify more officials and territorial boundaries in each appanage. |
| Khorezm, Tashkent, Kokand, and Karakalpak authorities | Arabshahid khans and delegated office at Kath, Tashkent khans and walis, the Kokand succession and regencies, and named Karakalpak khans and claimants. | Extend the Khorezm succession before 1556, reconcile dates in the Kokand and Tashkent rosters, and trace changes in authority in the lower Syr Darya and Amu Darya. |
| Russian imperial and revolutionary authorities | Governors-general of Russian Turkestan, the Fergana and Syr-Darya military governors, Russian agents at Bukhara, and concurrent provisional, Soviet, and claimant authorities in 1917–24. | Compare appointment calendars, reconstruct boundaries and district offices, and verify where local and provisional authorities exercised control. |
| Soviet and independent institutions | Party, executive, and presidium offices of the Uzbek SSR and Karakalpak autonomous institutions. National presidents, prime ministers, and parliamentary chairs and their regional counterparts in Karakalpakstan. | Check regional and district officeholders, changes under the Soviet constitutions, and earlier and subnational election returns. |
| Elections, referendums, and territorial change | National candidate returns for 2016, 2021, and 2023, 2023 constitutional referendum results, 2024 national party-list votes and all 150 elected Legislative Chamber deputies, and the 2024 Barak exchange. | Verify earlier candidate and constituency totals, retrieve all 2024 district vote totals, and locate boundary survey and implementation records. |

The same jurisdiction can have several documented authorities. Shaybanid princes held separate appanages, and dynastic seniority helped determine the supreme khan. Abdullah Khan II took Bukhara in 1557 and exercised power while his father Eskandar held the supreme title from 1561 through 1583. The Khiva article dates Arab Muhammad I to 1603–22 in its narrative and 1602–21 in its reign table. The database preserves both sets of boundary years. Kokand likewise had a khan and a regent in office concurrently and underwent periods of outside subordination and disputed rule. [Shaybanid appanages](https://www.iranicaonline.org/articles/abul-khayrids-dynasty/) · [Abdullah Khan II](https://www.iranicaonline.org/articles/abdallah-khan-b-eskandar-saybanid-ruler-of-transoxania-d-1598/) · [Khiva](https://www.iranicaonline.org/articles/khiva/) · [Kokand Khanate](https://www.iranicaonline.org/articles/kokand-khanate/)

In 1917 the Turkestan Autonomy formed a provisional government at Kokand and proposed autonomy within a federal Russian republic. The records distinguish its cabinet from Bolshevik authorities with a seat in Tashkent and from subsequent rival authorities in the Fergana Valley. The Soviet record carries separate party, state, and cabinet offices through the 1924 delimitation from the Bukharan, Khorezm, and Turkestan republics, the 1936 transfer of the Karakalpak ASSR, and the 1991 declaration of independence. [Regional chronology and officeholders](https://www.worldstatesmen.org/Uzbekistan.html) · [1991 independence law](https://lex.uz/docs/-127899)

In 2016 Parliament delegated interim presidential duties to Prime Minister Shavkat Mirziyoyev. His elected tenure began on 14 December. The 2023 constitutional referendum decision reports **15,034,608 votes in favour**, **1,558,817 against**, and **73,672 invalid ballots**, with **84.51% turnout**. The official decision and the published totals agree on turnout. The ODIHR annex prints 85.51%. The final Constitution retained Karakalpakstan’s separately stated constitutional status and its right to secede through a referendum. In July 2023 the CEC certified Mirziyoyev’s victory with **13,625,055 votes** and **87.05%**. He took office on 14 July. [2016 ODIHR report](https://odihr.osce.org/sites/default/files/f/documents/c/2/306451.pdf) · [Referendum decision](https://lex.uz/docs/-6449095) · [Referendum observer report](https://odihr.osce.org/sites/default/files/f/documents/1/1/561158_1.pdf) · [Constitution, Articles 85–90 and 105–108](https://constitution.uz/en/clause/index) · [2023 presidential report](https://odihr.osce.org/sites/default/files/f/documents/6/2/561161_0.pdf)

In October 2024 the Legislative Chamber used a mixed system for the first time. The sources report **14,946,171 valid national party-list votes**, with 75 seats allocated by national lists and 75 in single-member districts. The CEC’s registration announcement gives a combined participation figure for the simultaneous national and local contests. The Legislative Chamber return reproduced by ODIHR gives the chamber-specific count. The district roster includes the CEC’s original Cyrillic names, and the national-list roster follows the Uzbek-language Gazeta.uz publication. ODIHR reported limited genuine electoral choice. [CEC party-list allocation](https://saylov.uz/oz/press_service_in/yagona-saylov-okrugi-bo-yicha-saylov-natijalari-rasman-tasdiqlandi-va-deputatlik-mandatlari-siyosiy-partiyalar-o-rtasida-taqsimlandi) · [CEC district decision and annex](https://saylov.uz/oz/cec_decision/1413-bir-mandatli-saylov-okruglari-bo-yicha-o-zbekiston-respublikasi-oliy-majlisi-qonunchilik-palatasiga-deputatlar-saylovining-natijalari-to-g-risida) · [Elected deputies](https://www.gazeta.uz/oz/2024/11/01/deputies-list/) · [2024 ODIHR report](https://odihr.osce.org/sites/default/files/f/documents/c/2/586212_1.pdf)

## Query concurrent authority in Kokand in 1847

The query returns the khan and the regent separately. Both records have field-level citations.

```sql
SELECT authority_holder, role_label, capacity, start_display, end_display, source_url
FROM authority_with_source
WHERE territory_id = 'hist-uz-kokand'
  AND start_max_year <= 1847
  AND end_min_year >= 1847
ORDER BY capacity, authority_holder;
```

## Query 2024 national party totals

```sql
SELECT p.actor_label, p.summary, s.url, p.locator
FROM policy_observation AS p
JOIN source AS s ON s.id = p.source_id
WHERE p.id LIKE 'uz-leg-2024-party-%'
ORDER BY p.actor_label;
```

## Query elected 2024 constituency representatives

```sql
SELECT p.id, p.actor_label, p.summary, s.url
FROM policy_observation AS p
JOIN source AS s ON s.id = p.source_id
WHERE p.id LIKE 'uz-leg-2024-district-%'
ORDER BY p.id;
```

The [Uzbekistan political feature review](uzbekistan-compass-review.md) records historical and national compass decisions from 1800 through 6 December 2026, including the separate Bukhara institutional source and its map geometry.
