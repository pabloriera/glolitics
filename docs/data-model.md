# Relational data model

This is the logical schema for worldwide coverage. The [worldwide SQLite database](world-history.md) implements territorial and authority histories and includes the [U.S. presidential history database](us-history.md). Each row below specifies the unit of record and its principal fields. The evidence model versions the domain records in the first four sections. The source and ingestion tables are the audit records that support those revisions. Use stable internal IDs and foreign keys. References to an actor, jurisdiction, office, or contest use its ID. Keep original names and classifications alongside reviewed mappings. The [controlled vocabulary](../controlled-vocabulary.md) defines the terms used here.

## Jurisdictions and political actors

| Table | Grain and principal fields |
| --- | --- |
| `jurisdiction` | One documented scope of governance or electoral administration, including historical polities and present-day units. Use a stable ID and a type appropriate to the sources. |
| `jurisdiction_name` | One name for a jurisdiction, with language, name role, and validity interval when known. |
| `jurisdiction_relation` | One relationship between jurisdictions, such as administrative containment, succession after a union, territorial accession, regime transition, or a modern geographic reference. Include date, relationship type, and viewpoint when supported. |
| `jurisdiction_extent` | One sourced statement of territorial extent for an interval, possibly a list of places, geographic description, or dated geometry. Qualify effective control, claimed reach, and uncertainties. |
| `jurisdiction_identifier` | One external code assignment with scheme, code, and validity interval. Use UN M49 or ISO identifiers where applicable. Keep historical and contested mappings explicit. |
| `political_actor` | One person or group, with a kind such as person, political party, coalition, or military authority. |
| `actor_name` | One name for an actor, with language, name role (e.g., official name, alias), and validity interval when known. |
| `actor_jurisdiction` | One documented association of an actor with a jurisdiction, with scope, role, and validity interval. An actor can span several jurisdictions. |
| `actor_relationship` | One dated relationship between actors, such as party affiliation, coalition membership, or organizational succession. Preserve the basis and direction of the relationship. |

Display the preferred sourced name valid for the requested date and language when known. Keep documented renames under a stable ID and give distinct successor organizations distinct IDs. An independent candidacy uses a person and a sourced affiliation status, with no placeholder party. A party and a coalition containing that party remain separate actors.

