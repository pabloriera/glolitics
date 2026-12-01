# Chile authority history

Chile ranks 37th in the surface-area research queue. This initial review covers 1526 through November 2026. The shared database also links to earlier batches for Peruvian Tarapacá and the former Bolivian Litoral, now in northern Chile. [Coverage register](../data/world-history/coverage_review.csv) · [Peru batch](peru-history.md) · [Bolivia batch](bolivia-history.md)

| Period | Published authority coverage | Evidence and limits |
| --- | --- | --- |
| 1526–1810 | Inca tributary authority in parts of the north, Spanish governors and captain-generals, and selected Mapuche authorities and assemblies. Chiloé, Valdivia and Juan Fernández have separate records. | Inca-era local leaders and the bounds of tribute and jurisdiction remain research gaps. Colonial settlements and forts often coexisted with Indigenous authorities. |
| 1810–1831 | Autonomous juntas, local royalist rule and the Spanish restoration, the supreme directors, Chiloé’s incorporation, and the 1829–1830 succession crisis. | In 1829 the presidential election and assumption of office occurred on different dates. Santiago’s provisional governing bodies have their own scope. |
| 1831–1932 | Republican officeholders, the rival Congressional government in Iquique in 1891, military juntas and the 1932 Socialist Republic. Regional records include the Chilean administration of Magallanes, Arica and Rapa Nui. | The Arica and Magallanes chronologies describe the boundary treaties and the extent of documented administration. Indigenous authority and the establishment of Chilean public offices followed different timelines. |
| 1932–2026 | Presidents and acting executives, the military junta and Pinochet’s successive offices, and elected presidents since 1990. Subnational records cover selected offices in Rapa Nui and Magallanes. | The latest verified presidential observation is 27 November 2026. Full regional and municipal chronologies and structured election returns and party affiliations remain open. |

Mapuche authority records include toki and lonko exercising particular functions and leaders at treaty assemblies. At Quillín on 6 January 1641, the published Spanish account invoked royal protection and vassalage while barring encomienda over participating communities. At Tapihue in 1825, Francisco Mariluán represented Mapuche participants in negotiations with Chile concerning peace, travel, commerce and the frontier. The published wording and subsequent interpretations warrant study alongside those communities’ institutions and oral histories. [Archivo Nacional on Caupolicán](https://www.archivonacional.gob.cl/la-muerte-inmortal-de-caupolican?_noredirect=1) · [Contreras Painemal, treaty transcriptions and analysis](https://www.archivochile.com/carril_c/cc2013/cc_2013_00009.pdf)

The 1826 Tantauco settlement incorporated Chiloé after the local royalist administration surrendered. The War of the Pacific and the later treaties produced distinct changes for Tarapacá, the former Bolivian Litoral, and Arica. In 1929, the Treaty of Lima assigned Arica to Chile and Tacna to Peru and provided for Peruvian facilities and transit in Arica. [Tantauco text, Article 1](https://es.wikisource.org/wiki/Tratado_de_Tantauco) · [Treaty of Lima, Articles 2 and 5](https://es.wikisource.org/wiki/Tratado_de_Lima)

Rapa Nui’s Atamu Tekena and the Council of Chiefs signed the local act in September 1888. Policarpo Toro signed a Chilean proclamation. The two texts are in the source register. The authority records include ariki, the limited reach of the sheep company’s leased administration, the Navy, and later civil, municipal and delegated offices. The chronology of company and Navy powers, earlier chiefly succession and the legal interpretation of the 1888 agreement warrant further research. [Chilean proclamation](https://www.memoriachilena.gob.cl/602/w3-article-70701.html) · [Vaai honga kaina](https://www.memoriachilena.gob.cl/602/w3-article-70702.html) · [Research on the Compañía Explotadora](https://www.memoriachilena.gob.cl/602/w3-article-87053.html)

The national records distinguish the military junta that seized power in 1973, Pinochet’s posts as chair, supreme chief and president, and the junta’s continuing legislative role. Servel separately documents the December 2025 runoff, the proclamation of José Antonio Kast with 58.17% of valid votes, and his inauguration on 11 March 2026. These observations accompany the presidency record. [Junta archive](https://www.memoriachilena.gob.cl/602/w3-article-92407.html) · [Servel proclamation](https://www.servel.cl/Ch/app/servel-proclamacion-presidente-electo/noticias/) · [Servel inauguration report](https://www.servel.cl/Ch/app/presidenta-de-servel-fue-parte-de-las-actividades-oficiales-de-cambio-de-gobierno/sin-categoria/)

Spanish, English and Rapa Nui sources inform the published records. Wikipedia and Wikidata helped locate institutional histories, treaty texts and electoral announcements. The register identifies further work on Chilean and Argentine archives for Magallanes and the Beagle Channel, and on community histories for Diaguita, Likan Antai, Huilliche, Selk’nam, Kawésqar and Yagán authorities. Chile’s Antarctic claim has its own scope, with evidence on Article IV of the Antarctic Treaty. [Chile on Wikidata](https://www.wikidata.org/wiki/Q298) · [Beagle Channel settlement](https://treaties.un.org/doc/Publication/UNTS/Volume%201399/volume-1399-I-23392-English.pdf) · [Antarctic Treaty](https://www.ats.aq/e/antarctictreaty.html)

## Query the rival governments of 1891

```sql
SELECT DISTINCT tenure_id, authority_holder, territory_id, role_label,
       authority_basis, start_display, end_display, source_url, locator
FROM authority_with_source
WHERE tenure_id IN ('cl-congressional-junta-1891',
                    'cl-president-early-jose-manuel-balmaceda-fernandez-18-sep-1886')
ORDER BY tenure_id, source_url;
```
