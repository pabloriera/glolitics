# Peru governing history

Peru is nineteenth in the surface-area queue. The initial review covers 1526 through November 2026. The records keep historical administrations and their changing borders distinct, with links to present-day places. Earlier Inca records remain available in the same database. [Research queue](world-history.md#research-order) · [Coverage register](../data/world-history/coverage_review.csv)

## Periods and evidence

- **Inca succession and Vilcabamba.** Huayna Cápac’s reported death dates fall on either side of the 1526 cutoff. The database retains the alternatives of 1524, 1525, and about 1527. It distinguishes Huáscar’s rule from Cusco, Atahualpa’s initial northern authority and later imperial rule, and Manco Inca’s move from Cusco to Vilcabamba. Sources also differ on Atahualpa’s 1533 execution date. Sayri Túpac’s departure and Titu Cusi’s own 1570 account provide evidence for the later Vilcabamba succession. The court continued until Spanish forces captured its seat in 1572. [Inca succession](https://countrystudies.us/peru/3.htm) · [Huayna Cápac](https://www.britannica.com/biography/Huayna-Capac) · [Atahualpa](https://www.britannica.com/biography/Atahuallpa) · [Vilcabamba and the conquest](https://countrystudies.us/peru/5.htm) · [Titu Cusi’s 1570 account](https://eada.lib.umd.edu/text-entries/instruccion-del-inca-don-diego-de-castro-titu-cusi-yupanqui-al-licenciado-don-lope-garcia-de-castro/)
- **Conquest and viceregal rule.** The records cover the governors of New Castile, the viceroys and acting officials, and the rivalry between Gonzalo Pizarro and crown appointees in the 1540s. The crown established the viceroyalty in 1542 and the first viceroy took office in 1544. Separate records cover Túpac Amaru II and Micaela Bastidas during the southern Andean uprising and Diego Cristóbal’s continuation of it. [Viceregal chronology](https://www.worldstatesmen.org/Peru.htm) · [Colonial administration](https://countrystudies.us/peru/8.htm) · [Indigenous rebellions](https://countrystudies.us/peru/10.htm) · [Micaela Bastidas and the uprising](https://www.gob.pe/institucion/cultura/noticias/667015-ministra-de-cultura-participo-de-la-conmemoracion-del-242-aniversario-de-la-rebelion-de-tupac-amaru-y-micaela-bastidas)
- **Independence and confederation.** The Liberation Army’s government preceded the July 1821 proclamation. Royalist authority persisted in other areas, including the Real Felipe fortress at Callao until 1826. The executive succession covers the Protectorate, the 1822 collective junta and its constitutional promulgation, and the early republican leadership. North Peru and South Peru had their own executives under the Peru–Bolivian Confederation. Orbegoso maintained a separate claim from Callao after leaving Lima in 1838. [Independence chronology](https://www.archontology.org/nations/peru/01_1821_td_polity.php) · [North-Peruvian State](https://www.archontology.org/nations/peru/n_peru/) · [South-Peruvian State](https://www.archontology.org/nations/peru/s_peru/)
- **War of the Pacific and disputed republican authority.** The Chilean administration in Lima and Callao overlapped the Peruvian resistance government and Miguel Iglesias’s northern government. Tarapacá’s cession to Chile in 1883 and Tacna’s return to Peru in 1929 are distinct territorial events. The republican series also distinguishes military councils, acting executives, and congressional claims to the presidency in 1992 and 2019. [Republican and resistance chronology](https://www.archontology.org/nations/peru/00_1872_1930_state.php) · [Treaty of Ancón and the 1929 settlement](https://www.britannica.com/event/War-of-the-Pacific) · [Military and civilian executives](https://www.archontology.org/nations/peru/00_1930_1980_state.php)
- **Subnational authority.** The Truth and Reconciliation Commission documents parallel local authorities during the internal conflict in some communities of the Pampas basin. The record keeps the provisional extent and the unknown end visible. Separate contemporary entries cover the regional governors of Ayacucho, Cusco and Loreto. [Truth and Reconciliation Commission, final report](https://www.cverdad.org.pe/ifinal/index.php) · [Ayacucho governor](https://www.gob.pe/institucion/regionayacucho/funcionarios/79636-wilfredo-oscorima-nunez) · [Cusco governor](https://www.gob.pe/institucion/regioncusco/funcionarios/89085-werner-maximo-salcedo-alvarez) · [Loreto governor](https://www.gob.pe/institucion/regionloreto/funcionarios/86589-jorge-rene-chavez-silvano)
- **The 2026 transition.** José María Balcázar became president on 18 February after Congress censured José Jerí. Keiko Fujimori won the 7 June runoff as the Fuerza Popular candidate. The Jurado Nacional de Elecciones proclaimed the result on 3 July, and she assumed office on 28 July. Luis Galarreta took office as president of the Council of Ministers on the same day. The electoral authority’s press release gives a turnout figure 27 lower than the sum of its published votes for the two tickets, blank votes, and null votes. The signed general tally remains a reconciliation lead. [Succession chronology](https://www.archontology.org/nations/peru/00_1980_td_state.php) · [Official runoff proclamation](https://www.gob.pe/institucion/jne/noticias/1414770-jne-proclama-a-keiko-fujimori-higuchi-como-presidenta-electa-de-la-republica) · [Presidential directory](https://www.gob.pe/institucion/presidencia/funcionarios/261410-keiko-sofia-fujimori-higuchi) · [Council of Ministers directory](https://www.gob.pe/institucion/pcm/funcionarios/261411-luis-fernando-galarreta-velarde)

Spanish and English were the main research languages. Wikipedia and Wikidata supplied discovery terms and reference leads. The field-level evidence points to the sources used in the database. [Peru on Wikidata](https://www.wikidata.org/wiki/Q419) · [2026 election discovery entry](https://en.wikipedia.org/wiki/2026_Peruvian_general_election) · [Source register](../data/world-history/source.csv)

## Query concurrent authorities during the War of the Pacific

Build the database with `python3 scripts/build_world_history.py`. This query includes authorities active in 1883. The start and end dates show when their tenures overlapped during that year.

```sql
SELECT territory, authority_holder, authority_basis, start_display, end_display, source_url
FROM authority_with_source
WHERE territory_id IN (
    'hist-pe-chilean-occupation-lima',
    'hist-pe-la-magdalena-government',
    'hist-pe-iglesias-northern-government'
  )
  AND start_min_year <= 1883
  AND (end_max_year >= 1883 OR end_status = 'ongoing')
ORDER BY territory_id, start_min_year, tenure_id, source_url;
```

Use `authority_evidence` to trace dates, roles and routes into office to their source passages. The `authority_policy_with_source` view links the 1822 constitutional promulgation to the governing junta, the 1969 agrarian reform decree to Velasco, and the 2026 cabinet proposal to the documented meeting. [1969 agrarian reform decree](https://www.leyes.congreso.gob.pe/Documentos/Leyes/17716.pdf)

## Open research

- Verify individual successions and local authority in Vilcabamba, colonial Andean communities, and the Amazonian frontier. Add regional dates and sources for the viceroyalty, the Indigenous uprisings and the last royalist strongholds.
- Extend the rosters of those governing in Tacna, Tarapacá and other affected provinces. Review municipal, military and parallel local authority during the internal conflict alongside the commission’s community-by-community reports.
- Retrieve the signed electoral acts for 2026 and the historical results. Verify appointments, acting intervals and affiliations for earlier cabinets and regional governments.
