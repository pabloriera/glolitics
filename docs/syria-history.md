# Syrian Arab Republic authority history

Syria is 86th in the surface-area research queue. This initial review covers 1526–2026 and preserves original opening dates for tenures that cross into the research window.

| Scope | Recorded authorities | Follow-up |
| --- | --- | --- |
| Ottoman and Egyptian administration | Walis and other provincial officials of Damascus and Aleppo, the Zor district and local officials, and the 1830s Egyptian interruption. The Egyptian administration links to the existing Levant records. | Corroborate early and acting offices, local and tribal authority, spellings and provincial boundaries with Ottoman archives and local sources. [Ottoman-era history](https://www.britannica.com/place/Syria/Ottoman-period) · [Provincial rosters](https://www.worldstatesmen.org/Syria.html) |
| Arab Kingdom and French mandate | The Arab executive under the Allied occupation, Faysal’s kingdom, the provisional French-controlled executive, the states of Damascus and Aleppo, the Alawite territory, Jabal Druze and the federation. The batch links to the existing Alexandretta and Hatay records. The Great Syrian Revolt, Vichy and Free French administrations, and British wartime offices have their own entries. | Compare the local formation and incorporation instruments, the 1941 proclamation and subsequent transfers, and dated district-level authority. [Arab Kingdom chronology](https://www.archontology.org/nations/syria/00_1920_s.php) · [Mandate history](https://www.britannica.com/place/Syria/The-French-mandate) |
| Independence, the union and republican authority | Republican officeholders through independence, provisional and military leadership, the Syrian regional executive in the United Arab Republic, and the Ba’ath and post-2024 periods. The shared union record preserves the central presidency. | Verify cabinet appointments, transitions, historical national election returns and party and coalition programmes. [1922–1949 chronology](https://www.archontology.org/nations/syria/00_1922_1949_s.php) · [Later heads of state](https://www.archontology.org/nations/syria/00_1961_td_s.php) |
| Concurrent authority | The opposition coalition and Syrian Interim Government, the Salvation Government, Kurdish canton and federal executives, the Autonomous Administration of North and East Syria, the Syrian Democratic Forces, and documented local authority in Suwayda. Golan records describe Israeli administration, Syria’s territorial claim and UN monitoring. | Verify changing geography, attributed political claims, canton and governorate records, and local implementation of deals with the transitional authorities. [Concurrent authority and the transition](https://commonslibrary.parliament.uk/research-briefings/cbp-10430/) · [Golan Resolution 497](https://digitallibrary.un.org/record/26751/files/S_RES_497%281981%29-EN.pdf) |

The [political feature review](syria-compass-review.md) compares scope-specific leader, electoral, institutional and policy evidence from 1800.

## Transition and institutions

The December 2024 transfer, Ahmad al-Sharaa’s **29 January 2025** appointment and the **13 March 2025** constitutional declaration have separate entries. The declaration provides for a five-year interim period, executive authority shared by the president and ministers, and presidential appointment and dismissal of ministers. The cabinet records include all 23 members named in Decree 9 of 2025 and the May 2026 changes, the October appointment of industry minister Basel Abdul Aziz Abdul Hannan, and the November appointments of Ahmad Rawad Mohammad Bashar Ramadan as economy and foreign trade minister and Mohammad Nidal al-Shaar as an economic adviser. [Constitutional declaration](https://constitutionnet.org/sites/default/files/2025-03/2025.03.13%20-%20Constitutional%20declaration%20%28English%29.pdf) · [Original cabinet decree](https://sana.sy/en/syria/351220/) · [October industry decree](https://sana.sy/en/presidency/2352178/) · [November decrees](https://sana.sy/en/presidency/2359814/)

The northeast records distinguish the March 2025 framework and the two January 2026 agreements from local implementation. The separate military entity’s dissolution was announced on **25 August 2026**. The presidency appointed Mazloum Abdi as an adviser on **27 August**. Precise ending dates for the autonomous civil offices remain open where documentation establishes phased integration. [House of Commons Library briefing](https://commonslibrary.parliament.uk/research-briefings/cbp-10430/) · [Dissolution announcement](https://sana.sy/en/syria/2338549/) · [Advisory appointment](https://sana.sy/en/presidency/2338898/)

## People’s Assembly of 2025–2026

The IPU recorded **185 of 250 seats** for the Ba’ath-led National Unity coalition in the July 2024 election, with polling in government-held areas. The 2025–2026 transition instituted a different selection process under the constitutional declaration. [July 2024 result](https://data.ipu.org/parliament/SY/SY-LC01/election/SY-LC01-E20240715/)

Indirect voting filled **119 seats on 5 October 2025**. Three further seats in Ras al-Ayn and Tal Abyad followed. SANA reported their preliminary results on **23 October** and subsequently dated preliminary Decision 78 to **24 October**. The IPU gives **19 and 23 October** in different sections. The electoral committee announced final Decision 79 on 1 November. Four more winners were announced after voting on **17 March 2026**, and the May round produced **eleven** winners. [October first round](https://sana.sy/en/syria/2271255/) · [October supplementary results](https://sana.sy/en/uncategorized/2273906/) · [Arabic final determination](https://sana.sy/locals/2319581/) · [March results](https://sana.sy/en/syria/2303542/) · [May voting](https://sana.sy/en/syria/2318932/) · [IPU](https://data.ipu.org/parliament/SY/SY-LC01/election/SY-LC01-E20251005/)

The statutory framework provides **210 seats**, with **140 indirectly elected** and **70 presidential appointments**. Presidential Decree 143 of **1 July 2026** names **136 elected and 70 appointed members**, all recorded with their original Arabic names. The IPU’s count of 137 elected members after spring voting and the later death of a member-elect are recorded separately. At the **12 July** sitting, SANA reported 206 members and the election of Speaker Abdul Hamid al-Awak, deputies Mustafa Moussa and Madonna Bishara, and secretary Moayad Habib. [Decree 143](https://sana.sy/locals/2516719/) · [Opening and leadership elections](https://sana.sy/en/syria/2329124/) · [IPU membership notes](https://data.ipu.org/parliament/SY/SY-LC01/election/SY-LC01-E20251005/)

On **26 November 2026**, Decree 200 appointed Ilham Hanan Ahmad to replace a resigned member. She took the constitutional oath on **28 November**. SANA reported that the appointment increased the number of members from 205 to 206. The July decree remains a dated roster. [November oath and membership change](https://sana.sy/en/presidency/2362594/)

Policy observations include the transitional arrangements, the October customs tariff changes and the Assembly’s November approval of a measure restoring access to judicial review. The president issued Law No. 4 on 25 November. The database records the Assembly decision and presidential issuance as separate steps. [Customs tariff regulation](https://sana.sy/en/presidency/2350219/) · [Judicial recourse law](https://sana.sy/en/presidency/2361843/)

## Query the offices involved in the northeastern transition

```sql
SELECT territory, authority_holder, role_label, start_display, end_display, source_url
FROM authority_with_source
WHERE tenure_id IN ('sy-aanes-sweid', 'sy-aanes-osman',
                    'sy-sdf-abdi', 'sy-abdi-presidential-adviser')
ORDER BY territory, authority_holder;
```

## Query the two routes to membership in the July decree

```sql
SELECT CASE WHEN p.id LIKE '%-elected-%' THEN 'Indirect election'
            ELSE 'Presidential appointment' END AS selection_route,
       count(*) AS named_members, s.url AS source_url
FROM policy_observation AS p
JOIN source AS s ON s.id = p.source_id
WHERE p.id LIKE 'sy-assembly-2026-decree-143-%'
GROUP BY selection_route, s.url
ORDER BY selection_route;
```
