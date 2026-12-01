# Mozambique authority history

Mozambique ranks 34th in the surface-area research queue. This initial review covers 1526 through November 2026. It includes inland and coastal rulers, overlapping colonial and local jurisdictions, the transition to independence, and national and provincial offices. The Kionga Triangle is linked to the records published with Tanzania. [Coverage register](../data/world-history/coverage_review.csv) · [Kionga chronology](tanzania-history.md)

| Period | Published authority coverage | Evidence and limits |
| --- | --- | --- |
| 1526–1752 | Mutapa and Angoche were already active in 1526. The Island of Mozambique and Sofala held separate Portuguese posts before the combined captaincy. Maravi influence reached adjacent areas now in Mozambique, and Dutch officers administered a fort at Delagoa Bay. | Several named successions have later dates than the founding or first attested authority. Early Indigenous and coastal officeholders, the extent of Portuguese fort authority, and the nature of claimed vassal relationships remain open. |
| 1752–1892 | Portuguese captains-general and governors, Mambo of Manyika and Chidima, sultans and sheikhs on the coast, Gaza’s Nkosi, and the Austrian settlements on Delagoa Bay. | Multiple jurisdictions existed at the same time. The dates of the competing Gaza dynastic branches and the powers of individual Zambezi Valley prazo holders need more evidence. |
| 1892–1975 | Governors-general and high commissioners, the Mozambique and Niassa companies, British authority in the Chinde concession, local authorities including Gaza resistance, and the Lusaka transition. | Company governors exercised delegated territorial powers. Chinde was abandoned in 1923 and formally terminated in 1925. The register identifies Báruè, the Mataka Yao authority, and Maganja da Costa prazo jurisdictions for further research. |
| 1975–2026 | Presidents and prime ministers, the FRELIMO Political Bureau acting collectively as head of state in 1986, RENAMO’s documented wartime authority, the UN peace mission, the port of Mocímboa da Praia, and recent provincial and municipal officeholders. | The dates of wartime control outside the documented places and the reach of specific local bodies remain open. The provincial entries verify the 2025 inaugurations. Earlier provincial rulers, municipal successions, and later changes in office still need review. |

The **Lusaka Accord** established a transitional government and left specified sovereignty functions with the Portuguese high commissioner. The transitional government exercised executive and legislative functions, and FRELIMO appointed its prime minister. The high commissioner’s and the transitional government’s separate roles overlap in the database through 25 June 1975. [Lusaka Accord, Articles 3–7](https://pt.wikisource.org/wiki/Acordo_de_Lusaka) · [Colonial and transitional chronology](https://www.worldstatesmen.org/Mozambique.htm)

The **Rome General Peace Agreement** was signed on 4 October 1992 and took effect on 15 October. It provided for temporary local public administration in RENAMO-held areas and for joint monitoring. ONUMOZ supported implementation and verified the election. Joaquim Chissano’s pre-election tenure and his elected mandate beginning on 9 December 1994 are separately queryable. The UN reports 2,633,740 votes (53.3%) for Chissano and 1,666,965 (33.7%) for Afonso Dhlakama in the first multiparty election. [Rome agreement, Protocol V](https://www.peaceagreements.org/agreements/392/) · [United Nations mission history and 1994 returns](https://web.archive.org/web/20210523131556/https://peacekeeping.un.org/mission/past/onumozFT.htm)

The Constitutional Council’s decision dated 22 December 2024 was announced on 23 December. It validated 6,777,113 votes in the presidential election and allocated National Assembly seats to FRELIMO (171), PODEMOS (43), RENAMO (28), and MDM (8). The European Union observation mission documented irregularities and gaps in results transparency. Venâncio Mondlane’s assertion of victory is recorded as a separate claim. The declared winner, Daniel Chapo, was sworn in on 15 January 2025. The ten provincial governors elected as heads of winning FRELIMO lists took office on 22 January 2025. [Constitutional Council decision, pp. 32–38](https://web.archive.org/web/20241224082956/https://www5.open.ac.uk/technology/mozambique/sites/www.open.ac.uk.technology.mozambique/files/files/Acordao%2050%202024%20Proclamac%CC%A7a%CC%83o.pdf) · [EU mission final report, results and Annex IV](https://www.eeas.europa.eu/sites/default/files/documents/2025/EU%20EOM%20Mozambique%202024%20Final%20Report%20ENG.pdf) · [Provincial inaugurations](https://www.jornalnoticias.co.mz/destaque/chapo-quer-governadores-exemplares-no-combate-a-corrupcao/)

| Presidential candidate | Candidate affiliation or endorsement | Valid votes | Share |
| --- | --- | ---: | ---: |
| Daniel Francisco Chapo | FRELIMO | 4,416,306 | 65.17% |
| Venâncio António Bila Mondlane | Independent, endorsed by PODEMOS | 1,639,333 | 24.19% |
| Ossufo Momade | RENAMO | 448,738 | 6.62% |
| Lutero Chimbirombiro Simango | MDM | 272,736 | 4.02% |

Portuguese and English sources informed this review, with Portuguese-language Wikipedia and Wikidata used to find names and references. Work on the early period should compare court traditions with Portuguese documents, using the Mutapa studies, the Arquivo Histórico de Moçambique, and the Arquivo Histórico Ultramarino as leads. [Mutapa geography and source criticism](https://www.cambridge.org/core/journals/history-in-africa/article/abs/mutapa-dynasty-a-comparison-of-documentary-and-traditional-evidence/C065666BD00E8A6A89A7FDD27FBA8500) · [Zimbabwe institutions in the southern Zambezi Valley](https://www.cambridge.org/core/journals/history-in-africa/article/african-voices-echoing-in-european-texts-the-muffled-meanings-of-the-madzimbabwe-of-the-mocaranga-between-the-sixteenth-and-the-nineteenth-centuries/AEB5490DF870DE010A2065D9C81E9A7F) · [Arquivo Histórico de Moçambique](https://ahm.uem.mz/) · [Arquivo Histórico Ultramarino](https://ahu.dglab.gov.pt/)

## Query concurrent authorities after the Lusaka Accord

```sql
SELECT authority_holder, role_label, start_display, end_display, source_url, locator
FROM authority_with_source
WHERE territory_id = 'hist-mz-lusaka-transition'
  AND source_url = 'https://pt.wikisource.org/wiki/Acordo_de_Lusaka'
ORDER BY tenure_id;
```
