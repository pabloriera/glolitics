# Czechia authority history

Czechia is rank 113 in the project’s surface-area queue. This initial review covers 1526 onward and retains original dates for tenures that cross the boundary. It follows named and collective authorities across Bohemia, Moravia and Silesia, later Czechoslovak and Czech institutions, and the 2025 Chamber election and subsequent accessions. [Surface-area queue](world-history.md#research-order)

## Historical authorities and boundaries

- Louis II held the Bohemian and Hungarian crowns until his death in August 1526. The estates elected Ferdinand I in October, with coronation in February 1527 and an intervening regency. The Bohemian succession, selected burgraves and governors, distinct Moravian and Silesian offices, and shared Habsburg imperial authorities have separately sourced records. The repeated regnal numbers follow the crown named in each record. [Bohemia](https://www.britannica.com/place/Bohemia) · [Moravia](https://www.britannica.com/place/Moravia) · [Silesia](https://www.britannica.com/place/Silesia) · [Historical chronology](https://www.worldstatesmen.org/Czech_Republic.html)
- The Bohemian Estates government and Frederick’s rival crown during the 1618–1620 revolt are distinct from the Habsburg succession. Charles Albert’s rule in occupied Prague in 1741–1742 overlapped Maria Theresa’s claim and reign. Prussia acquired most of Silesia, with local officers continuing under Habsburg rule in Austrian Silesia. The regional data also identify the 1866 Prussian occupation and competing German Austrian local governments in 1918. [Czech history](https://www.britannica.com/place/Czech-Republic/History) · [Regional authorities](https://www.worldstatesmen.org/Czech_Republic.html)
- The 1918 National Committee, two prewar republics and the National Council’s earlier work in exile have separate records. Masaryk was elected in absentia on 14 November 1918, while Kramář exercised presidential functions until Masaryk took the oath on 21 December. The Munich settlement and Sudeten annexation changed the territory before German authorities established the Protectorate. Its delegated Czech and German offices operated alongside the Czechoslovak government in exile and, at the end of the war, provisional Czech authority centered in Prague. [Prewar polity and presidents](https://www.archontology.org/nations/czechoslovakia/00_1918_39_s.php) · [Partition and occupation](https://encyclopedia.ushmm.org/content/en/article/czechoslovakia) · [Exile and resistance](https://www.worldstatesmen.org/Czech_Republic.html)
- The restored republic and subsequent Communist-era records cover presidencies, governments and party offices, including 1968 leadership changes and the 1989–1990 transition. Czech republic-level institutions are distinct from federal offices after 1969. The post-socialist federal republic ended on 31 December 1992, and the modern Czech and Slovak institutions have distinct geographic links. [Postwar presidents](https://www.archontology.org/nations/czechoslovakia/00_1945_90_s.php) · [Federal state and dissolution](https://www.archontology.org/nations/czechoslovakia/01_polity_1990_92.php)

## Recent elections, appointments and policy

- The 3–4 October 2025 election includes 26 national lists and votes for all lists contesting each of the 14 regions. The national count gives 8,253,316 on the register, 5,690,635 envelopes issued, 5,685,307 returned and 5,621,717 valid votes. The 200 seats went to ANO 80, SPOLU 52, STAN 22, Pirates 18, SPD 15 and Motorists 13. The original workbook has 14,819 precinct records, reconciled into 78 reporting districts and 1,604 district-by-list returns with their original district codes. [Official open data](https://volby.gov.cz/opendata/ps2025/ps2025_opendata.htm)
- The candidate register and final XML agree on all 200 named mandates, and 4,445 preference results reconcile to the register. Thirty further registrations lack a preference XML row. Seventeen of those carry the register’s `PLATNOST=A` code and 13 carry `N`. The individual records retain the original registry codes, list, ballot order, preference count where published, and allocation round for elected members. [Candidate register and result files](https://volby.gov.cz/opendata/ps2025/ps2025_opendata.htm)
- The first sitting opened on 3 November 2025. The official transcripts identify 196 original elected candidates who took the oath that day. They include Věra Kovářová’s presiding oath and Karel Havlíček’s full oath. The transcripts record three resignation statements before the oath agenda, including one by Richard Brabec, who also appears in the oath roll. The election’s mandate allocation, attestations and later changes have distinct records. On November 5, Tomio Okamura received 107 votes to Jan Bartošek’s 81 and took the chair. [First sitting and protocols](https://www.psp.cz/eknih/2025ps/stenprot/001schuz/index.htm) · [Speaker election result](https://www.psp.cz/eknih/2025ps/stenprot/001schuz/s001053.htm)
- Petr Pavel took office on 9 March 2023 after the January presidential runoff, where he received 3,359,151 votes to Andrej Babiš’s 2,400,046. Babiš was appointed prime minister on 9 December 2025. Petr Fiala’s outgoing government was in resignation through 15 December. Babiš’s ANO, SPD and Motorists cabinet was appointed on that day, and the Chamber voted 108–91 to grant it confidence on 15 January 2026. On February 23, Igor Červený took over the Environment Ministry, which Petr Macinka had overseen alongside Foreign Affairs. [Presidential returns](https://www.volby.cz/pls/prez2023/pe2?xjazyk=EN&xkolo=1) · [Presidential oath](https://www.hrad.cz/en/for-media/press-releases/president-petr-pavel-has-taken-the-presidential-oath-of-office-and-assumed-his-duties-16937) · [Prime minister’s appointment](https://www.hrad.cz/cs/pro-media/tiskove-zpravy/aktualni-tiskove-zpravy/prezident-republiky-jmenuje-predsedu-vlady-18968) · [Cabinet appointment](https://www.hrad.cz/cs/pro-media/tiskove-zpravy/aktualni-tiskove-zpravy/prezident-petr-pavel-jmenuje-vladu-ceske-republiky-18974) · [Confidence vote](https://www.psp.cz/zprava/21547)
- The regional records include the South Moravian Assembly’s reelection of Jan Grolich as governor on 4 November 2024 and the reported election of Petr Hlaváček as Prague mayor on 18 November 2026. The cabinet’s published January 2026 programme includes housing and pension commitments. Separately, the enacted budget published on March 20 sets a planned deficit of CZK 310 billion. [South Moravian accession](https://www.ceskenoviny.cz/zpravy/2572484) · [Prague municipal executive](https://prazsky.denik.cz/komunalni-volby/nova-prazska-rada-slozeni/) · [Cabinet programme](https://vlada.gov.cz/cz/vlada/programove-prohlaseni/programove-prohlaseni-vlady-224629/) · [Budget law](https://mf.gov.cz/assets/attachments/2026-03-20_Zakon-c-38-2026-Sb.pdf)

## Queries

Display concurrent Protectorate, exile and transitional authority in 1945.

```sql
SELECT authority_holder, role_label, authority_basis, start_display, end_display,
       source_url, locator
FROM authority_with_source
WHERE territory_id IN ('hist-cz-protectorate', 'hist-cz-ww2-exile',
                       'hist-cz-ww2-czech-resistance', 'hist-cz-postwar-czechoslovakia')
  AND start_min_year <= 1945 AND end_max_year >= 1945
ORDER BY territory_id, start_min_year, start_display, authority_holder;
```

Compare the final national list votes and seat allocations.

```sql
SELECT p.actor_label AS electoral_list, json_extract(p.summary, '$.votes') AS votes,
       json_extract(p.summary, '$.mandates') AS mandates, s.url, p.locator
FROM policy_observation AS p
JOIN source AS s ON s.id = p.source_id
WHERE p.id GLOB 'cz-chamber-2025-list-00-*'
ORDER BY votes DESC;
```

Display the original elected candidates and the date of each recorded November 3 oath.

```sql
SELECT p.actor_label AS member, json_extract(p.summary, '$.region') AS region,
       json_extract(p.summary, '$.list_number') AS list_number,
       json_extract(p.summary, '$.preference_votes') AS preferences,
       o.statement_date AS opening_oath, s.url
FROM policy_observation AS p
JOIN source AS s ON s.id = p.source_id
LEFT JOIN policy_observation AS o
  ON o.id GLOB 'cz-chamber-2025-nov3-oath-*'
 AND o.actor_label = p.actor_label
WHERE p.kind = 'parliamentary-election-elected-candidate'
  AND p.id GLOB 'cz-chamber-2025-candidate-*'
ORDER BY list_number, region, preferences DESC;
```

## Remaining research

Extend local Crown and wartime jurisdictions, the original regional and parliamentary instruments, and earlier parliamentary and local election series. Verify complete subsequent membership changes and later office assignments. Continue recording party policy commitments, enacted measures, implementation and observed outcomes with separate evidence.
