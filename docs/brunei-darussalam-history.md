# Brunei Darussalam authority history

This first review follows governing authority from 1526 on land indexed to present-day Brunei Darussalam, `m49-096`. Bolkiah's 1521 attestation gives context for the opening of the window. The first fully dated episode within it is the brief Spanish occupation of the capital in 1578. Evidence for the exact early succession and the reach of authority into inland areas remains limited. [Brunei chronology](https://www.worldstatesmen.org/Brunei.htm) · [Brunei history](https://www.britannica.com/place/Brunei/History)

## Historic and territorial authority

- The historical sultanate and coastal and upriver communities have separate scopes. The 1578 occupation is bounded to the capital. Relations to Sulu, northern Borneo and Sarawak preserve the distinction between specific transfers, regional links and claims. Previously published shared sultan records indexed through Sarawak remain in the database. The batch adds named sultans, rival rule and regents from the seventeenth century onward. [Territorial and succession chronology](https://www.worldstatesmen.org/Brunei.htm) · [Brunei history](https://www.britannica.com/place/Brunei/History)
- British protection in 1888 and the residency from 1906 marked distinct changes. The rows record the Sultan, consular and resident officers, and high commissioners within their documented jurisdictions. During the Second World War, Japanese military and civil offices, a Bruneian chief administrative officer, and Allied military and civil roles are individually identified. A 1959 constitutional transition introduced internal self-government under continuing British external responsibility. The 1979 treaty and independence on 1 January 1984 have separate source records. Hassanal Bolkiah's personal accession as Sultan was in 1967. He also became prime minister on 1 January 1984. [Brunei chronology](https://www.worldstatesmen.org/Brunei.htm) · [Brunei history](https://www.britannica.com/place/Brunei/History) · [Original Brunei–UK treaty](https://www.agc.gov.bn/wp-content/uploads/2026/07/SUP-I-TREATY-OF-FRIENDSHIP-AND-CO-OPERATION-BETWEEN-BRUNEI-DAN-UK-.pdf)
- The official Tutong district history supplies 21 named appointments between 1965 and 2020. The Legislative Council's July 2026 roster separately attests 10 selected mukim or village officeholders across the four districts. Their local starts and their appointments to the Council follow separate evidence. [Tutong officer roster](https://www.tutong.gov.bn/senarai-pegawai-daerah/) · [Original July 2026 Council roster](https://www.councils.gov.bn/wp-content/uploads/2026/07/ENG-KEAHLIAN-MAJLIS-MESYUARAT-NEGARA_28July2026.jpg)

## Representation and current offices

- In a 1975 statement reproduced in his party's selected documents, A. M. Azahari reported that the People’s Party of Brunei won 54 of 55 district council places on 20 August 1962 and subsequently won all 16 Legislative Council places contested through the electoral college. He also reported that the successful independent later joined the party. The database attributes these counts to the party leader's retrospective account. The rival federation claim, revolt and interruption of representative government in December 1962 are separately recorded. [People’s Party documents, printed p. 307](https://archive.org/details/the-peoples-party-of-brunei-selected-documents-partai-rakyat-brunei-dokumen-terpilih) · [Brunei history](https://www.britannica.com/place/Brunei/History)
- Article 24 and Schedule 2 of the revised Constitution provide for at most 45 Council members, including up to 15 district representatives. Schedule 2 provides for interim appointments pending applicable elections. The January 2023 appointment cohort included 35 people with the Speaker counted. The named Hansard transcription and IPU count give 14 ex officio members, 3 titled appointees, 7 appointed for distinction, 10 appointed district representatives and 1 Speaker. IPU's term page counts 34 in its separate seat field. The Sultan's original annual opening address dates the public state opening to 2 March 2023. It is recorded separately from IPU's January appointment and first-session date. [Constitution, Art. 24 and Schedule 2](https://www.agc.gov.bn/wp-content/uploads/2026/07/CONST.-I-2022-ED-CONSTITUTION-OF-BRUNEI-DARUSSALAM.pdf) · [IPU chamber profile](https://data.ipu.org/parliament/BN/BN-LC01/) · [IPU January 2023 cohort](https://data.ipu.org/parliament/BN/BN-LC01/election/BN-LC01-E20230120/) · [2023 Hansard transcription](https://hansard.queeniecy.com/docs/members/year/2023) · [Sultan's opening addresses](https://www.councils.gov.bn/wp-content/uploads/2026/11/TITAH-KDYMM-SEMPENA-ISTIADAT-PEMBUKAAN-MMN-2004-2026.pdf)
- The original 28 July 2026 snapshot names 39 Council members, including the Speaker and 18 ex officio members. Four newly listed ex officio members took their Council oaths on 3 August, following their 4 June ministerial appointments. The official March 2026 opening address and October 2026 Council activity have their own dates. [Original July 2026 Council roster](https://www.councils.gov.bn/wp-content/uploads/2026/07/ENG-KEAHLIAN-MAJLIS-MESYUARAT-NEGARA_28July2026.jpg) · [Council oath report](https://www.majlis-mesyuarat.gov.bn/03-08-26-4-ahli-mmn-baharu-angkat-sumpah/) · [Original opening addresses](https://www.councils.gov.bn/wp-content/uploads/2026/11/TITAH-KDYMM-SEMPENA-ISTIADAT-PEMBUKAAN-MMN-2004-2026.pdf) · [October Council activity](https://www.councils.gov.bn/22-10-26-3rd-coffee-talk-session-with-members-of-the-legislative-council/)
- The Sultan's Malay address made the new cabinet appointments effective on 4 June 2026 for four years. The Prime Minister’s Office independently reports that 17 ministers and four deputies took the cabinet oath on 8 June. The July ministry roster includes the Sultan as cabinet chair alongside those 17 ministers. The UN's September record separately attests Abdul Mateen as foreign minister. The June reorganization implemented ministry and coordinating portfolio changes. The March address supplies stated economic diversification, fiscal and small-business priorities, whose implementation and outcomes need separate sources. [Original Royal Address](https://www.jpm.gov.bn/titah-perutusan-kdymm-sempena-rombakan-dan-pelantikan-menteri-menteri-kabinet-dan-timbalan-timbalan-menteri-yang-baharu-2026/) · [Prime Minister’s Office oath account](https://www.pmo.gov.bn/his-majesty-the-sultan-and-yang-di-pertuan-of-brunei-darussalam/) · [UN statement and title](https://gadebate.un.org/en/81/brunei-darussalam) · [Sultan's opening addresses](https://www.councils.gov.bn/wp-content/uploads/2026/11/TITAH-KDYMM-SEMPENA-ISTIADAT-PEMBUKAAN-MMN-2004-2026.pdf)

## SQLite examples

Find authority tenures, including the earlier shared Sarawak records.

~~~sql
SELECT territory_id, authority_holder, role_label, authority_basis,
       start_display, end_display, source_url
FROM authority_with_source
WHERE tenure_id LIKE 'bn-%' OR tenure_id LIKE 'my-brunei-sarawak-%'
ORDER BY start_min_year, territory_id, authority_holder;
~~~

Count the named members by category for the January 2023 appointment and the July 2026 snapshot.

~~~sql
SELECT statement_date, json_extract(summary, '$.category') AS category,
       count(*) AS named_members
FROM policy_observation
WHERE id LIKE 'bn-2023-legco-roster-%' OR id LIKE 'bn-2026-legco-roster-%'
GROUP BY statement_date, category
ORDER BY statement_date, category;
~~~

Read separately sourced effective cabinet appointments, cabinet oaths and Council oaths.

~~~sql
SELECT o.statement_date, o.kind, o.actor_label, o.locator, s.url
FROM policy_observation AS o
JOIN source AS s ON s.id = o.source_id
WHERE o.id IN ('bn-2026-cabinet-effective-appointments', 'bn-2026-cabinet-swearing-in')
   OR o.id LIKE 'bn-2026-legco-oath-%'
ORDER BY o.statement_date, o.actor_label;
~~~

## Follow-up priorities

Verify earlier local and inland authorities, early succession and historical jurisdiction boundaries using dated primary sources. Locate original 1962 and 1965 election declarations and named returns. Expand district, mukim and village succession, individual legislative and cabinet oaths and replacement records, and evidence of policy implementation.
