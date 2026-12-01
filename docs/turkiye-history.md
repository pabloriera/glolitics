# Türkiye authority history

Türkiye ranks 36th in the surface-area research queue. This initial review covers 1526 through November 2026. The Ottoman sultan and grand vizier who held office in 1526 keep their original accession dates. The coverage register records the limits of the sources for each authority. [Coverage register](../data/world-history/coverage_review.csv) · [Ottoman history](https://islamansiklopedisi.org.tr/osmanlilar) · [Officeholder and territorial chronologies](https://www.worldstatesmen.org/Turkey.html)

| Period | Published authority coverage | Evidence and limits |
| --- | --- | --- |
| 1526–1877 | Ottoman sultans, documented regents and grand viziers. Regional evidence includes Safavid Van and the hereditary jurisdictions of Adana, Bitlis, Botan and Hakkâri. | Provincial records include dated attestations where full terms are unknown. Local succession, dynastic allegiance and provincial boundaries still require research. |
| 1877–1923 | Russian Kars and subsequent Ottoman, British and Armenian administrations, local councils in Kars and Oltu, and occupations in eastern Anatolia, Thrace, Istanbul, Smyrna, Cilicia and Antalya. | Occupation records use town or district dates where available. The Ottoman and Ankara governments and the Allied occupation of Istanbul have separate scopes. |
| 1923–1939 | Republican offices, the International Straits Commission, the Ararat proclamation, French administration of Alexandretta and the Hatay State. | The Ararat entries document claims. The authority exercised in each locality needs additional evidence. Hatay’s assembly vote, formation of a Turkish province and the final French departure occurred on different dates. |
| 1939–2026 | Presidents, prime ministers, acting officials and the military authorities of 1960 and 1980. | The July 2018 transition ended the premiership and changed the powers of the presidency. The latest direct observation confirms the incumbent on 28 November 2026. Provincial, municipal and other local government chronologies remain incomplete. |

The Grand National Assembly convened at Ankara on 23 April 1920 while the Ottoman cabinet and Allied occupation authorities remained in Istanbul. The Assembly’s resolution abolishing the sultanate was passed in the early hours of 2 November 1922 and took the date 1–2 November in the proceedings. It withdrew recognition of imperial authority retroactively from 16 March 1920. The last Ottoman cabinet resigned on 4 November 1922. The Assembly proclaimed the republic on 29 October 1923. [Assembly and constitutional chronology](https://www.archontology.org/nations/turkey/01_polity.php) · [Allied occupation archive](https://encyclopedia.1914-1918-online.net/article/occupation-during-and-after-the-war-ottoman-empire/) · [Ottoman grand viziers](https://www.worldstatesmen.org/Turkey.html)

In Kars, the local South-Western Caucasus Government overlapped with British military rule in early 1919. Armenian administration followed in April, and Turkish forces took Kars in October 1920. The Moscow and Kars treaties addressed the boundary in 1921. In Alexandretta, the League of Nations statute gave the district a distinct status with external affairs still linked to Syria. The Hatay State formed in 1938 and its assembly approved incorporation into Türkiye in June 1939. Syrian accounts and diplomatic records are needed to expand the coverage of the dispute. [Kars history](https://islamansiklopedisi.org.tr/kars) · [League of Nations statute](https://www.worldstatesmen.org/Hatay-Statute1937.pdf) · [Hatay negotiations](https://belleten.gov.tr/tam-metin/1855/tur)

The Straits Commission’s chronology dates the end of its practical operations to 30 September 1936. The Montreux Convention was signed on 20 July and took effect on 9 November. The database preserves these dates separately in the commission’s evidence. [Lausanne Convention on the Straits](https://treaties.un.org/doc/Publication/UNTS/LON/Volume%2028/v28.pdf) · [Montreux Convention](https://treaties.un.org/doc/Publication/UNTS/LON/Volume%20173/v173.pdf) · [Commission chronology](https://www.worldstatesmen.org/Turkey.html)

The OSCE final report reproduces the official national results of the 28 May 2023 presidential runoff. Recep Tayyip Erdoğan received 27,834,589 votes (52.18%) and Kemal Kılıçdaroğlu received 25,504,724 (47.82%). These figures appear in the executive presidency evidence. Structured election returns, candidate endorsements and dated party and coalition affiliations remain open. [OSCE report, annex on final results](https://odihr.osce.org/sites/default/files/f/documents/1/f/553966.pdf) · [November 2026 presidency statement](https://www.iletisim.gov.tr/turkce/haberler/detay/cumhurbaskani-erdoganin-yunanistan-cumhurbaskani-tasulas-ile-gorusmesine-iliskin-aciklama)

Turkish and English institutional and specialist publications provide the initial evidence. Wikipedia and Wikidata supplied research leads. For follow-up, the TDV entries cite Ottoman archives and regional studies that can fill provincial and hereditary successions. Relevant Armenian, Kurdish, French, Greek, Italian, Russian and Syrian sources can clarify local authority and changing boundaries. [Van](https://islamansiklopedisi.org.tr/van) · [Bitlis](https://islamansiklopedisi.org.tr/bitlis) · [Cizre](https://islamansiklopedisi.org.tr/cizre) · [Ottoman officeholder discovery](https://en.wikipedia.org/wiki/List_of_Ottoman_grand_viziers) · [Türkiye on Wikidata](https://www.wikidata.org/wiki/Q43)

## Query the overlapping governments in 1922

```sql
SELECT DISTINCT tenure_id, authority_holder, role_label, authority_basis,
       start_display, end_display, source_url, locator
FROM authority_with_source
WHERE tenure_id IN ('tr-ankara-assembly', 'tr-istanbul-allied-formal',
                    'tr-ottoman-vizier-ahmed-tevfik-pasa-21-oct-1920')
ORDER BY tenure_id, source_url;
```
