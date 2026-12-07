# Sweden governing history

Sweden is **57th** in the surface-area research queue. This initial review covers **1526 onward**. Gustav I’s election in 1523 remains the accession date for the tenure that crosses the cutoff. The batch covers the national Crown, regencies, chancellery and prime ministers, along with selected jurisdictions in and outside present Sweden. [Shared tables](../data/world-history/) · [Coverage register](../data/world-history/coverage_review.csv) · [Political compass and institutional review](sweden-compass-review.md) · [Swedish-language discovery chronology](https://sv.wikipedia.org/wiki/Lista_%C3%B6ver_Sveriges_regenter) · [Wikidata](https://www.wikidata.org/wiki/Q34)

| Period or jurisdiction | Evidence in the database | Research still open |
| --- | --- | --- |
| Vasa and later monarchies | Royal accessions, minority and other regencies, and Sigismund’s continued Swedish claim after deposition. Crown and accepted government dates can overlap with a regency or a rival claim. | Verify more disputed dates against original calendars and estate resolutions and extend local historical jurisdictions. |
| Chancellery and the Riksdag | Chancellors, chancellery presidents, the separate justice and foreign affairs offices after 1809, and the estates, bicameral and unicameral legislatures. | Extend parliamentary speakers before 2018, cabinet composition, legislative terms and the exercise of delegated power. |
| Parliamentary government | Prime ministers from the creation of the office in 1876, selected acting appointments, the Crown’s changed constitutional function from 1975, and the 2026 caretaker and investiture sequence. | Verify exact dates of earlier caretaker intervals and changes in cabinet composition. |
| Changing Swedish jurisdictions | Gotland’s Danish, Swedish and Russian periods, the southern governor-generalship, and distinct authorities in Finland, Estland, Livland, Ingria, Pomerania and Norway’s personal union. | Extend county, municipal and local officeholders. Review original territorial delimitations, the other German possessions including Bremen-Verden and Wismar, and Swedish wartime military jurisdictions. |
| Overseas and Sámi authority | Selected company and local authorities in New Sweden, the Swedish Gold Coast forts and Saint Barthélemy. The statutory Sámi Parliament has its own institutional scope and certified 2025 rerun. | Extend local and Indigenous authorities and earlier Sámi governance, including distinct siida and sameby jurisdictions. |

The Finland records distinguish Duke Johan’s fief, the Swedish Crown and provincial governors. Swedish and Finnish lands shared governing institutions for centuries, and the 1809 cession transferred Finland and Åland to the Russian Empire. The Norwegian records preserve its own kingship, vice-regal and ministerial roles under a shared sovereign from 1814. The Storting declared the union dissolved on 7 June 1905. Oscar II formally abdicated the Norwegian Crown that October and continued as Sweden’s king until 1907. The Swedish Baltic records distinguish practical loss of control in 1710 from treaty cession in 1721. [Finland history](https://finland.fi/life-society/main-outlines-of-finnish-history/) · [Norwegian union chronology](https://www.archontology.org/nations/norway/00_1814_1905_s.php) · [Estland chronology](https://www.worldstatesmen.org/Estonia.html) · [Livland chronology](https://www.worldstatesmen.org/Latvia.htm)

The Riksdag dates the establishment of government dependence on parliamentary support to 1917. The 1974 Instrument of Government, effective in 1975, formalized parliamentary government and the head of state’s representative duties. The sovereign remained in office through that change. [Sveriges riksdag, demokratins utveckling](https://www.riksdagen.se/sv/sa-fungerar-riksdagen/riksdagens-historia/demokratins-utveckling-i-sverige/) · [Instrument of Government](https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/kungorelse-1974152-om-beslutad-ny-regeringsform_sfs-1974-152/) · [Official prime minister chronology](https://www.government.se/how-sweden-is-governed/the-office-of-prime-minister-in-sweden/)

The 2022 and 2026 parliamentary results include **29 constituencies and the national total** in each election. Each table includes all published party groups, the residual group for other registered parties, and ballot and turnout totals. In 2026 the national decision recorded **6,767,429 valid votes**, **6,834,413 ballots cast** and **349 seats**. Valmyndigheten later reported an omission of four votes in one district and stated that it did not affect the outcome. The 2014 and 2018 observations cover the national vote tables. [2022 corrected decision](https://www.val.se/download/18.162047b519a91d0533112bab/1666619695452/riksdag-val-2022-beslut-med-tva-rattelser-samt-bilagor.pdf) · [2026 decision](https://www.val.se/download/18.7faaad3f1a0b0c300e4282/1789822515986/beslutsprotokoll-resultat-riksdagen-2026.pdf) · [2026 results and published caveat](https://www.val.se/valresultat-och-statistik/riksdags--region--och-kommunval/valresultat-2026)

The Speaker discharged Ulf Kristersson and his ministers on 17 September 2026. They remained as a caretaker government. On 30 November the Riksdag approved the Speaker’s proposal for Kristersson with **127 yes, 158 no, 63 abstentions and one absent**. Approval required fewer than **175 no votes**. On **4 December**, Kristersson delivered the government declaration and took office heading a coalition of the Moderates, Centre Party, Christian Democrats and Liberals. [Riksdag investiture report](https://www.riksdagen.se/en/news/articles/2026/nov/30/ulf-kristersson-mod-approved-as-prime-minister_cmsf4457cab-d100-459b-a560-e21975e5b7e2en/) · [New Government](https://www.government.se/press-releases/2026/12/261204-swedens-new-government/) · [Government declaration](https://www.regeringen.se/tal/2026/12/regeringsforklaringen-den-4-december-2026/)

## Query a sovereign and regents during the minority of Kristina

This inclusive-year query gives the national Crown, regency council and named regents with source-supported bounds that reach 1640.

```sql
SELECT DISTINCT authority_holder, role_label, capacity, start_display, end_display
FROM authority_with_source
WHERE territory_id = 'm49-752'
  AND start_max_year <= 1640 AND end_min_year >= 1640
  AND (tenure_id LIKE 'se-kristina-%' OR tenure_id LIKE 'se-regent-axel-oxenstierna-%')
ORDER BY capacity, authority_holder;
```

## Query the certified 2026 national parliamentary return

```sql
SELECT o.actor_label, o.summary, s.url AS source_url, o.locator
FROM policy_observation o
JOIN source s ON s.id = o.source_id
WHERE o.id LIKE 'se-riksdag-2026-hela-landet-%'
ORDER BY o.actor_label;
```
