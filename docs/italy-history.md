# Italy authority history

Italy is 71st in the surface-area research queue. This initial review covers 1526–2026 and keeps original start dates when authority crossed into the window. It links the historical jurisdictions to modern Italy and to neighboring scopes where the sources document connections.

| Scope | Recorded authorities | Follow-up |
| --- | --- | --- |
| Sovereignties and local governments around 1526 | Savoy and Piedmont, Genoa, Venice, Milan, the Papal States, Florence, Siena, Ferrara, Mantua, Montferrat, Massa and Carrara, Urbino, Trent, Naples, Sicily and Sardinia. Several rulers and dynasties exercised authority in multiple scopes. The Milan records distinguish the Sforza authority based in Cremona from imperial and Spanish administration. | Expand smaller duchies, bishoprics, municipalities and local councils. Cross-check short tenures and disputed or undated appointments against local archives. [Historical states A–N](https://www.worldstatesmen.org/Italy_states.htm) · [Historical states P–V](https://www.worldstatesmen.org/Italy_states2.htm) |
| Foreign administration and nineteenth-century unification | Habsburg, Spanish and French offices, Napoleonic and revolutionary governments, Lombardy–Venetia, the Two Sicilies, allied central Italian governments and the 1861 kingdom. Separate records identify the 1849 Roman Republic and the competing Bourbon claimant government. | Verify the dates of local transfers of power and the full sequence of plebiscites. The law conferring the unified royal title dates to 17 March 1861. WorldStatesmen’s ruler roster starts on 18 March, its stated publication date. [State archive](https://archiviodistatotorino.cultura.gov.it/iorestoacasa-nascita-regno-italia/) · [Polity chronology](https://www.archontology.org/nations/italy/01_polity.php) |
| Crown, Fascist government and wartime jurisdictions | The monarchs and heads of government of the Kingdom of Italy, the royal government during the divided wartime administration, the Italian Social Republic, German military administration, the Allied commission and partisan authorities. Trieste has distinct zones and local offices. | Extend named local governments, cabinet-level changes, and areas of control as they shifted from 1943 to 1945. Cross-check the Trieste boundary and jurisdiction transition in treaty sources. [National and wartime chronology](https://www.worldstatesmen.org/Italy.htm) · [Italian Social Republic](https://www.archontology.org/nations/italy/italian_social_republic/00_1943_45.php) |
| Republic and contemporary offices | Provisional and constitutional presidents, acting holders and prime ministers. The dataset includes Sergio Mattarella’s second term from February 2022 and the Meloni cabinet accession in October 2022. | Separate additional cabinets of returning prime ministers, validate appointments and resignations, and extend regional and municipal executives. [Presidential succession](https://www.archontology.org/nations/italy/presidents_italy1/) · [Mattarella inauguration](https://www.quirinale.it/it/notizie/palazzo-quirinale-cerimonia-insediamento-presidente-repubblica) · [Meloni cabinet oath](https://www.quirinale.it/it/comunicato/cerimonia-giuramento-governo-meloni-1) |

A separate political feature review covers both national and pre-unification source observations and compares recent implemented programmes. [Italy political compass review](italy-compass-review.md)

## Elections and referendums

The Court of Cassation certified the **1946 institutional referendum** on 18 June. The republic received **12,717,923 votes**, the monarchy **10,719,284**, and the Court recorded **1,498,136 invalid ballots**. The batch also preserves the interim sequence, including the 10 June announcement, De Gasperi’s exercise of head-of-state functions from 13 June, and the final certification. [Court minutes published by the Chamber](https://comunicazione.camera.it/sites/comunicazione/files/eventi/docs/VerbaliReferendum.pdf)

The IPU’s **2018 Chamber of Deputies** results allocate all 630 elective seats by group. For **2022**, the dataset records all 400 Chamber seats and 200 elective Senate seats. It includes the proportional, majority and overseas seat counts for the reported parties or coalitions. The alliance of Fratelli d’Italia, Lega, Forza Italia and Noi Moderati won **237 Chamber seats** and **115 elective Senate seats**. List vote totals, candidate-level results, and earlier and local returns remain open. [2018 Chamber](https://data.ipu.org/parliament/IT/IT-LC01/election/IT-LC01-E20180304/) · [2022 Chamber](https://data.ipu.org/parliament/IT/IT-LC01/election/IT-LC01-E20220925/) · [2022 Senate](https://data.ipu.org/parliament/IT/IT-UC01/election/IT-UC01-E20220925/)

Voters rejected the **22–23 March 2026 constitutional proposal** on judicial organization and a disciplinary court. The signed 17 April proclamation records **15,079,809 No** and **13,254,836 Yes** votes out of **28,334,645 valid votes**, including overseas ballots. The database derives the combined shares of 53.22% and 46.78% from those totals. [Signed final proclamation, pages 8–9](https://www.cortedicassazione.it/resources/cms/documents/MOD._40_REF.pdf)

## Party and policy evidence

The records include the centre-right alliance’s 2022 campaign proposals on flat-rate taxes and child care, parliament’s 2025 constitutional proposal, and the EU Council’s approval of the amended Italian recovery plan in 2023. They also include the 1528 revision of Trent’s statute and provisions of the republican Constitution. The platform entries record stated commitments. Evidence on tax law, implementation and policy outcomes remains limited. [2022 coalition programme](https://www.ansa.it/documents/1660243246870_CENTRODESTRA.pdf) · [EU recovery plan approval](https://www.consilium.europa.eu/en/press/press-releases/2023/12/08/recovery-fund-council-greenlights-amended-national-plans-for-13-member-states/) · [2025 judicial proposal](https://www.gazzettaufficiale.it/eli/id/2025/10/30/25A05968/sg) · [Statute of Trent](https://www.cultura.trentino.it/Approfondimenti/L-artefice-del-rinnovamento-il-Principe-Vescovo-Bernardo-Clesio) · [Constitution](https://www.quirinale.it/it/pagine/costituzione-repubblica-italiana)

## Query three parallel authorities recorded in 1944

```sql
SELECT territory, authority_holder, role_label, authority_basis, source_url
FROM authority_with_source
WHERE tenure_id IN ('it-wartime-badoglio',
                    'it-rsi-benito-mussolini-23-sep-1943',
                    'it-allied-henry-maitland-wilson-8-jan-1944')
  AND start_max_year <= 1944 AND end_min_year >= 1944
ORDER BY territory, source_url;
```

## Query the certified 2026 referendum outcome

```sql
SELECT p.actor_label, p.statement_date, p.summary, s.url, p.locator
FROM policy_observation AS p
JOIN source AS s ON s.id = p.source_id
WHERE p.id IN ('it-ref-2026-yes', 'it-ref-2026-no', 'it-ref-2026-certification')
ORDER BY p.statement_date, p.id;
```
