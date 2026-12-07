# Zambia authority history

Zambia ranks 38th in the surface-area research queue. This first review covers 1526 through November 2026. It records customary, chartered, colonial, federal and republican authorities and identifies periods where the sources give only a partial chronology. [Coverage register](../data/world-history/coverage_review.csv) · [Political compass and institutional review](zambia-compass-review.md) · [Traditional authorities and rosters](https://www.worldstatesmen.org/Zambia_native.html) · [Colonial history](https://www.britannica.com/place/Zambia/Colonial-rule)

| Period | Published authority coverage | Evidence and limits |
| --- | --- | --- |
| 1526–1890 | Early Bulozi, the Makololo government and Lozi restoration, and selected Bemba, eastern Lunda, Ngoni and Nkoya successions. | The compiled chronology places the foundation of Bulozi around 1550. Earlier lineages, the reach of individual chiefdoms and dates for the first two centuries of the review remain open. |
| 1890–1924 | The British South Africa Company’s two northern administrations, the united Northern Rhodesia administration and the British resident in Barotseland. | Company administrations and customary jurisdictions overlapped. The office changes in Barotseland and the dates of particular district handovers need further verification. |
| 1924–1964 | Northern Rhodesia’s governors, Barotseland resident commissioners, Central African Federation governors-general and prime ministers, and Northern Rhodesia’s territorial premier before independence. | The federal and territorial executives had separate functions. The 1964 Barotseland agreement and independence legislation have their own dated evidence. |
| 1964–2026 | The national presidency, acting executives, the 1973–1991 premiership and selected provincial and customary authorities. | The latest presidential observation is 30 November 2026. Earlier provincial and district successions, full electoral returns and the dates of party and coalition affiliations remain open. |

Livingstone’s published account reports that Sebetwane installed his daughter Mamochisane before his death and that she later supported Sekeletu’s succession. The database records her authority as attested in 1851 and leaves the dates of her position open. For Lewanika’s first accession, the sources give 1876 and August 1878. Both dates are recorded. The 1890 Lochner Concession concerns mineral and trading rights, and the records preserve the later company and resident offices separately. [Livingstone, pp. 196–197](https://archive.org/details/missionarytravel00livi) · [Lewanika biography](https://www.britannica.com/biography/Lewanika) · [Bulozi roster](https://www.worldstatesmen.org/Zambia_native.html)

The 1964 Barotseland Agreement was signed in London on 18 May by the Litunga and Kenneth Kaunda. The Independence Act provided for independence on 24 October and ended Britain’s earlier obligations under agreements with the Litunga. The 2012 Barotse National Council resolution asserted a right to self-determination. The register records that claim alongside continued Zambian administration and records Nkoya representatives’ opposition to secession. [Hansard, 20 July 1964](https://api.parliament.uk/historic-hansard/lords/1964/jul/20/zambia-independence-bill) · [Zambia Independence Act](https://www.legislation.gov.uk/ukpga/1964/65/enacted) · [Barotse National Council resolution](https://www.lusakatimes.com/2012/03/28/resolutions-2012-barotse-national-council-held-limulunga-march-2627th/) · [Nkoya response](https://www.lusakatimes.com/2012/04/08/nkoyas-condemn-barotse-secession-calls-banish-2-lozi-chiefs-land/)

Mpezeni IV died on 30 May 2026. In November, Ngoni indunas selected George Kambwili Jere as their nominee, and a section of the royal family disputed the choice. The nominee’s installation remained pending at the time of reporting. The database records his claim and the previous incumbent’s completed tenure separately. The current Chewa records similarly distinguish Chief Mukuni’s existing office from an application for recognition as a paramount chief. [Ngoni succession report](https://www.lusakatimes.com/2026/11/29/ngoni-royal-family-rejects-indunas-choice-of-mpezeni-v/) · [Chewa and Mukuni court proceedings](https://www.lusakatimes.com/2026/11/30/kalonga-gawa-undi-asks-constitutional-court-to-throw-out-petition-seeking-paramount-status-for-chief-mukuni/)

The source register includes Zambian reporting and documents, the British parliamentary record, dynastic compilations, and studies of Bemba and Lunda customary authority. Wikipedia and Wikidata were used to locate further sources. Follow-up includes Bemba, Silozi and Lunda oral histories, Native Authority and provincial archives, and records concerning the Tonga, Nsenga, Luvale and other local chiefs. [Kazembe oral histories and landscapes](https://doi.org/10.1017/S0021853705001283) · [Bemba royal authority](https://doi.org/10.1017/S0021853715000535) · [Zambia on Wikidata](https://www.wikidata.org/wiki/Q953)

## 2026 presidential election

Hakainde Hichilema began a second term on 1 September 2026. The table uses the Electoral Commission’s national summary for the 13 August election. Shares use all ballots cast, including rejected ballots. The Commission reports 8,786,300 eligible voters and 57.95% turnout. Its constituency tables give the candidate names and party abbreviations. [Electoral Commission, 25 August public notice and national summary](https://www.elections.org.zm/wp-content/uploads/2026-Presidential-Election-Results-By-Constituency-FINAL.pdf) · [Inauguration date](https://diggers.news/local/2026/08/31/govt-declares-tuesday-a-holiday-for-hh-inauguration/) · [November observation](https://www.lusakatimes.com/2026/11/30/president-hichilema-departs-solwezi/)

| Candidate, as reported | Party | Votes | Share of ballots cast |
| --- | --- | ---: | ---: |
| Hakainde Hichilema | UPND | 3,010,542 | 59.13% |
| Mundubile M Brian | NRPUP | 1,872,799 | 36.78% |
| Kalaba Harry | CF | 19,227 | 0.38% |
| Bwalya F Kelvin | ZMP | 17,174 | 0.34% |
| M’Membe Fred | SP | 12,274 | 0.24% |
| Katuta Given | IND | 7,597 | 0.15% |
| Chansa M Given | MEE | 6,723 | 0.13% |
| Mushimba Brian | OPP | 6,338 | 0.12% |
| Silumbe Richard | LM | 3,320 | 0.07% |
| Kunda Howard | ZAWAPA | 2,588 | 0.05% |
| Njobvu A Ackim | DU | 2,572 | 0.05% |
| Siamunene Richwell | NFP | 1,979 | 0.04% |
| Pule C Daniel | CDP | 1,358 | 0.03% |
| Rejected ballots | | 127,113 | 2.50% |
| **Total cast** | | **5,091,604** | **100.00%** |

## Query concurrent federal and territorial authority

```sql
SELECT DISTINCT tenure_id, authority_holder, territory_id, role_label,
       start_display, end_display, source_url, locator
FROM authority_with_source
WHERE tenure_id IN ('zm-federation-premier-roy-welensky-2-nov-1956',
                    'zm-protectorate-governor-evelyn-dennison-hone-22-apr-1959',
                    'zm-litunga-mwanawina-iii-aug-1948')
ORDER BY tenure_id, source_url;
```
