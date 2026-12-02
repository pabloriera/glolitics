# Haiti authority history

Haiti (`m49-332`) is number 142 in the surface-area queue. This initial review covers documented governing authority within present Haiti from 1526, including jurisdiction shared with eastern Hispaniola. It adds 255 tenure records and 15 historical or local scopes. Many early sources establish only a particular settlement, office or jurisdiction. [Project scope](world-history.md)

## Historical authorities and jurisdictions

- The archaeological evidence for En Bas Saline extends to approximately 1530. It associates the town with Taíno chiefly institutions during the earlier contact period. Individual governing dates inside the project window remain open. The Spanish colonial authorities and Audiencia reuse the existing Hispaniola scope. Tortuga has separately evidenced periods of Spanish occupation and English and French administration. [En Bas Saline](https://www.floridamuseum.ufl.edu/histarch/research/haiti/en-bas-saline/) · [Haiti chronology](https://www.worldstatesmen.org/Haiti.htm)
- The Saint-Domingue records cover French governors and revolutionary commissioners, Louverture and other revolutionary leaders, and the limited British occupation. Eastern Hispaniola overlaps use the Dominican Republic batch’s existing scopes and shared actors. The independence declaration, Dessalines’s government and imperial title, Christophe’s northern state and kingdom, the southern republic and secession, and the Second Empire use dated local jurisdictions and relationships. Rival authorities in the South, Gonaïves and the 1868–69 conflict have separate records. [Authority chronology](https://www.worldstatesmen.org/Haiti.htm) · [Haiti independence declaration](https://repository.duke.edu/dc/haitideclaration/hdims01001) · [Political and office chronology](https://www.archontology.org/nations/haiti/)
- Republican records distinguish formal office, concurrent foreign occupation, constitutional claims and effective military authority. The U.S. high commission and commanders overlap the continuing Haitian government. After the 1991 coup, Aristide’s exiled constitutional claim and the acting and military authorities have their own records. Later separate office and authority records cover the 2021 succession, interim prime ministers and transition councils. [Haiti chronology](https://www.worldstatesmen.org/Haiti.htm) · [Heads of state since 1986](https://www.archontology.org/nations/haiti/)

## Archived results and the current electoral schedule

- The original definitive CEP presidential return for 20 November 2016 records all 27 candidates and 1,055,636 named candidate votes. It also reports 7,203 no-candidate ballots within 1,062,839 valid votes, 57,824 invalid votes, and separate categories of 118 returns unreceived, 1,305 set aside and 10,565 included. Jovenel Moïse received 590,927 votes (55.60%). The electoral disputes bureau ruled on 3 January 2017, the CEP proclaimed the definitive figures that day, and Moïse was sworn in on 7 February. The election observation report separately describes the annulled 2015 presidential ballot and the subsequent restart. [Definitive signed CEP return](https://www.haitinewstoday.com/wp-content/uploads/2017/02/official-results-2016.pdf?x20862=) · [OAS observation report](https://aceproject.org/ero-en/regions/americas/HT/haiti-general-elections-final-report-2016/at_download/file)
- The legislative records include the IPU’s separately dated 2017 composition snapshots for the Senate and Chamber of Deputies and both presiding officers. The Senate party breakdown reflects chamber composition after a partial renewal with returns still outstanding. Primary constituency-level legislative and municipal certifications remain to be added. [IPU Senate archive](https://data.ipu.org/parliament/HT/HT-UC01/election/HT-UC01-E20161120/) · [IPU Chamber archive](https://data.ipu.org/parliament/HT/HT-LC01/election/HT-LC01-E20150809/)
- The updated CEP calendar schedules the national first round and popular ratification for 18 July 2027, and the national runoff and local elections for 4 October. Signed Note 107 of 30 November extended the documentary deadlines to 10 December for national candidacies and 30 December for local candidacies. Note 109 of 1 December, published online on 2 December with an attached table, schedules the definitive national candidate list for 18 January 2027 and the local list for 9 February. These are scheduled milestones. The CEP names Peterson Pierre-Louis as its president in its 28 November release. [CEP calendar](https://cephaiti.ht/wp-content/uploads/2026/10/CALENDRIER-ACTUALISE-2026-2027.pdf) · [Note 107](https://cephaiti.ht/wp-content/uploads/2026/11/NOTE-107-DELAI-DEPOT-DES-PIECES.pdf) · [Note 109 and amendment](https://cephaiti.ht/modification-de-certaines-echeances-du-calendrier-electoral-a-la-suite-de-la-prorogation-du-delai-de-depot-des-pieces-des-candidats/)

- The numbered CEP publication contains 105 political structures. Each record retains the published name, acronym and assigned number. Registration, final ballot eligibility and individual candidacy each require their own evidence. [Numbered political structures](https://cephaiti.ht/wp-content/uploads/2026/08/STRUCTURES-NUMEROS.pdf)

## Transition and policies

- The Transitional Presidential Council creation decree is dated 10 April 2024 and published 12 April. The appointments erratum is signed 15 April and published 16 April. It names seven voting members and two nonvoting observers. The installation was on 25 April and the separate organization decree is dated 23 May. The four successive chairs or coordinators have their own rows. [Creation decree](https://www.haitilibre.com/docs/Decret-portant-creation-du-Conseil-presidentiel-de-transition.pdf) · [Appointments erratum](https://www.haitilibre.com/docs/moniteur-No15-16-04-2024.pdf) · [Embassy’s installation record](https://www.haiti.org/conseil-presidentiel-de-transition/)
- Fils-Aimé’s selection and appointment were dated 8 November 2024, published on 11 November, the date he took office as prime minister. On 7 February 2026 the council’s mandate ended and executive functions passed to the Council of Ministers under his chair. The UN record of 25 September and reporting on 1 December subsequently attest him as prime minister. Precise local government control is open. [Moniteur Special No. 57](https://laloidemabouche.ht/wp-content/uploads/2024/11/special-no-57-2024_.pdf) · [7 February ceremony](https://www.gazettehaiti.com/node/13367) · [UN speech](https://gadebate.un.org/sites/default/files/gastatements/81/ht_fr.pdf)
- The pact presented on 23 February has commitments on basic services, displacement, rural infrastructure and youth opportunity. The prime minister’s September UN address states his own government priorities. On 1 December he consulted some prospective presidential candidates about possible constitutional changes. Each observation has its own source and evidence stage. [Pact text](https://laloidemabouche.ht/wp-content/uploads/2026/02/pacte-national-vers-finalll-.pdf) · [Pact presentation](https://www.gazettehaiti.com/node/13445) · [1 December consultation](https://www.gazettehaiti.com/node/14618)

## Verify in the shared database

```sql
SELECT territory, authority_holder, role_label, capacity, start_display, end_display
FROM authority_with_source
WHERE tenure_id LIKE 'ht-%' AND territory_id IN (
    'hist-ht-northern-state-kingdom', 'hist-ht-southern-republic', 'hist-ht-us-occupation-haiti'
)
ORDER BY territory, start_min_year, tenure_id;
```

```sql
SELECT count(*) AS candidates, sum(json_extract(summary, '$.votes')) AS votes
FROM policy_observation
WHERE id LIKE 'ht-2016-president-candidate-%';
```

```sql
SELECT json_extract(summary, '$.voting_member') AS voting_member, count(*) AS appointed
FROM policy_observation
WHERE id LIKE 'ht-2024-cpt-appointment-%'
GROUP BY voting_member;
```

```sql
SELECT p.actor_label, p.statement_date, p.kind, p.summary, s.url, p.locator
FROM policy_observation AS p
JOIN source AS s ON s.id = p.source_id
WHERE p.id LIKE 'ht-2027-scheduled-%'
   OR p.id IN ('ht-2026-cep-notice-107', 'ht-2026-cep-notice-109', 'ht-2026-cep-amended-13-21')
ORDER BY p.statement_date, p.id;
```

Further collection includes named Taíno offices where support exists, more local or customary institutions, changes in the geography of practical authority, local administration and regional offices, earlier election cycles and exact delayed legislative certifications, current electoral and cabinet appointment instruments, and documentation of policy implementation.
