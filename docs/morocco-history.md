# Morocco governing history

Morocco is **56th** in the surface-area research queue. This initial review covers the 1526–2026 window, retaining earlier accessions for tenures that cross 1526. It follows central and regional authorities and shifting jurisdictions. Fez, Marrakesh, Tafilalt, the Rif, Tangier and the coastal enclaves have period-specific records. Western Sahara retains its separate modern inventory entry. The research used Arabic, French and Spanish discovery alongside legal texts, archives, parliamentary records and historical studies. [Coverage register](../data/world-history/coverage_review.csv) · [Arabic discovery](https://ar.wikipedia.org/wiki/تاريخ_المغرب) · [French discovery](https://fr.wikipedia.org/wiki/Histoire_du_Maroc) · [Spanish discovery](https://es.wikipedia.org/wiki/Protectorado_español_de_Marruecos)

The political feature review follows the Morocco series from 1800 to 6 December 2026 and records which source jurisdictions apply at each date. [Morocco political features](morocco-compass-review.md)

| Period or scope | Evidence in the database | Research still open |
| --- | --- | --- |
| Wattasid and Saadian courts | Late Wattasid rulers in Fez, the southern Saadian rulers, the 1554 restoration and recapture, and the later rival Saadian courts. The Saadian expedition links to the existing Timbuktu pashalik. | Corroborate early reign boundaries and district-level control, including the Wattasid regency. |
| Seventeenth-century fragmentation and Alaouite rule | Political authority in Tafilalt, the Middle Atlas, Tazerwalt and the Bou Regreg towns, followed by Alaouite sultans and selected grand viziers. Some claimants and competing courts appear in distinct records. | Verify regional accessions and urban authority between central reigns. Extend local and collective authorities. |
| Coastal enclaves | Captains and governors at Tangier, Mazagão, Asilah, Ksar es-Seghir, Azemmour, Safi and Agadir, plus Spanish Larache and La Mamora. English Tangier also has distinct mayors and governors. | Verify short and joint appointments and the reach of the enclaves beyond their fortifications. |
| Protectorates and independence | French residents-general, Spanish high commissioners, the Sultan’s representatives, the Rif Republic and Tangier’s international and occupation authorities. The northern protectorate, Tarfaya, Tangier and Ifni transfers have separate entries. | Extend municipal and district administrations, early Rif governing bodies and the exact boundary of local wartime control. |
| Independent Kingdom | Monarchs, government heads and selected other officeholders. The 2026 records distinguish royal designation, appointment of the cabinet and parliamentary confidence. | Extend older constituency returns, provincial offices and dated party and coalition memberships. |
| Western Sahara | Ma al-Aynayn’s authority at Smara, Spanish officers and the 1976 Madrid interim representatives, linked to the published records of Mauritanian administration. Moroccan and Sahrawi claims and separately documented areas of effective control have distinct records. | Extend precolonial Sahrawi authorities, district-level rosters and historic territorial bounds. Verify arrangements following the end of MINURSO’s mandate. |

The **Treaty of Fez** provided for a new regime under the Sultan and appointed a French resident-general with extensive powers. The Spanish protectorate had its own high commissioner and a representative of the Sultan. The Rif Republic exercised authority during the protectorate era. International administration in Tangier began in 1925 and resumed in 1945 after the Spanish wartime occupation. The 1956 Tangier declaration transferred administrative powers to Morocco. In Ifni, the record distinguishes the treaty signed in January 1969 from the handover in June. [Treaty of Fez, articles 1 and 4–6](https://mjp.univ-perp.fr/constit/ma1912.htm) · [Rif War](https://www.britannica.com/event/Rif-War) · [Tangier declaration](https://history.state.gov/historicaldocuments/frus1955-57v18/d200) · [Ifni ratification instrument](https://www.boe.es/boe/dias/1969/06/05/pdfs/A08805-08808.pdf)

The published party totals account for all **395 House seats** in each of the 2016, 2021 and 2026 returns. The PJD led with **125** in 2016, the RNI with **102** in 2021, and the PAM with **97** in 2026. King Mohammed VI designated **Fatima Ezzahra El Mansouri** on **29 September 2026**. He appointed her cabinet on **16 October**, and the House invested it on **22 October**, by **204 votes to 127**, under Article 88 of the Constitution. The four parties in the government won a combined **207 seats** in September. [2016 results](https://data.ipu.org/parliament/MA/MA-LC01/election/MA-LC01-E20161007/) · [2021 results](https://data.ipu.org/parliament/MA/MA-LC01/election/MA-LC01-E20210908/) · [2026 final return](https://maroc.ma/en/news/2026-elections-final-results-perfectly-match-previously-announced-preliminary-results-interior) · [2026 coalition and appointment](https://data.ipu.org/parliament/MA/MA-LC01/election/MA-LC01-E20260923/) · [Confidence vote](https://www.cg.gov.ma/fr/node/13056)

The International Court of Justice’s 1975 advisory opinion identified certain legal ties of allegiance and other rights. The Court concluded that the materials did not establish ties of territorial sovereignty of a nature to affect the application of self-determination. The 1975 Madrid declaration provided for a temporary administration. The database keeps those legal and administrative records distinct from who later held particular areas. In October 2026 both Security Council drafts to extend MINURSO’s mandate failed. The UN reports that the mandate and operations ended on 31 October 2026, followed by liquidation and continuing mediation. [ICJ advisory opinion](https://www.icj-cij.org/case/61) · [Madrid declaration](https://treaties.un.org/doc/Publication/UNTS/Volume%20988/volume-988-I-14450-English.pdf) · [Resolution 2797](https://unscr.com/en/resolutions/doc/2797/) · [Security Council vote record and analysis](https://www.securitycouncilreport.org/whatsinblue/2026/10/western-sahara-vote-on-a-draft-resolution-renewing-minursos-mandate-4.php) · [UN report on the end of the mission](https://news.un.org/en/story/2026/11/1168717)

## Query claims and effective administration in Western Sahara

```sql
SELECT territory, authority_holder, role_label, authority_basis,
       start_display, end_display, source_url
FROM authority_with_source
WHERE tenure_id IN (
    'ma-western-sahara-claim', 'ma-western-sahara-expanded',
    'ma-sadr-claim', 'ma-polisario-control'
)
ORDER BY authority_basis, authority_holder, source_url;
```

## Query the 2026 House seat allocation

```sql
SELECT o.actor_label, o.summary, s.url, o.locator
FROM policy_observation o
JOIN source s ON s.id = o.source_id
WHERE o.id LIKE 'ma-house-2026-%'
  AND o.summary LIKE 'Won % seats in the 395-seat House of Representatives.%'
ORDER BY o.actor_label;
```
