# Brazil authority history

This batch covers selected colonial authorities beginning in 1549, the leaders of Palmares documented in the seventeenth century, the Brazilian regency and imperial chronology, and the principal republican head-of-state chronology through the observations retrieved in November 2026.

## Colonial, autonomous, and imperial authority

The colonial records include the first governor-general, Tomé de Sousa, the later governor Mem de Sá, and João’s regency from the Portuguese court’s arrival in Rio de Janeiro in 1808. Their jurisdiction is the documented colonial administration. Palmares is a separate historical polity linked geographically to present-day Brazil. The Fundação Cultural Palmares dates Ganga Zumba’s leadership through 1678 and describes Zumbi’s subsequent leadership. The data leaves Ganga Zumba’s accession open and records the fall of Macacos in 1694 as the limit of the sourced governing interval for Zumbi. His continued resistance and 1695 death are in the notes. [Tomé de Sousa](https://www.britannica.com/biography/Tome-de-Sousa), [Mem de Sá](https://www.britannica.com/biography/Mem-de-Sa), [Portuguese court and independence](https://www.britannica.com/place/Brazil/Independence), [Ganga Zumba](https://www.gov.br/palmares/pt-br/assuntos/noticias/lista-de-personalidades-negras-2013-ganga-zumba), [Zumbi](https://www.gov.br/palmares/pt-br/assuntos/noticias/zumbi-heroi-nacional)

The data separates the Brazilian scope of the United Kingdom from the independent Empire of Brazil. Maria I’s title overlaps with João’s regency. Pedro I’s accession to the imperial title follows the October 1822 acclamation. The September declaration of independence and December coronation are separate events. Pedro II succeeded in 1831, and the governing regencies continue through his majority in July 1840. The data includes both three-member regencies, the single regents, and all three periods in which Isabel served as regent. The adult imperial tenure ends at the overthrow on 15 November 1889, and a note gives the archival title chronology’s 16 November endpoint. [Monarchs and regents](https://www.archontology.org/nations/braz/braz_emp/), [FGV’s independence chronology](https://atlas.fgv.br/marcos/proclamacao-da-independencia), [Pedro II](https://www.britannica.com/biography/Pedro-II)

## Republican authority

The principal chronology starts with the provisional government of 1889 and covers the first republic, the Vargas era, civilian and military presidencies, and the later republic through the term begun by Luiz Inácio Lula da Silva in 2023. The records preserve important changes within a single leader’s time in office. Vargas has separate constitutional and Estado Novo records. The 1930 junta and the 1969 military ministers’ joint exercise of the presidential functions are collective authority records. A November 2026 dispatch confirms Lula was then president. [Early republic](https://www.archontology.org/nations/braz/braz_rep1/), [1930–1964](https://www.archontology.org/nations/braz/braz_rep2/), [1964–2026](https://www.archontology.org/nations/braz/braz_rep3/), [Vargas’s constitutional and Estado Novo tenures](https://www.archontology.org/nations/braz/braz_rep2/vargas2.php), [November 2026 dispatch](https://agenciabrasil.ebc.com.br/politica/noticia/2026-11/lula-garante-beneficios-em-novo-governo-mas-defende-revisao)

Acting capacity and the formally reported title are distinct. For example, Dilma Rousseff’s formal tenure ends at her removal on 31 August 2016. Michel Temer’s acting record starts on 12 May, and his substantive tenure starts after the Senate voted to remove Rousseff. The 1985 record identifies José Sarney as the person who exercised presidential duties while Tancredo Neves was unable to take office. [Impeachment and acting presidency](https://www.britannica.com/biography/Michel-Temer), [Republican chronology and footnotes](https://www.archontology.org/nations/braz/braz_rep3/)

## Link a policy to the role used to enact it

The Federal Senate’s account records that the General Assembly approved the abolition measure and Isabel sanctioned the Lei Áurea on 13 May 1888 as imperial regent. In SQLite, the `authority_policy_with_source` view joins the law to Isabel’s third regency and includes the source locator for that institutional connection. The observation concerns the legal abolition of slavery. Enforcement and the wider struggle for abolition require separate evidence. [Federal Senate account](https://www12.senado.leg.br/noticias/materias/2019/05/13/ha-131-anos-senadores-aprovavam-o-fim-da-escravidao-no-brasil), [Chamber of Deputies legislative records](https://www2.camara.leg.br/atividade-legislativa/plenario/discursos/escrevendohistoria/125-anos-da-lei-aurea/1888-2013-a-abolicao-da-escravatura)

```sql
SELECT authority_holder, role_label, statement_date, summary, source_url
FROM authority_policy_with_source
WHERE observation_id = 'br-lei-aurea-1888';
```

## Research limits

The [coverage register](../data/world-history/coverage_review.csv) records what each scope covers. The republican roster dates titles and officeholders, with selected acting periods added where supporting evidence was found. Further work includes the remaining acting handovers, imperial cabinets, colonial governors and captaincies, and independent Indigenous and regional authorities. The data records geographic anchors for historical polities. Dated boundaries remain a separate research task.

Portuguese-language archival and institutional accounts supplied the research context and documentary checks. Wikipedia provided leads to the official history of Palmares and to the legislative abolition records. The documented roster dates are based on Archontology’s Brazil chronology, whose bibliography identifies parliamentary and archival sources. [Archontology source notes](https://www.archontology.org/nations/braz/01_sources.php), [Palmares research leads](https://pt.wikipedia.org/wiki/Quilombo_dos_Palmares), [Lei Áurea research leads](https://pt.wikipedia.org/wiki/Lei_%C3%81urea)
