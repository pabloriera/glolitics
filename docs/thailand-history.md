# Thailand governing history

Thailand is **50th** in the surface-area queue. This initial review covers governing authority within present-day Thailand from **1526 onward**. It keeps the original dates of earlier reigns that cross the cutoff and preserves historical jurisdictions where they extended across present borders. Thai and Malay discovery materials helped identify names, titles, and chronologies. Published records also cite the Royal Chronicles research, recent Thai administrative data, and the legal sources for elections and boundaries. [Shared tables](../data/world-history/) · [Coverage register](../data/world-history/coverage_review.csv) · [Political compass and institutional review](thailand-compass-review.md) · [Thai royal chronology](https://th.wikipedia.org/wiki/รายพระนามพระมหากษัตริย์ไทย) · [Malay account of Patani](https://ms.wikipedia.org/wiki/Kesultanan_Pattani) · [Wikidata entry](https://www.wikidata.org/wiki/Q869)

| Period or scope | Published coverage | Research still open |
| --- | --- | --- |
| Ayutthaya through 1767 | Kings, a child king and regency, Front Palace offices, provincial government and the extent of the sourced Toungoo and Konbaung episodes. | Reconcile older year and day conventions against the original chronicles and verify titles and authority across tributary areas. |
| Regional governments | Lan Na and later Chiang Mai rulers and Siamese commissioners, neighboring northern mueang, Patani and its queens, Singora, Songkhla and Nakhon Si Thammarat. | Verify earlier succession gaps, the seven Patani divisions, customary offices, and the effective dates of each shift in suzerainty. |
| 1767–1932 | Competing successor governments, Thonburi, the Chakri kings, regencies, Front Palace holders, chief ministers, and regional administrative circles. | Verify the practical scope of rival governments, other district offices and overlaps between state-appointed and hereditary officials. |
| Constitutional era | Kings and regents, prime ministers, interim appointments, several military councils, and the Japanese military command alongside Thai government. | Verify caretaker terms, earlier election series and the powers of individual bodies under the changing constitutions. |
| Recent authorities and elections | 2023 and 2026 party returns and seat outcomes, the two procedures for parliamentary selection of prime minister, and reported Bangkok electoral outcomes. | Verify remaining 2026 local certification and additional provincial and district officials. |

The records for Chairacha and Yot Fa preserve the **1546 or 1547** transition because the Thai and specialist chronologies differ. At the fall of Ayutthaya in **1767**, Thonburi formed alongside separate authorities at Phimai, Fang, Phitsanulok and Nakhon Si Thammarat. In Chiang Mai, royal title and administrative responsibilities are separately recorded as Bangkok added royal commissioners and regional governors. [Sixteenth-century chronology](https://www.ayutthaya-history.com/historical-events-1500-ce.html) · [Thai chronology](https://th.wikipedia.org/wiki/รายพระนามพระมหากษัตริย์ไทย) · [Taksin and regional governments](https://www.britannica.com/biography/Taksin) · [Regional authority rosters](https://www.worldstatesmen.org/Thailand.html)

The 1909 Anglo-Siamese treaty defined a transfer of Siam's rights over Kelantan, Terengganu, Kedah and Perlis to Britain. The Preah Vihear records preserve Thai presence, Cambodia’s claim, the International Court of Justice's **1962** finding of Cambodian sovereignty, and the **2013** clarification that the judgment covered the temple promontory. The coverage register leaves the date of actual withdrawal open. [1909 treaty and boundary protocol](https://history.state.gov/historicaldocuments/frus1909/d498) · [1962 judgment](https://www.icj-cij.org/case/45) · [2013 interpretation](https://www.icj-cij.org/case/151)

In **2023**, Move Forward won **151 of 500** House seats. The joint House and Senate vote did not approve Pita Limjaroenrat and later elected Srettha Thavisin under the transitional provisions of section 272. In **2026**, Bhumjaithai won **192** seats, the People’s Party won **120**, and Pheu Thai won **74**. The House selected Anutin Charnvirakul on **19 March 2026** with 293 votes under the ordinary House procedure. The record preserves separately the February election, the March selection and the later cabinet oath. The Constitutional Court upheld the February election on 28 September and recommended stronger ballot secrecy safeguards. [2023 seat results](https://data.ipu.org/parliament/TH/TH-LC01/election/TH-LC01-E20230514/) · [Constitution, sections 159 and 272](https://www.constituteproject.org/constitution/Thailand_2017) · [2026 seat results](https://data.ipu.org/parliament/TH/TH-LC01/election/TH-LC01-E20260208/) · [House vote](https://thediplomat.com/2026/03/thai-parliament-reconfirms-anutin-charnvirakul-as-prime-minister/) · [Cabinet oath](https://english.news.cn/20260406/a83dfda1be6d4fcc86f3d5be92bc7046/c.html) · [September ruling](https://www.jurist.org/news/2026/09/thailand-rejects-ballot-secrecy-challenge-and-upholds-2026-general-election-results/)

The Election Commission files supply 70 preliminary party entries for 2023 and 60 entries for 2026. The **35,030,579** party-list votes in 2026 reconcile to the published valid total. The 2026 constituency figures summed by party identifier are 1,808 below the published valid constituency total. The 2023 files also have small reconciliation differences. The original report totals and the sums of entries are both published, with their respective sources. [2023 party file](https://ectreport66.ect.go.th/data/stats/stats_party.json) · [2026 party file](https://ectreport69.ect.go.th/data/stats/stats_party.json) · [2026 national totals](https://ectreport69.ect.go.th/data/stats/stats_cons.json)

## Query the parliamentary route into office

This query connects each recorded parliamentary selection to the elected officeholder, tenure and source. The governing history explains which chambers voted.

```sql
SELECT p.name AS prime_minister, a.start_display AS tenure_start,
       a.accession, o.statement_date AS selection_date, o.summary, s.url AS source_url
FROM authority_tenure a
JOIN political_actor p ON p.id = a.actor_id
JOIN authority_policy_link l ON l.tenure_id = a.id AND l.relationship = 'accession-evidence'
JOIN policy_observation o ON o.id = l.observation_id
JOIN source s ON s.id = o.source_id
WHERE a.territory_id = 'm49-764'
  AND o.id IN ('th-pm-vote-2019', 'th-pm-vote-2023-srettha', 'th-pm-vote-2026')
ORDER BY a.start_display;
```
