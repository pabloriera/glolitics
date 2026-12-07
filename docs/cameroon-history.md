# Cameroon governing history

Cameroon is **53rd** in the surface-area queue. This initial review covers **1526 onward** and follows political jurisdictions that intersect the modern country. Where a source supports an original accession before the cutoff, the database keeps that date. French and German histories and Wikidata helped identify place names, chiefdoms, and archives. [Shared tables](../data/world-history/) · [Coverage register](../data/world-history/coverage_review.csv) · [Political compass and institutional review](cameroon-compass-review.md) · [French discovery chronology](https://fr.wikipedia.org/wiki/Histoire_du_Cameroun) · [German discovery chronology](https://de.wikipedia.org/wiki/Kamerun_(Kolonie)) · [Wikidata](https://www.wikidata.org/wiki/Q1009)

| Period or jurisdiction | Evidence in the database | Research still open |
| --- | --- | --- |
| Early modern polities and customary jurisdictions | The initial review registers 121 local jurisdictions, including Bamoun, Mandara, Duala authorities, the eastern Adamawa lamidats and Grassfields chiefdoms. Separate records preserve titled chiefs and sultans, regencies, and dated attestations with open tenure bounds. | Nine local scopes have no date-supported named tenure in the consulted roster. Verify early accessions and boundaries, dates given only by oral tradition, and the continuity of Sao authorities at the start of the window. |
| German, British and French administrations | German commissioners and governors, the Ambas Bay protectorate, the Anglo-French occupation, the French government and mandate, and British and French trusteeship offices. | Extend district and Native Authority council rosters, verify the dates of early local offices, and trace shifts in boundaries and the powers of customary rulers. |
| Independence, plebiscites and federation | French Cameroon became independent in 1960. Northern and Southern British Cameroons chose different unions in 1961. East and West Cameroon had separate prime ministers under the federation before the 1972 unitary transition. | Locate original poll returns, additional regional officeholders and records of the transfer of local administrations. |
| Republic, territorial disputes and elections | Presidents, prime ministers, parliamentary speakers, selected official election returns and constitutional changes, the Bakassi handover, and separately scoped Ambazonian authorities and claims. | Extend earlier and local electoral results, verify current local administrations and the appointment to the restored vice presidency, and document where concurrent authorities actually exercise civil powers. |

The Bamoun chronology gives 1889 for Ibrahim Njoya’s succession, with Njapudunke’s regency recorded separately. Britannica dates Njoya’s personal reign to approximately 1895. The local roster records a change of title in 1918 and deposition in 1924. The database retains 1923 and 1924 as alternative end years for the sultanate tenure. The Bamum Scripts and Archives Project documents a collection of royal correspondence and manuscripts for further research. [Customary rosters](https://www.worldstatesmen.org/Cameroon_native.html) · [Britannica biography](https://www.britannica.com/biography/Njoya) · [British Library archive](https://eap.bl.uk/project/EAP051)

The 1961 plebiscites led to union with Nigeria in the north on 1 June and with the Republic of Cameroon in the south on 1 October. The former southern trust territory became West Cameroon. The database also records the distinct claims of the Interim Government of Ambazonia and the Ambazonia Governing Council, with dated evidence of their leadership. For Bakassi, the records date the International Court of Justice’s sovereignty ruling to 10 October 2002 and the completion of the phased handover to 14 August 2008. [United Nations trusteeship records](https://research.un.org/en/docs/tc/britishcameroons) · [Cameroon and British Cameroons chronology](https://www.worldstatesmen.org/Cameroon.html) · [International Crisis Group](https://www.crisisgroup.org/rpt/africa/cameroon/272-cameroons-anglophone-crisis-how-get-talks) · [ICJ case 94](https://www.icj-cij.org/case/94) · [BBC on the handover](https://web.archive.org/web/20190903034828/http://news.bbc.co.uk/2/hi/africa/7559895.stm)

The signed 2025 presidential return records **4,610,826 valid votes** across **12 candidates**, with **57,620 invalid ballots** and **57.76% turnout**. The Constitutional Council proclaimed Paul Biya the winner with **2,474,179 votes (53.66%)**. It recorded **1,622,334 votes (35.19%)** for Issa Tchiroma Bakary, who claimed victory in a separately sourced record. The IPU’s 2020 National Assembly return allocates all 180 seats, including 152 for the RDPC/CPDM after the rerun for 13 seats in the Northwest and Southwest. [Signed Constitutional Council decision, folios 33–37](https://web.archive.org/web/20251028012800/https://dgtcfm.cm/wp-content/uploads/2025/10/Official-Results-Presidential-Election-English.pdf) · [Tchiroma’s claim](https://www.aljazeera.com/news/2025/10/14/cameroons-issa-tchiroma-bakary-claims-presidential-election-victory) · [IPU results](https://data.ipu.org/parliament/CM/CM-LC01/election/CM-LC01-E20200209/)

The 14 April 2026 law restored an appointed vice presidency and places the officeholder first in line to complete a vacant presidential term. The initial review leaves the appointment open pending a source that identifies the officeholder. [Promulgated law](https://www.prc.cm/fr/actualites/actes/lois/8244-loi-n-2026-002-du-14-avril-2026-modifiant-et-completant-certaines-dispositions-de-la-constitution-du-02-juin-1972-modifiee-et-completee-par-la-loi-n-96-06-du-18-janvier-1996-et-la-loi-n-2008-001-du-14-avril-2008) · [BBC on adoption and succession](https://www.bbc.com/news/articles/cx2e95xqn10o)

## Query the federal state executives in 1966

```sql
SELECT territory, authority_holder, role_label, start_display, end_display, source_url
FROM authority_with_source
WHERE territory_id IN ('cm-east-cameroon', 'cm-west-cameroon')
  AND role_type = 'head-of-government'
  AND start_max_year <= 1966 AND end_min_year >= 1966
ORDER BY territory;
```

## Query the 2025 presidential return

```sql
SELECT o.actor_label AS candidate, o.summary, s.url AS source_url, o.locator
FROM policy_observation o
JOIN source s ON s.id = o.source_id
WHERE o.id LIKE 'cm-pres-2025-%'
  AND o.summary LIKE 'Constitutional Council certified %'
ORDER BY o.actor_label;
```
