# United Kingdom authority history

The United Kingdom is 78th in the surface-area research queue. This initial review covers 1526–2026 across the jurisdictions that became the present United Kingdom. It also documents historical Irish offices where they help explain shared authority, partition and the 1922 change in borders. Independence-era Ireland has its own entry in the research queue. [UK governing chronology](https://www.worldstatesmen.org/United_Kingdom.html) · [Irish governing chronology](https://www.worldstatesmen.org/Ireland.htm)

The [United Kingdom political feature review](united-kingdom-compass-review.md) links these jurisdictions and authorities to observed and reviewed atlas features from 1800.

## Separate Crowns, unions and territorial change

- The batch reuses England’s existing Crown tenures and supplements them with Tudor joint rule, regency and concurrent authorities during the Civil Wars. Scotland has its own Crown record, including regents, the 1603 personal union, rival Commonwealth and royal authority, the Restoration and the 1707 parliamentary union. The Scottish Crown and Parliament retained their institutional identity after James VI of Scotland also became James I of England. The later Acts of Union created Great Britain with effect from 1 May 1707. Scottish and English dates in early timelines can use different calendar conventions. [Royal Household, Scottish Crown](https://www.royal.uk/scottish-monarchs-ad400-1603) · [UK Parliament, 1707 Act of Union](https://www.parliament.uk/about/living-heritage/evolutionofparliament/legislativescrutiny/act-of-union-1707/) · [Early chronologies](https://www.worldstatesmen.org/United_Kingdom.html)
- Wales records the Council of Wales and the Marches, its Lord Presidents and the jurisdictional changes set out in the Tudor Laws in Wales legislation. Irish records include the late Lordship, Kingdom, local Ó Néill and Ó Domhnaill authorities, Confederate and Parliamentary administrations, the 1689 Jacobite government and Revolutionary Dáil. The 1800 legislation took effect on 1 January 1801, forming the United Kingdom of Great Britain and Ireland. The Irish Free State’s establishment changed its territorial scope in 1922. The 1927 Act updated the title of Parliament. [Laws in Wales Act 1535](https://www.legislation.gov.uk/aep/Hen8/27/26/contents) · [Laws in Wales Act 1542](https://www.legislation.gov.uk/aep/Hen8/34-35/26/contents) · [Union with Ireland Act](https://www.legislation.gov.uk/apgb/Geo3/39-40/67/contents) · [Anglo-Irish Treaty](https://www.difp.ie/volume-1/1921/anglo-irish-treaty/214/) · [1927 Titles Act](https://www.legislation.gov.uk/ukpga/Geo5/17-18/4/enacted)
- Northern Ireland records the original Stormont government, the direct-rule periods, the short 1974 executive, and the First Minister and deputy First Minister under the Belfast Agreement. Their present offices operate jointly, with separate records. Scotland and Wales have their own devolved government records, including acting terms and changes in office titles. Historical and contemporary geographic links preserve the distinction between UK institutions and government in overseas territories and the Crown Dependencies. [Government of Ireland Act 1920](https://www.legislation.gov.uk/ukpga/Geo5/10-11/67/contents) · [Belfast Agreement](https://www.gov.uk/government/publications/the-belfast-agreement) · [Crown Dependencies](https://commonslibrary.parliament.uk/research-briefings/cbp-8611/) · [Overseas Territories](https://commonslibrary.parliament.uk/research-briefings/cbp-9707/)
- The Great Britain and UK executive chronologies cover principal ministers and prime ministers from Robert Walpole onward, the overlapping Prince Regency, the 1936 succession and the Crown and Cabinet in 2026. Andy Burnham’s GOV.UK biography records his appointment on 20 July 2026. December cabinet directories supply officeholder snapshots where an appointment date remains unverified. The devolved records include John Swinney, Rhun ap Iorwerth, Michelle O’Neill and Emma Little-Pengelly. [Past prime ministers](https://www.gov.uk/government/history/past-prime-ministers) · [Burnham biography](https://www.gov.uk/government/people/andy-burnham) · [Royal Household](https://www.royal.uk/the-king) · [Scottish Government](https://www.gov.scot/about/who-runs-government/first-minister/biography-john-swinney/) · [Welsh Government](https://www.gov.wales/rhun-ap-iorwerth-ms) · [Northern Ireland Executive Office](https://www.executiveoffice-ni.gov.uk/articles/executive-office-ministers)

## Elections and policy

- The 4 July 2024 Commons returns include all 650 constituency records and all 4,515 candidate records from the original Commons Library CSV files. Candidate votes sum to each constituency total and to 28,809,340 valid votes nationally. The constituency file records 116,253 invalid votes and an electorate of 48,224,212. The national seat and vote summaries preserve the source’s party codes and names. The constituency file gives Labour 411 seats. [Commons Library election briefing and source files](https://commonslibrary.parliament.uk/research-briefings/cbp-10009/)
- The 7 May 2026 Scottish Parliament records include all 73 constituency winners and 437 candidate tallies, 138 regional party or individual returns in eight regions, and all 56 regional members. The individual votes agree with the workbook’s vote cells in the two Falkirk constituencies. In Falkirk East and Linlithgow the candidate sum is 27 above the workbook’s cast-minus-rejected figure, and in Falkirk West it is 27 below. The national constituency total still reconciles to 2,297,209. The detailed regional vote cells sum to 2,302,894 and the worksheet total includes 6,137 rejected papers. The workbook’s Summary carries the inclusive 2,309,031 into its regional vote-share calculations and lists rejected papers separately. [Scottish Parliament returns](https://www.parliament.scot/msps/elections/2026-election-results) · [Electoral Management Board workbook](https://www.emb.scot/downloads/file/1201/full-analysis-of-2026-results)
- The 7 May 2026 Senedd records cover all 16 six-member constituencies, 161 party or individual ballot returns and all 96 elected members. The 1,255,914 valid votes reconcile across the constituency tables. Plaid Cymru won 43 seats. Rhun ap Iorwerth took office as First Minister on 12 May. [Senedd Research, detailed return](https://research.senedd.wales/media/v4njg01m/senedd-election-2026.pdf) · [First Minister’s biography](https://www.gov.wales/rhun-ap-iorwerth-ms)
- Selected policy records cover the 1832 Reform Act, the NHS launch, European Communities membership and withdrawal legislation, and statements from the current executives. They distinguish legislation, implementation and proposals. [1832 Reform Act](https://www.parliament.uk/about/living-heritage/evolutionofparliament/houseofcommons/reformacts/overview/reformact1832/) · [NHS history](https://www.parliament.uk/about/living-heritage/transformingsociety/livinglearning/coll-9-health1/coll-9-health/) · [Withdrawal Act 2018](https://www.legislation.gov.uk/ukpga/2018/16/contents) · [Burnham letter](https://www.gov.uk/government/publications/pm-letter-to-liaison-committee-on-ai-30-november-2026)

## Query the shared database

Build with `python3 scripts/build_world_history.py`. Run these queries against `build/world-history.sqlite3`.

Find the three Crown offices of James I and VI.

```sql
SELECT territory, authority_holder, role_label, start_display, end_display, source_url
FROM authority_with_source
WHERE actor_id = 'world-james-i'
  AND territory_id IN ('hist-england', 'hist-uk-scottish-crown', 'hist-uk-kingdom-ireland')
ORDER BY start_min_year, territory;
```

Look up a constituency and its candidates in the 2024 general election.

```sql
SELECT o.actor_label, o.summary, s.url, o.locator
FROM policy_observation o
JOIN source s ON s.id = o.source_id
WHERE o.id = 'uk-ge-2024-constituency-w07000081'
   OR o.id LIKE 'uk-ge-2024-candidate-w07000081-%'
ORDER BY o.id;
```

Compare the two Falkirk returns and their source notes.

```sql
SELECT o.actor_label, o.summary, s.url, o.locator
FROM policy_observation o
JOIN source s ON s.id = o.source_id
WHERE o.id LIKE 'uk-scot-2026-constituency-falkirk-%'
ORDER BY o.id;
```

Read the votes and elected members in one Senedd constituency.

```sql
SELECT o.actor_label, o.summary, s.url, o.locator
FROM policy_observation o
JOIN source s ON s.id = o.source_id
WHERE o.id LIKE 'uk-wales-2026-list-bangor-conwy-mon-%'
   OR o.id LIKE 'uk-wales-2026-member-bangor-conwy-mon-%'
ORDER BY o.id;
```

## Remaining research

Verify historical accession dates and acting intervals, geographic changes during the Civil Wars, complete Irish and Welsh local office rosters, and historical and current dependencies and overseas authorities. Extend returns before 2024, early devolved and local elections, complete party list rosters and individual cabinet appointments. Add party and government profiles with dated economic and social policy evidence.
