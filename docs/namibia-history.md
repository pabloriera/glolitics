# Namibia authority history

Namibia ranks 33rd in the surface-area research queue. This initial review covers 1526 through November 2026. It includes Indigenous and customary jurisdictions, colonial and transitional institutions, the independent republic, and distinct administrations in Caprivi and Walvis Bay. The cross-border Uukwanyama succession remains in the shared register under the linked Kwanhama polity. [Traditional polities and successions](https://www.worldstatesmen.org/Namibia_native.html) · [Coverage register](../data/world-history/coverage_review.csv)

| Period | Published authority coverage | Evidence and limits |
| --- | --- | --- |
| 1526–1800 | The earliest dated holders in this batch appear in Ondonga from 1650 and the Awa-Khoi Nama roster from 1695. Later entries document more Nama, Damara and Kavango authorities. | The records preserve approximate dates where the rosters give them. The early dates, named successions and territorial reach need corroboration, especially before 1800. No governing succession has been verified from 1526 to 1649. |
| 1800–1920 | Aawambo, Nama, Damara, Oorlam, Kavango, Ovaherero, Caprivi and Rehoboth authorities, settler Upingtonia, German South West Africa and South African occupation. | The eastern and western Ondonga chiefs overlapped between 1884 and 1908. Rehoboth’s appointed council and Kaptein also held parallel roles. Early boundaries, treaty effects and local powers changed and need verification. |
| 1920–1989 | The League of Nations mandate, continued South African administration, United Nations legal authority, domestic transitional executives, and apartheid regional authorities. | South Africa’s powers varied by territory and period. The regional records distinguish apartheid institutions from traditional jurisdictions. Research local implementation of the 1980 shift to ethnically organized authorities and the governing powers of the 1985 transitional executive. |
| 1989–2026 | The UN-supervised transition, the Constituent Assembly, presidents and prime ministers, and the Walvis Bay transfer. | Verify the post-independence local and customary successions, cabinet and regional offices, and complete structured election returns and affiliations. Two November 2026 reports attest the sitting president and prime minister. |

The UN General Assembly ended South Africa’s mandate in October 1966. The UN held legal responsibility while South Africa continued effective administration. The International Court of Justice found in 1971 that South Africa’s continued presence was illegal. In 1989 the UN transition mission supervised the ceasefire and the election of the Constituent Assembly. The assembly adopted the Constitution on 9 February 1990, and Namibia became independent on 21 March 1990. [UN transition history](https://web.archive.org/web/20210525153636/https://peacekeeping.un.org/mission/past/untagFT.htm) · [ICJ advisory opinion](https://www.icj-cij.org/case/53) · [Constitution, Articles 133–134](https://www.constituteproject.org/constitution/Namibia_2014)

Walvis Bay had a joint Namibian and South African administration from January 1993 before the transfer of the port and offshore islands took effect on 1 March 1994. The record keeps the two joint executives and municipal officeholders distinct. In the separate Kasikili/Sedudu case, Botswana and Namibia presented competing claims to an island in the Chobe River. The ICJ held on 13 December 1999 that the island formed part of Botswana. Its judgment describes seasonal local use and documents the basis of the two claims. [Walvis Bay chronology](https://www.worldstatesmen.org/Namibia.htm#Walvis) · [Namibian transfer law](https://www.lac.org.na/laws/annoSTAT/Walvis%20Bay%20and%20Off-shore%20Islands%20Act%201%20of%201994.pdf) · [Kasikili/Sedudu judgment](https://www.icj-cij.org/case/98)

Namibia’s electoral commission published the 27–30 November 2024 presidential and National Assembly returns in Government Gazette 8555. Its presidential schedule lists 638,560 votes for Netumbo Nandi-Ndaitwah of SWAPO, 284,106 for Panduleni Itula of Independent Patriots for Change, and 1,099,582 votes counted. The presidency began on 21 March 2025. The Supreme Court dismissed the challenge to the result in February 2025. [Official Gazette, Notices 1–2](https://www.ecn.na/wp-content/uploads/2025/03/Results-publication-2024PNA.pdf) · [Court decision reporting](https://www.africanews.com/2025/02/28/namibia-supreme-court-throws-out-challenge-to-presidential-election-result/)

German- and Afrikaans-language references, Wikipedia, and Wikidata guided discovery. The National Archives of Namibia and German colonial archives are leads for original treaties, correspondence, court and mission records, and earlier local chronologies. The coverage register records additional research needs for each published scope. [German colonial chronology](https://www.deutsche-schutzgebiete.de/wordpress/projekte/kolonien/deutsch-suedwestafrika/) · [Afrikaans discovery page](https://af.wikipedia.org/wiki/Geskiedenis_van_Namibi%C3%AB) · [Wikidata](https://www.wikidata.org/wiki/Q1030)

## Query legal authority and effective administration after 1966

```sql
SELECT authority_holder, role_label, authority_basis, start_display, end_display,
       source_url, locator
FROM authority_with_source
WHERE tenure_id IN ('na-un-de-jure-namibia', 'na-swa-sa-effective-after-mandate')
ORDER BY tenure_id, source_url;
```
