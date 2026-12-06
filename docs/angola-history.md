# Angola governing history

Angola is twenty-second in the surface-area queue. This initial review covers the period from 1526 through November 2026. Historical jurisdictions have their own records, with geographic links where they intersect Angola and neighboring countries. [Research queue](world-history.md#research-order) · [Coverage register](../data/world-history/coverage_review.csv)

The feature review follows the jurisdictions described here from 1800 through 6 December 2026, using dated political compass, institutional and policy evidence. [Political compass and institutional review](angola-compass-review.md)

## Periods and evidence

- **Kongo, Ndongo and Matamba.** Kongo’s capital at Mbanza Kongo lay within present-day Angola. Its shared records now include more seventeenth- and nineteenth-century rulers, Portuguese residents, and later customary regencies. Ndongo and Matamba have separate records for Njinga Mbande. The 1626 date in the Ndongo roster describes a Portuguese-backed succession, and her challenge to it continued. The regional chronologies leave unresolved successions and overlaps, including Ndongo’s 1592–1595 interval. [Mbanza Kongo](https://whc.unesco.org/en/list/1511/) · [Regional rosters](https://www.worldstatesmen.org/Angola_native.html) · [Njinga](https://www.britannica.com/biography/Nzinga) · [Ndongo and Kongo](https://countrystudies.us/angola/7.htm)
- **Other regional authorities.** The data include dated Yaka of Kasanje, Mambouk of Ngoyo, Ohamba of Kwanhama, and rulers of Bailundo, Bié, Ciyaka and Huambo. The Kwanhama records link Angola and Namibia and preserve the different years given for Haimbili’s accession. The Lunda records link to the Democratic Republic of the Congo. Eastern Chokwe authority is recorded as a research lead for identifying individual chiefdoms. [Lunda and Chokwe](https://countrystudies.us/angola/9.htm) · [Ovimbundu and Kwanhama](https://countrystudies.us/angola/10.htm) · [Uukwanyama succession](https://www.worldstatesmen.org/Namibia_native.html)
- **Portuguese and Dutch government.** Portuguese administration began on the coast in 1575 and expanded at different times. The rosters cover governors, interim councils and the final high commissioners. Dutch directors exercised authority at Luanda and other coastal points in 1641–1648, while Portuguese governors and a junta continued inland at Massangano. The government rosters give office dates. The precise control of individual coastal and inland posts is still under review. [Portuguese and Dutch rosters](https://www.worldstatesmen.org/Angola.html) · [Dutch interregnum](https://countrystudies.us/angola/11.htm)
- **Independence, Cabinda and rival authorities.** The Alvor Presidential Council included the MPLA, FNLA and UNITA. The database records its three rotating chairs, the separate Portuguese high commissioners and the later FNLA–UNITA claim alongside the MPLA presidency that began in Luanda. Cabinda has records for the Portuguese administrations, separatist governments in exile and the Angolan province. The UNITA civil war record gives successive officeholders for its changing regional authority through the 2002 Luena agreement. The underlying military agreement was reached on 30 March and formally signed on 4 April. [Alvor transition](https://countrystudies.us/angola/35.htm) · [Cabindan liberation movements](https://countrystudies.us/angola/32.htm) · [Luena memorandum](https://www.c-r.org/accord/angola/end-war-luena-memorandum-understanding)
- **Republic and provinces.** The country records include presidents, prime ministers and the Government of National Unity and Reconciliation. Article 109 of the Constitution awards the presidency to the head of the winning national party or coalition list. Records for 2012, 2017 and 2022 distinguish the general election from the inauguration. Law No. 14/24 documents the 21 provinces in the 2024 administrative division. All 21 current governors have sourced appointment dates. The 2026 school-financing observation records the president’s authorization as reported on 30 November, with implementation still to be verified. [Constitution, Article 109](https://www.tribunalconstitucional.ao/pt/artigos-da-constituicao/) · [2022 general election](https://data.ipu.org/parliament/AO/AO-LC01/election/AO-LC01-E20220824/) · [2024 administrative law](https://lex.ao/docs/assembleia-nacional/2024/lei-n-o-14-24-de-05-de-setembro/) · [Provincial appointments](https://governo.gov.ao/governador) · [School-financing decision](https://www.novojornal.co.ao/politica/detalhe/governo-substitui-projecto-de-3000-habitacoes-em-cabinda-por-35-escolas-em-cinco-provincias-e-redirecciona-emprestimo-de-200-milhoes-usd-da-mitrelli-para-o-projecto-76368.html)

Portuguese and English sources support the records. Wikipedia and Wikidata helped locate original spellings, institutional sources, and inauguration and treaty references. Each sourced field links to a publication and locator. [Angola on Wikidata](https://www.wikidata.org/wiki/Q916) · [Portuguese discovery entry for Alvor](https://pt.wikipedia.org/wiki/Acordo_do_Alvor) · [Source register](../data/world-history/source.csv)

## Query competing authorities in November 1975

Build the shared database with `python3 scripts/build_world_history.py`. The query shows the MPLA presidency, the FNLA–UNITA rival council, and concurrent claims in Cabinda.

```sql
SELECT DISTINCT territory, authority_holder, authority_basis, start_display, end_display
FROM authority_with_source
WHERE tenure_id IN (
    'ao-neto-president',
    'ao-rival-council',
    'ao-cabinda-claim-ranque',
    'ao-cabinda-claim-nzita'
)
ORDER BY territory, authority_holder;
```

Use `authority_evidence` for the source and locator of each date, role and accession. The `authority_policy_with_source` view traces the 2024 administrative law and the 2026 financing decision.

## Open research

- Corroborate court successions, early Ndongo and Matamba chronology, dated boundaries, and individual Chokwe and Ovimbundu jurisdictions.
- Verify coastal forts, inland districts, Cabinda protectorate instruments, early provincial rosters, and the exact changes to local boundaries and authorities in 1975 and 2024.
- Find full general election and party records, including the interrupted 1992 presidential election. Verify wartime jurisdiction in Huambo and Jamba, government membership after Luena and the implementation of recorded acts.
