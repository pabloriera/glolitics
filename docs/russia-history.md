# Russia authority history

The first country in the surface-area queue adds 120 records in eight modern and historical scopes. The historical records use the jurisdiction evidenced for each tenure. Modern geography links identify where historical institutions and political centers were located. [Research queue](world-history.md#research-order) · [Coverage register](../data/world-history/coverage_review.csv)

## Federal and Soviet authorities

- The federal chronology begins with the Russian SFSR’s change of name on 25 December 1991. Boris Yeltsin continued as president. The records cover presidents, chairs of government, and short acting assignments. They preserve Aleksandr Rutskoy’s opposing claim during the September–October 1993 crisis and distinguish Vladimir Putin’s 1999 acting presidency from accession after the March 2000 election. [Polity chronology](https://www.archontology.org/nations/rus/01_polity5.php) · [Presidents](https://www.archontology.org/nations/rus/rus_state2/) · [Heads of government](https://www.archontology.org/nations/rus/rus_govt2/) · [Comparative roster](https://www.worldstatesmen.org/Russia.htm)
- The Russian SFSR and USSR appear as distinct jurisdictions with concurrent offices and duties. The Soviet Union’s founding treaty took effect through decisions on 29–30 December 1922, and the republican government continued within the union. One example is Alexei Rykov, who held the republican and union chairmanships from 1924. The union chronology records the deputies who exercised the chairman’s functions from 1923 and Mikhail Gorbachev’s presidency through his resignation on 25 December 1991. The Soviet Council of Republics recognized the end of the Union the following day. [Soviet Union founding and dissolution](https://www.archontology.org/nations/ussr/01_polity.php) · [Russian SFSR government](https://www.archontology.org/nations/rus/rus_govt1/) · [USSR government](https://www.archontology.org/nations/ussr/ussr_govt1/)

## Earlier governing institutions

- The Provisional Government and its two chairs are recorded from the March 1917 abdication through the October/November transition. Republican proclamation in September occurred while the same government held office. The first Soviet government records concern the authority evidenced by those institutions, initially centered in Petrograd. The Civil War’s competing authorities and geographic control require further research. [1917 polity chronology](https://www.archontology.org/nations/rus/01_polity3.php) · [Provisional Government chairs](https://www.archontology.org/nations/rus/rus_govt1917/) · [Early Soviet Russia](https://www.archontology.org/nations/rus/01_polity4.php)
- The imperial and tsarist rosters preserve the published Old Style and New Style dates. Peter I’s initial, joint and sole tsarist authority have separate entries. His imperial tenure starts at the acceptance of the title in 1721. The Supreme Privy Council has its own record during the interval between Peter II and Anna. The 1861 emancipation legislation links to Alexander II’s imperial tenure, with personal freedom and the land redemption process recorded separately in the observation. [Tsars](https://www.archontology.org/nations/rus/rus_state1613_1721/) · [Imperial chronology](https://www.archontology.org/nations/rus/rus_state1721_1917/) · [Emancipation legislation](https://www.britannica.com/event/Emancipation-Manifesto)
- The Moscow records include Ivan III, Vasily III, Ivan IV as grand prince, and Yelena Glinskaya’s regency. The separate Kyivan Rus records reach the traditional founding account around 882 and include Olha’s regency and Yaroslav’s reign. The polity had its political center in Kyiv and included places now in Russia, such as Smolensk and Novgorod. Its origins and territorial reach changed and remain subject to historical research. [Ivan III](https://www.britannica.com/biography/Ivan-III) · [Ivan IV](https://www.britannica.com/biography/Ivan-the-Terrible) · [Kyivan Rus](https://www.britannica.com/topic/Kyivan-Rus) · [Olha](https://www.britannica.com/biography/Saint-Olga)

## Research bounds

The first pass covers selected national and historical institutions. It leaves gaps in party leadership and election results, imperial cabinets, provincial and Indigenous authorities, the Time of Troubles, the Civil War, and the latest disputed territories. The chronologies reproduce Russian office titles and cite archival instruments. The exact bounds and effective territorial authority need further review against those instruments and local histories. [Coverage notes](../data/world-history/coverage_review.csv)

## Query one actor across two Soviet governments

```sql
SELECT territory, authority_holder, role_label, capacity, start_display, end_display, source_url
FROM authority_with_source
WHERE actor_id = 'world-ru-alexei-rykov'
ORDER BY start_min_year, territory_id, capacity;
```
