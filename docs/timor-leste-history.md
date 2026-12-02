# Timor-Leste authority history

This initial review starts in 1526 and is indexed to Timor-Leste’s present territory, `m49-626`. The earliest dated captaincy record in the batch begins in 1571. The local Liurai and chiefly institutions have historical context and selected named examples with open dates. The survey distinguishes institutions, historically changing boundaries and the places where occupation or rival authority was established. [History of East Timor](https://www.britannica.com/place/East-Timor) · [Timor chronology and office series](https://www.worldstatesmen.org/East_Timor.html)

## Changing jurisdictions

- Local sources identify the Liurai of Manufahi, including Dom Boaventura, and José of Alas, who also held a place in a Portuguese governing junta. Early Solor and Timor captaincies crossed today's border, as did some political networks. Waiwiku-Wehali had its center in present-day Indonesian West Timor. Lifau and the Oe-Cússe area retain specific geography. The chronology dates the transfer of the Portuguese governmental seat to Díli in 1769. [Timor's early jurisdictions and governors](https://www.worldstatesmen.org/East_Timor.html)
- The Portuguese governors and governing juntas include distinct periods of Macau and Goa oversight. Allied commanders arrived in 1941. The Japanese occupation followed in 1942, while the Portuguese governor continued in formal office with diminished practical capacity. The 1961 Batugade proclamation and the 1975 republic and its successors retain their own claims and geographic bounds. [Portuguese, wartime and claimed authorities](https://www.worldstatesmen.org/East_Timor.html)
- The records preserve the 28 November 1975 independence proclamation, the December invasion and successive Indonesian authorities, and the parallel Timorese resistance and FALINTIL commands. Five previously published Indonesian provincial or provisional authority records are linked through `hist-id-timur-timur`. INTERFET's multinational security mandate, UNTAET’s direct civil administration, and the 20 May 2002 handover to independent Timor-Leste have separate records. [Regional chronology](https://www.worldstatesmen.org/East_Timor.html) · [Security Council Resolution 1264](https://digitallibrary.un.org/record/286177/files/S_RES_1264%281999%29-EN.pdf) · [Security Council Resolution 1272](https://digitallibrary.un.org/record/291410)

## Elections, certification and accessions

- The 30 August 1999 popular consultation had 94,388 votes for the proposed special autonomy within Indonesia and 344,580 against. The UN secretary-general announced the certified result on 3 September. [Secretary-General’s original announcement](https://press.un.org/en/1999/19990903.sgsm7119.html)
- The Court of Appeal published the 19 March 2022 presidential first round on 29 March. The 16 names reconcile to 651,859 valid votes, with a 53-ballot difference between reported participation and the listed ballot categories. The 19 April runoff became final on 29 April. José Ramos-Horta received 398,028 and Francisco Guterres 242,939 of the 640,967 valid votes. The published runoff likewise leaves 17 of 646,389 participants outside its listed categories. Ramos-Horta's effective accession is dated to 20 May. The contemporary AP account locates the oath shortly before midnight during the independence anniversary proceedings. [Original first-round judgment](https://mj.gov.tl/jornal/public/docs/2022/serie_1/SERIE_I_NO_13_C.pdf) · [Original runoff judgment](https://mj.gov.tl/jornal/public/docs/2022/serie_1/SERIE_I_NO_17_A.pdf?v=2) · [Oath report](https://apnews.com/article/asia-indonesia-poverty-united-nations-d301400322785f02d8a019a1f439545e)
- The 21 May 2023 parliamentary results have 17 national options totaling 692,521 valid votes and 65 mandates across CNRT (31), FRETILIN (19), PD (6), KHUNTO (5) and PLP (4). All 65 elected names are transcribed from the judicial list. The Gazette reports 890,145 eligible and 705,693 participating, with 26 abandoned, 2,698 blank, 10,387 null and 61 rejected ballots. The Court signed and proclaimed its decision on 5 June. The Gazette published it on 6 June. Printed percentage values are retained as source values. [Original Gazette judgment and mandate schedule](https://mj.gov.tl/jornal/public/docs/2023/serie_1/SERIE_I_NO_20_E.pdf)
- The new Parliament first sat on 22 June. Maria Fernanda Lay of CNRT took office as Parliament president after a vote of 45 in favor, 19 abstentions and one blank. A 4 July civil-society roster separately shows substitutions. The IX Constitutional Government, formed by CNRT and PD, and Prime Minister Xanana Gusmão took their oaths on 1 July. The later government directory establishes portfolio holders as observed in the December 2026 capture. [Parliament and government chronology](https://data.ipu.org/parliament/TL/TL-LC01/election/TL-LC01-E20230521/) · [Parliament president's accession](https://pt.tatoli.tl/2023/06/22/nova-presidente-do-pn-tenciona-estabelecer-boas-relacoes-institucionais-com-todos/) · [4 July roster](https://www.laohamutuk.org/Justice/2023/ParlElec/results/230704PNmembers.pdf) · [Cabinet oath](https://timor-leste.gov.tl/?lang=en&p=32717) · [Government directory](https://timor-leste.gov.tl/?p=13&lang=en)

## Regional authority and policy evidence

The Constitution gives Oe-Cússe Ambeno a special administration. The government records the 22 April 2026 decision on replacement regional leadership and the 28 April oath of Régio da Cruz Salu as president and three named secretaries. The minister’s account also describes the reported statutory reorganization of the special economic development zone and regional service finance. [Constitution, sections 5 and 71](https://timor-leste.gov.tl/wp-content/uploads/2010/03/Constitution_RDTL_ENG.pdf) · [Council decision](https://timor-leste.gov.tl/?p=48645&lang=en) · [Regional leadership oath](https://timor-leste.gov.tl/?p=48785&lang=en&n=1)

Timor-Leste formally joined ASEAN on 26 October 2025. In September 2026 the president described the 2026–2030 ASEAN economic implementation roadmap, including investment, transport, skills and small enterprise. The observations distinguish the completed membership accession from stated sector priorities and leave outcomes open. [Government accession account](https://timor-leste.gov.tl/?p=45802&lang=en) · [Presidential address, pp. 14–15](https://gadebate.un.org/sites/default/files/gastatements/81/tl_en.pdf)

## SQLite examples

Find national and linked authorities with sources, including the shared Indonesian administration.

~~~sql
SELECT territory_id, authority_holder, role_label, authority_basis, capacity,
       start_display, end_display, source_url
FROM authority_with_source
WHERE tenure_id LIKE 'tl-%' OR territory_id = 'hist-id-timur-timur'
ORDER BY start_min_year, territory_id, role_label, authority_holder;
~~~

Reproduce the certified national returns at each poll.

~~~sql
SELECT statement_date, count(*) AS options,
       sum(json_extract(summary, '$.votes')) AS votes,
       sum(json_extract(summary, '$.seats')) AS seats
FROM policy_observation
WHERE id LIKE 'tl-1999-consultation-autonomy-%'
   OR id LIKE 'tl-2023-parliament-option-%'
   OR id LIKE 'tl-2022-president-round-one-__'
   OR id LIKE 'tl-2022-president-round-two-__'
GROUP BY statement_date
ORDER BY statement_date;
~~~

Reproduce the electoral lists' named mandates with their evidence.

~~~sql
SELECT json_extract(o.summary, '$.party_acronym') AS party,
       json_extract(o.summary, '$.list_position_as_printed') AS list_position,
       json_extract(o.summary, '$.published_name') AS elected_name,
       s.url, o.locator
FROM policy_observation AS o
JOIN source AS s ON s.id = o.source_id
WHERE o.id LIKE 'tl-2023-parliament-mandate-%'
ORDER BY party, list_position;
~~~

## Follow-up priorities

Earlier named Liurai and collective successions, the actual reach and boundaries of early administrations, the 1908–1940 Portuguese governors and missing annual subsequences, and fuller local and occupation history remain open. Obtain constituency- and municipal-level original returns, previous independent elections and the 2001 Constituent Assembly, signed individual parliamentary and ministerial oaths and substitutions, original regional enactments and implementation evidence.
