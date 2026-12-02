# Solomon Islands authority history

Solomon Islands (`m49-090`) is number 138 in the project’s surface-area queue. This initial review covers governing authority in present Solomon Islands from 1526, including older island communities and cross-border administrations. The earliest evidence describes local institutions and a bounded settlement. Named precolonial offices and their exact dates remain sparse. [Project scope](world-history.md)

## Jurisdictions and governing authority

- Roviana Lagoon and Malaita have geographically scoped customary authorities. The settlements at Gracioso Bay on Nendö have separate and short-lived Spanish expedition offices in 1595. The Maʻasina Ruru movement on Malaita and the Moro Movement’s council and chiefs on Guadalcanal have their own records. The sources differ on when Maʻasina Ruru’s active period began and ended. [Nusa Roviana](https://en.wikipedia.org/wiki/Nusa_Roviana) · [Making Mala](https://press.anu.edu.au/publications/making-mala) · [Maasina Rule](https://www.britannica.com/topic/Maasina-Rule) · [Moro Movement](https://en.wikipedia.org/wiki/Moro_Movement)
- The German and British jurisdictions had changing island boundaries. The 1899 agreement transferred Choiseul, Isabel, Shortland, Treasury and Ontong Java with effect in 1900. Buka and Bougainville stayed with German New Guinea. The records distinguish British resident commissioners, the Western Pacific High Commission, British wartime administration, Japanese-controlled localities and Allied military zones. Cross-border German New Guinea and Bougainville records reuse their existing scopes and relevant shared actors. [Island and protectorate chronology](https://www.worldstatesmen.org/Solomon_Islands.html)
- The Governing Council and chief ministers precede self-government in 1976 and independence on 7 July 1978. The national records distinguish the constitutional monarch, governors-general, prime ministers, parliamentary officeholders and the regional assistance mission. Selected premiers and Honiara offices are recorded within nine provincial scopes and the capital city’s separate jurisdiction. [Independence Order](https://www.legislation.gov.uk/uksi/1978/783/made) · [Constitution](https://www.constituteproject.org/constitution/Solomon_Islands_2018) · [Provincial and city chronology](https://www.worldstatesmen.org/Solomon_prov.html)

## 2024 results and subsequent accessions

- The Electoral Commission’s public results application publishes 334 candidate entries across all 50 parliamentary constituencies. Their reported votes total 346,027. The separately published table names 49 parliamentary declarations. The database joins each to its corresponding locality and leading candidate, retaining 25 candidate-name variants and the two spellings Ranongga and Rannogga. The same table records 121 provincial and 11 Honiara winners, plus three uncontested rows, 42 rows for no provincial election and the deferred Duidui provincial row. [Public results application](https://solomonelections.net/results) · [Electoral Commission declaration table](https://siec.gov.sb/elections/list-of-constituencies-and-winners/)
- North Malaita is the only parliamentary count missing from the separate 49-line national list. The public return gives Daniel Suilea Waneoroa 2,538 votes and Jimmy Lusibaea 2,259. Parliament’s own current directory confirms Waneoroa’s seat. It contains 49 printed member cards, which are preserved as a retrieval snapshot independently of the 50 constituencies and general-election returns. Mary Daniella Zae Garu’s West Guadalcanal by-election on 4 June 2025 and oath on 14 July are independently documented in the parliamentary record. [North Malaita public return](https://api.solomonelections.com/api/results/96a2cfacfb944ff5bd38eef470822a6b?type=NGE&year=2024) · [Parliament directory](https://parliament.gov.sb/members/themembers/) · [Garu oath](https://parliament.gov.sb/media/pressrelease/?post=138)
- Jeremiah Manele won the parliamentary secret ballot on 2 May 2024 by 31–18 with one member absent. The 7 May 2026 no-confidence vote against him passed 26–22 with two absent. Sources agree on the vote and Wale’s subsequent accession and give different dates for Manele’s formal removal or end of office. The office record retains May 2026 as the endpoint and explains the published dates. On 15 May Governor-General David Tiva Kapu declared Matthew Cooper Wale elected 26–22 with one spoiled ballot and one absence. Wale took a separate oath at Government House that afternoon. [2024 election](https://www.rnz.co.nz/international/pacific-news/515780/jeremiah-manele-is-new-solomon-islands-prime-minister) · [7 May 2026 vote](https://www.rnz.co.nz/news/pacific_solomon-islands/594561/solomon-islands-pm-jeremiah-manele-ousted-after-just-over-two-years-in-power) · [Official 15 May declaration](https://parliament.gov.sb/media/pressrelease/?post=230) · [15 May oath](https://english.news.cn/20260515/cd6c6b826cf146beaf252181b69ffbe1/c.html)
- The initial Wale cabinet observation distinguishes seven earlier appointments and the 17 May oath of 16 ministers. A separate August report confirms three departures. On 7 September the Parliamentary Clerk reported that Manasseh Maelanga had withdrawn his later notice of no confidence before it was moved. [Cabinet formation](https://pmn.co.nz/read/pacific-region/pm-wale-completes-cabinet-as-new-govt-takes-shape-amid-shifting-political-loyalties-in-solomons) · [Withdrawal notice](https://parliament.gov.sb/media/pressrelease/?post=234)

## Policy records

- Wale’s original 25 September 2026 UN speech outlines stated priorities for education, health, infrastructure, public finance and constitutional change. The 2 December report separately records the government’s announcement of a planned 4 December free education launch. The treaty with Australia is recorded at signature on 25 November. The programme, planned launch and signature have separate dates and source stages. [UN speech](https://gadebate.un.org/sites/default/files/gastatements/81/sb_en.pdf) · [December reporting](https://www.rnz.co.nz/news/pacific/2947088/solomon-islands-government-to-unveil-free-education-plan-after-australia-treaty)
- The Bills and Legislation Committee’s September account records its recommendation for wider consultation on the Mineral Resources Bill 2025 and the disagreement over estimated government revenue. The citizenship committee notice schedules hearings for 28 October 2026. Each observation is attached to the committee and its stated procedural stage. [Minerals consultation](https://parliament.gov.sb/media/pressrelease/?post=235) · [Citizenship hearing notice](https://parliament.gov.sb/media/pressrelease/?post=240)

## Verify in the shared database

```sql
SELECT territory, authority_holder, role_label, capacity, start_display, end_display
FROM authority_with_source
WHERE tenure_id LIKE 'sb-%' AND territory_id LIKE 'hist-sb-%'
ORDER BY territory, start_min_year, tenure_id;
```

```sql
SELECT count(*) AS candidate_rows,
       count(DISTINCT json_extract(summary, '$.constituency')) AS constituencies,
       sum(json_extract(summary, '$.candidate_votes')) AS reported_candidate_votes
FROM policy_observation
WHERE id LIKE 'sb-%' AND kind = 'solomon-islands-siec-candidate-return';
```

```sql
SELECT kind, count(*) AS records
FROM policy_observation
WHERE id LIKE 'sb-%' AND kind IN (
    'solomon-islands-siec-national-declaration-list-entry', 'solomon-islands-parliament-directory-entry',
    'solomon-islands-siec-provincial-declared-winner', 'solomon-islands-siec-honiara-declared-winner',
    'solomon-islands-siec-uncontested-provincial-seat', 'solomon-islands-siec-deferred-provincial-election'
)
GROUP BY kind
ORDER BY kind;
```

```sql
SELECT p.statement_date, p.kind, p.summary, s.url, p.locator
FROM policy_observation AS p
JOIN source AS s ON s.id = p.source_id
WHERE p.id IN (
    'sb-2026-manele-order-paper', 'sb-2026-manele-no-confidence-ballot',
    'sb-2026-wale-secret-ballot', 'sb-2026-wale-oath', 'sb-2026-motion-against-wale-withdrawn'
)
ORDER BY p.statement_date,
         CASE WHEN p.id IN ('sb-2026-manele-order-paper', 'sb-2026-wale-secret-ballot') THEN 0 ELSE 1 END;
```

Further research includes separately dated Indigenous leaders and institutions, earlier island and colonial district files, wartime local authority, the 2024 North Malaita declaration and full chamber opening oath roster, certified national and provincial turnout categories, formal cabinet appointment and removal instruments, and policy implementation.
