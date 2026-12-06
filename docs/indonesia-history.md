# Indonesia governing history

Indonesia is fourteenth in the surface-area research queue. The review begins at 1526 and preserves the original dates of tenures that cross that year. The modern boundary gives the review its geographic scope. Earlier governments and administrations have their own territories and documented relationships. [Research queue](world-history.md#research-order) · [Coverage register](../data/world-history/coverage_review.csv)

The feature review records political compass and institutional evidence from 1800 through 6 December 2026. It follows the governing jurisdictions described here. [Political compass and institutional review](indonesia-compass-review.md)

## Periods and evidence

- **Sultanates and regional authorities.** Early records include Aceh’s consolidation under Ali Mughayat Syah and Demak under Trenggana. Later rosters include queens regnant in Aceh, Bone, Bima and Klungkung, as well as councils, regents and concurrent rulers. The Giyanti agreement documents the 1755 division of Mataram and the resulting Surakarta and Yogyakarta successions. The register also covers Banten, Ternate, Tidore, Gowa, Siak, Palembang, Riau-Lingga, Pontianak, Kutai, Banjar and Larantuka. [Aceh study](https://ejurnal.seminar-id.com/index.php/jurkam/article/download/192/168) · [Demak study](https://journal.uny.ac.id/index.php/jss/article/download/11637/8386) · [Giyanti agreement](https://www.britannica.com/event/Gianti-Agreement) · [Regional rosters, A–L](https://www.worldstatesmen.org/Indonesia_princely_states1.html) · [Regional rosters, M–Z](https://www.worldstatesmen.org/Indonesia_princely_states2.html)
- **Colonial and wartime government.** The records distinguish Portuguese authority around Ternate, the Dutch East India Company and its successor colonial government, and the British administration of Java. The colonial rosters document officeholders, while the territorial register preserves the separate scopes of regional governments. Japanese wartime administration is recorded separately for Java, Sumatra and the eastern naval zone. [Dutch National Archives VOC inventory](https://www.nationaalarchief.nl/onderzoeken/archief/1.04.02) · [Colonial and wartime rosters](https://www.worldstatesmen.org/Indonesia.htm)
- **Independence and concurrent executives.** The 1945 Republic, the emergency government in Sumatra, the revived Dutch administration and the United States of Indonesia have separate records. Sukarno held the federal presidency while Assaat acted as president of the constituent Republic. East Indonesia and other federal entities have their own offices. In the South Moluccas, Chris Soumokil’s recorded exercise of authority and his later claim have separate periods and sources. [Dutch national history canon](https://www.canonvannederland.nl/nl/indonesie) · [Indonesian Cabinet Secretariat](https://setkab.go.id/profil-kabinet/) · [Republican chronology](https://www.archontology.org/nations/indonesia/republic_of_indonesia/00_1945_50_s.php) · [Federal chronology](https://www.archontology.org/nations/indonesia/rusi/00_1949_50_s.php)
- **The republic, special regions and changing boundaries.** The national records continue from the 1950 unitary transition through Prabowo Subianto. Law No. 7 of 1950 is linked to Sukarno’s signature as federal president. Law No. 13 of 2012 documents the role of the Sultan of Yogyakarta and the Duke of Pakualaman in the provincial executive. The West New Guinea records distinguish Dutch administration, the UN Temporary Executive Authority and the subsequent transfer to Indonesia. Records for the Indonesian administration in East Timor are linked to modern Timor-Leste for its separate review. [Law No. 7 of 1950](https://peraturan.bpk.go.id/Details/38102/uu-no-7-tahun-1950) · [Law No. 13 of 2012](https://peraturan.bpk.go.id/Details/39064/uu-no-13-tahun-2012) · [1962 UN agreement](https://treaties.un.org/doc/Publication/UNTS/Volume%20437/volume-437-I-6311-English.pdf)

The evidence includes Indonesian government and research publications, Dutch archival and historical resources, and the English text of the 1962 UN agreement. Wikipedia and Wikidata supported discovery of alternate names and regional authorities. [Indonesia on Wikidata](https://www.wikidata.org/wiki/Q252) · [Emergency government discovery entry](https://id.wikipedia.org/wiki/Pemerintah_Darurat_Republik_Indonesia)

## Query authority during the 1950 transition

Build the database with `python3 scripts/build_world_history.py`. The calendar-year filter returns offices recorded during any part of 1950. The displayed dates give the interval for each office. A tenure appears once for each linked source.

```sql
SELECT territory, authority_holder, role_label, capacity, authority_basis,
       start_display, end_display, source_url
FROM authority_with_source
WHERE territory_id IN ('hist-id-republik-indonesia-serikat', 'hist-id-republic-1945',
                       'hist-id-east-indonesia', 'hist-id-south-moluccas')
  AND start_min_year <= 1950
  AND (end_max_year >= 1950 OR end_status = 'ongoing')
ORDER BY territory_id, tenure_id, source_url;
```

The `authority_evidence` table stores field-level locators, and the `authority_policy_with_source` view links the two laws to the evidence and signatories.

## Open research

- Corroborate the earliest reign dates and reconstruct local and customary jurisdictions from chronicles, treaties and regional archives. The territorial register identifies research leads for Cirebon, Lombok, Minangkabau, Bencoolen, Badung, Tallo and Fakfak, among others.
- Extend wartime and provincial records, including Japanese local administration, the Allied interregnum, and changing authorities and boundaries in West New Guinea. Review Timor-Leste as an independent inventory entry.
- Add electoral returns, dated party and coalition affiliations, and further acting or delegated appointments with separate sources.