UN M49 is a statistical crosswalk. Its groupings carry no project judgment about sovereignty. [UN Statistics Division M49](https://unstats.un.org/unsd/methodology/m49/)

## Elections and results

| Table | Grain and principal fields |
| --- | --- |
| `election` | One electoral event or cycle, with jurisdiction, official name, cycle year, kind, and polling date or interval. Keep cycle year and polling date separate for events that span years. |
| `contest` | One electoral competition in an election, with jurisdiction and selection method. One contest can select multiple offices on a joint ticket. |
| `contest_target` | One office or representative body selected in a contest, with the number of seats at stake when known. |
| `contest_stage` | One round or distinct selection stage of a contest. Include stage order, stage type, and date or interval. A runoff, a popular vote and an ensuing elector vote can each have their own reporting series. |
| `contest_entry` | One candidate, ticket, party list, or other eligible entry in a contest. Include entry kind and the source's display label. |
| `entry_actor` | One actor's documented role for an entry, with stage and jurisdiction scope where applicable. Record roles such as candidate, running mate, nominating party, or coalition list sponsor. Keep ballot-line labels verbatim and record affiliation status where supplied. |
| `result_report` | One published reporting scope and edition, keyed by contest stage, reporting jurisdiction, reporting series, and source version. Include counting basis, reporting or certification status, and release date when known. A series distinguishes such measures as constituency ballots, party-list ballots, or elector votes. |
| `result_row` | One reported entry or residual category within a report. Link an identified entry by ID or classify a residual category such as miscellaneous write-ins, invalid ballots, or none of the candidates. Preserve the raw row label and source row key. For party-line detail, link the applicable entry-actor role and distinguish it from the candidate subtotal. A named but unresolved entry remains a candidate for identity review. |
| `result_measure` | One typed measure for a result row, with exact value when reported, unit, availability status, and optional denominator reference. Types include popular votes, electoral votes, vote share, and seats. Reference the contest target for measures that apply to a particular office or body. |
| `report_total` | One aggregate for a named universe within a result report and target where applicable, such as valid candidate votes, all published popular votes, ballots cast, or total seats. Include unit and availability status. A percentage references its own reported denominator when known. Distinguish detail from subtotal rows and attach both to the correct counting universe. |
| `contest_outcome` | One officially established outcome for an entry and contest target, with status, applicable stage, and declaration date when known. For example, store an elected ticket from a certified outcome separately from numeric results. |

A result can belong to a person or a joint entry even when the same candidate has several ballot labels. Keep the result at the grain published by the source. Attribute votes to a specific party line only when the source publishes them at that grain. Name the relevant counting universe on each total and measure where known. Reconcile a result series using a single scope and the source's inclusion rules. Store published shares at their given precision and label derived shares with their formula and inputs. An explicit zero is a value. Missing, unreported, and inapplicable measures each have their own status. The NIST model informs the distinction between contests, reporting units, report editions, and count status. [NIST Election Results Reporting Common Data Format](https://pages.nist.gov/ElectionResultsReporting/)

## Governing periods and transitions

| Table | Grain and principal fields |
| --- | --- |
| `authority_tenure` | One person or collective actor in a governing role over a territorial scope and interval. Include role type, source title, authority basis, capacity, and accession mechanism where established. The office link is optional. Each asserted boundary, role and accession has an evidence locator. |
| `office` | One institutionally defined office, with jurisdiction, title, function, and validity interval when known. |
| `transition_event` | One event relevant to transfer or assertion of authority, with jurisdiction, effective date or interval, and mechanism. Examples include inauguration, appointment, succession, coup, or resignation. Link to an election outcome when sourced. |
| `governing_period` | One defined interval of executive or equivalent rule in a jurisdiction. Include the official name if one exists, the scope of authority, the status (e.g., legal authority, effective control, or claim), interval, and optional start and end transition IDs. |
| `governing_role` | One actor's role within a governing period, such as head of government, cabinet party, coalition partner, military ruling body, or external legislative support. Include the actor's own effective interval and the applicable authority status if narrower than the period. |
| `officeholding` | One actor's tenure in one office, with the actual service interval, capacity (e.g., substantive or acting), authority status, and known start and end transition IDs. |
| `period_officeholding` | One association between an officeholding and a governing period. A single officeholder can serve across cabinet changes. |

An authority tenure records a particular authority holder and scope. It can represent a monarch, regent, nominated or elected officeholder, council, or other actor. Role and accession are independent fields so, for example, presidents can take office by election or succession. A governing period answers who exercised or claimed authority in a defined scope. An officeholding answers who served in a specific office and for how long. A party's officeholder affiliation and its participation in a government require separate evidence. A council can be a governing actor with members recorded through dated actor relationships where supported. Record a military authority's role and accession mechanism independently. Competing claims, territorial control, and overlapping acting and substantive roles can coexist and must be labeled. Political regime classifications, if added later, require a separate assessment with its own method and evidence.

Use `authority_attestation` for a dated observation that places a holder in a role, such as a chronicle naming the reigning monarch in a particular year. Record the display date, queryable year and citation on each attestation. Keep unknown accession and end dates open on the tenure. The current research window includes a tenure when it has an attestation in the window.

For all dated facts, store the precision actually supported (day, month, year, or unknown). Use an inclusive start and exclusive end for intervals with known boundaries. Represent ongoing and unknown ends as distinct states. Preserve the reported local date and record an exact time and time zone only when established. Use a labeled date range where the source gives uncertain bounds. Preserve ambiguous source terms such as “mandate” in the evidence and use the governing period or officeholding for actual tenure. Derive durations only at supported precision. Keep election, certification, transition, and officeholding dates separate. Retain the source calendar and conversion method when normalizing regnal or other historical dates. Keep approximate anchors or explicit alternative dates and allow overlaps. A date range for a tenure carries no implied precision for its territorial extent. Split a continuing tenure at a documented material change of territorial scope and retain the actor and office identity across the records.

## Policy profiles

| Table | Grain and principal fields |
| --- | --- |
| `policy_topic` | One stable issue ID drawn from the taxonomy. Start with economic and social policy and their documented subtopics. |
| `coding_method` | One versioned codebook, with publisher, scope, available categories, definitions, and reference. |
| `policy_observation` | One actor's position or action on one issue, as evidenced by one statement, document passage, or action. Include jurisdiction, date or period, subject actor, action or proposition, observation kind, and any target value or target date. Optionally link an enacted action to the relevant governing period. |
| `authority_policy_link` | One sourced connection between a policy observation and the tenure in which an actor exercised a particular institutional function, such as sanctioning a law while serving as regent. Record the function and the evidence locator. |
| `policy_coding` | One versioned interpretation of a policy observation, with method version, coder, coded value, rationale, and review status. Keep separately coded interpretations when appropriate. |
| `compass_policy_evidence` | One reviewed, dated directional reading of linked enacted or implemented policy under a governing tenure. Store the observation ID, domain, direction, application interval, and rationale. The atlas computes coordinates under the published rubric. |

Distinguish platform commitments, recorded votes, treaties, decrees, fiscal records, enacted measures, and researcher assessments. Record historical acts in context with their stated purpose and observed effects separately. Compare positions at the issue and date level and show the underlying evidence. Code observations with explicit rules and a review step before deriving composite scores. Record disagreement and document changes to a codebook. [Manifesto Project's manifestoR documentation](https://github.com/ManifestoProject/manifestoR)

## Sources, evidence, and corrections

| Table | Grain and principal fields |
| --- | --- |
| `source` | One identifiable publication or dataset, with title, publisher, canonical URL, language, and terms of use when known. |
| `source_version` | One retrieved edition of a source, with edition or publication date when known, retrieval timestamp, exact retrieved URL, archive reference where permitted, and checksum for retained files. |
| `ingestion_run` | One import or manual transcription activity, including the tool or editor, method version, and timestamp. |
| `record` | One stable ID for a citable domain record. Its table discriminator determines the typed table that carries its values. |
| `record_revision` | One immutable version of a record, with predecessor, recording time, ingestion run, and review metadata. Each revision has exactly one typed payload at the grain specified above. Foreign keys between domain records use stable IDs. |
| `field_evidence` | One evidence link for a field of a particular record revision. An evidence link carries the source version, a locator such as a printed page and row, and source text or raw value where permitted. Multiple links can support or dispute the same field. |
| `field_derivation` | One reproducible transformation for a field, with the method version and links to the exact input revisions and fields. Use one input link per input and record the expression or process. |

Before publication, every asserted domain value must have direct evidence or a derivation whose inputs resolve to evidence. Link the evidence to a specific field even when many fields come from the same source locator. Generated IDs, internal review metadata, and explicit missing values are metadata. They can be traced to the ingestion or review that created them. For a combined record, give each field its own support. A disputed source value stays attached to its original evidence and can be represented by a competing revision. Select at most one accepted current revision per record for the default view, retaining prior and disputed revisions with their review decisions. An updated official results edition receives a new report, with the current preferred edition selected for queries. This design borrows the separation of entities, activities, and responsible agents from W3C PROV. [W3C PROV Overview](https://www.w3.org/TR/prov-overview/)

Import the same source edition idempotently, using stable source row keys in the context of the edition and reporting scope. Validate that result rows and entry references share a contest, that governing roles fit their enclosing period where both boundaries are known, and that no published field has a broken evidence chain. Build the pilot's three queries and reconcile their results before expanding the schema.
