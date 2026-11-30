# Kazakhstan authority history

This batch adds 120 sourced authority records across 14 governing scopes, from Haqq Nazar’s khanship in 1538 through current national offices. The records cover successive and concurrent authorities, including the regional zhuzes, the Bukey Horde, Alash-Orda, and the institutions of the Soviet republic. [Coverage register](../data/world-history/coverage_review.csv)

## Khanates and regional authority

- The earliest named khan in the batch is Haqq Nazar, whose tenure is dated 1538–1580. The dates for Tauke’s tenure preserve the two published end years, 1715 and 1718. The khanate’s geographic reference concerns documented areas such as western Jetisu. [Haqq Nazar](https://www.britannica.com/biography/Haqq-Nazar) · [Kazakh-language khanate history](https://e-history.kz/kz/projects/show/23011) · [Alternative khan chronology](https://www.worldstatesmen.org/Kazakhstan.htm)
- The Junior, Middle and Senior Zhuz records identify local titles and areas. Wali and a khan named Bokey held concurrent authority in the northern Middle Zhuz. Bukey Nuralyuly, a different person, led the Inner Horde west of the Ural. Records for that horde distinguish senior-sultan and khan titles, regency, and the later provisional council. [Zhuz and Inner Horde chronologies](https://www.worldstatesmen.org/Kazakhstan.htm) · [Kazakh account of Zhangir’s rule](https://e-history.kz/kz/projects/show/23016)
- Kenesary’s khanship followed his election by representatives of the zhuzes in 1841. The source documents the limits of his effort to unite them. His record overlaps Zhangir’s khanship, Alshynbai Tilenshiuly’s administration of the Aybike-Shanshar volost, and Russian imperial offices. The separate Turkestan Governor-Generalship began in 1867, with administrative jurisdictions in Syr Darya and Semirech’e. [Kenesary](https://e-history.kz/ru/news/show/50002289) · [Aybike-Shanshar](https://e-history.kz/kz/projects/show/23077) · [Imperial Turkestan](https://www.iranicaonline.org/articles/central-asia-vii/)

## Alash and the Soviet republic

- The Second All-Kazakh Congress created Alash-Orda and elected Alikhan Bukeikhanov as its chair in December 1917. Separate entries show the council’s formation and the chair’s route into office. The scope notes distinguish the council’s seat at Semipalatinsk from the wider area proposed for autonomy. [Alash congress and government](https://e-history.kz/en/news/show/50001849) · [Koigeldiev’s study](https://src-h.slav.hokudai.ac.jp/coe21/publish/no14_ses/06_koigeldiev.pdf)
- Soviet records distinguish the revolutionary committee, the autonomous republic within the Russian SFSR from 1920, and the constituent Soviet republic from 1936. The published tenures distinguish Soviet state offices, heads of government, and the Communist Party’s first secretaries. They include ex officio exercise and the period when Nursultan Nazarbayev simultaneously held the presidency of the Kazakh SSR and served as first secretary. [Soviet polity chronology](https://www.archontology.org/nations/kazakhstan/01_polity1.php) · [Presidium chronology](https://www.archontology.org/nations/kazakhstan/00_1938_90_s.php) · [Party and government chronologies](https://www.worldstatesmen.org/Kazakhstan.htm)

## Republic of Kazakhstan

- The republic adopted its new name on 10 December 1991. The law proclaiming independence on 16 December bears Nazarbayev’s signature and is linked to his tenure. His chairmanship of the Security Council after the 2019 presidential transition is recorded separately. [Republic chronology](https://www.archontology.org/nations/kazakhstan/01_polity2.php) · [Independence law in Russian](https://prg.kz/Document/?doc_id=1000798) · [Nazarbayev biography](https://www.britannica.com/biography/Nursultan-Nazarbayev)
- Tokayev’s succession from the Senate chair in March 2019, inauguration after the June 2019 election, and inauguration after the November 2022 election each have their own record. The prime ministerial chronology likewise distinguishes acting assignments from substantive terms. The Kazakh-language government biography dates Olzhas Bektenov’s appointment to 6 February 2024. [2019 election report](https://odihr.osce.org/odihr/elections/kazakhstan/434459) · [2022 election report](https://odihr.osce.org/odihr/elections/kazakhstan/548593) · [Bektenov’s official biography](https://primeminister.kz/kz/government/composition/bektenov)

Coverage remains partial. The batch leaves 1526–1537 without a named tenure and has gaps between later khan records. Further research includes the Dzungar, Qing, and Kokand roles, Civil War jurisdictions, imperial administrative boundaries, local Soviet offices, and the new institutions under the constitution that took effect on 1 July 2026. [Coverage register](../data/world-history/coverage_review.csv) · [2026 parliamentary election observation](https://odihr.osce.org/odihr/667167)

This query shows four documented authorities in 1844, each in its own scope.

```sql
SELECT DISTINCT territory, authority_holder, role_label, source_url
FROM authority_with_source
WHERE territory_id IN ('hist-kz-kenesary-authority', 'hist-kz-bukey-horde',
                       'hist-kz-aibike-shanshar-volost', 'hist-kz-west-siberia-steppe')
  AND start_min_year <= 1844 AND end_max_year >= 1844
ORDER BY territory, authority_holder, source_url;
```
