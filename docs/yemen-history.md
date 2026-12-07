# Yemen governing history

Yemen is **49th** in the surface-area queue. This initial review covers authorities in present-day Yemen from **1526 onward**, including nearby islands and the former northern and southern states. Dates before 1526 remain on tenures that cross the cutoff. The initial searches used Arabic for names and contemporary records, Turkish for Ottoman and early modern history, and English for treaties, historical rosters and recent third-party reporting. [Shared tables](../data/world-history/) · [Coverage register](../data/world-history/coverage_review.csv) · [Arabic Wikipedia history](https://ar.wikipedia.org/wiki/تاريخ_اليمن_الحديث) · [Wikidata entry](https://www.wikidata.org/wiki/Q805)

| Period or scope | Published coverage | Research still open |
| --- | --- | --- |
| Sixteenth and seventeenth centuries | Late Tahirid Aden, the first Ottoman administration, Sharaf al-Din and Qasimi authorities. | Local scope of appointments before the Ottoman province was fully organized, rival imam claims, and changes of authority in port towns. |
| Late seventeenth to early twentieth centuries | Qasimi and later Zaydi imams, Egyptian administration on the Tihama coast, Ottoman governors and the change of authority at al-Hudaydah. | Regional offices and exact dates and boundaries where authorities overlapped. |
| Southern sultanates and Aden | Local rulers, regents and councils in Lahj, Fadli, Yafa, Awlaqi, Bayhan, Dhala, Hadhramaut and Mahra. Separate records cover the Wahidi branches, British Aden, the protectorates, Kamaran and Perim. | Treaty powers, the earliest local successions and acting service in the colonial administration. |
| 1918–1990 | Mutawakkilite imams and kings, rival royalist claims, Yemen Arab Republic, South Yemen, and northern and southern governments through unification. | Actual territorial reach of rival authorities, exact dates of some transfers, and cabinet records. |
| 1990 onward | Unified executive, the 1994 secession, selected elections, San‘a and Aden authorities, the Southern Transitional Council and its separate control and claim records, and selected governorate offices. | Full election results and party affiliations, complete governorate successions and exact bounds of recent authority. |

Amir ibn Dawud held Aden from 1521 to 1538 after the wider Tahirid state had fallen. The early Ottoman appointments and Zaydi leadership entries preserve the offices and places named in the evidence. The later Ottoman record also describes the **1911 Da‘an agreement**, which gave Imam Yahya functions in highland areas while Ottoman officials continued to govern elsewhere. The 1926 date for the Mutawakkilite royal title follows a dated treaty. Yahya had exercised authority before then. [Tahirid chronology](https://islamansiklopedisi.org.tr/tahiriler--yemen) · [Ottoman and Zaydi history](https://islamansiklopedisi.org.tr/yemen) · [Royal titles and chronology](https://www.archontology.org/nations/yemen/01_polity.php)

The independent northern and southern governments united on **22 May 1990**. The 1994 Democratic Republic of Yemen records identify the secessionist leadership and preserve uncertainty about the proclamation date and practical extent. Kamaran has separate records for North Yemen’s exercise of control from 1972 and the continuing South Yemeni claim. [Northern and unified chronology](https://www.archontology.org/nations/yemen/01_polity.php) · [Southern polity chronology](https://www.archontology.org/nations/yemen/south_yemen/01_polity.php) · [Kamaran and regional records](https://www.worldstatesmen.org/Yemen.html)

The election observations include the **1999**, **2006** and **2012** presidential elections, the 2001 constitutional referendum and the IPU's results for all **301 seats** in the 2003 House election. The IFES page for 2006 reports **5,377,238** valid votes. Its five candidate entries sum to **5,377,188**. The EU observation mission also documented differences in the reporting stages. Hadi was the sole consensus candidate in 2012 under the Gulf Cooperation Council transition mechanism. [2006 IFES results](https://www.electionguide.org/elections/id/2017/) · [EU mission report, pp. 32–33](https://www.eods.eu/library/FR%20YEMEN%202006_en.pdf) · [2003 IPU results](https://data.ipu.org/parliament/YE/YE-LC01/election/YE-LC01-E20030427/) · [Transition mechanism, paragraph 18](https://www.peaceagreements.org/agreements/758/)

The **January 2026** reversal of STC control in Aden has separate evidence from the announcement of the council’s dissolution and its spokesman’s rejection. The council’s own November publications still describe Aidarous al-Zubaidi as president and affirm its independence claim. The record for the replacement of his seat on the internationally recognized Presidential Leadership Council cites the appointment decree. The evidence dates the transfer of powers to that council to **7 April 2022** and the chair’s installation to **19 April 2022**. [January reversal](https://commonslibrary.parliament.uk/research-briefings/cbp-10427/) · [Dissolution announcement](https://www.aljazeera.com/news/2026/1/9/yemens-separatist-southern-transitional-council-announces-its-dissolution) · [STC November statement](https://stcaden.com/posts/34585) · [PLC appointment decree](https://presidentalalimi.net/en/news1547.html)

The political feature review records the northern, southern and unified comparison series from 1800, alongside recent economic measures with separate governing scope. [Yemen political feature review](yemen-compass-review.md)

## Query recent authority and claim attestations

This query returns three dated November and December 2026 records for the internationally recognized chair, the head of the San‘a-based council, and the STC leadership claim.

```sql
SELECT t.name AS jurisdiction, p.name AS authority_holder, a.authority_basis,
       x.date_display AS attested_date, s.url AS source_url, x.locator
FROM authority_tenure a
JOIN territory t ON t.id = a.territory_id
JOIN political_actor p ON p.id = a.actor_id
JOIN authority_attestation x ON x.tenure_id = a.id
JOIN source s ON s.id = x.source_id
WHERE a.id IN ('ye-alimi-plc-chair', 'ye-sanaa-mashat', 'ye-stc-zubaidi')
  AND x.attested_year = 2026
ORDER BY x.date_display, t.name;
```
