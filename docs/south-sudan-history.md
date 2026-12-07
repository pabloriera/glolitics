# South Sudan governing history

South Sudan is **40th** in the surface-area queue. This initial review covers the territory of present-day South Sudan from **1526 onward**, including earlier jurisdictions, adjoining borderlands, local authorities and concurrent claims. It uses the [shared CSV tables and SQLite schema](../data/world-history/). The earliest dated local succession in this batch begins around 1545. The latest attestation is from 30 November 2026.

| Period | Published coverage | Research still open |
| --- | --- | --- |
| Sixteenth to nineteenth centuries | Shilluk (Chollo) Reths, including early approximate dates and one competing claim, plus Gbudwe’s Azande kingdom in the Yambio area | Establish local jurisdiction and chronology from contemporary, oral and linguistic sources. The Anyuak, Bari, Dinka, Lotuho and Nuer sources identify distinct village or customary jurisdictions whose individual rulers still need research. |
| 1869–1956 | Egyptian governors in Equatoria and Bahr el-Ghazal, the separate Mahdist takeovers, the French and Anglo-Egyptian claims at Fashoda, and the Lado Enclave’s Congolese commandants and 1910 handover | Check the physical limits of Mahdist and chartered control, the dates of withdrawal at individual posts and district officials under the condominium. Compare the colonial demarcation lines with customary rights and territorial evidence. |
| 1956–2011 | Rival provisional governments during the first civil war, the 1972 and 2005 autonomous administrations, the wartime SPLM claim and Khartoum-aligned coordination bodies | Track local civil institutions, transitions among movements, autonomous cabinet and legislative membership, and the reach of rival administrations. |
| 2011–2026 | Independent presidency, the 2016 and 2020 power-sharing executives, selected vice presidents, and the caretaker executive announced on 22 September 2026 | Check official instruments and effective dates for vice-presidential replacements, nomination dates, cabinet composition and changes to the national legislature. |
| 1990s–2026 | Governors in the ten states before the 2015 division and after the 2020 restoration, administrators for Greater Pibor and Ruweng, and a Juba mayor | Extend the 28- and 32-state successor chronologies for 2015–2020 from decrees and installation reports. Also verify overlapping entries, individual county terms and changes of boundaries. The [December 2015 appointment list](https://eyeradio.org/kiir-names-28-state-governors/) is a starting point. |
| Cross-border and local overlap | Lado spans present-day South Sudan and Uganda. The file also tracks separate authority and claims in Abyei, Kafia Kingi, the Ilemi Triangle and Akobo County. | Verify the dates and geographic reach of local administrations, demarcation negotiations and other border claims. |

The existing records of [the united Sudanese state and the two southern autonomous administrations](sudan-history.md) continue to provide the wider national context. Abyei’s February 2025 substantive appointment and the September 2026 caretaker appointment are recorded as separate tenures. The delimitation award and the question of final sovereignty are documented separately. [Permanent Court of Arbitration final award](https://pcacases.com/web/sendAttach/18820) · [September 2026 appointments](https://eyeradio.org/south-sudan-government-dissolution-who-is-in-and-who-is-out/)

The self-determination referendum of 9–15 January 2011 returned **98.83% for secession among valid ballots** and preceded independence on 9 July. The referendum is linked to the existing autonomous presidency as an event during that tenure. The national terms and the February 2027 polling schedule reported in November 2026 have no associated election results in this batch. [EU observation report, section 10](https://www.eods.eu/library/FR%20SUDAN%202011_en.pdf) · [Independence and recognition](https://history.state.gov/countries/south-sudan) · [Electoral commission’s revised schedule](https://www.radiotamazuj.org/en/news/article/nec-defends-revised-election-timeline-amid-party-objections)

Sources include compiled chronologies, the text and Arabic and English summaries of the September 2018 agreement, local English- and Arabic-language reporting, historical scholarship and the Rift Valley Institute’s Kafia Kingi study. The records preserve the two reported years of Emin Pasha’s appointment and leave several starts and ends open. Geography links identify documented overlap with modern territories, while the authority basis distinguishes a formal office, exercised control and a claim. [Lado Enclave](https://www.britannica.com/place/Lado-Enclave) · [South Sudan agreement and summaries](https://www.jmecsouthsudan.org/index.php/arcss-2015/agreement-summary) · [Kafia Kingi study](https://riftvalley.net/publication/kafia-kingi-enclave/)

The political feature review follows these jurisdictions from 1800 and identifies the 2011 start of the national comparative series, the dates with verified economic measures, and unresolved comparisons. [South Sudan political feature review](south-sudan-compass-review.md)

## Query the supported authority

The following query returns the presidency and caretaker executive, a local authority in Akobo and the distinct evidence for authority in the Ilemi Triangle. Each row includes the source URL and locator for the relevant role.

```sql
SELECT territory, authority_holder, authority_basis, start_display, end_display,
       source_url, locator
FROM authority_with_source
WHERE tenure_id IN ('ss-president-kiir', 'ss-caretaker-2026', 'ss-akobo-lul',
                    'ss-ilemi-kenya-effective', 'ss-ilemi-south-sudan-claim')
ORDER BY territory, authority_basis, authority_holder, source_url;
```

Use `authority_attestation` to find observations of officeholders and authority claims with an unknown start. The coverage register records the research limits for each scope.
