# Controlled vocabulary

This register defines the approved terms for the Glolitics project. The register covers the development workflow and the government database. The [taxonomy](taxonomy.md) uses the concept IDs in this register.

| Concept ID | Preferred label (English) | Alternative labels (English) | Scope note |
| --- | --- | --- | --- |
| `work-item` | Work item | | A defined unit of project work tracked in `todo.md`. |
| `feature` | Feature | | A work item that adds or changes a project capability. |
| `standalone-step` | Standalone step | | An independently deliverable work item such as setting up the repository. |
| `jurisdiction` | Jurisdiction | | A geographically scoped unit of governance or electoral administration, with its identity and relationships documented for the relevant time. |
| `political-actor` | Political actor | | A person or group with an identified electoral, governing, organizational, or policy role. |
| `person` | Person | | An individual identified as a political actor. |
| `political-party` | Political party | | A named political organization documented as a party within at least one jurisdiction. |
| `coalition` | Coalition | Alliance | A named or otherwise identifiable grouping of political actors cooperating for a specified electoral or governing purpose and period. |
| `military-authority` | Military authority | | A military institution or body documented as exercising or claiming governmental authority. |
| `ballot-line` | Ballot line | | The candidate or list designation under which votes are recorded in a specific jurisdiction and contest stage. Preserve the source label. |
| `affiliation` | Affiliation | | A documented association between an actor and a party or group for a specific role or period. Ballot sponsorship and formal membership have different relationship types. |
| `political-event` | Political event | | A dated or date-bounded occurrence relevant to political selection or governing authority. |
| `election` | Election | | An electoral event or cycle containing one or more contests. |
| `elector-selection` | Elector selection | | A vote or appointment that selects a presidential elector in a specified jurisdiction. |
| `contingent-election` | Contingent election | | The selection of a U.S. president by the House or vice president by the Senate when the Electoral College produces no required majority. |
| `transition-event` | Transition event | | A political event that transfers or asserts governing authority or changes who holds an office. |
| `contest` | Contest | Race | An electoral competition to select an officeholder, joint ticket, or representatives for a defined body. |
| `contest-stage` | Contest stage | | A distinct phase of a contest that selects or counts support under a particular process. |
| `election-round` | Election round | Round of voting | A contest stage in which a defined electorate votes, including runoff rounds. |
| `contest-entry` | Contest entry | | The candidate, joint ticket, party list, or other eligible option reported in a contest. |
| `reporting-unit` | Reporting unit | | The jurisdiction or other geographic scope for which a result is reported. |
| `reporting-series` | Reporting series | | A defined stream of counts or measures for a contest stage and reporting unit with a consistent counting basis. |
| `result-report` | Result report | | An edition of published counts or shares for a contest stage, reporting unit, and reporting series. |
| `result-row` | Result row | | A line in a result report for an identified entry, party-line detail, or a residual category. |
| `residual-result-row` | Residual result row | | A result row for a source-defined category such as miscellaneous write-ins or invalid ballots that does not identify an eligible entry. |
| `result-measure` | Result measure | | A typed quantity assigned to a result row, expressed in a stated unit and counting basis. |
| `popular-vote-count` | Popular-vote count | | Number of votes attributed to a result row in a vote by the public electorate. |
| `electoral-vote-count` | Electoral-vote count | | Number of votes attributed to a result row in a vote by designated electors. |
| `vote-share` | Vote share | | The portion of a defined vote total attributed to a result row. Store its denominator when known. |
| `seat-count` | Seat count | | The number of representative seats awarded or attributed to an entry under the stated counting basis. |
| `contest-outcome` | Contest outcome | | The formally established selection or disposition for an entry and the office or representative body at stake. |
| `office` | Office | | An institutionally defined position with a function and jurisdiction. |
| `political-tenure` | Political tenure | | A dated interval of exercising or claiming authority in a government or office. |
| `governing-period` | Governing period | | An interval of executive or equivalent governing authority or control within a defined jurisdiction and scope. |
| `officeholding` | Officeholding | Tenure in office | The period during which a political actor holds, acts in, or claims a specific office, with the status stated. |
| `governing-role` | Governing role | | The documented capacity in which an actor participates in, leads, or supports a government during a stated period. |
| `effective-control` | Effective control | De facto control | The documented exercise of authority over a stated jurisdiction, area, or institution in practice. |
| `legal-authority` | Legal authority | De jure authority | Authority grounded in an identified legal instrument or institutional determination, with its jurisdiction and viewpoint stated when contested. |
| `policy-topic` | Policy topic | Policy issue | A subject used to classify political positions and actions. |
| `economic-policy` | Economic policy | | Policy topics primarily concerning economic activity, work, public finance, and distribution of resources. |
| `labor-policy` | Labor policy | Employment policy | Economic policies covering employment, wages, and workplace conditions. |
| `minimum-wage` | Minimum wage | | The legally or institutionally established wage floor in a stated jurisdiction and covered scope. |
| `social-policy` | Social policy | | Policy topics primarily concerning social protection, public services, and social rights. |
| `policy-observation` | Policy observation | | A dated claim, commitment, or action by an actor on a particular issue, tied to an identifiable source. |
| `platform-position` | Platform position | Manifesto pledge | A policy observation taken from an actor's published platform or election program. |
| `legislative-vote` | Legislative vote | Recorded vote | A policy observation tied to how an actor voted on a particular legislative measure. |
| `enacted-policy` | Enacted policy | | A policy observation tied to a measure formally brought into force or adopted by the competent authority, with its legal status and effective date recorded when known. |
| `policy-coding` | Policy coding | | An interpretation of a policy observation using stated categories and a versioned method. |
| `source` | Source | | An identifiable publication or dataset from which evidence is collected. |
| `source-version` | Source version | Source edition | A specific captured edition of a source. |
| `field-evidence` | Field evidence | | A link from an asserted value to a source version and a locator precise enough to verify that value. |
| `provenance` | Provenance | Data lineage | The sources, activities, and people or organizations involved in producing, reviewing, or revising a value. |
| `coverage-gap` | Coverage gap | | Missing data for a documented target jurisdiction, period, office, or type of record. |

Add one row per concept. When you retire a concept, mark it as retired in its scope note and give the replacement concept ID if there is one. See the [W3C SKOS Primer on labels](https://www.w3.org/TR/skos-primer/#seclabel) and [scope notes](https://www.w3.org/TR/skos-primer/#secdocumentation).
