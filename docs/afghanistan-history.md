# Afghanistan governing history

Afghanistan is **41st** in the surface-area queue. This initial review follows authorities in present-day Afghanistan from **1526 onward**, including areas that belonged to different polities and places that had overlapping governments. A few records begin before 1526 and continue into the window. The data, evidence and coverage register are in the [shared database directory](../data/world-history/).

| Period or scope | Published coverage | Research still open |
| --- | --- | --- |
| Sixteenth to eighteenth centuries | Mughal Kabul, Safavid and Mughal Kandahar, Safavid Herat, Uzbek Balkh, the Hotak government at Kandahar and the Afsharid takeovers | Establish the sequences and powers of provincial governors, the dating of brief occupations and the boundaries of northern khanates. |
| Eighteenth to nineteenth centuries | The Durrani succession, rival rulers in Kabul, Kandahar and Herat, and the Peshawar succession in present-day Pakistan. Local rosters cover Andkhui, Badakhshan, Ghurian, Khulm, Kunduz, Maimana, Sar-i-Pul and Shibarghan. | Verify the reach of rival claims and responsibilities under Afghan and Bukharan suzerainty. Several records have only a year, a range, or an undated roster entry. |
| Nineteenth to twentieth centuries | British Indian political and military authority in Kabul, detached Kandahar, the amirs and kings, and national prime ministers. The register tracks research on local authority in Hazārajāt and historic Nuristan. | Verify the reach of occupation administrations and identify dated offices and boundaries of village, clan and district governments. |
| 1973–2001 | The republic, military and revolutionary councils, Afghan executives during Soviet occupation, rival authorities after 1992 and the first Taliban government | Establish civil jurisdictions by province, and verify the relationships among factions, coalitions and government posts. |
| 2001–2026 | Interim and transitional authorities, the elected presidents, the 2020 presidential dispute, the 2021 takeover and opposing claim from Panjshir, and the de facto national executive through November 2026 | Assemble structured election results and dated party affiliations. Verify the geography of local control, the succession of cabinet and provincial officials, and diplomatic recognition by date. |
| Modern provinces and Kabul municipality | All 34 provinces appear in a compiled 10 January 2021 roster. Selected records have corroborating reports before or after that date. The municipal government in Kabul is attested in November 2026. | Verify individual start and end dates and succession in each province. The January roster is dated evidence of who was listed, with appointment dates left open. |

The record reuses the Durrani Empire already mapped in the [Pakistan batch](pakistan-history.md), and links the Hotak government at Kandahar with the [separate Isfahan government](iran-history.md). The Durrani succession retains the competing dates for Ahmad Shah’s death in 1772 and Zaman Shah’s overthrow in 1800 or 1801. [Durrani rulers](https://www.archontology.org/nations/afghanistan/00_1747_1843_s.php) · [Political history](https://www.iranicaonline.org/articles/afghanistan-x-political-history/)

The September 1996 change of authority in Kabul has distinct records for the Taliban government and Rabbani’s surviving government. The latter retained international recognition and governed parts of the north. The Bonn transition is separately supported by the United Nations Security Council’s endorsement and its reference to the Interim Authority taking office on 22 December 2001. [Civil war and northern authority](https://www.britannica.com/place/Afghanistan/Civil-war-mujahideen-Taliban-phase-1992-2001) · [Security Council Resolution 1383, French text](https://documents.un.org/doc/undoc/gen/n01/681/10/pdf/n0168110.pdf)

The current records distinguish Hibatullah Akhundzada’s supreme leadership, Mohammad Hassan Akhund’s premiership, and Mohammad Abdul Kabir’s temporary substitution in 2023. Contemporary evidence includes local reporting in English and Dari. Policy observations trace the 1964 and 2004 constitutions, a 2026 decree on legal separation, and Kabul’s adoption of a municipal zoning plan. [November 2026 national offices](https://pajhwok.com/2026/11/27/iea-leader-tells-officials-to-avoid-negligence-treat-people-well/) · [Dari report](https://www.tolonews.com/fa/afghanistan-201771) · [January 2021 provincial roster](https://www.afghan-web.com/government-politics/provincial-governors/)

## Query authority and provenance

This query returns Ghani’s presidency alongside Abdullah’s 2020 claim and the two competing governments after the 1996 transfer of control in Kabul. A record with more than one role-and-scope citation appears once per citation.

```sql
SELECT territory, authority_holder, authority_basis, start_display, end_display,
       source_url, locator
FROM authority_with_source
WHERE tenure_id IN ('af-ghani-islamic-republic', 'af-abdullah-presidential-claim-2020',
                    'af-first-emirate-kabul', 'af-rabbani-remaining-government')
ORDER BY start_min_year, authority_basis, authority_holder, source_url;
```

The 34 entries in the January 2021 provincial snapshot can be found through `authority_attestation` using the source ID `af-afghanweb-governors`. Age, lineage or party membership alone does not establish authority. The coverage register lists where the dates, office or territory still need evidence.
