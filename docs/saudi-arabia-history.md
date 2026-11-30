# Saudi Arabia governing history

Saudi Arabia is twelfth in the surface-area research queue. This initial review covers the 1526 window through the present and preserves earlier accession dates for rulers already in office. It assigns earlier offices to the jurisdictions described in their sources. [Research queue](world-history.md#research-order) · [Coverage register](../data/world-history/coverage_review.csv)

## Periods and evidence

- **Mecca, the Ottoman Hejaz, and Egyptian administration.** Abu Numayy II’s accession in 1525 crosses the research cutoff. A Turkish-language reference identifies the Ottoman appointment and gives separate evidence for his sons Ahmad and Hasan exercising joint authority. The batch also records later sharifs, Ottoman walis, and selected Egyptian assignments. During the 1916 revolt it distinguishes Hussein’s position and later kingship, Ali Haidar’s competing appointment from Medina, and Fahreddin Pasha’s continued control there. The compiled roster gives 9 January 1919 for the end of Fahreddin’s tenure. The Turkish account dates his departure from Medina to 10 January. [Abu Numayy II](https://islamansiklopedisi.org.tr/ebu-numey) · [Ottoman Hejaz history in Turkish](https://islamansiklopedisi.org.tr/hicaz) · [Hejaz rosters](https://www.worldstatesmen.org/Saudi_Arabia.htm#Hejaz)
- **Diriyah, Nejd, and Ha’il.** Muhammad bin Saud began ruling at Diriyah in 1727. The alliance with Muhammad ibn Abd al-Wahhab and territorial expansion followed in the 1740s. In the restored emirate, Turki’s accession is dated to 1823 and the recovery of Riyadh to 1824. Later records include Egyptian-backed and rival claimants, the Rashidi rulers at Ha’il, the Rashidi administration in Riyadh, and Ibn Saud’s emirate and sultanate from 1902. [First and Second Saudi States](https://www.britannica.com/place/Saudi-Arabia/The-Wahhabi-movement) · [Rashidi and early twentieth-century history](https://www.britannica.com/place/Saudi-Arabia/Death-of-Faisal)
- **Regional government.** Eastern records cover the Ottoman administration in Lahsa, the Bani Khalid emirate and its northern and southern authorities, and local officials at Al-Ahsa and Qatif. The histories reviewed give 1795 and 1796 for Al-Ahsa’s direct incorporation into Diriyah. Southwestern records include the Idrisi administration, Upper Asir, Jazan and Abu Arish, and the da‘i succession at Najran. The Treaty of Makkah, the 1930 takeover in Lower Asir and the Saudi–Yemeni settlement in 1934 are separately dated. [Al-Ahsa history in Turkish](https://islamansiklopedisi.org.tr/lahsa) · [Regional rosters](https://www.worldstatesmen.org/Saudi_Arabia_states.html) · [Taif treaty file, translation at fols. 15–27](https://www.qdl.qa/en/archive/81055/vdc_100000000241.0x00001f)
- **Combined kingdom and modern government.** The 1927 Treaty of Jeddah names the combined monarchy and identifies Faisal as Viceroy of the Hejaz and plenipotentiary. Its signature and ratification are separately dated. The 1932 decree was issued on 18 September. Archontology, citing the gazette, gives 22 September for its effect, and the Arabic Saudipedia article gives 23 September. Both dates appear in the tenure display. The modern chronology covers the kings, regencies, prime ministers, and the Council of Ministers. Saudi sources distinguish Faisal’s earlier Council of Agents, Fahd’s 1992 Basic Law, and the 2022 appointment of Mohammed bin Salman as prime minister while Salman remained king. [Treaty of Jeddah, no. 1658, pp. 153–155](https://treaties.un.org/doc/Publication/UNTS/LON/Volume%2071/v71.pdf) · [Archontology on unification](https://www.archontology.org/nations/saudi_arabia/01_polity.php) · [Unification account in Arabic](https://saudipedia.com/توحيد-المملكة-العربية-السعودية) · [Faisal biography in Arabic](https://saudipedia.com/فيصل-بن-عبدالعزيز-آل-سعود) · [Basic Law](https://www.wipo.int/wipolex/en/legislation/details/7973) · [Council of Ministers in Arabic](https://saudipedia.com/مجلس-الوزراء-السعودي)

Arabic, Turkish and English publications provide the cited evidence. Wikipedia and Wikidata were used to identify names, jurisdictions and archive leads. [Sharifate discovery entry](https://en.wikipedia.org/wiki/Sharifate_of_Mecca) · [Saudi Arabia on Wikidata](https://www.wikidata.org/wiki/Q851)

## Query overlapping offices and claims

Build the database from the repository root using `python3 scripts/build_world_history.py`. This inclusive year query returns candidate records for the Hejaz in 1916. Check the dates in each row for overlap within the year. A tenure can have multiple role citations.

```sql
SELECT territory, authority_holder, role_label, authority_basis,
       start_display, end_display, source_url
FROM authority_with_source
WHERE territory_id IN (
    'hist-sa-meccan-sharifate', 'hist-sa-ottoman-hejaz', 'hist-sa-kingdom-of-hejaz'
)
  AND start_min_year <= 1916
  AND (end_max_year >= 1916 OR end_status = 'ongoing')
ORDER BY territory_id, tenure_id, source_url;
```

Join `authority_evidence` to `source` by `source_id` to inspect citations for dates and accession. The `authority_policy_with_source` view links the Treaty of Jeddah and the Basic Law to their documented signatory and promulgating authority.

## Open research

- Check the original 1932 gazette and additional Ottoman and Arabic archives for calendar conversions, provincial appointments, and exact periods of exercise. Review the extent of control in particular towns and the authority of customary, municipal and consultative institutions.
- Verify earlier southwest and eastern jurisdictions and the later Idrisi revolt. Review scope and end dates for Najran’s local authorities after the Treaty of Taif.
- Establish the individual and collective offices administering the border zones and islands, using treaties and local sources. The register identifies the former Saudi–Iraqi zone, the Saudi–Kuwaiti zone, and Tiran and Sanafir for follow-up. [Saudi–Iraqi frontier treaty](https://treaties.un.org/doc/Publication/UNTS/Volume%201638/english.pdf) · [Kuwait and the Partitioned Zone](https://www.eia.gov/international/content/analysis/countries_long/Kuwait/) · [Tiran and Sanafir](https://www.aljazeera.com/news/2022/7/16/explainer-why-does-saudi-arabia-want-red-sea-islands-of-tiran-and-sanafir)
