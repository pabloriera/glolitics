# Mali governing history

Mali is twenty-third in the surface-area queue. This initial review covers the period from 1526 through November 2026. Separate records identify regional, colonial, federal, national and disputed jurisdictions. [Research queue](world-history.md#research-order) · [Coverage register](../data/world-history/coverage_review.csv)

## Periods and evidence

- **Mali, Songhai and Timbuktu.** The earlier record of Mansa Musa remains available. Yves Person distinguishes a Mamudu recorded in 1534 from another recorded in 1599. Both are in the 1526-onward dataset with their regnal boundaries left unknown. Songhai’s Gao-based rule overlaps with the later Mali Empire. After the 1591 defeat at Tondibi, the Timbuktu pashalik and Songhai’s successors in Dendi had separate jurisdictions. The pasha roster preserves later appointments through 1833, with gaps and changing territorial control. [Mali succession study, p. 642](https://www.persee.fr/doc/page/sfhom_1768-7144_1981_mel_5_2_965/sfhom_1768-7144_1981_mel_5_2_T1_0642_0000) · [Askia capital at Gao](https://whc.unesco.org/en/list/1139/) · [Timbuktu pashas](https://www.worldstatesmen.org/Mali_native.html)
- **Regional kingdoms and confederations.** The records cover Bamana rulers in Ségou and Kaarta, the Macina Ardos and the Dina imamate, distinct Tukulor jurisdictions in Ségou and Masina, royal authority in Kénédougou, and Samori Touré’s titles and changing realm. The Khasso records preserve the approximate founding period after the Upper Senegal valley’s late-seventeenth-century political changes. Names, dates and jurisdictions in some compiled rosters still need corroboration. [Traditional authority chronology](https://www.worldstatesmen.org/Mali_native.html) · [Tukulor history](https://www.britannica.com/place/Tukulor-empire) · [Khasso research](https://www.persee.fr/doc/outre_0300-9513_1981_num_68_250_2308)
- **French Sudan, autonomy and federation.** The colonial offices follow changes from Upper Senegal through French Sudan and its successor administrations. French West Africa and the autonomous Sudanese Republic have separate records. The federation’s federal government and assembly began in 1959. Mali’s and Senegal’s chronologies distinguish the exchange of ratifications on 19 June 1960 from accession to independence recorded on 20 June. The federal executive lost its effective seat in Dakar in August. The Republic of Mali was proclaimed on 22 September. [Colonial roster](https://www.worldstatesmen.org/Mali.htm) · [Mali chronology](https://www.archontology.org/nations/mali/01_polity.php) · [Senegal chronology](https://www.archontology.org/nations/senegal/01_polity.php) · [Federation and dissolution](https://modibo-keita.site/eclatement-de-la-federation-du-mali/)
- **Republic and transitions.** The records cover the independence government, military councils, elected presidencies, interim heads of state and prime ministers. In 2012 and 2021, sources distinguish the loss of effective office from recognition of a vacancy. Assimi Goïta’s record distinguishes the 2020 military committee, the 2021 transition presidency and the revised mandate under the July 2025 charter. Separate observations cite the 2023 constitution, the 2025 repeal of the law governing political parties, and the 2026 installation of solar equipment at three Bamako health centres. [Heads of state](https://www.archontology.org/nations/mali/00_1958_td_s.php) · [Law No. 2025-029](https://sgg-mali.ml/JO/2025/mali-jo-2025-08-sp.pdf) · [Health centres](https://koulouba.ml/oeuvres-sociales-du-president-de-la-transition-trois-cscom-dotes-dinstallations-solaires/)
- **Northern authorities and disputed borders.** The 2012 MNLA claim is recorded separately from the organizations that exercised authority in Gao, Timbuktu and Kidal. A UN report verifies interim regional institutions in 2017. Kidal city has dated changes of local control in April and October 2026, with later civilian administration still to verify. The Mali–Burkina Faso border case records the claims submitted to the court and the 1986 judgment. [Local control in 2012](https://www.hrw.org/news/2012/09/25/mali-islamist-armed-groups-spread-fear-north) · [UN Secretary-General report S/2017/271](https://www.securitycouncilreport.org/atf/cf/%7B65BFCF9B-6D27-4E9C-8CD3-CF6E4FF96FF9%7D/s_2017_271.pdf) · [Kidal in October 2026](https://www.aljazeera.com/news/2026/10/6/tuareg-rebels-withdraw-from-strategic-town-of-kidal-in-northern-mali) · [ICJ case file](https://www.icj-cij.org/case/69)

French, English and Arabic sources support the published chronology. Wikipedia and Wikidata helped locate editions, names and citations. The evidence tables give specific locators and source versions. [Mali on Wikidata](https://www.wikidata.org/wiki/Q912) · [History discovery entry](https://fr.wikipedia.org/wiki/Histoire_du_Mali) · [Source register](../data/world-history/source.csv)

## Query the late Mali Empire

Build the shared database with `python3 scripts/build_world_history.py`. This query shows the two dates when a ruler is documented and retains the empty accession and end dates.

```sql
SELECT p.name, e.date_display, a.start_display, a.end_display, s.url, e.locator
FROM authority_tenure_current_window AS a
JOIN political_actor AS p ON p.id = a.actor_id
JOIN authority_attestation AS e ON e.tenure_id = a.id
JOIN source AS s ON s.id = e.source_id
WHERE a.territory_id = 'hist-mali-empire'
ORDER BY e.attested_year;
```

Use `authority_with_source` to compare the effective city authorities in `hist-ml-kidal-city` with the independence claim in `hist-ml-azawad-claim`. Use `authority_policy_with_source` to trace the laws and other actions attached to a national tenure.

## Open research

- Verify the late Mansa succession and early Arma and Bamana chronologies. Identify the successor kingdoms in Khasso, local customary authorities around Bandiagara, and the dates of authority in the Inner Niger Delta.
- Reconstruct colonial circle administration and district boundaries. Check the provisional Sudanese government against the 1958 gazette and trace the implementation of the 1986 border decision.
- Retrieve complete presidential and parliamentary election returns and party or coalition affiliations. Expand the provincial and local rosters, the 2015 agreement’s implementation, and the dates and scope of civilian authority in Kidal and neighboring localities.
