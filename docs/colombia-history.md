# Colombia governing history

Colombia is twenty-fifth in the surface-area queue. This initial review covers 1526 through 2026. Some governing tenures began before the cutoff, and some historical jurisdictions crossed present-day borders. [Research queue](world-history.md#research-order) · [Coverage register](../data/world-history/coverage_review.csv) · [Political compass and institutional review](colombia-compass-review.md)

## Periods and evidence

- **Indigenous and maroon authorities.** The Muisca Zipa of Bacatá and Zaque of Hunza have separate jurisdictions. The records distinguish Quemuenchatocha’s capture and loss of office in 1537 from the date range in his biography. Pigoanza is documented in the Upper Magdalena valley around 1538 and Benkos Biohó close to Cartagena in 1605. The review records uncertainties about Gaitana’s biography and the location of Biohó’s palenque. The Wayuu and Sierra Nevada entries identify customary jurisdictions for further work on named authorities. [Muisca regional institutions](https://web.archive.org/web/20070125231107/http://www.lablaa.org/blaavirtual/publicacionesbanrep/bolmuseo/1996/enjl40/enjn04a.htm) · [Conquest of the Bacatá cacicazgo](https://web.archive.org/web/20070114044329/http://www.lablaa.org/blaavirtual/publicacionesbanrep/boletin/boleti5/bol16/conquis.htm) · [Timaná study](https://journals.openedition.org/america/226) · [Biohó](https://www.semana.com/especiales/articulo/marzo-1621-brla-muerte-del-rey-negro/65762-3/) · [Wayuu customary system](https://ich.unesco.org/es/RL/el-sistema-normativo-de-los-wayuus-aplicado-por-el-putchipui-palabrero-00435)
- **Spanish government and island administrations.** The colonial entries cover Santa Marta, Cartagena, Popayán, the New Kingdom of Granada and the Royal Audiencia. The Crown authorized the Viceroyalty of New Granada in 1717, its first executive in the roster assumed office in 1718, the jurisdiction reverted to the viceroyalty based in Lima in 1724, and New Granada was restored in 1739. The Providencia and Santa Catalina records include English company governors, Spanish authorities and the later rule of Louis-Michel Aury. [Colonial administration](https://countrystudies.us/colombia/7.htm) · [Late colonial divisions](https://web.archive.org/web/20090805175035/http://www.lablaa.org/blaavirtual/revistas/rhcritica/herrera.htm) · [Colonial and island rosters](https://www.worldstatesmen.org/Colombia.html)
- **Independence and Gran Colombia.** The records distinguish the Santafé junta, Cundinamarca, Cartagena, Antioquia and Tunja from the United Provinces and the returning Spanish authorities. The Republic formed in 1819, commonly called Gran Colombia, had both a national executive and regional executives such as Santander’s administration in Cundinamarca. The data link the union to present-day Colombia, Ecuador, Venezuela and Panama. Panama’s separation from Colombia in 1903 and provisional government have their own records. [Federal act](https://www.cervantesvirtual.com/obra/acta-de-federacion-de-las-provincias-unidas-de-la-nueva-granada-27-de-noviembre-de-1811--0/) · [Federal executive](https://www.archontology.org/nations/colombia/00_1812_1816_s.php) · [Gran Colombia](https://countrystudies.us/colombia/13.htm) · [Panama proclamation](https://history.state.gov/countries/panama)
- **Republican successions and rival executives.** In 1854 José María Melo’s provisional government exercised authority in Bogotá while constitutional officers asserted executive authority from elsewhere. The Granadine Confederation and the United States of New Granada overlapped in 1860–1861. The federal executive later included a collective ministry in 1863. The national series also covers acting executives, the 1957–1958 military junta, the elected presidencies since 1958, and the National Constituent Assembly of 1991. [New Granada executive](https://www.archontology.org/nations/colombia/00_1831_1861_s.php) · [Federal executives](https://www.archontology.org/nations/colombia/00_1860_1885_s.php) · [Presidencies from 1958](https://www.archontology.org/nations/colombia/00_1958_td_s.php)
- **Recent responsibilities and disputes.** The 2026 runoff was held on 21 June, the electoral council confirmed Abelardo de la Espriella’s election on 24 June, and his term began on 7 August. Other records trace the final peace agreement of 2016, the president’s disaster response in August 2026, and a poverty outreach programme led by the Bogotá mayor. The Caribbean entries distinguish the 2012 judgment on territorial sovereignty and maritime delimitation from the later case on Nicaragua’s continental shelf claim. [Runoff certification](https://www.radionacional.co/actualidad/cne-confirma-eleccion-de-abelardo-de-la-espriella) · [Final peace agreement](https://www.jep.gov.co/Marco%20Normativo/Normativa_v2/01%20ACUERDOS/N01.pdf) · [ICJ territorial and maritime case](https://www.icj-cij.org/case/124) · [ICJ continental shelf case](https://www.icj-cij.org/case/154)

Research used Spanish and English publications. Wikipedia and Wikidata helped locate historical spellings, electoral references and archival sources. Each field citation identifies the source and passage supporting it. [Colombia on Wikidata](https://www.wikidata.org/wiki/Q739) · [History discovery entry](https://es.wikipedia.org/wiki/Historia_de_Colombia) · [Source register](../data/world-history/source.csv)

## Query the 1854 competing executives

Build the shared database with `python3 scripts/build_world_history.py`. The query returns the government that exercised authority in Bogotá, two constitutional claimants, and the restored executive.

```sql
SELECT DISTINCT territory, authority_holder, authority_basis, start_display, end_display
FROM authority_with_source
WHERE tenure_id IN (
    'co-melo-provisional',
    'co-herrera-constitutional-claim',
    'co-deobald-constitutional-claim',
    'co-deobald-executive'
)
ORDER BY start_min_year, start_display, authority_holder;
```

Use `authority_attestation` for dated evidence with unknown tenure endpoints and `authority_policy_with_source` to follow actions to the relevant office and source.

## Open research

- Corroborate Indigenous and maroon successions, local jurisdictions, intervener records, recognition agreements and named authorities in La Guajira, the Sierra Nevada and other territories.
- Verify provincial colonial rosters, royalist authority after 1810, local dates in the independence period, and the sovereign-state executives and boundaries under nineteenth-century federalism.
- Retrieve signed electoral tallies and fuller party and coalition affiliations. Expand departmental and municipal histories and corroborate which actors exercised local authority in the Caguán zone.
