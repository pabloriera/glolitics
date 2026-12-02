# Bosnia and Herzegovina authority history

Bosnia and Herzegovina is `m49-070`, rank 124 in the surface-area queue. This initial review covers the 1526–2026 research window and preserves start dates for offices and institutions already in place in 1526. [Coverage register](../data/world-history/coverage_review.csv)

| Period or scope | Governing authority and evidence |
| --- | --- |
| Ottoman and Habsburg administration | Jajce remained under Hungarian administration until January 1528. Ottoman records distinguish sanjak beys, governors of the Bosnia Eyalet, the separate Herzegovina Eyalet, the autonomy revolt and late vilayet governors. A shared Habsburg jurisdiction reached northeastern Bosnia in 1717–1739. The 1878 Austrian-Hungarian occupation, 1908 annexation, later Landtag and 1918 handover have distinct records. [Authority chronology](https://www.worldstatesmen.org/Bosnia.html) · [Bosnian provincial history](https://bs.wikipedia.org/wiki/Bosanski_ejalet) · [Herzegovina Eyalet](https://bs.wikipedia.org/wiki/Hercegova%C4%8Dki_ejalet) |
| Yugoslav and wartime institutions | Provincial authority, the Drina and Vrbas banovinas, Axis administration in parts of Bosnia and Herzegovina, ZAVNOBiH and the constituent Yugoslav republic. The data reuse the Yugoslav kingdom, government-in-exile and federation scopes from the Serbia batch and record local party, government and Presidency roles separately. [Authority chronology](https://www.worldstatesmen.org/Bosnia.html) · [Historical overview](https://www.britannica.com/place/Bosnia-and-Herzegovina/History) · [Serbia and Yugoslavia](serbia-history.md) |
| Independence and the 1992–1995 war | The Republic’s national office, wartime Republika Srpska, the Croatian Community and Republic of Herceg-Bosna, and the interrupted authority in Western Bosnia. The records distinguish territorial claims, local exercised authority, and officeholding. The 1994 Federation and the 1995 Dayton settlement have distinct transition dates. [Contemporary authorities and chronology](https://www.worldstatesmen.org/Bosnia.html) · [Dayton agreement](https://www.ohr.int/dayton-peace-agreement/) |
| Dayton institutions | The collective Presidency, its rotating chairs, and the Council of Ministers have separate office records. Federation and Republika Srpska authorities, all ten Federation cantons, and Brčko’s mayors and international supervisors have their own jurisdictions. The international High Representative’s office is distinct from the elected and appointed state government. The OHR’s dated December site identifies Louis J. Crishock in acting capacity. The compiled chronology starts that acting role on 1 July 2026. [Constitution](https://www.ohr.int/dayton-peace-agreement/annex-4/) · [Brčko Final Award Annex](https://www.ohr.int/ohr_archive/brcko-final-award-annex/) · [Canton chronology](https://www.worldstatesmen.org/Bosnia_canton.html) · [OHR](https://www.ohr.int/en/) |

## 2026 election and accessions

- **Election and legal certification.** The 4 October election results were confirmed by CEC decision `05-1-07-1-2954-1/26` on 3 November. Article 2 incorporates separate detailed result and named mandate reports covering the state Presidency and House, the Republika Srpska president, vice presidents and National Assembly, the Federation House and ten canton assemblies. The signed decision is available. The separately linked electronic result data returned HTTP 403 during collection. The 4 November instructions and 6 November notice concern accepting, declining or suspending mandates. [Original signed decision](https://www.izbori.ba/Documents/OI2026/odluka_potvrdjivanja_2026-bos.pdf) · [CEC announcement](https://www.izbori.ba/?Lang=3&CategoryID=64&Id=6243) · [Acceptance instructions](https://www.izbori.ba/?Lang=3&CategoryID=64&Id=6247) · [Officeholder notice](https://www.izbori.ba/?Lang=3&CategoryID=64&Id=6251)
- **Presidency and Republika Srpska executive.** Denis Bećirović, Darijana Filipović and Željka Cvijanović gave their solemn declarations and took office on 16 November. The rotating chair passed to Cvijanović. Contemporary coverage reports final winning counts of 222,484, 120,701 and 319,705 respectively. All ten candidate counts in the compiled table are attributed to the CEC and labeled as compiled. On the same day the Republika Srpska president, Savo Minić, took office following his assembly oath and handover from Siniša Karan. His later proposal of Igor Dodik to form the next entity government is recorded as a nomination. [Presidency oath and reported results](https://www.klix.ba/vijesti/bih/becirovic-cvijanovic-i-filipovic-preuzeli-duznost-prvi-put-u-predsjednistvu-bih-sjedit-ce-dvije-zene/261116118) · [Republika Srpska handover](https://www.predsjednikrs.rs/sr/novoizabrani-predsjednik-republike-srpske-svechano-preuzeo-duzhnost/) · [Government nominee](https://www.predsjednikrs.rs/sr/predsjednik-republike-srpske-predlozhio-mandatara-za-sastav-nove-vlade-republike-srpske/)
- **State House.** The IPU report uses 3,408,517 registered and 1,478,595 voters, and lists 28 Federation and 14 Republika Srpska seats. A separately labeled compiled table has 25 list rows summing to 1,353,366 valid votes and 42 seats, with 1,477,973 voters on the compiled reporting basis. Parliament’s own announcement names all 42 members who gave and signed solemn declarations on 1 December, as well as the new chair, Marinko Čavara, and first and second deputies Mirsad Zaimović and Sanja Vulić. The House elected 16 members to the committee preparing the next Council of Ministers. [IPU election report](https://data.ipu.org/parliament/BA/BA-LC01/election/BA-LC01-E20261004/) · [Compiled votes](https://en.wikipedia.org/wiki/2026_Bosnian_general_election) · [Parliament’s constituent sitting](https://www.parlament.ba/Publication/Read/35433?pageId=238)

## Contemporary policy

The Council of Ministers’ November communiqué records an adopted state-aid decision, creation of a working group for the 2027–2031 public-finance strategy and a progress report attributing completion of public broadcasting digitalization to May 2026. These represent distinct policy stages. The Peace Implementation Council Steering Board’s December statement records priorities raised with the new Presidency, including state property, the rule of law and European integration. [Council of Ministers communiqué](https://www.vijeceministara.gov.ba/hr/portal/objava/odrzana-121-sjednica-vijeca-ministara-bosne-i-hercegovine-1794493893720) · [Peace Implementation Council statement](https://www.ohr.int/peace-implementation-council-steering-board-new-electoral-mandate-offers-an-opportunity-to-advance-bosnia-and-herzegovina/)

## Query the shared database

List the new Presidency’s elected members and the separately dated chair rotation.

```sql
SELECT DISTINCT authority_holder, role_label, start_display, end_status
FROM authority_with_source
WHERE tenure_id LIKE 'ba-presidency-member-2026-%'
   OR tenure_id = 'ba-presidency-chair-cvijanovic-2026'
ORDER BY role_label;
```

Compare the independent sources for the state House and Presidency ballot counts by their reported bases.

```sql
SELECT id, json_extract(summary, '$.stage') AS source_stage,
       json_extract(summary, '$.registered') AS registered,
       json_extract(summary, '$.voters') AS voters,
       json_extract(summary, '$.valid') AS valid
FROM policy_observation
WHERE id IN ('ba-house-2026-ipu-ballots', 'ba-house-2026-compiled-ballots',
             'ba-presidency-2026-compiled-ballots')
ORDER BY id;
```

List the members who entered the state House and the source of their oath dates.

```sql
SELECT authority_holder, start_display, notes, source_url
FROM authority_with_source
WHERE tenure_id LIKE 'ba-house-2026-member-%'
ORDER BY authority_holder;
```

## Remaining research

Verify Ottoman and Habsburg local appointments, wartime territorial reach and municipal authorities through archival sources. Retrieve the original separate 2026 CEC result tables, including the district and cantonal returns and candidate lists, and check subsequent legislator and government accessions. Extend the earlier elected Presidency member lists, federal and cantonal government formation, Brčko and municipal offices, and the implementation of the cited policies.
