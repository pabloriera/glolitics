# Worldwide governing history

## Current research window

Build a source-traceable record of who exercised, held, or claimed governing authority over every identifiable territory. The current pass covers the last 500 years, with **1526 as the fixed starting year**. Prioritize a first review across territories. Include modern countries and areas, historical polities, and local or cross-border authorities active in the window where the sources establish a scope. Preserve the full documented dates of a tenure that crosses 1526.

This pass is complete when every entry in the evolving coverage inventory has been reviewed for the window. Publish the supported periods, authorities and territorial extent, verify the provenance and queries, and record unresolved intervals and sources to check next. A pre-1526 polity can be assessed as outside the window when the sources establish its bounds. The register grows as research identifies additional territories or polities. Existing earlier records remain available as supplemental history for future work.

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

1. Start with the [UN Statistics Division M49 countries and areas](https://unstats.un.org/unsd/methodology/m49/overview/) and the [research order](#research-order). Add separate identifiers for historical, Indigenous, subnational, or disputed territories and for places omitted by that statistical inventory. Research treaty-based administration and uninhabited areas using evidence appropriate to their governance. Preserve each name and the source's geographic frame.
2. For each batch, document the place, time interval, languages searched, and publications checked. Start with known periods, then follow earlier names, predecessor polities, and local histories within the current window. Include sacred, hereditary, military, collective, and customary authorities when their governing role is documented.
3. Use Wikipedia, Wikidata and local-language encyclopedias to locate names, alternate spellings, chronology, and citations. Follow the references to archives, inscriptions, gazettes, parliamentary records, museums, universities, and specialist works. Cite the specific edition, page or passage that supports the claim. A reference that has yet to be checked remains a research lead. Examples consulted for this batch include [List of English monarchs](https://en.wikipedia.org/wiki/List_of_English_monarchs), [Hatshepsut](https://en.wikipedia.org/wiki/Hatshepsut), and [Mansa Musa](https://en.wikipedia.org/wiki/Mansa_Musa).
4. Record each tenure at the precision available. Keep the original name and date forms where interpretation matters. Qualify approximations and alternatives, and distinguish an unknown end from a documented ongoing tenure. For conflicting sources, retain each claim and its evidence and record the review decision. Check whether sources share the same underlying chronology before treating them as corroboration.
5. Publish narrow verified batches. Check result, tenure, and provenance queries, record coverage gaps and likely sources for the next batch, and update [todo.md](../todo.md). Push each verified checkpoint with its data and evidence and merge batches as they pass review. A review should distinguish incomplete research, conflicting evidence, and the point beyond which the reviewed sources provide no reliable attribution.

## Research order

The queue orders countries by **total surface area in square kilometers**, largest first. For scheduling, the country group includes the 193 UN member states and the two permanent observer states. The remaining M49 areas follow in descending order where figures are available. Equal areas are ordered by M49 code. Historical polities and subnational authorities can be researched alongside the modern jurisdiction that brings them into scope. The area figures are a statistical reference for prioritizing work. Governing authority and territorial claims require separate evidence. [UN member states](https://research.un.org/en/unmembers/currentmembers) · [UN observer states](https://research.un.org/en/unmembers/observers)

The published CSV covers all 248 M49 entries. It uses the 2024 UN Demographic Yearbook surface-area column and the World Bank's 2024 value for Sudan, whose Yearbook value is blank. The 11 areas without matching figures follow the measured areas and retain their own coverage entries. The ranking begins with Russia, Canada, the United States, China, and Brazil. [Ranked CSV](../data/world-history/territory_priority.csv) · [UN Yearbook Table 3](https://unstats.un.org/unsd/demographic-social/products/dyb/documents/DYB2024/table03.pdf) · [World Bank indicator](https://data.worldbank.org/indicator/AG.SRF.TOTL.K2)

Select the largest country still awaiting an initial review. Include countries whose prior work only identified samples or sources. Keep partial country histories and their linked polities in the in-window follow-up queue in size order. The query below lists the first ten pending initial reviews.

```sql
SELECT research_priority, name, surface_area_km2, status, area_source_url
FROM territory_research_queue
WHERE priority_group = 'country' AND status IN ('unreviewed', 'research-started')
ORDER BY research_priority
LIMIT 10;
```

## Current build

Run from the repository root with Python 3 and SQLite 3.37 or later.

```sh
python3 scripts/build_world_history.py
```

The shared data folder contains UTF-8 CSV tables for authorities, elections, territories, source metadata, field evidence, and coverage, with one SQL schema. The offline build assembles them into `build/world-history.sqlite3`. The U.S. presidency records distinguish the route into office for each continuous numbered presidency, including contingent elections and constitutional successions. Later reelections within those presidencies are in the election history. [Shared data and schema](../data/world-history/) · [Existing election and presidency queries](us-history.md)

The first batch adds the 248 M49 entries in the retrieved inventory and historical authority records from England and Great Britain, ancient Egypt, the Mali Empire, Japan, the Inca Empire, Tonga, and the Māori Kīngitanga. A modern country's row indicates a place to review. Separate historical records include a link to a present-day geographic reference where supported. `territory_coverage` shows the status and outer bounds of direct records by territory. The outer bounds describe the records present and may span gaps. Links to historical records are available in `territory_relation`.

The [coverage register](../data/world-history/coverage_review.csv) records review status and research gaps. For the current pass, describe the periods and governing institutions reviewed since 1526 in the research note. Use `reviewed-through-source-limit` once the window has been assessed, the evidence verified, and the remaining gaps or out-of-window bounds documented.

`territory_coverage_current_window` adds a direct tenure count for the current pass. It includes documented officeholding and exercised authority with a dated end in or after 1526, evidence of ongoing authority, a dated start in or after 1526 when the end is unknown, or a dated attestation in the window. Uncertain ends count when a published alternative reaches the window. A zero count can indicate a gap, unresolved dates, claims only, or coverage under linked polities. Consult the research note and territory relationships alongside this count.

The [Germany and Myanmar batch](germany-myanmar.md) adds federal and historical German officeholders, precolonial Burmese monarchs, and national civilian, military, and opposition authority records in Myanmar. The [Brazil batch](brazil-history.md) adds colonial and autonomous authorities, regents, the republican head-of-state chronology, and a documented policy action linked to a tenure. The [South Africa batch](south-africa-history.md) covers earlier Indigenous and colonial authorities, overlapping wartime institutions, and constitutional and territorial changes leading to the 1994 transition.

The [Aotearoa New Zealand and Samoa batch](aotearoa-samoa-history.md) records colonial and national officeholders, the Māori Kīngitanga, chiefly and collective Samoan authorities, and the competing claims during Samoa’s 2021 transition.

The [India and Sri Lanka batch](india-sri-lanka-history.md) adds ancient and medieval kingdoms, Company and Crown administration, modern executives, and the constitutional handovers and concurrent authority documented in both countries.

The [Russia batch](russia-history.md) begins the largest-first queue with modern presidents and government chairs, Soviet and imperial authorities, and linked medieval polities.

The [Canada batch](canada-history.md) adds federal ministries, Crown representatives, colonial administrations, Indigenous governing authorities, and territorial changes including Newfoundland’s entry into Canada.

The [China batch](china-history.md) adds state, cabinet, and party offices, concurrent Republican governments, Ming and Qing monarchs and regents, and the Hong Kong and Macao handovers. Supplemental records document selected earlier dynasties and concurrent polities.

The [Australia batch](australia-history.md) adds the federal executive, the colonies that formed the Commonwealth, First Nations governing authorities, and the wartime occupation and later transfer of Christmas Island.

The [Argentina batch](argentina-history.md) adds colonial and national offices, overlapping provincial and Indigenous authorities, and separate records for the Falkland Islands (Malvinas) administration and sovereignty claim.

The [Kazakhstan batch](kazakhstan-history.md) adds khans and regional authorities, Alash-Orda, Soviet party and state offices, and the presidents and prime ministers of the republic.

The [Algeria batch](algeria-history.md) adds the Algiers regency, regional and Saharan authorities, the French administration, and the overlapping authorities and national offices of the republic.

The [Democratic Republic of the Congo batch](dr-congo-history.md) adds Kongo and other earlier kingdoms, the association and colonial administrations, the national executive, and concurrent authorities during the Congo Crisis and Second Congo War.

The [Saudi Arabia batch](saudi-arabia-history.md) adds the royal and cabinet succession, Meccan and Ottoman authorities, the Hejaz and Nejd transitions, and regional authorities in Al-Ahsa, Ha’il, Asir and Najran.

The [Mexico batch](mexico-history.md) adds colonial and viceregal officeholders, the national executive and rival governments, and selected Indigenous, provincial and cross-border authorities.

The [Indonesia batch](indonesia-history.md) adds sultanates and other regional governments, colonial and wartime administrations, overlapping republican and federal executives, and the United Nations administration of West New Guinea.

The [Sudan batch](sudan-history.md) adds Sennar, Darfur and other regional authorities, Egyptian-Ottoman and Mahdist governments, the Anglo-Egyptian condominium, national and autonomous governments around the 2011 partition, and contemporary rival and disputed authorities.

The [Libya batch](libya-history.md) adds early Tripoli, Ottoman and regional authorities, Italian and Allied administrations, the federal and unitary monarchy, and national and rival institutions through 2026.

The [Iran batch](iran-history.md) adds dynastic and regency records, regional and foreign administrations, the constitutional monarchy, and the offices and councils of the Islamic Republic through 2026.

The [Mongolia batch](mongolia-history.md) adds the khagans, regional khanates, Qing administration, overlapping governments in 1921, and republican executive, legislative and party authorities through 2026.

The [Peru batch](peru-history.md) adds Inca and Vilcabamba rulers, viceregal authorities, the independence and confederation governments, rival authorities during the War of the Pacific, and republican and regional executives through 2026.

The [Chad batch](chad-history.md) adds Kanem–Bornu, Bagirmi, Wadai and regional customary authorities, French territorial governors, civil-war administrations, the Aouzou handover, and the military, transitional and elected executives through 2026.

The [Niger batch](niger-history.md) adds Songhai and its successors, Hausa and customary authorities, the Niger and French West African administrations, river boundary disputes, and the national transitions through 2026.

The [Angola batch](angola-history.md) adds royal and customary authorities, concurrent Portuguese and Dutch jurisdictions, the Alvor transition and rival governments, the republic, Cabinda, and all 21 current provincial governorships.

The [Mali batch](mali-history.md) adds the Timbuktu pashalik, successive regional authorities, French Sudan and the Mali Federation, the post-independence executive, and separate evidence for the Azawad claim and local control in northern cities.

The [Colombia batch](colombia-history.md) adds Indigenous and maroon authorities, the colonial and island administrations, provincial independence-era governments, Gran Colombia, and the republican successions alongside territorial disputes and policy actions.

The [Ethiopia batch](ethiopia-history.md) covers imperial succession, regional and customary authority, overlapping occupation governments, the Eritrean federation, military and transitional authority, and the federal republic. It records where sources support a dated episode of authority and where dates or jurisdictions still need research.

The [Bolivia batch](bolivia-history.md) traces Indigenous jurisdictions, colonial Charcas and its intendancies, independence-era and republican governments, and changes of authority in the Pacific littoral, Acre and the Chaco. It includes contemporary Guaraní self-government and documented accessions and policies.

The [Mauritania batch](mauritania-history.md) traces Arguin and other coastal outposts, regional emirates, the Senegal River valley, overlapping French and local offices, the independent executive, and Mauritanian authority and claims in southern Western Sahara.

The [Egypt batch](egypt-history.md) records Ottoman and Mamluk authority, foreign occupations and protectorates, royal and republican officeholders, and selected overlapping administrations in the Suez Canal Zone, Sinai and Gaza.

The [Tanzania batch](tanzania-history.md) records Swahili coastal and inland authorities, German East Africa and Tanganyika, Zanzibar’s sultanate and revolutionary governments, and the two levels of executive authority after the 1964 union.

The [Venezuela batch](venezuela-history.md) documents Indigenous and colonial authority, the confederal and republican transitions, and competing presidential and territorial claims, including Essequibo.

The [Nigeria batch](nigeria-history.md) documents kingdoms and emirates, chartered company and colonial governments, federal and regional offices, Biafra, British Cameroons and the Bakassi handover.

The [Namibia batch](namibia-history.md) documents customary authorities, colonial and apartheid institutions, concurrent UN and South African authority, the independent republic, and the Walvis Bay handover and Kasikili/Sedudu dispute.

The [Mozambique batch](mozambique-history.md) covers inland kingdoms and coastal sultanates, Portuguese colonial and company rule, the Lusaka transition, concurrent RENAMO and republican authorities, and recent national and provincial offices.

The [Pakistan batch](pakistan-history.md) records Sindh dynasties, the Sikh and Durrani governments, princely states, colonial and provincial administrations, the 1971 transition, and national offices and disputed Kashmir jurisdictions.

The [Türkiye batch](turkiye-history.md) documents Ottoman sultans, regents and grand viziers, selected regional and occupation authorities, the concurrent Ottoman and Ankara governments, Hatay, and republican executives through November 2026.

The [Chile batch](chile-history.md) covers Indigenous and colonial authorities, rival governments, the 1973–1990 military government, republican executives, and selected island and southern administrations.

The [Zambia batch](zambia-history.md) covers customary authorities, Barotseland and the Makololo period, company and colonial administrations, the Central African Federation, and national and selected provincial authorities through 2026.

The [South Sudan batch](south-sudan-history.md) covers Shilluk and Azande customary authority, Egyptian provinces, the Lado Enclave, rival wartime and autonomous administrations, national and state executives, and evidence for authority in disputed borderlands.

The [Afghanistan batch](afghanistan-history.md) traces early regional and dynastic authority, northern khanates, competing nineteenth-century governments, national executives and rival claims, and a dated snapshot of all 34 provinces.

The [Somalia batch](somalia-history.md) covers sultanates and customary authorities, colonial administrations and trusteeship, national and regional successions, concurrent authorities and claims, and the official 2024 Somaliland presidential return.

The [Central African Republic batch](central-african-republic-history.md) covers historical sultanates, French and Congolese administrations, the empire and the republic, the 2024 territorial appointments, and contemporaneous authorities in Zémio.

The [Ukraine batch](ukraine-history.md) covers the divided Cossack Hetmanate, the Crimean khanate, imperial and Soviet jurisdictions, concurrent governments in 1917–1920, and national succession and contested jurisdictions through 2026.

The [Kenya batch](kenya-history.md) covers Swahili sultanates, customary leadership, company and colonial administration, the national succession and all 47 counties, with competing authorities at the coast and in border disputes.

The [Madagascar batch](madagascar-history.md) covers regional monarchies, customary succession, coastal and colonial authority, rival national and provincial governments, official presidential returns and disputed Îles Éparses jurisdictions.

The [Botswana batch](botswana-history.md) covers chiefly successions and parallel authorities, British and company administration, Setswana evidence of local government, and the connection between the National Assembly results and presidential accession.

The [France batch](france-history.md) covers monarchs and regents, revolutionary governing bodies, national executives, concurrent wartime governments and occupations, selected regional successions, and official election returns.

The [Yemen batch](yemen-history.md) covers Ottoman and Zaydi authorities, sultanates and protectorates, both republics and unification, and concurrent administrations and claims in San‘a, Aden and the southern governorates.

The [Thailand batch](thailand-history.md) covers Ayutthaya, Thonburi, northern and Malay regional authorities, the Chakri and constitutional governments, and party returns and parliamentary selections in the recent electoral cycles.

The [Spain batch](spain-history.md) covers the composite crowns, concurrent dynastic and Civil War authorities, autonomous executives, a separate Gibraltar review, and certified 2023 and provisional 2026 congressional returns.

The [Turkmenistan batch](turkmenistan-history.md) covers local authorities at Merv and Akhal, related Central Asian polities, imperial and Soviet institutions, and national and selected regional executive and election records.

The [Cameroon batch](cameroon-history.md) covers customary jurisdictions, successive colonial and trusteeship offices, the federal and republican governments, electoral returns, and contested authority and boundary changes.

The [Papua New Guinea batch](papua-new-guinea-history.md) covers customary government, treaty and trusteeship boundaries, wartime civil and military authority, the independent executive, constituency election returns, and Bougainville’s provincial, claimant and autonomous governments.

The [Uzbekistan batch](uzbekistan-history.md) covers dynastic appanages, khanates and regencies, Russian imperial and concurrent revolutionary offices, Soviet and modern regional and national institutions, and sourced election and referendum returns.

The [Morocco batch](morocco-history.md) covers overlapping dynastic and regional authorities, coastal enclaves, the protectorates and modern governments, House election returns, and competing claims and administrations in Western Sahara.

The [Sweden batch](sweden-history.md) covers Crown and regency, the chancellery and parliamentary government, connected jurisdictions from Finland and Norway to the Caribbean, and the certified 2022 and 2026 parliamentary results.

The [Iraq batch](iraq-history.md) covers Ottoman and Safavid provinces, Mamluk and Kurdish authorities, British administration, the monarchy and republic, federal and regional offices, and certified federal election returns.

The [Paraguay batch](paraguay-history.md) covers Cario-Guaraní chiefs and mission councils, Spanish colonial and national executives, competing wartime administrations, the Chaco, the 2023 election and the 2026 presidential succession.

The [Zimbabwe batch](zimbabwe-history.md) covers linked Mutapa, Manyika, Butua and federal scopes, Shona and Ndebele governments, company and colonial authority, concurrent UDI and British legal authority, independent executives, the 2023 election and the disputed 2026 constitutional amendment.

The [Japan batch](japan-history.md) covers the imperial court, shogunates and daimyo domains, Ryukyu and selected Ainu authority, imperial and postwar executives, occupation administrations, and definitive 2026 election returns.

The [Republic of the Congo batch](republic-of-the-congo-history.md) links Kongo and records Loango and Tio, French colonial and federal offices, independent and wartime executives, and the 2026 presidential vote, oath and cabinet appointments.

The [Finland batch](finland-history.md) extends the Swedish-era records with local and wartime authority, covers the Grand Duchy, civil war and republic, and adds Åland and Sámi institutions, cross-border jurisdictions, and certified 2023 parliamentary and 2024 presidential results.

The [Viet Nam batch](vietnam-history.md) covers dynasties and lordships, French and other wartime administrations, concurrent northern, southern and revolutionary governments, the 2025 provincial reorganization and all 500 elected deputies in 2026.

The [Malaysia batch](malaysia-history.md) covers Johor–Riau and the Malay states, European and wartime administrations, North Borneo and Sarawak, the federation, all 222 constituencies in the 2022 federal election, and the 2025 Sabah seat allocation.

The [Norway batch](norway-history.md) covers Denmark–Norway, the 1814 and 1905 constitutional transitions, concurrent wartime authorities, the national executive and Crown, Svalbard and Sámi institutions, and the official 2025 Storting and Sámi Parliament returns.

The [Côte d’Ivoire batch](cote-divoire-history.md) covers customary and colonial authorities, overlapping administrations during the 2010–2011 crisis, independent executive succession, the presidential return of 2025 and legislative returns for 205 constituencies, including the two 2026 reruns.

The [Poland batch](poland-history.md) covers the Crown and Commonwealth, partition-era and wartime governing authorities, the postwar and modern executives, and the 2023 parliamentary and 2025 presidential election returns.

The [Oman batch](oman-history.md) covers Portuguese and Omani rule, concurrent coastal and inland authorities, links across the Indian Ocean, the modern Sultanate and its Council, and all 90 district winners of the 2023 Shura election.

The [Italy batch](italy-history.md) covers regional and dynastic authorities, unification, the competing wartime administrations, republican presidents and prime ministers, and selected parliamentary and referendum results.

The [Philippines batch](philippines-history.md) covers sultanates and local rulers, Spanish, U.S. and Japanese administrations, revolutionary and Commonwealth institutions, independent executives, the 2022 executive and 2025 Senate returns, and the first elected Bangsamoro Parliament in 2026.

The [Burkina Faso batch](burkina-faso-history.md) covers Mossi and other local authorities, colonial and independent Upper Volta, competing transitions, contemporary institutions under the replacement 2026 charter, and the 2015 and 2020 national elections.

The [Gabon batch](gabon-history.md) covers customary coastal rulers, local colonial authorities, national and transitional governments, the October 2026 cabinet and the official 2025 presidential returns.

The [Ecuador batch](ecuador-history.md) covers northern Inca and local authority, the Audiencia of Quito, independence and regional governments, republican and Galápagos successions, and the 2025 elections and referendum.

The [Guinea batch](guinea-history.md) covers Futa Jallon and local authorities, French territorial rule, independent republics and competing transition authorities, the 2025 constitutional process and presidential election, and the 2026 Assembly returns.

The [United Kingdom batch](united-kingdom-history.md) covers the separate Crowns and parliamentary unions, historic and current executives, devolution, the complete 2024 Commons returns and 2026 Scottish Parliament and Senedd results.

The [Uganda batch](uganda-history.md) covers historic and restored kingdoms and local offices, the protectorate, national and overlapping transitional authorities, and the 2026 presidential and parliamentary returns.

The [Ghana batch](ghana-history.md) covers customary authorities, overlapping coastal forts and colonial administrations, Ghanaian independence and republican executives, the British Togoland plebiscite, and verified presidential and parliamentary election returns.

[Romania’s initial review](romania-history.md) covers the overlapping authority of Wallachia, Moldavia and Transylvania, the united principalities and kingdom, regional and wartime jurisdictions, the communist and modern republics, and sourced 2024–2026 election and cabinet records.

The [Laos batch](laos-history.md) covers Lan Xang and its successor kingdoms, overlapping tributary, colonial and wartime authority, rival national governments, and the 175 deputies elected to the National Assembly in 2026.

The [Guyana batch](guyana-history.md) covers Indigenous and Maroon authority, the Dutch and British colonies, regional and national successions, the Essequibo proceedings, the 2025 election recount and all 65 gazetted National Assembly members.

[Belarus’s initial review](belarus-history.md) covers the Grand Duchy and Commonwealth, regional voivodes and imperial governors, competing 1918 administrations and exile claims, Soviet and wartime authorities, and sourced modern elections and executive offices.

The [Senegal batch](senegal-history.md) covers the Djolof Empire and local kingdoms, overlapping colonial and regional offices, republican and confederal authorities, the 2024 presidential and legislative declarations, and the 2026 cabinet succession.

The [Syrian Arab Republic batch](syria-history.md) covers Ottoman and French mandate jurisdictions, independent and concurrent authorities, the Egyptian union, the post-2024 transition and the July 2026 Assembly’s elected and appointed members.

[Cambodia’s initial review](cambodia-history.md) covers the post-Angkor courts, changing regional authority, French and wartime government, the shared Cambodian and United Nations transition, and modern offices and national election returns.

[Uruguay’s initial review](uruguay-history.md) covers documented Indigenous leadership, the colonial frontier, the parallel Oriental and Cisplatine governments, rival republican executives, collegiate and civic-military government, and national and departmental election returns.

The [Suriname batch](suriname-history.md) covers Indigenous and Maroon authority, colonial and wartime jurisdictions, autonomy, independent and military government, and the 2025 Assembly election and indirect executive selection.

The [Tunisia batch](tunisia-history.md) covers late Hafsid and competing Mediterranean authorities, the Ottoman regency, the beys and protectorate, wartime overlaps, republican and current offices, and the 2024 presidential tally and aggregation-centre returns.

[Bangladesh’s initial review](bangladesh-history.md) covers the Bengal sultans, Mughal and nawab rule, customary hill authority, colonial and provincial offices, competing 1971 administrations, the independent republic and the verified 2026 election and referendum stages.

The [Nepal batch](nepal-history.md) covers the Malla and Gorkha courts, regional authority, Shah monarchy and Rana government, provincial and national successions, and the 2026 direct and proportional election returns.

The [Tajikistan batch](tajikistan-history.md) covers Hisor and Pamir authorities, changing boundaries, the imperial and Soviet institutions, civil-war overlaps, the 2020 presidential tally, and lower- and upper-house elections in 2025.

The [Greece batch](greece-history.md) covers mainland and island authorities, independence and territorial change, monarchy and republic, overlapping wartime and military governments, recent national and regional offices, and both 2023 parliamentary election rounds.

The [Nicaragua batch](nicaragua-history.md) covers Pacific and Miskitu authorities, colonial and competing republican governments, national succession, the 2021 and 2024 electoral proclamations, and the transition to a co-presidency.

The [Eritrea batch](eritrea-history.md) covers highland and Red Sea authorities, Italian and British administration, federation and annexation, liberation and independence, the primary accounts of the 1993 referendum, and modern national and regional authority.

The [Democratic People’s Republic of Korea batch](north-korea-history.md) covers shared Joseon and Korean Empire authorities, Japanese colonial administration, Soviet occupation and wartime government, modern national and local offices, and the 2026 Assembly election and party congress.

The [Malawi batch](malawi-history.md) covers regional and customary authority, Nyasaland and the federation, independence and republican government, the Lake Nyasa dispute, and 2025 and 2026 election returns.

The [Benin batch](benin-history.md) covers regional courts and competing coastal forts, French and independent governments, the new Senate, and the 2026 presidential and legislative judgments and district returns.

The [Honduras batch](honduras-history.md) covers Lenca and Miskitu authorities, colonial and federal government, competing and military executives, Caribbean jurisdictions, and the 2025 and 2026 election and accession stages.

The [Liberia batch](liberia-history.md) covers Indigenous and settler authorities, the republic and counties, wartime and transitional jurisdictions, presidential and legislative results in 2023, and later accessions, by-elections and policy.

The [Bulgaria batch](bulgaria-history.md) covers Ottoman and regional administrations, the principality, kingdom and changing wartime scopes, socialist and modern governments, and the complete 2026 national and district-level returns and elected Assembly roster.

The [Cuba batch](cuba-history.md) covers Taíno and colonial authorities, Havana’s British occupation, revolutionary and U.S. administrations, national and provincial successions, and the original 2023 Assembly returns and indirect selections.

The [Guatemala batch](guatemala-history.md) covers Maya and customary authority, the Captaincy General and regional federation, republican and competing executives, departmental offices, and official preliminary and reported certified returns for the 2023 election.

The [Iceland batch](iceland-history.md) covers royal and local authority, Denmark–Norway, Home Rule, wartime institutions, republican and municipal government, both 2024 elections, and the 2026 referendum.

The [Republic of Korea batch](south-korea-history.md) reuses the shared Korean dynastic and wartime scopes, adds southern military and republican offices, and documents both 2024 legislative ballot tiers, the 2025 presidential vote and 2026 regional returns and accession dates.

The [Hungary batch](hungary-history.md) covers the Mohács succession, Habsburg, Ottoman and Transylvanian authority, constitutional and wartime governments, recent national and county offices, and the original 2026 final election protocols.

The [Portugal batch](portugal-history.md) covers royal, regency and rival authority, the Iberian Union, constitutional and republican governments, Atlantic island jurisdictions, the 2025 Assembly election, and the 2026 presidential election.

The [Jordan batch](jordan-history.md) covers Ottoman and customary authorities, mandate and kingdom, regencies and territorial changes, the two tiers of the 2024 House election and contemporary offices and policy.

The [Serbia batch](serbia-history.md) covers Ottoman and Habsburg authority, princely and royal succession, Yugoslav and wartime institutions, regional government, the 2026 Assembly election, and the resulting office transitions.

The [Azerbaijan batch](azerbaijan-history.md) covers regional and khanate authority, Russian imperial and Soviet administrations, republican government, Nakhchivan and overlapping Karabakh jurisdictions, and the 2024 presidential and parliamentary election protocols.

The [Austria batch](austria-history.md) covers Holy Roman, Habsburg and regional authority, the republics, dictatorship and occupation, all 2024 federal vote units and original oaths, and current federal and Land offices.

The [Czechia batch](czechia-history.md) covers the Bohemian Crown, Moravia and Silesia, Czechoslovak and wartime authorities, the 2025 Chamber election and recent national and regional accessions.

The [Panama batch](panama-history.md) covers customary, Spanish colonial, Colombian, republican and concurrent Canal Zone authority, and documents the signed 2024 presidential canvass alongside the Assembly and Parlacen results.

The [Sierra Leone batch](sierra-leone-history.md) covers customary, colonial and military authorities, the modern republic, and the separate 2023 presidential, elected parliamentary, chief MP and local returns.

The [United Arab Emirates batch](uae-history.md) covers documented coastal authorities, Trucial treaties, seven emirates and the federation, and the certified 2023 election, forty-member formation decree and subsequent chamber opening.

The [Ireland batch](ireland-history.md) covers regional lordships, Crown and Confederate authority, partition and the Free State, republican and local offices, and the official 2024 Dáil and 2025 presidential elections.

The [Georgia batch](georgia-history.md) covers regional monarchies, Ottoman, Iranian, imperial Russian and Soviet authorities, modern and rival institutions, and the 2024 parliamentary and presidential electoral and accession stages.

The [Sri Lanka batch](sri-lanka-history.md) adds competing kingdoms, Portuguese, Dutch and British offices, provincial and wartime authorities, the 2024 presidential stages and parliamentary returns, and contemporary offices and policy.

The [Lithuania batch](lithuania-history.md) covers the Grand Duchy, Commonwealth and partition administrations, Vilnius and Klaipėda, occupations and state continuity, and the 2024 election, named oath and subsequent government stages.

The [Latvia batch](latvia-history.md) covers Livonian, Courland, Commonwealth and Russian jurisdictions, wartime overlaps, legal continuity, Soviet and restored executives, two certified Saeima elections and their original opening rolls, and modern cabinet and municipal authority.

The [Togo batch](togo-history.md) covers customary and coastal authorities, German and French Togoland, independence, military and republican offices, and the Assembly, Senate and executive accessions under the Fifth Republic.

The [Croatia batch](croatia-history.md) covers Croatian and Slavonian crowns, the Military Frontier, Adriatic jurisdictions, Yugoslav and concurrent authorities, and certified 2024 parliamentary and 2024–25 presidential returns.

The [Bosnia and Herzegovina batch](bosnia-and-herzegovina-history.md) covers Ottoman and Habsburg rule, Yugoslavia and concurrent wartime authorities, Dayton institutions, and the 2026 election certification and state House oath.

The [Costa Rica batch](costa-rica-history.md) covers Indigenous and colonial jurisdictions, Nicoya and federal accession, countervailing civil and military authority, the 1948–49 transition, the certified 2026 elections, separate oaths and selected municipal offices and policy.

The [Slovakia batch](slovakia-history.md) links Hungarian and Czechoslovak authority to regional and rival governments, and documents the 2023 parliamentary results, both 2024 presidential rounds and the 2026 Bratislava mayoral accession.

The [Dominican Republic batch](dominican-republic-history.md) covers Indigenous and colonial authority, Haitian and Spanish transitions, independence and occupation, and the original 2024 Senate and PARLACEN proclamations and lower-house oath.

The [Estonia batch](estonia-history.md) covers Livonian and imperial jurisdictions, wartime overlaps and continuity, restored executives, the complete 2023 election and original opening roll, 2025 municipal mandates, and separately dated presidential and cabinet accessions.

The [Denmark batch](denmark-history.md) covers the Crown, duchies and parliamentary and wartime authorities, separately scoped Faroese and Greenlandic governments, and the 2026 Folketing election, ministry and speakership transitions.

The [Netherlands batch](netherlands-history.md) covers Habsburg and confederal authorities, French and constitutional transitions, concurrent wartime institutions, Caribbean and Kingdom scopes, and the certified 2025 election, named House oaths and 2026 cabinet.

The [Switzerland batch](switzerland-history.md) covers confederal, subject and cantonal jurisdictions, Helvetic and federal authorities, both original 2023 chamber results, later accessions, and the Schaffhausen rerun.

The [Bhutan batch](bhutan-history.md) covers valley and religious authorities, dual government and regional rivals, the hereditary and constitutional monarchy, the 2023–24 election stages and the 2026 municipal declarations and accessions.

The [Guinea-Bissau batch](guinea-bissau-history.md) covers Kaabu and related inland and coastal authorities, Portuguese administration, parallel independence and national successions, the 2023 election, the 2025 transition and the 2026 referendum and policy.

The [Republic of Moldova batch](moldova-history.md) covers shared Moldavia, Bessarabian and Soviet administrations, independence and regional authorities, and the original 2025 mandate validations, 2026 government succession and Gagauzia runoff.

The [Belgium batch](belgium-history.md) covers the Low Countries, principalities, occupations and exile governments, national and federalized institutions, the original 2024 Chamber workbooks and selected accessions and policy.

The [Lesotho batch](lesotho-history.md) covers Basotho and local chiefs, successive British and Cape authority, the independent monarchy and executive, official 2022 constituency returns and Assembly oaths, and present national and chiefly offices.

The [Armenia batch](armenia-history.md) covers Iranian, Ottoman and Russian jurisdictions, the First Republic, Soviet and restored governments, bounded Karabakh claims, and the June 2026 election, current parliamentary roster and separate cabinet stages.

The [Solomon Islands batch](solomon-islands-history.md) covers customary territories, protectorate and wartime jurisdictions, national and provincial offices, 2024 parliamentary returns and declarations, and successive 2026 parliamentary and executive stages.

The [Albania batch](albania-history.md) covers Ottoman and regional administrations, independence and concurrent wartime authorities, republican institutions, the 2025 Assembly result stages, and independent cabinet oaths and accession policy.

The [Equatorial Guinea batch](equatorial-guinea-history.md) covers Bubi, Fang and Benga political authority, island and mainland colonial jurisdictions, autonomy, independence and republican government, and the 2022 electoral stages, original credential lists and 2026 cabinet.

The [Burundi batch](burundi-history.md) covers the monarchy and regional authorities, shared Ruanda–Urundi, successive republican institutions, original 2025 Assembly and Senate records, and early stages of the 2027 presidential election.

The [Haiti batch](haiti-history.md) covers early Hispaniola, competing colonial and revolutionary authorities, empires and republican governments, the definitive 2016 presidential return, the transitional council and current electoral calendar.

The [Rwanda batch](rwanda-history.md) covers regional and royal authority, local colonial administration, wartime overlaps and national governments, published 2024 presidential and legislative stages, and contemporary offices and policy.

The [North Macedonia batch](north-macedonia-history.md) covers Ottoman and changing Vardar authorities, wartime overlaps, Yugoslav and independent institutions, the 2024 national returns and accessions, and 2025 municipal returns and subsequent repeat voting.

The [Djibouti batch](djibouti-history.md) covers Afar and Issa customary authority, French and wartime jurisdictions, independence, republican and local offices, and the original 2023 and 2026 election stages.

The [Belize batch](belize-history.md) covers Maya and colonial authority, independence and territorial claims, official returns for all 31 constituencies, separate parliamentary accessions, later Cabinet portfolios and municipal and policy evidence.

The [Israel batch](israel-history.md) covers Ottoman and Mandatory jurisdictions, state and municipal authority, overlapping Jerusalem, West Bank and Gaza administrations, and original 2026 election and separate governing stages.

The [El Salvador batch](el-salvador-history.md) covers Nahua and other local authority, colonial and federal government, military and civil-war institutions, and the distinct 2024 national, municipal and PARLACEN election and accession stages.

The [Slovenia batch](slovenia-history.md) covers Carniolan and Adriatic authority, Habsburg, wartime and Yugoslav institutions, full official 2026 constituency and candidate returns, and independently dated governing and policy stages.

The [Fiji batch](fiji-history.md) covers chiefly and confederal authorities, separate Rotuma and colonial jurisdiction, independence and concurrent military and constitutional stages, and the original 2022 returns, named mandates and modern accessions.

The [Kuwait batch](kuwait-history.md) covers early Gulf authority and the Al Sabah sheikhdom, Ottoman and British relationships, independence and parallel occupation-era authorities, the 2024 election, and national and local offices.

The [Eswatini batch](eswatini-history.md) covers regional and royal authority, separate regencies and colonial administrations, the 2023 election and appointment stages, and contemporary municipal offices and policy evidence.

The [Timor-Leste batch](timor-leste-history.md) covers Liurai and colonial authority, Oe-Cússe, wartime and resistance jurisdictions, the UN handover, original consultation and election results, and separately dated national and regional accessions.

The [Bahamas batch](bahamas-history.md) covers Lucayan and early island evidence, proprietary, Crown and overlapping occupations, independence and local government, and the original 2026 constituency returns and separate governing and policy stages.

The [Montenegro batch](montenegro-history.md) covers inland, coastal and rival authorities, federal and independent institutions, the 2006 referendum sources, original 2023 national and municipal results, and separately dated nominations, mandates and accessions.

The [Vanuatu batch](vanuatu-history.md) covers island and kastom authorities, concurrent Condominium and secession claims, independent national and local government, and the original 2025 parliamentary and municipal electoral returns with later office stages.

The [Qatar batch](qatar-history.md) covers coastal and overlapping authority, Ottoman and British relationships, independence and boundaries, and the 2021 Shura election, 2024 referendum, and separately dated contemporary appointments and oaths.

The [Gambia batch](gambia-history.md) covers river kingdoms, overlapping fort and colonial authorities, independence and rival republican succession, original national and local returns, and the recorded stages of the scheduled December 2026 election.

The [Jamaica batch](jamaica-history.md) covers Taíno and colonial authority, separate Maroon and regional federal institutions, independence, local office, and the original 2025 election and separately documented accessions.

The [Lebanon batch](lebanon-history.md) covers Ottoman and Mount Lebanon authority, the French Mandate and wartime overlaps, original 2022 mandates and 2025 Beirut results, and separately dated executive and parliamentary extension stages.

The [Cyprus batch](cyprus-history.md) covers Venetian, Ottoman and British authority, the Republic and distinct communes, overlapping administrations and the UN and Sovereign Base Areas, with original 2026 Republic and 2025 Northern election returns.

The [State of Palestine batch](palestine-history.md) covers dated and overlapping Ottoman, Mandate, Palestinian and neighboring administrations, original national returns and 2026 local turnout and designation stages, and recent office and policy evidence.

The [Brunei Darussalam batch](brunei-darussalam-history.md) covers the sultanate and linked coastal and upriver authorities, British protection, wartime occupations, independence, and separately dated contemporary appointments, oaths and cabinet policies.

The [Trinidad and Tobago batch](trinidad-and-tobago-history.md) covers Indigenous and distinct island authority, colonial union and federation, republic and Tobago autonomy, all original 2025 national constituency returns, and independent national and Tobago accessions.

The [Cabo Verde batch](cabo-verde-history.md) covers island donatarias and colonial authority, shared Guinea jurisdictions, independence, and separately sourced 2026 mandates, accessions and policy.

The [Luxembourg batch](luxembourg-history.md) covers the historical duchy and fortress, changing and overlapping jurisdictions, constitutional governments, the signed 2023 constituency counts and the separately verified cabinet and grand-ducal transitions.

The [Comoros batch](comoros-history.md) covers island sultanates, French administration and national and separate island authorities, separately sourced Mayotte authority and claim, and the 2024 and 2025 election and parliamentary stages.

The [Mauritius batch](mauritius-history.md) traces earlier company and colonial governments, Rodrigues and other island authorities, competing Chagos and Tromelin claims, and complete 2024 Assembly returns and independently dated accessions.

The [São Tomé and Príncipe batch](sao-tome-and-principe-history.md) covers separate island captaincies, rival and colonial authorities, independence, and signed 2026 national returns alongside separately documented ministerial, regional and municipal accessions.

The [Bahrain batch](bahrain-history.md) covers island and Gulf authority, Al Khalifa, British protection and constitutional change, both 2022 election rounds and appointment stages, and the separately reported 2026 chamber extension.

The [Dominica batch](dominica-history.md) covers Kalinago, colonial, island and national authorities, all 2022 official candidate and station returns, and separately dated 2026 by-election and general election stages.

The [Tonga batch](tonga-history.md) extends the chiefly, island and constitutional chronology and verifies the 2025 People’s and nobles’ results, 2026 by-elections and separately dated executive and parliamentary accessions.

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
