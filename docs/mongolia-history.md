# Mongolia governing history

Mongolia is eighteenth in the surface-area queue. The initial review covers present-day Mongolia from 1526 through November 2026. The database keeps dates before 1526 for tenures that may cross the cutoff. Historical jurisdictions have separate entries and geographic links. [Research queue](world-history.md#research-order) · [Coverage register](../data/world-history/coverage_review.csv)

## Periods and evidence

- **Mongol khagans and regional khanates.** The records distinguish the title of great khan from the regional authorities of the Khalkha and the western Oirats. Dayan Khan’s terminal year has two reported alternatives, 1517 and 1543. The alternatives cross the research cutoff and can overlap the recorded start for Bodi Alagh Khan. Mongolian-language sources describe the early Tüsheet and Zasagt authorities and the creation of the Sain Noyon aimag in 1725. [Dayan Khan in Mongolian](https://web.archive.org/web/20230608093957/https://mongoltoli.mn/history/h/110) · [Dayan Khan in Britannica](https://www.britannica.com/biography/Dayan-Khan) · [Govi-Altai provincial history](https://web.archive.org/web/20200129055511/http://govi-altai.gov.mn/208/item/196)
- **Dzungar and Qing authority.** The 1691 Dolon Nor convention established Qing overlordship for the participating Khalkha princes. Galdan’s incursions into parts of central Mongolia continued until his defeat in 1696, and Dzungar rule continued in the west. The records link Qing authority to the banner system and preserve separate jurisdictions for the imperial residents of Khüree, the military governors of Uliastai, and the commissioners at Khovd. The Uriankhai frontier entry points to upper Yenisei research in present-day Tuva. [Dolon Nor and the Qing frontier](https://countrystudies.us/mongolia/25.htm) · [Qing and Oirat conflicts](https://www.britannica.com/place/Mongolia/The-ascendancy-of-the-Manchu) · [Dzungar rulers](https://www.worldstatesmen.org/China.html#Dzungar) · [Administrative officeholders](https://www.worldstatesmen.org/Mongolia.htm)
- **Independence, occupation and the 1921 revolution.** The Bogd Khan’s first government, its restoration, Chinese supervision under the 1915 autonomy settlement, Chinese occupation and formal incorporation, White Russian military power, and the People’s Provisional Government in Altanbulag occupy separate scopes. The Dauria Congress’s proposed federation is recorded as a claim. The 1919 troop deployment and formal incorporation in January 1920 have separate dates. [Polity chronology](https://www.archontology.org/nations/mongolia/01_polity.php) · [Independence and revolution](https://www.britannica.com/place/Mongolia/Independence-and-revolution) · [The provisional government and the Bogd Khan’s continuing role](https://countrystudies.us/mongolia/27.htm)
- **The People’s Republic and constitutional transition.** A June 1924 government act introduced the republican form. The First Great Hural adopted the first Constitution in November. Published sources differ by a day on this adoption, so the record uses month precision. The People’s Republic entries include state, cabinet, and governing party offices. The 1945 independence referendum and the 1946 recognition by the Republic of China are distinct events in the historical sources. The People’s Great Hural adopted the current constitutional framework on 13 January 1992. It entered into force the following month. [First Great Hural](https://countrystudies.us/mongolia/27.htm) · [Republican heads of state](https://www.archontology.org/nations/mongolia/00_1924_92_td_s.php) · [1945 referendum and 1946 recognition](https://countrystudies.us/mongolia/30.htm) · [Constitution](https://www.constituteproject.org/constitution/Mongolia_2001)
- **Presidential and cabinet offices since 1992.** The database records the presidency under the new Constitution, the first direct presidential election in 1993, and prime ministerial successions, including acting intervals. Parliament selected Nyam-Osoryn Uchral as prime minister on 30 March 2026. The government reported the handover of its seal on 31 March. Parliament accepted Ukhnaagiin Khürelsükh’s resignation on 19 November 2026, when Article 37 transferred the exercise of presidential powers to Speaker Sandagiin Byambatsogt. The state seal was handed over on 20 November. [Post-1992 presidential chronology](https://www.archontology.org/nations/mongolia/00_1992_td_s.php) · [Government seal handover in Mongolian](https://mongolia.gov.mn/news/view/27528/mn) · [Presidential handover in Mongolian](https://news.mn/r/2900605/) · [Parliamentary resignation and succession](https://www.mongoliaweekly.org/post/why-president-khurelsukh-resigned-and-what-happens-next)

Mongolian and English were the main research languages. Wikipedia and Wikidata helped locate alternate names and sources. The database cites the publications used to support each field. [Mongolian prime minister discovery entry](https://mn.wikipedia.org/wiki/Монгол_Улсын_Ерөнхий_сайд) · [Mongolia on Wikidata](https://www.wikidata.org/wiki/Q711) · [Source register](../data/world-history/source.csv)

## Query competing authorities in 1921

Build the database with `python3 scripts/build_world_history.py`. The query lists the authorities of three institutions active in 1921. Use the displayed dates for overlap within the year. Some tenures have more than one scope citation.

```sql
SELECT territory, authority_holder, authority_basis, start_display, end_display, source_url
FROM authority_with_source
WHERE territory_id IN (
    'hist-mn-bogd-state', 'hist-mn-ungern-administration', 'hist-mn-altanbulag-government'
  )
  AND start_min_year <= 1921
  AND (end_max_year >= 1921 OR end_status = 'ongoing')
ORDER BY territory_id, start_min_year, tenure_id, source_url;
```

The `authority_evidence` table links dates and accession methods to source-specific locators. The `authority_policy_with_source` view traces adoption of the 1924 and 1992 constitutions to the respective legislatures and links the 2026 tax reform proposal to Uchral’s parliamentary address. [Parliamentary address in Mongolian](https://mongolia.gov.mn/news/view/27529)

## Open research

- Verify early Khalkha and Oirat successions, exact banner jurisdictions, and geographically specific evidence for Mongolia’s present-day borders. The western Khalkha study in `Historia Mongolarum` and the Mongolian Historical Explanatory Dictionary provide points of departure. [Western Khalkha study](https://journal.num.edu.mn/HistMon/article/view/5593)
- Extend Khovd, Uriankhai and other frontier rosters. Verify the scope of the Bogd Khan’s claims and administration, including the western frontier, and examine local authority during the 1932 uprisings. [Upper Yenisei and Tuva](https://www.britannica.com/place/Tyva) · [1932 uprisings](https://countrystudies.us/mongolia/29.htm)
- Retrieve official returns for the 1945 referendum and later parliamentary and presidential elections. Verify party and coalition affiliations by tenure, subnational and cabinet appointments, and early direct presidential inauguration dates.
