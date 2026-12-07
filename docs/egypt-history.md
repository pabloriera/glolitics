# Egypt authority history

Egypt ranks 29th in the surface-area research queue. This initial review covers 1526 through November 2026. Some authorities began before 1526 and continued into the window. The separate ancient Egypt records remain available for earlier history. [Political compass and institutional review](egypt-compass-review.md)

| Period | Published authority coverage | Evidence and limits |
| --- | --- | --- |
| 1526–1798 | Ottoman provincial administration, named beylerbeyis, Mamluk household and beylicate power, and selected authorities in Upper Egypt and the eastern Delta | The Turkish TDV encyclopedia documents 16th-century appointees and local shaykhs. World Statesmen supplies a longer governor roster starting in 1699. The provincial record spans periods when individual governors, their precise terms, and the reach of local authority remain uncertain. |
| 1798–1867 | French military government and separate city commands, concurrent Ottoman appointments, British military occupation, restored Ottoman governors, and Muhammad Ali’s dynasty | The Library of Congress country study and World Statesmen document the occupations and succession. The records link Egyptian rule in the Levant, Sudan, and Hejaz to their own geographic scopes. |
| 1867–1953 | Khedives, sultans, kings, regency councils and prime ministers, British agents and high commissioners, and joint Anglo-French financial oversight | The office rosters and polity chronology document the titles and dates. Fuad’s royal proclamation is dated 15 March 1922. The kings roster gives 16 March as the start of his tenure. The title King of Egypt and the Sudan records a formal style used in Egypt, with Sudan’s separate administration recorded under its own territory. |
| 1952–2026 | The Revolutionary Command Council, republican presidencies and premiers, Egypt’s regional executive within the United Arab Republic, and the 2011–2012 military council | The monarchy and its regency overlapped with the Revolutionary Command Council in 1952–1953. The two-country United Arab Republic ended in 1961. Egypt continued to use that name until 1971. November 2026 sources attest the president, prime minister, and Cairo governor. |

The Suez Canal Company concession, the Egyptian Suez Canal Authority, and the Anglo-French military presence at Port Said and Port Fuad each have their own records. The Sinai entries include the 1956 and 1967 occupations and the staged withdrawal under the 1979 treaty. The two Taba entries cover positions put to arbitration from the September 1986 arbitration agreement to the September 1988 award. The precise handover date and local possession still require their own evidence. Egyptian administration of Gaza, its interruption during the 1956 Suez crisis, and the All-Palestine Government’s wider claim are recorded separately.

Abdel Fattah al-Sisi’s presidency is recorded continuously from 8 June 2014. The Arabic National Election Authority returns document the 2018 reelection and the December 2023 vote. The Authority labels the latter archive “2024” and reports 39,702,451 votes for al-Sisi, 1,986,352 for Hazem Omar, 1,776,952 for Farid Zahran, and 822,606 for Abdel Sanad Yamama, totaling 44,288,361 valid votes. The election returns are cited alongside the presidency while the worldwide election tables await implementation. Mostafa Madbouly’s premiership is continuous from June 2018 through the February 2026 cabinet reshuffle and the November 2026 attestation. [2018 result](https://www.elections.eg/archive/pres-2018/pres-results-2018) · [December 2023 result](https://www.elections.eg/archive/pres-2024/pres-2024-result) · [Cabinet approval](https://english.ahram.org.eg/NewsContent/1/64/562143/Egypt/Politics-/Egypt;s-House-of-Representatives-approves-cabinet-.aspx)

The [coverage register](../data/world-history/coverage_review.csv) records open work for each scope. Follow-up includes 16th- and 17th-century Ottoman appointees, provincial and customary authority, the exact extent of the French and British occupations, and successive local offices in Gaza, Sinai, and Lower Nubia. Research leads include the Turkish encyclopedia’s biographical references, Ilana Feldman’s use of Gaza’s civil service records, and Arabic archives of official election results. Arabic and French Wikipedia and Wikidata supported discovery. Published evidence includes sources in Arabic, Turkish and English.

## Query overlapping authority in 1952

This query returns the king, guardianship council and Revolutionary Command Council with separate scope and evidence. Use the returned dates to check the overlap within 1952.

```sql
SELECT territory, authority_holder, role_label, authority_basis,
       start_display, end_display, source_url, locator
FROM authority_with_source
WHERE tenure_id IN (
    'eg-king-egypt-sudan-fuad-ii-26-jul-1952',
    'eg-fuad-guardianship-council',
    'eg-rcc-collective'
)
ORDER BY tenure_id, source_url;
```

## Core sources

- Ottoman administration and provincial officeholders. [TDV history of Egypt](https://islamansiklopedisi.org.tr/misir#2-osmanli-donemi) · [Biography of Hadım Süleyman Pasha](https://islamansiklopedisi.org.tr/suleyman-pasa-hadim) · [World Statesmen chronology](https://www.worldstatesmen.org/Egypt.html)
- Monarchy, regencies and republican offices. [Archontology](https://www.archontology.org/nations/egypt/) · [Egypt country study](https://countrystudies.us/egypt/)
- The canal, international agreements and the boundary dispute. [Suez Canal Authority history in Arabic](https://www.suezcanal.gov.eg/Arabic/About/SuezCanal/Pages/CanalHistory.aspx) · [Nile waters agreement](https://treaties.un.org/doc/Publication/UNTS/Volume%20453/volume-453-I-6519-English.pdf) · [Egypt–Israel peace treaty](https://treaties.un.org/doc/Publication/UNTS/Volume%201136/volume-1136-I-17813-English.pdf) · [Taba award](https://legal.un.org/riaa/cases/vol_XX/1-118.pdf)
- Civil and claimed authority in Gaza. [Governing Gaza](https://www.dukeupress.edu/governing-gaza) · [The Rise and Fall of the All-Palestine Government in Gaza](https://web.archive.org/web/20130514063910/http://www.palestine-studies.org/enakba/diplomacy/Shlaim%2C%20The%20Rise%20and%20Fall%20of%20the%20All%20Palestine%20Govt.pdf)
