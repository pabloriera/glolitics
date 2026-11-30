# Worldwide governing history

## Completion goal

Build a source-traceable record of who exercised, held, or claimed governing authority over every identifiable territory, extending backward as far as the surviving evidence supports. Cover modern countries and territories, historical polities, and local or cross-border authorities where the sources establish a scope. For each review, publish the periods reached, sources searched, known alternatives, and intervals the available evidence leaves unresolved.

The goal is complete when every entry in the evolving coverage register has been reviewed to its documented source limit. A review must identify the authorities and territorial extent that can be supported, preserve competing claims and uncertain boundaries, and leave a trail another researcher can reproduce. An uncovered interval remains a research gap. The register is expected to grow as research identifies territories or polities absent from the current inventory.

## What to record

**Authority holder** is the umbrella term for a person or group with a documented governing role in a particular place and time. The title, authority exercised, route into office, and dates belong on separate fields.

| Question | Example values |
| --- | --- |
| Who held the role? | A person, governing council, parliament, military command, or other identifiable group |
| What was the role? | Monarch, regent, shogun, president, lord protector, or collective governing authority |
| How did they take office? | Election, parliamentary appointment, dynastic succession, conquest, or interim succession |
| What authority is supported? | Documented officeholding, authority exercised in practice, or a claim to authority |
| How was it shared? | Sole or substantive authority, joint rule, regency, or acting capacity |
| Where and when? | A period-specific territory and date or range, with evidence and stated uncertainty |

An elected president is an authority holder in a presidential role with a documented electoral route into office. A president can also enter office by succession. A king can be elected under a historical system whose electors were a council or nobility. Keep each system's selection procedure and franchise when sources document them. Record a sovereign's formal role and a regent's practical authority separately, and allow contemporaneous claims or areas of control.

A period-specific territory can represent an empire, kingdom, city-state, administrative region, Indigenous polity, or another documented jurisdiction. Add dated relationships or separately evidenced extents when records support them. A modern location used to find the historical record is a geographic reference. A sovereign title, a capital, or a reference to a single site supports limited geographic claims. Mark changes in authority, scope and borders at the precision the sources support.

Policy research follows the same evidence standard. Record dated acts such as a tax decree, land reform, religious edict, expenditure, or diplomatic agreement. Distinguish the actor's stated purpose, documented implementation, and later interpretation. Keep the issuing authority and the source's terminology. Modern ideological categories require a stated coding method appropriate to the period and evidence. An absent policy observation stays a gap.

## Collection and review

1. Start with the [UN Statistics Division M49 countries and areas](https://unstats.un.org/unsd/methodology/m49/overview/) for a modern research queue. Add separate identifiers for historical, Indigenous, subnational, or disputed territories and for places omitted by that statistical inventory. Research treaty-based administration and uninhabited areas using evidence appropriate to their governance. Use geography, language, and chronology to schedule batches across regions. Preserve each name and the source's geographic frame.
2. For each batch, document the place, time interval, languages searched, and publications checked. Start with known periods, then follow earlier names, predecessor polities, and local histories backward. Include sacred, hereditary, military, collective, and customary authorities when their governing role is documented.
3. Use Wikipedia, Wikidata and local-language encyclopedias to locate names, alternate spellings, chronology, and citations. Follow the references to archives, inscriptions, gazettes, parliamentary records, museums, universities, and specialist works. Cite the specific edition, page or passage that supports the claim. A reference that has yet to be checked remains a research lead. Examples consulted for this batch include [List of English monarchs](https://en.wikipedia.org/wiki/List_of_English_monarchs), [Hatshepsut](https://en.wikipedia.org/wiki/Hatshepsut), and [Mansa Musa](https://en.wikipedia.org/wiki/Mansa_Musa).
4. Record each tenure at the precision available. Keep the original name and date forms where interpretation matters. Qualify approximations and alternatives, and distinguish an unknown end from a documented ongoing tenure. For conflicting sources, retain each claim and its evidence and record the review decision. Check whether sources share the same underlying chronology before treating them as corroboration.
5. Publish narrow verified batches. Check result, tenure, and provenance queries, record coverage gaps and likely sources for the next batch, and update [todo.md](../todo.md). A review should distinguish incomplete research, conflicting evidence, and the point beyond which the reviewed sources provide no reliable attribution.

## Current build

Run from the repository root with Python 3 and SQLite 3.37 or later.

```sh
python3 scripts/build_world_history.py
```

The build works offline. It creates `build/world-history.sqlite3` from the existing U.S. database inputs and the [worldwide data and schema](../data/world-history/). U.S. election, party-platform, and presidency queries remain available. The U.S. presidency records distinguish the route into office for each continuous numbered presidency, including contingent elections and constitutional successions. Later reelections within those presidencies are in the election history. The previous U.S.-only build remains documented in [U.S. presidential history](us-history.md).

The first batch adds the 248 M49 entries in the retrieved inventory and historical authority records from England and Great Britain, ancient Egypt, the Mali Empire, Japan, the Inca Empire, Tonga, and the Māori Kīngitanga. A modern country's row indicates a place to review. Separate historical records include a link to a present-day geographic reference where supported. `territory_coverage` shows the status and outer bounds of direct records by territory. The outer bounds describe the records present and may span gaps. Links to historical records are available in `territory_relation`.

The [Germany and Myanmar batch](germany-myanmar.md) adds federal and historical German officeholders, precolonial Burmese monarchs, and national civilian, military, and opposition authority records in Myanmar. The [Brazil batch](brazil-history.md) adds colonial and autonomous authorities, regents, the republican head-of-state chronology, and a documented policy action linked to a tenure. The [South Africa batch](south-africa-history.md) covers earlier Indigenous and colonial authorities, overlapping wartime institutions, and constitutional and territorial changes leading to the 1994 transition.

The [Aotearoa New Zealand and Samoa batch](aotearoa-samoa-history.md) records colonial and national officeholders, the Māori Kīngitanga, chiefly and collective Samoan authorities, and the competing claims during Samoa’s 2021 transition.

The [India and Sri Lanka batch](india-sri-lanka-history.md) adds ancient and medieval kingdoms, Company and Crown administration, modern executives, and the constitutional handovers and concurrent authority documented in both countries.

For example, query both pharaohs during the joint rule of Hatshepsut and Thutmose III.

```sql
SELECT authority_holder, role_label, capacity, start_display, end_display, source_url
FROM authority_with_source
WHERE territory_id = 'hist-ancient-egypt'
  AND start_min_year <= -1470
  AND (end_max_year >= -1470 OR end_status = 'ongoing')
ORDER BY authority_holder;
```

This is an inclusive year search for candidate records. A boundary year can include successive or concurrent roles. Negative years denote BCE and there is no year zero. An approximate year is a chronological anchor. A range with `alternative-years` brackets reported alternatives and the display value identifies the alternatives. Unknown ends require individual review for later years. A tenure can appear once per role-and-scope citation in this view, so count distinct tenure IDs for coverage. For evidence on other fields, join `authority_evidence` to `source` using the returned tenure ID. Bibliographic entries and retrieval details are in [source.csv](../data/world-history/source.csv).

The [worldwide data model](data-model.md) describes how to extend the initial SQLite schema to dated geographic extents, competing revisions, and broader government and policy data.
