# Botswana governing history

Botswana is **47th** in the surface-area queue. This initial review follows governing authority from **1526 onward** across present-day Botswana and related historical jurisdictions. It retains earlier start dates for records that cross the cutoff. The [shared CSV tables and SQLite schema](../data/world-history/) contain each record’s scope, dates and citations, and the [coverage register](../data/world-history/coverage_review.csv) records remaining gaps.

| Period or scope | Published coverage | Research still open |
| --- | --- | --- |
| Sixteenth to eighteenth centuries | Early Barolong and Bakwena traditions, authority associated with Butua outposts, and selected names in the customary successions. Later historical accounts identify chiefs of particular communities in the Kalahari. | Corroborate genealogies and early dates, and identify local Kalanga, Khoe, San and Okavango decision makers and their jurisdictions. |
| Eighteenth century onward, customary authority | Eight recorded chiefly successions, including separate Bakwena and Bangwaketse branches, acting chiefs and councils of regency. Additional authorities include Bariti, Bapebana, Bathaga, /Auen Khoe, Wayeyi and Basubiya. | Verify individual terms, changes in the scope of local jurisdiction and cases of concurrent customary and government recognition. |
| Nineteenth century to 1966 | Makololo authority on the Chobe, resident and district commissioners, the British High Commission, Tati Company and British district authority, and self-government. | Corroborate the early protection dates, district orders and reserve boundaries. Trace the precise civil powers of the Tati Company and the local effects of colonial policies. |
| 1966 onward | Presidents, selected acting and vice-presidential terms, the National Assembly speaker, the Ntlo ya Dikgosi and confirmed 2014, 2019 and 2024 National Assembly seat totals. | Gather more certified election returns, exact dates of the earlier electoral mandates, and dated party and coalition affiliations. |
| Local and disputed authority | Setswana accounts of dikgosi and council functions at Mosojane, Ghanzi and Lobatse. The Kasikili/Sedudu record is shared with the Namibia review. | Verify village and council successions and earlier administration and enforcement in the border area. |

The Eight Principal Tribes roster describes particular dikgosi and regents, including authority during the Bakwena and Bangwaketse splits. It covers only part of Botswana’s customary history. A separate account records named local rulers in the Matsheng area and their relationships with larger neighboring polities. [Traditional states](https://www.worldstatesmen.org/Botswana_native.html) · [Matsheng regional history](https://dailynews.gov.bw/news-detail/12223)

Seretse Khama’s acceptance by the Bangwato kgotla in **1949**, refusal of recognition by British officials and later renunciation have separate evidence from his service as prime minister and president. The record likewise distinguishes the reported continuing customary standing of Kgafela II from Botswana’s withdrawal of recognition and the role of the regent. [Seretse Khama](https://www.britannica.com/biography/Seretse-Khama) · [Kgafela and the regent](https://www.mmegi.bw/news/kgafela-to-miss-another-ancestral-may-21-deadline/news)

In **2024**, the Umbrella for Democratic Change won **36 of 61** directly elected National Assembly seats. The Botswana Congress Party won **15**, the Botswana Patriotic Front **5**, the Botswana Democratic Party **4**, and an independent won **1**. Section 32 directs the returning officer to declare the presidential candidate endorsed by a majority of the elected constituency members. Duma Boko first took the oath on **1 November** and was sworn in publicly on **8 November**. The database records both dates and classifies the accession as an election through legislative candidate endorsements. [2024 National Assembly results](https://data.ipu.org/parliament/BW/BW-LC01/election/BW-LC01-E20241030/) · [Constitution, section 32](https://www.constituteproject.org/constitution/Botswana_2016) · [Presidential succession](https://www.archontology.org/nations/botswana/00_1966_td_s.php)

## Query the authorities at the Mosojane kgotla meeting

This query shows the village kgosi and development committee chair alongside the district council chair in the same Setswana report. The report date establishes the documented point in each officeholder’s tenure.

```sql
SELECT t.name AS jurisdiction, p.name AS holder, a.role_label,
       a.start_display, x.date_display AS attested, s.url AS source_url
FROM authority_tenure a
JOIN territory t ON t.id = a.territory_id
JOIN political_actor p ON p.id = a.actor_id
JOIN authority_attestation x ON x.tenure_id = a.id
JOIN source s ON s.id = x.source_id
WHERE x.source_id = 'bw-setswana-kgosi' AND x.attested_year = 2026
ORDER BY t.name, p.name;
```
