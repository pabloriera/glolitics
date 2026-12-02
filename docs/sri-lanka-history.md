# Sri Lanka authority history

The initial review compares records from 1526 to the 2 December 2026 source check. Sri Lanka is `m49-144`, rank 119 in the surface-area queue. Earlier published records and tenures that cross 1526 retain their original dates. [Coverage register](../data/world-history/coverage_review.csv) · [Earlier India and Sri Lanka batch](india-sri-lanka-history.md)

| Period or scope | Records and evidence |
| --- | --- |
| Early modern kingdoms | The post-1521 divisions of Kotte, Sitawaka and Raigama, the Jaffna succession, Kandyan rulers, Sitawaka’s period of control in Kandy, and a 1594 claimant. Dates and concurrent courts follow individual sources. [Kotte](https://en.wikipedia.org/wiki/Kingdom_of_Kotte) · [Sitawaka](https://en.wikipedia.org/wiki/Kingdom_of_Sitawaka) · [Jaffna](https://en.wikipedia.org/wiki/Jaffna_Kingdom) · [Kandy](https://en.wikipedia.org/wiki/Kingdom_of_Kandy) |
| Coastal and colonial administration | Portuguese captains and governors at Colombo and Jaffna, Dutch VOC governors and interim council, and British and French wartime commands at Trincomalee. British coastal military and Crown governors are distinct from the independent Kandyan court through the 1815 annexation and the documented Uva–Wellassa resistance thereafter. The earlier batch supplies the colonial councils, the Dominion of Ceylon and national successions. [Authority chronology](https://www.worldstatesmen.org/Sri_Lanka.html) · [Trincomalee](https://www.britannica.com/place/Trincomalee) · [Earlier batch](india-sri-lanka-history.md) |
| Provincial and wartime authority | Governors of the merged North Eastern Province and the successor Northern and Eastern provinces, and dated chief ministers. The Tamil Eelam claim, changing LTTE control, and Indian Peace-Keeping Force control of Jaffna are separate from regular provincial and national office. [Provincial history](https://www.worldstatesmen.org/Sri_Lanka_prov.html) · [LTTE and the civil war](https://www.britannica.com/topic/Liberation-Tigers-of-Tamil-Eelam) · [Northern Provincial Council in Tamil](https://np.gov.lk/ta/%e0%ae%ae%e0%af%81%e0%ae%95%e0%ae%aa%e0%af%8d%e0%ae%aa%e0%af%81/) |
| Contemporary authorities and policy | President Anura Kumara Dissanayake took the oath on 23 September 2024. Harini Amarasuriya was sworn in as prime minister at the 18 November cabinet formation. Parliament first sat on 21 November. Records include its Speakers, selected cabinet portfolios, the 20 April 2026 energy appointment, passage of the 2026 appropriation bill and the Northern governor’s 23 November 2026 Point Pedro hospital needs review. The register distinguishes proposals and deliberations from decisions. [Presidential oath](https://www.dailymirror.lk/breaking-news/Anura-Kumara-Dissanayake-sworn-in-as-Sri-Lanka-s-9th-President/108-292261) · [Cabinet directory](https://www.cabinetoffice.gov.lk/cab/index.php?option=com_content&view=article&id=12&Itemid=11&lang=en) · [Parliament and Speakers](https://data.ipu.org/parliament/LK/LK-LC01/) · [Appropriation vote](https://adaderana.lk/news/115639) · [Hospital needs review](https://np.gov.lk/33-ppt-hospital-eng/) |

## 2024 elections and named mandates

- **Presidential election, 21 September.** The Commission’s signed national results record each of 38 first-preference candidates, 13,319,616 valid votes, 300,300 rejected and 13,619,916 polled. On 22 September, preferences from the same poll were added for the top two candidates. Dissanayake’s 5,634,915 first preferences and 105,264 supplementary preferences produced 5,740,179. Sajith Premadasa’s 4,363,035 and 167,867 produced 4,530,902. The subsequent presidential oath has its own date and source. [First preferences](https://elections.gov.lk/web/wp-content/uploads/2024/09/PRE_2024_Results/All_Island_Result.pdf) · [Supplementary preferences](https://elections.gov.lk/web/wp-content/uploads/2024/09/PRE_2024_Results/All_Island_Preference_Votes.pdf) · [Final combined votes](https://elections.gov.lk/web/wp-content/uploads/2024/09/PRE_2024_Results/All_Island_Final_Votes.pdf)
- **Parliamentary election, 14 November.** The 22 signed district ballot summaries add up to 11,148,006 valid votes, 667,240 rejected, 11,815,246 polled and 17,140,354 registered. The Commission dated its national extract 15 November. It gives the 13 seat-winning entries, with 196 district and 29 national-list mandates. Jathika Jana Balawegaya (NPP) received 6,863,186 votes and 159 seats across both tiers. The national ballot total includes votes for lists that won no seats. [Signed district results](https://elections.gov.lk/Pages/2024/PE_2024_Results.html) · [National extract](https://elections.gov.lk/web/wp-content/uploads/2024/11/PE2024/All_Island_Result.pdf) · [District seat apportionment](https://elections.gov.lk/web/wp-content/uploads/2024/10/PE_2024_No_of_Seats.pdf)
- **Members.** The compiled named roster has 196 original district and 29 original national-list members plus five later replacements. Its counts reconcile by tier and elected grouping with the signed extract, using matches for the TNPF alliance’s ACTC ballot list and the Jaffna independent group. Individual membership dates and reported preferences retain the compiled source label. The primary citations for Gazette Extraordinary 2410/07 and six national-list issues are in the data. The original and archived PDFs were unavailable during this review. A current Parliament directory sample independently attests eight members, and contemporary reporting distinguishes the 8 July 2025 Gazette and 9 July oath for replacement national-list member Nishantha Jayaweera. [Compiled membership and original Gazette references](https://en.wikipedia.org/wiki/17th_Parliament_of_Sri_Lanka) · [Parliament’s current directory](https://www.parliament.lk/en/members-of-parliament/mp-listing) · [Replacement oath](https://adaderana.lk/news/110307)

## Query the shared database

List direct and geographically linked holders around the beginning of the research window. Historical names and dates depend on each source’s coverage.

```sql
WITH scopes AS (
  SELECT 'm49-144' AS id
  UNION
  SELECT territory_id
  FROM territory_relation
  WHERE related_id = 'm49-144'
    AND relation_type = 'modern-geographic-reference'
)
SELECT DISTINCT territory, authority_holder, role_label, authority_basis,
       start_display, end_display
FROM authority_with_source
WHERE territory_id IN scopes
  AND start_min_year <= 1526
  AND end_max_year >= 1526
ORDER BY territory, authority_holder;
```

Compare the parliamentary ballot accounting to published mandate allocations. The district rows use signed ballot summaries and the allocations come from the separate national extract.

```sql
SELECT count(*) AS districts,
       sum(json_extract(summary, '$.valid')) AS valid,
       sum(json_extract(summary, '$.rejected')) AS rejected,
       sum(json_extract(summary, '$.polled')) AS polled,
       sum(json_extract(summary, '$.registered')) AS registered
FROM policy_observation
WHERE id GLOB 'lk-parl-2024-ballots-*';

SELECT json_extract(summary, '$.list_code') AS list_code,
       json_extract(summary, '$.votes') AS votes,
       json_extract(summary, '$.district_seats') AS district,
       json_extract(summary, '$.national_list_seats') AS national_list
FROM policy_observation
WHERE id GLOB 'lk-parl-2024-national-*'
  AND kind = 'electoral-list-or-candidate-result'
ORDER BY district + national_list DESC, list_code;
```

Follow the modern provincial and national observations back to their sources.

```sql
SELECT authority_holder, topic, kind, statement_date, source_url
FROM authority_policy_with_source
WHERE tenure_id IN ('lk-north-gov-vethanayahan', 'lk-tenth-parliament',
                    'lk-current-cabinet-2024', 'lk-cabinet-energy-karunathilaka')
ORDER BY statement_date, topic;
```

## Remaining research

Verify early Jaffna, Kandyan and local authorities in Sinhala, Tamil and Portuguese records. Recover Dutch and British regional appointment records, council history and the corresponding changing borders. Add provincial and municipal elections, further written records of wartime administration, district list and preference rows, and original named-member Gazettes. Track cabinet, parliamentary and provincial office changes and the implementation of the cited policies.
