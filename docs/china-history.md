# China authority history

The first China batch adds 243 authority records across 30 scopes. The last 500 years include Ming and Qing imperial governments, concurrent Republican authorities, the People’s Republic of China, and the handovers of Hong Kong and Macao. Earlier research completed for this batch is supplemental. [Coverage register](../data/world-history/coverage_review.csv)

The compass review covers the changing scopes and source series from 1800 through 6 December 2026. It includes a comparison of the mainland 2020–21 economic estimates, the 1945 source attribution, and the separate Taiwan, Hong Kong and Macao series. [China political compass review](china-compass-review.md)

## From 1526 onward

- The late Ming and Qing court chronologies overlap during the seventeenth-century transition. Qing records distinguish Cixi and Ci’an’s joint regencies from the emperors’ formal roles. Puyi’s 1912 abdication and his short-lived restoration claim in 1917 have distinct records. The abdication is a dated policy observation linked to his first tenure. [Ming chronology](https://www.archontology.org/nations/china/ming/00_1368_1644_s.php) · [Qing chronology](https://www.archontology.org/nations/china/qing/00_1636_1912_s.php) · [Cixi](https://www.britannica.com/biography/Cixi) · [Puyi](https://www.britannica.com/biography/Puyi)
- Separate records preserve the Nanjing provisional government, the Beijing and Guangzhou authorities, the National Government based in Nanjing and Chongqing, and the Japanese-backed Reorganized National Government. Li Zongren’s acting appointment is dated through March 1950. His November 1949 departure marks the end of the mainland exercise recorded here. The continuing Republic of China presidential chronology has its own scope after the government relocated to Taiwan. [Beijing chronology](https://www.archontology.org/nations/china/china-roc/00_1912_28_s.php) · [Guangzhou chronology](https://www.archontology.org/nations/china/china-roc/00_1917_25_mg.php) · [Reorganized government chronology](https://www.archontology.org/nations/china/china-roc/00_1940_45_s.php) · [Republic of China presidential chronology](https://www.archontology.org/nations/china/china-roc/00_1948_td_s.php) · [President Lai’s biography](https://english.president.gov.tw/Page/644)
- The state, government, and party chronologies are recorded separately after 1949. The records include the two vice chairs jointly exercising head-of-state functions, the interval when the state presidency was abolished, and the vice premiers jointly carrying out the premier’s duties in 1976. Xi Jinping’s party leadership from 2012 and state presidency from 2013 are different tenures. [Government and party chronology](https://www.worldstatesmen.org/China.html) · [Chinese-language confirmation of Xi’s offices](https://www.gov.cn/yaowen/liebiao/202611/content_7087633.htm)
- Hong Kong’s records connect the last British governor and the first chief executive to the 1997 handover, and include Chief Executive John Lee. Macao’s records include late Portuguese legislative authority, the 1999 handover, and Chief Executive Sam Hou Fai. Macao’s 2024 selection, appointment, and assumption of office have distinct dates in the source. [Hong Kong Joint Declaration](https://www.cmab.gov.hk/en/issues/jd2.htm) · [John Lee](https://www.ceo.gov.hk/en/biography.html) · [Macao Government](https://www.gov.mo/zh-hant/chief-executive/)

Further work includes Southern Ming authorities, local and wartime governing institutions, territorial extents, elections, and military and party offices. Hong Kong and Macao need fuller colonial and chief executive chronologies, including acting and wartime offices where documented. [Research notes by scope](../data/world-history/coverage_review.csv)

## Supplemental earlier history

The earliest named ruler in the batch is Wu Ding at Anyang, with a start around 1250 BCE under the cited chronology. The range for Di Xin’s end preserves two published dates for the fall of the Shang, 1112 and 1046 BCE. Qin Shi Huang’s kingship and imperial rule have separate records linked to the same person. Later records cover selected dynastic rulers and document such overlaps as the Three Kingdoms, the Tang restorations and Wu Zetian’s Zhou, and the Song and Jin courts. [Anyang exhibition](https://asia-archive.si.edu/exhibition/anyang-chinas-ancient-city-of-kings/) · [Shang chronology](https://www.britannica.com/place/China/The-Shang-dynasty) · [Qin Shi Huang](https://www.britannica.com/biography/Qin-Shi-Huang)

This example finds recorded authorities in the Three Kingdoms in 230 CE.

```sql
SELECT territory, authority_holder, start_display, end_display, source_url
FROM authority_with_source
WHERE territory_id IN ('hist-cao-wei', 'hist-shu-han', 'hist-eastern-wu')
  AND start_min_year <= 230 AND end_max_year >= 230
ORDER BY territory;
```
