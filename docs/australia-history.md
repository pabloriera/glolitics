# Australia authority history

This batch adds 188 authority records across 14 governing scopes. It covers federal offices from 1901, the six colonies that formed the Commonwealth, selected First Nations and statutory regional authorities, and the wartime occupation of Christmas Island. [Coverage register](../data/world-history/coverage_review.csv)

## Commonwealth and colonies

- The Parliamentary Handbook records 37 periods of service for 31 prime ministers, including leaders who returned to office. The data retains the party labels attached to each service entry. The National Museum dates the swearing-in of Edmund Barton’s caretaker ministry to 31 December 1900. His tenure uses the Handbook’s 1 January 1901 start at the inauguration of the Commonwealth. The first federal election followed in March. [Parliamentary Handbook](https://handbook.aph.gov.au/Parliamentary_Information/Prime_Ministers_of_Australia) · [Federation](https://www.nma.gov.au/defining-moments/resources/federation)
- Prime ministers, governors-general and sovereigns have separate records. John Kerr’s dismissal of Gough Whitlam and appointment of Malcolm Fraser as caretaker are documented on 11 November 1975. Guy Green’s brief exercise of the governor-general’s functions in May 2003 overlaps Peter Hollingworth’s tenure. Green’s service as administrator during the ensuing vacancy has its own record. Elizabeth II’s signature of the proclamation on 2 March 1986 is linked to her tenure as Queen of Australia. The Commonwealth Australia Act took effect the following day. [Whitlam dismissal](https://www.nma.gov.au/defining-moments/resources/whitlam-dismissal) · [Governors-general](https://www.archontology.org/nations/australia/00_1901_gg.php) · [Australia Act proclamation](https://www.foundingdocs.gov.au/item-did-32.html)
- New South Wales, the separate phases of Van Diemen’s Land and Tasmania, Victoria, Queensland, South Australia and Western Australia have separate scopes. The New South Wales chronology keeps Arthur Phillip’s formal entry through his successor’s arrival and records the executive functions exercised by Francis Grose and William Paterson after Phillip’s departure. The three officials who administered the colony after William Bligh’s removal in 1808 are recorded for their effective authority. Six dated relationships document the colonies’ entry into the Commonwealth in 1901. [New South Wales chronology](https://www.archontology.org/nations/australia/new_south_wales/00_1788_1901.php) · [NSW governor’s former officeholders](https://www.governor.nsw.gov.au/governor/former-governors/) · [Rum Rebellion](https://www.nma.gov.au/defining-moments/resources/rum-rebellion) · [Commonwealth Constitution](https://www.legislation.gov.au/C2004Q00685/latest/text)

## First Nations and external territories

- The Wurundjeri community’s account records Simon Wonga’s succession as Ngurungaeta in 1846 and William Barak’s succession in 1874. Their community roles include leadership at Coranderrk during the operation of Victoria’s colonial government. The source uses Woiwurrung names and titles, including Birrarung for the Yarra River. [Wurundjeri account](https://www.wurundjeri.com.au/our-story/ancestors-past/) · [Coranderrk](https://www.nma.gov.au/defining-moments/resources/coranderrk)
- The Northern and Central Land Councils date their formation to the Woodward inquiry in 1973. Their records start with the operation of their statutory functions in January 1977. The Torres Strait Regional Authority has a distinct record from its establishment in 1994. Its stated functions include supporting Ailan Kastom, the traditions and customs of Torres Strait Islanders. [Northern Land Council](https://www.nlc.org.au/about-us) · [Central Land Council](https://www.clc.org.au/our-history/) · [Aboriginal Land Rights Act](https://www.legislation.gov.au/C2004A01620/latest/text) · [Torres Strait Regional Authority](https://www.tsra.gov.au/the-tsra/)
- Parks Australia documents the Japanese military takeover of Christmas Island on 31 March 1942, the end of the occupation around Japan’s surrender in August 1945, and the return of British administration in October. The record identifies the garrison as a collective authority. A separate relationship records the transfer from Singapore to Australia on 1 October 1958. [Christmas Island history](https://christmasislandnationalpark.gov.au/discover/history/)

## Research gaps

The register remains partial. The main colonial rosters begin in 1788, and this batch leaves authority from 1526 to 1787 unresolved. Community-held sources, oral histories and local archives are leads for earlier and concurrent First Nations government. The Yirrkala bark petitions provide Yolŋu Matha and English evidence for a later documented episode. Maps and community sources can help locate research without treating modern boundaries as historical ones. [AIATSIS map and scope notes](https://aiatsis.gov.au/explore/map-indigenous-australia) · [Yirrkala bark petitions](https://www.nma.gov.au/defining-moments/resources/yirrkala-bark-petitions)

Further review includes acting federal offices, ministerial coalitions, election results, responsible government and state offices, territorial administrations, and the dates and geographic scope of particular Aboriginal and Torres Strait Islander institutions. The direct coverage count assigns the wartime record to the occupation scope linked to Christmas Island. [Coverage register](../data/world-history/coverage_review.csv)

The query below retrieves governing authority documented at Coranderrk and in colonial Victoria during 1880.

```sql
SELECT DISTINCT territory, authority_holder, role_label, start_display, end_display, source_url
FROM authority_with_source
WHERE territory_id IN ('hist-au-wurundjeri', 'hist-au-victoria-colony')
  AND start_min_year <= 1880 AND end_max_year >= 1880
ORDER BY territory, authority_holder, source_url;
```
