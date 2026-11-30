# Algeria authority history

This batch adds 204 sourced authority records across 13 governing scopes. It includes the Regency of Algiers, regional and Saharan rulers, the French administration, overlapping authorities during the 1962 transition, and the republican executive. The records retain the start of Khayr al-Din Barbarossa’s tenure in 1525 because it crosses into the current window. [Coverage register](../data/world-history/coverage_review.csv)

## Regency, regional authorities, and French rule

- The Algiers roster distinguishes beylerbeys and their deputies, Ottoman pashas, the governing aghas of 1659–1671, and the deys through the 1830 capitulation. It preserves the authority exercised by deputies during a titleholder’s absence. The Peñón fortress in the harbor has a separate Spanish authority record. [Regency chronology](https://www.worldstatesmen.org/Algeria.html) · [Study of the aghas](https://journals.openedition.org/encyclopedieberbere/915)
- The records distinguish Spanish Oran, the later Beylik of the West based at Oran, and the Beylik of Constantine. The end of Ahmed Bey’s record at Constantine follows the French capture of the city in October 1837. The coverage notes preserve the dates to check for his later authority and resistance. Abdelkader’s government had a separate territorial scope, which changed over the course of his agreements and conflict with France. [Oran](https://www.britannica.com/place/Oran) · [Constantine](https://www.persee.fr/doc/remmm_0035-1474_1973_num_15_1_1252) · [Abdelkader](https://www.britannica.com/biography/Abdelkader)
- The Kel Ahaggar records include concurrent leaders and Moussa ag Amastane’s authority as amenokal. The data preserves the 1904 and 1905 dates associated with his recognition or tenure, and the reported end years of 1920 and 1921. The Touggourt sultanate includes selected nineteenth-century rulers. [Amenokal biography](https://journals.openedition.org/encyclopedieberbere/659) · [Study of the 1904 and 1905 agreements](https://www.persee.fr/doc/cea_0008-0055_1998_num_38_149_1976) · [Touggourt chronology](https://www.worldstatesmen.org/Algeria.html)
- The French administration records military commanders, governors-general, acting officials, resident ministers and delegates. Its geographic reach changed after the capture of Algiers. The brief exercise of power by the April 1961 putsch directorate has its own record within the colonial scope. [Colonial history](https://www.britannica.com/place/Algeria/Colonial-rule) · [Colonial office chronology](https://www.worldstatesmen.org/Algeria.html)

## Independence and the republic

- The French high commissioner Christian Fouchet, the Algerian provisional executive chaired by Abderrahmane Farès, and the GPRA led by Benyoucef Benkhedda held distinct roles in spring 1962. The records distinguish the 1 July referendum, French recognition of independence on 3 July, and proclamation of the republic on 25 September. Farès’s subsequent role in the independent state has a separate tenure. [Évian transition study](https://books.openedition.org/pur/48831) · [Republic chronology](https://www.archontology.org/nations/algeria/01_polity.php)
- Ahmed Ben Bella’s promulgation of the 1963 constitution is linked to his tenure as head of government. He assumed the elected presidency later that September. The republican records also distinguish the Council of the Revolution, the 1992 Haut Comité d’État and its chairs, and the successive appointed and elected terms of Liamine Zéroual. [1963 constitution](https://www.joradp.dz/FTP/jo-francais/1963/F1963064.pdf) · [1992 proclamation, p. 64](https://www.joradp.dz/FTP/jo-francais/1992/F1992003.pdf) · [Head-of-state chronology](https://www.archontology.org/nations/algeria/00_1962_td_s.php)
- Abdelkader Bensalah’s provisional appointment and Abdelmadjid Tebboune’s two elected terms have separate records. The latter include the 17 September 2024 inauguration and an Arabic-language source confirming officeholding in November 2026. The cabinet records distinguish Sifi Ghrieb’s acting service from his substantive premiership. [2024 inauguration](https://apnews.com/article/algeria-president-election-tebboune-inaugurated-0255105ea3f25a14f4d2b1194e89264c) · [Radio Algérienne](https://news.radioalgerie.dz/ar/node/100329) · [Ghrieb’s interim appointment](https://asharq.com/politics/150209/الجزائر-تعيين-سيفي-غريب-رئيسا-للوزراء-ويعفي-نذير-العرباوي/) · [Ghrieb in office in 2026](https://lalgerieaujourdhui.dz/sifi-ghrieb-acheve-sa-visite-damitie-au-mali/)

## Research gaps

Coverage remains partial. The register identifies the Kingdom of Kuku, Aït Abbas authority and late Zayyanid Tlemcen as scopes where sources establish a polity or regional authority and named tenures still need review. Other work includes local and regional government in the M’Zab and Sahara, provincial boundaries and authorities, alternative office dates, party affiliations and electoral results. [Coverage register](../data/world-history/coverage_review.csv)

This example retrieves the three principal transitional roles that overlapped before French recognition in July 1962.

```sql
SELECT DISTINCT territory, authority_holder, role_label, start_display, end_display, source_url
FROM authority_with_source
WHERE tenure_id IN ('dz-fouchet-high-commissioner-1962',
                    'dz-fares-evian-1962',
                    'dz-gpra-benyoucef-benkhedda')
ORDER BY territory, authority_holder, source_url;
```
