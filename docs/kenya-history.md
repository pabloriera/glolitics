# Kenya governing history

Kenya is **45th** in the surface-area queue. This initial review follows governing authority from **1526 onward** in present-day Kenya and related historical jurisdictions. The [shared CSV tables and SQLite schema](../data/world-history/) record individual and collective authorities, territorial scope, dates and sources. The [coverage register](../data/world-history/coverage_review.csv) identifies gaps for each scope.

| Period or scope | Published coverage | Research still open |
| --- | --- | --- |
| Sixteenth to nineteenth centuries, coast | Named sultans at Pate and Mombasa, Fort Jesus and its captains-major, Omani governors, the Mazrui succession, Zanzibar’s coastal administration, and local rulers and German and British protectorates at Witu. The Gedi and Lamu entries record where to look for early civic authorities. | Check early rulers, compare versions of coastal chronicles, and map the changing extent of influence between Mombasa, Malindi, Pate, Lamu and neighboring ports. |
| Inland and customary authorities | Named Wanga, Nandi and Maasai leaders, precolonial and colonial changes, and Mijikenda councils that set rules for access to kaya forests. Kikuyu, Luo and Turkana local institutions have separate research entries. | Verify early dated leadership, substantive powers held by individuals or councils, and the reach of authority across villages and generations. |
| 1887–1963 | Chartered company, British commissioners and governors, coastal protectorate, changes at the Jubaland boundary, Italian occupation in selected northern localities, colonial emergency and Mau Mau leadership, and the transition to self-rule. | Gather district officeholders and governing decisions, verify local handovers, and document the limits of authority in wartime and during anticolonial resistance. |
| 1963 onward, national | Independent premiership, governor-general, monarchy and republic, presidential successors, the 2008–2013 coalition premiership, the 2022 presidential result and 2024 deputy presidency transition. National sources include dated officeholding in November and December 2026. | Verify earlier and more recent mandates and intra-term changes, gather full election returns and party affiliations, and trace cabinets and policy decisions. |
| Devolution and counties | Seven independence-era regional assembly presidencies, Nairobi city council, all 47 names on the current Council of Governors directory, published 2022 winning totals for 45 counties, and a modern local council attestation in Mumias East. | Gather exact oath and departure dates, earlier governor and deputy successions, full candidate results, the separate Mombasa and Kakamega returns, and ward-level authorities. |
| Territorial disputes | Competing Kenyan and Ugandan positions at Migingo and the maritime boundary dispute between Kenya and Somalia. Ilemi Triangle evidence is linked from the South Sudan review. | Verify surveyed bounds and the dates and areas of enforcement or administration in each dispute. |

The Portuguese officers at Fort Jesus and the sultans in Mombasa have separate jurisdictions. Yusuf ibn Hasan is recorded both as sultan and for his reported seizure of the fort. The compiled chronology places the end of Mazrui rule in **1837**. Britannica dates the Sultan of Zanzibar’s eventual control to **1840**. The later British coastal protectorate and the Sultan’s nominal jurisdiction coexisted. The **8 October 1963** agreement took effect at Kenyan independence on **12 December 1963**. [Traditional chronologies](https://www.worldstatesmen.org/Kenya_native.html) · [Fort Jesus](https://whc.unesco.org/en/list/1295/) · [Mombasa](https://www.britannica.com/place/Mombasa) · [Independence instruments](https://www.archontology.org/nations/kenya/01_polity_1958.php)

Kenya’s **9 August 2022** presidential election result was announced on **15 August**. The announced figures were **7,176,141 (50.49%)** for William Ruto, **6,942,930 (48.85%)** for Raila Odinga, **61,969 (0.44%)** for George Wajackoyah, and **31,987 (0.23%)** for David Mwaure. The Supreme Court upheld the result on **5 September**, and Ruto took office on **13 September**. [National candidate totals](https://statskenya.co.ke/at-stats-kenya/about/kenya-general-elections-presidential-results-and-voter-turnout-2022/140/) · [Court decision reporting](https://www.bbc.com/news/world-africa-62785434) · [Presidential chronology](https://www.archontology.org/nations/kenya/00_1964_td_s.php)

The **23 August 2022** gazette lists winning governor and deputy tickets, party names or independent status, and winning vote totals. The current governor directory was retrieved on **1 December 2026**. Entries preserve that observation with open installation dates where additional evidence is needed. Meru illustrates why the two records matter. The gazette lists Kawira Mwangaza as governor-elect and Isaac Mutuma M’Ethingia as her deputy, and the later directory lists Mutuma as governor. [2022 Kenya Gazette, pp. 6701–6703](https://iebc.or.ke/uploads/resources/p3sivVm8LM.pdf) · [Council of Governors directory](https://cog.go.ke/current-governors/)

The political feature review scopes Protectorate, colonial, independent and devolved evidence from 1800, and records recent economic programme choices and remaining gaps. [Kenya political feature review](kenya-compass-review.md)

## Query the Meru election and later officeholder

The query returns one row for the 2022 election and a separate row for the Council of Governors directory.

```sql
SELECT p.name AS holder, o.statement_date AS result_publication,
       x.date_display AS officeholder_observation,
       o.summary AS published_result,
       COALESCE(s.url, g.url) AS source_url
FROM authority_tenure a
JOIN political_actor p ON p.id = a.actor_id
LEFT JOIN authority_attestation x ON x.tenure_id = a.id
LEFT JOIN source s ON s.id = x.source_id
LEFT JOIN authority_policy_link l ON l.tenure_id = a.id
LEFT JOIN policy_observation o ON o.id = l.observation_id
LEFT JOIN source g ON g.id = l.source_id
WHERE a.territory_id = 'hist-ke-county-012' AND a.role_type = 'provincial-governor'
ORDER BY COALESCE(o.statement_date, '2026-12-01'), p.name;
```
