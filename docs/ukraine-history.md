# Ukraine governing history

Ukraine is **44th** in the surface-area queue. This initial review follows the jurisdictions that governed parts of present-day Ukraine from **1526 onward**. It retains the original start dates of tenures that cross the cutoff. The [shared CSV tables and SQLite schema](../data/world-history/) contain the records and citations. The [coverage register](../data/world-history/coverage_review.csv) records the gaps for each scope.

| Period or scope | Published coverage | Research still open |
| --- | --- | --- |
| Sixteenth to eighteenth centuries | Lithuania and the Polish Crown, Kyiv voivode Kostiantyn Vasyl Ostrozky, Ottoman Kamaniçe and Kefe, the Crimean khanate, the Cossack Hetmanate, its divided and exile governments, and the elected leadership of the Zaporizhian Sich | Fill gaps in the Crimean succession before 1684, verify earlier Sich officers and county and municipal authorities, and trace individual Ottoman governors and local jurisdictions. |
| Eighteenth century to 1917 | Habsburg Galicia, Northern Bukovyna across successive administrations, Russian imperial governorates and Taurida, and Russian occupation authorities in parts of Galicia and Bukovyna during the First World War | Verify the missing provincial governors and date authority in each district. Locate sources for subregional officeholders in Transcarpathia and for communities that retained local authority. |
| 1917–1920 | Central Rada, Ukrainian State, Directory, Western Ukrainian People’s Republic, early Soviet institutions, the Crimean Tatar Qurultay and rival Crimean governments, and a local attestation of Makhnovist authority | Trace local control and office successions as governments moved. Verify exile periods, party affiliations and records of local councils. |
| 1919–1991 | Ukrainian Soviet republic and its federal relationship, republic executives and party secretaries, interwar Eastern Galicia and Subcarpathian Rus’, Carpatho-Ukraine, Hungarian Kárpátalja, separate German and Romanian occupation administrations, and Crimea’s 1954 transfer | Research city and oblast officials, Soviet local administration, wartime municipal jurisdictions and wartime changes to authority. |
| 1991 onward | Presidents and prime ministers, interim presidencies and acting governments, the 2019 presidential runoff, and both national officeholders attested in November 2026 | Gather full election returns for all rounds and offices, dated party and coalition affiliations, and local and oblast successions. |
| Crimea, Sevastopol and selected eastern and southern oblasts | Ukrainian constitutional jurisdictions, separate Russian annexation claims, dated reports of effective Russian occupation administration, and named executives of the self-proclaimed Donetsk and Luhansk entities through the 2022 administrative reclassification | Verify the dates and extent of effective authority in each locality, appointments and succession on both sides, and further court and UN documentation. |

The left-bank and right-bank Cossack Hetmanates have separate records. They preserve rival governing centers, Russian imperial boards, and Pylyp Orlyk’s tenure in exile. Ottoman rule at Kefe and other coastal districts had a different extent from the Giray khanate. The 1919 Act of Union likewise linked the two Ukrainian republics while separate western institutions continued to operate. [Hetman state](https://www.encyclopediaofukraine.com/display.asp?linkpath=pages%5CH%5CE%5CHetmanstate.htm) · [Giray dynasty](https://islamansiklopedisi.org.tr/giray) · [Western Ukrainian National Republic](https://www.encyclopediaofukraine.com/display.asp?linkpath=pages%5CW%5CE%5CWesternUkrainianNationalRepublic.htm)

The Central Election Commission’s final protocol for the **21 April 2019** presidential runoff reports **13,541,528 votes (73.22%)** for Volodymyr Zelenskyy and **4,522,450 (24.45%)** for Petro Poroshenko. The database links this result to Zelenskyy’s **20 May 2019** accession and preserves the dates of the vote, result announcement and inauguration. Ukraine’s Verkhovna Rada approved Serhii Koretskyi as prime minister by **289 votes on 16 July 2026**. The presidential office and Cabinet separately identify the two officeholders in reports dated **28** and **30 November 2026**. [2019 election report, annex I](https://odihr.osce.org/sites/default/files/f/documents/8/3/439631_0.pdf#page=44) · [Prime minister appointment](https://www.ukrinform.ua/rubric-polytics/4144799-rada-priznacila-koreckogo-novim-premerministrom.html) · [President attestation](https://www.president.gov.ua/en/news/prezident-i-persha-ledi-vshanuvali-pamyat-zhertv-golodomoru-107557) · [Prime minister attestation](https://www.kmu.gov.ua/news/serhii-koretskyi-ochikuie-vid-kerivnytstva-fdm-chitkoho-planu-pryvatyzatsii-iz-konkretnymy-strokamy)

Ukraine’s Constitution sets out the separate jurisdictions of the Autonomous Republic of Crimea and the city of Sevastopol. The UN Secretary-General’s report describes occupation authorities in Crimea, Sevastopol and certain areas of Donetsk, Kherson, Luhansk and Zaporizhzhia Oblasts in the second half of 2025. Its statements about administration apply to the areas described in each citation. The dates of the declarations of annexation and dated attestations of effective control are distinct fields. [Ukraine’s Constitution, arts. 133–139](https://www.constituteproject.org/constitution/Ukraine_2019) · [UN report A/HRC/62/59](https://ukraine.ohchr.org/sites/default/files/2026-06/A_HRC_62_59-EN.pdf)

The UN monitoring mission’s October 2026 assessment separately identifies occupation property procedures in parts of four oblasts, Crimea and Sevastopol. The political compass review records how national feature sources limit their coverage to applicable Ukrainian institutions and publishes the recent policy evidence separately. [UN occupation property report, November 2026](https://ukraine.ohchr.org/sites/default/files/2026-11/Illegal%20confiscation%20of%20property%20in%20occupied%20territory%20of%20Ukraine.pdf) · [Ukraine political compass review](ukraine-compass-review.md)

## Query the sources for authority in Donetsk Oblast

This query retrieves the Ukrainian constitutional jurisdiction, a Russian claim, and a dated report of effective Russian administration in parts of the oblast. The report preserves a bounded observation with open tenure dates.

```sql
SELECT a.role_label, a.authority_basis, a.start_display, x.date_display AS observation,
       s.url AS source_url, COALESCE(x.locator, e.locator) AS locator
FROM authority_tenure a
JOIN authority_evidence e ON e.tenure_id = a.id
    AND e.field = 'role-and-scope'
LEFT JOIN authority_attestation x ON x.tenure_id = a.id AND x.attested_year = 2025
JOIN source s ON s.id = COALESCE(x.source_id, e.source_id)
WHERE a.id IN ('ua-donetsk-ukraine-constitutional', 'ua-donetsk-russian-claim',
               'ua-donetsk-russian-occupation')
  AND (x.source_id IS NOT NULL OR e.source_id = 'ua-ws')
GROUP BY a.id, a.role_label, a.authority_basis, a.start_display,
         x.date_display, s.url, COALESCE(x.locator, e.locator)
ORDER BY a.authority_basis;
```
