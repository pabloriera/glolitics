# Ethiopia authority history

Ethiopia is 26th in the surface-area research queue. This initial review covers evidence from 1526 through November 2026. It preserves Lebna Dengel’s 1508 accession because his reign crossed the start of the window. The geographic references link historical jurisdictions to places in modern Ethiopia and its neighbors. Those jurisdictions changed over time.

| Period | Published authority coverage | Sources and limits |
| --- | --- | --- |
| 1526–1855 | Imperial succession, dissident claimants, the Gondar court, regencies, Shewa and parallel evidence from Adal, Harar and Oromo communities | Archontology, the Library of Congress country study, World Statesmen, Britannica and UNESCO. The Gondar chronology lists holders of the imperial title. The exercise of authority by regional leaders needs separate dates and jurisdictions. The collective Gadaa entry describes separately organized communities attested in the mid-sixteenth century. |
| 1855–1936 | Imperial restoration, regional incorporation, Italian protectorate claim, Harar’s Egyptian administration, early chief ministers and succession from Menelik II to Zewditu and Haile Selassie | The country study, Archontology, World Statesmen, UNESCO and the *Journal of African History*. Sources differ on some dates, including the end of Egypt’s occupation of Harar. The Harar administration uses the published journal interval of 1875–1885. |
| 1936–1974 | The Italian imperial claim, Italian East African governors and governorates, Ethiopia’s government in exile and Gore regency, restoration, British administration in the Ogaden, Haud and Gambela, Eritrea’s federation and imperial prime ministers | Archontology, the country study, Britannica, World Statesmen, Treccani in Italian and the U.S. Office of the Historian. Italy’s claim, local authority and the surrender of regional administrations have separate dates. Archontology dates Haile Selassie’s return to 18 January 1941. The country study dates his arrival in Gojam to 20 January and his return to Addis Ababa to 5 May. |
| 1974–1995 | The Derg and its chairs and acting chairs, the People’s Democratic Republic, EPRDF state authority and the transitional administration | Archontology, the country study and World Statesmen. The Derg’s initial use of a nominal monarch is separately recorded, as is its March 1975 rural land proclamation. |
| 1995–2026 | Federal presidents and prime ministers, separate parliamentary accessions in 2018, 2021 and 2026, Tigray’s appointed interim leadership and a dated attestation of its 2026 caretaker administration, and a December 2020 attestation of military control in parts of Al-Fashaga | The federal constitution, Ethiopian News Agency in English and Amharic, the National Election Board, Inter-Parliamentary Union, African Union, UN News, the Permanent Court of Arbitration and World Statesmen. The Al-Fashaga attestation applies to the reported sites of expulsions. The caretaker report documents a six-month mandate and its operation in November 2026. |

The House of People’s Representatives election was held on 1 June 2026. The IPU reports 438 seats for the Prosperity Party and provides the other party and independent totals. The National Election Board links to constituency returns, regional council returns and recounts. On 5 October the House appointed Abiy Ahmed and he took the oath. The published tenure cites the appointment and the election results separately.

The public [coverage register](../data/world-history/coverage_review.csv) lists research limits for each scope. Priority follow-up includes the Adal and Harar successions, the kingdoms of Jimma and Kaffa, the sultanate of Aussa, specific Gadaa institutions and officeholders, provincial boundaries and rosters, and dated changes of control during the Tigray conflict and in the disputed borderlands. Complete election returns and dated affiliations still need structured import. Wikipedia in English and Amharic and Wikidata were used to locate research leads. The data points to the retrieved supporting sources.

## Query overlapping authority

This query shows the distinct dates for the Italian imperial claim, the Ethiopian ruler in exile, the Gore regency and selected Italian officeholders. A tenure can have more than one source for its role.

```sql
SELECT territory, authority_holder, role_label, authority_basis, capacity,
       start_display, end_display, source_url, locator
FROM authority_with_source
WHERE tenure_id IN (
    'et-vittorio-imperial-claim',
    'et-selassie-exile',
    'et-imru-gore',
    'et-aoi-viceroy-pietro-badoglio-9-may-1936',
    'et-aoi-viceroy-guglielmo-nasi-6-jul-1941'
)
ORDER BY start_min_year, tenure_id, source_url;
```

## Core sources

- Imperial rosters, disputed claims and succession. [Archontology](https://www.archontology.org/nations/ethiopia/)
- Historical jurisdictions, customary institutions and the transition to the military government. [Library of Congress country study](https://countrystudies.us/ethiopia/)
- Historical administrations in Ethiopia and Eritrea. [Ethiopia chronology](https://www.worldstatesmen.org/Ethiopia.html) · [Eritrea chronology](https://www.worldstatesmen.org/Eritrea.html)
- Harar’s early political status and the nineteenth-century occupation. [UNESCO](https://whc.unesco.org/en/list/1189/) · [Journal of African History](https://www.cambridge.org/core/journals/journal-of-african-history/article/abs/harar-town-and-its-neighbours-in-the-nineteenth-century1/53CC7AC028B629744046F5045D3E6A08)
- Federal posts, parliamentary election results and the October 2026 appointment. [Federal constitution](https://www.constituteproject.org/constitution/Ethiopia_1994) · [National Election Board](https://nebe.org.et/en/7th-general-election-result-summary) · [IPU](https://data.ipu.org/parliament/ET/ET-LC01/election/ET-LC01-E20260601/) · [Ethiopian News Agency](https://www.ena.et/web/eng/w/eng_9680061)
