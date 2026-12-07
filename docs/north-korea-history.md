# Democratic People's Republic of Korea authority history

This is the initial review for the Democratic People’s Republic of Korea, ranked 97th by surface area. It covers the period from 1526 onward. Pre-partition authorities have geographic links to both modern Korean states, so the Republic of Korea review can reuse them. The geographic links describe the scope of the historical sources and the dates reflect the governing offices or control recorded by each source. [Research scope](world-history.md#research-order)

The [North Korea political feature review](north-korea-compass-review.md) records comparative source choices and local implementation evidence from 1800 through 6 December 2026.

## Historical and subnational authorities

- The Joseon royal chronology begins with Jungjong, whose reign crosses 1526. It includes named regents and distinguishes Gojong’s royal and imperial roles. The 1907 records distinguish the crown prince’s delegated authority, the effective change of ruler and his subsequent formal enthronement. [Annals of the Joseon Dynasty](https://sillok.history.go.kr/) · [Joseon kings](https://archontology.org/nations/korea/00_1392_1897_s.php) · [Korean emperors](https://www.archontology.org/nations/korea/00_1897_1910_s.php)
- Japanese treaty authority and resident-generals, colonial governor-generals, and the Korean provisional authorities in exile have separate records. The annexation treaty was signed on 22 August 1910 and took effect upon publication on 29 August. The review distinguishes local changes of control in August 1945 from the formal Japanese handover in southern Korea on 9 September. [1905 Convention](https://worldjpn.net/documents/texts/pw/19051117.T1E.html) · [1910 annexation treaty](https://worldjpn.net/documents/texts/pw/19100822.T1E.html) · [Peninsular chronology](https://www.worldstatesmen.org/Korea_South.htm)
- The Soviet occupation zone has dated military and civil administrators, alongside northern Korean committees and the People’s Assembly. The DPRK’s first constitution was adopted on 8 September 1948 and the state was proclaimed on 9 September. Wartime records cover DPRK authority in parts of southern Korea, United Nations Command in occupied areas of northern Korea, and the later armistice institutions. [Northern occupation chronology](https://www.archontology.org/nations/korea/korea_north/00_1945_48.php) · [1948 polity chronology](https://archontology.org/nations/korea/korea_dprk/01_polity.php) · [Armistice Agreement](https://www.archives.gov/milestone-documents/armistice-agreement-restoration-south-korean-state)
- DPRK records track the formal presidencies, Assembly and Standing Committee offices, Cabinet and its predecessor, National Defence Commission, State Affairs Commission, and Workers’ Party leadership. Pyongyang municipal and Ryanggang provincial offices have dated attestations for the civil and party officials. The Sinuiju regional proposal has a named appointee who never took office. [National chronology](https://www.worldstatesmen.org/Korea_North.htm) · [Pyongyang offices](https://koreanewsservice.com/en-news/remodeled-pyongyang-leather-shoes-factory-inaugurated/) · [Ryanggang offices](https://koreanewsservice.com/en-news/new-teachers-training-college-built-in-ryanggang-province-of-dprk/)

## Assembly and party elections

- The 2014 records include the IPU’s full party and independent seat allocation, totaling 687 seats. The 2019 records include the reported national election and first Assembly selections. The Central Electoral Committee’s turnout figures are attributed to that body. [IPU 2014](https://data.ipu.org/parliament/KP/KP-LC01/election/KP-LC01-E20140309/) · [IPU 2019](https://data.ipu.org/parliament/KP/KP-LC01/election/KP-LC01-E20190310/)
- The 15 March 2026 direct election has a preliminary closing report and a separate Central Election Committee proclamation issued 16 March and carried by KCNA on 17 March. The database contains all 687 numbered districts and their elected deputies, cross-checked against the same release in English and Korean. The committee reported 99.99% turnout among listed electors and 99.93% support among participants. The IPU lists 579 men and 108 women among the 687 deputies. Constituency and party vote totals remain unavailable in these releases. [English proclamation](https://koreanewsservice.com/en-news/press-release-of-central-election-committee/) · [Korean proclamation](https://koreanewsservice.com/politics-military/8951/) · [IPU 2026](https://data.ipu.org/parliament/KP/KP-LC01/election/KP-LC01-E20260315/)
- At the first sitting on 22 March the Assembly elected Kim Jong Un as President of the State Affairs, Jo Yong-won as Speaker, and Pak Thae-song as Premier. The publication on 23 March also names the Cabinet, State Affairs Commission, Standing Committee and senior legal officers. KCNA dispatches dated 1 and 2 December attest to Pak and Kim in their respective offices. [First sitting](https://koreanewsservice.com/en-news/first-day-sitting-of-first-session-of-15th-spa-of-dprk-held/) · [Cabinet list](https://koreanewsservice.com/en-news/cabinet-members-appointed-at-first-session-of-15th-spa-of-dprk/) · [State Affairs Commission](https://koreanewsservice.com/en-news/state-affairs-commission-elected-at-first-session-of-15th-spa-of-dprk/) · [Standing Committee](https://koreanewsservice.com/en-news/standing-committee-of-spa-elected-at-first-session-of-15th-spa-of-dprk/)
- The Ninth Workers’ Party Congress re-elected Kim as general secretary on 22 February 2026. Its published list names Kim and 138 other Central Committee members, plus 111 alternates. Roster entries with identical romanized names retain their separate source positions. The first Central Committee plenum’s leadership selection is dated separately. Associated Press attributes the election announcement to KCNA and reported that independent journalists received no access to the event. [Congress proceedings](https://koreanewsservice.com/en-news/fourth-day-sitting-of-ninth-wpk-congress/) · [Congress roster](https://koreanewsservice.com/en-news/press-release-of-ninth-wpk-congress/) · [First plenum](https://koreanewsservice.com/en-news/press-release-of-first-plenary-meeting-of-ninth-central-committee-of-wpk/) · [Associated Press](https://apnews.com/article/north-korea-kim-jong-un-general-secretary-nuclear-8f86df36dbdfd543a9c4f53e4083761f)

## Policy and constitutional evidence

The Assembly voted on constitutional amendments on 23 March 2026. The Republic of Korea’s Ministry of Unification released a consolidated text on 6 May that incorporates three rounds of amendments since the previously available version. The database records the State Affairs Commission chairman’s designation as head of state in Article 86, the changes to appointments and diplomatic credentials under Article 90, and the language on territory, taxation and health provision. It distinguishes the party program and speech goals from the Assembly’s five-year plan ordinance and budget decision. [Assembly’s second sitting](https://koreanewsservice.com/en-news/second-day-sitting-of-first-session-of-15th-spa-of-dprk-held/) · [Yonhap article comparison](https://www.yna.co.kr/view/AKR20260506104300504) · [38 North analysis](https://www.38north.org/2026/07/consolidating-kims-rule-constitutional-revisions-ideological-reinforcement-and-elite-management/)

## Queries

Display selected formal and party offices held by Kim Jong Un.

```sql
SELECT DISTINCT authority_holder, role_label, authority_basis,
       start_display, end_display, end_status
FROM authority_with_source
WHERE territory_id = 'm49-408'
  AND authority_holder = 'Kim Jong Un'
ORDER BY start_min_year, start_display, role_label;
```

Look up selected names in the 2026 constituency proclamation.

```sql
SELECT o.actor_label AS elected_deputy, o.summary, s.url, o.locator
FROM policy_observation AS o
JOIN source AS s ON s.id = o.source_id
WHERE o.id IN ('kp-election-2026-constituency-1',
               'kp-election-2026-constituency-5',
               'kp-election-2026-constituency-687');
```

## Remaining research

Verify provincial and municipal officeholders and accessions over time, including Joseon frontier officials, colonial governors and wartime civil administrators. Extend the earlier electoral returns, local election rosters and post-election decisions. Seek further primary records for the cumulative constitutional changes and track changes after the documented March 2026 session and June party plenum.
