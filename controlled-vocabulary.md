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
| `regime-transition` | Regime transition | | A documented change in the governing order that links successive constitutional or institutional regimes. A territorial extent requires separate evidence. |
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
| `constitutional-reform` | Constitutional reform | | A policy topic covering formal constitutional enactment, amendment, or replacement. Preserve the distinction between approval, assent, and commencement. |
| `administrative-reform` | Administrative reform | | A policy topic covering formal changes to administrative organization, jurisdictions, or responsibilities. Record the relevant legal instrument and the dates of adoption and implementation where supported. |
| `electoral-administration` | Electoral administration | | A policy topic covering rules and procedures for administering elections and referendums, including registration, campaign procedures, voting, and counting. Record the authority responsible and the stage of the measure. |
| `diplomatic-recognition` | Diplomatic recognition | | A policy topic covering an authority's formal recognition of another polity, government, or claim of sovereignty. Identify the recognizing authority, what it recognized, and the instrument and date when evidenced. |
| `peace-agreement` | Peace agreement | Peace accord | A policy topic covering an agreement to end or resolve an armed conflict. Record each actor’s role and the dates of signature, entry into force, and implementation when evidenced. |
| `economic-policy` | Economic policy | | Policy topics primarily concerning economic activity, work, public finance, and distribution of resources. |
| `public-ownership` | Public ownership | State ownership | An economic policy topic concerning assets, equity, or enterprises owned or acquired by a public authority. Preserve the share and controlling powers where supported. |
| `privatization` | Privatization | | An economic policy topic concerning transfer of public assets or rights to private actors. Record authorizations and actual transfers as distinct observations. |
| `market-regulation` | Market regulation | | An economic policy topic concerning rules governing market transactions, competition, pricing, or contractual discretion. |
| `labor-policy` | Labor policy | Employment policy | Economic policies covering employment, wages, and workplace conditions. |
| `minimum-wage` | Minimum wage | | The legally or institutionally established wage floor in a stated jurisdiction and covered scope. |
| `social-policy` | Social policy | | Policy topics primarily concerning social protection, public services, and social rights. |
| `pension-policy` | Pension policy | | A social policy topic concerning retirement provision, the way it is financed, and the benefits or population it covers. |
| `abolition-of-slavery` | Abolition of slavery | | A policy topic covering measures that end the legal institution of slavery within a defined jurisdiction. Record the legal action, scope, and implementation separately when evidence permits. |
| `abolition-of-serfdom` | Abolition of serfdom | Serf emancipation | A policy topic covering the legal termination of serf dependence. Record personal status, land allotment, and redemption provisions where the sources distinguish them. |
| `policy-observation` | Policy observation | | A dated claim, commitment, or action by an actor on a particular issue, tied to an identifiable source. |
| `platform-position` | Platform position | Manifesto pledge | A policy observation taken from an actor's published platform or election program. |
| `policy-proposal` | Policy proposal | Proposed measure | A dated proposal to introduce, change, or repeal a policy. Record who proposed it, the venue, and the source. Record any later adoption or implementation as separate observations. |
| `legislative-vote` | Legislative vote | Recorded vote | A policy observation tied to how an actor voted on a particular legislative measure. |
| `enacted-policy` | Enacted policy | | A policy observation tied to a measure formally brought into force or adopted by the competent authority, with its legal status and effective date recorded when known. |
| `policy-implementation` | Policy implementation | | A policy observation tied to a documented action that puts a measure or programme into practice. Record the activity, place, date, responsible authority and source. |
| `treaty-signing` | Treaty signing | | A policy observation tied to a dated act of signing a treaty or accepting signatures in an official capacity. Record the actor, version, and occasion, and distinguish the act from ratification and entry into force. |
| `policy-coding` | Policy coding | | An interpretation of a policy observation using stated categories and a versioned method. |
| `government-alignment` | Government alignment | Governing-party alignment | A dated classification of the head of government’s documented party on a sourced left–right scale, with a stated codebook and category thresholds. Coalition composition, enacted policy, and public opinion have separate evidence. |
| `political-compass-dimension` | Political compass dimension | | A defined axis for a dated position or institutional characteristic, with evidence, an anchor scale, and a stated unit and method. |
| `economic-left-right` | Economic left–right | State–market dimension | A political compass dimension describing the direction of public economic provision and protection or reliance on private allocation where scope and evidence permit. |
| `liberty-authority` | Liberty–authority | Institutional liberty dimension | A political compass dimension describing liberty, legal equality, and checks on executive authority for a documented jurisdiction and time. |
| `political-compass-coordinate` | Political compass coordinate | Compass score | A signed value on a political compass dimension for a defined unit and observation date, with an explicit method and source scope. |
| `political-compass-estimate` | Political compass estimate | Modeled compass coordinate | A political compass coordinate inferred using documented proxy measures, other dated observations, or a reference prior. Record the estimation method, input scope, and evidence strength. |
| `compass-reference-prior` | Compass reference prior | | A political compass estimate using a documented reference population or an explicitly uninformed starting value. Its scope is the reference population and year. |
| `reviewed-compass-extrapolation` | Reviewed compass extrapolation | Reviewed carry | A political compass estimate using an earlier observation and cited evidence of continuity in the same governing scope and dimension. Preserve the observation year, target interval, and evidence strength. |
| `government-network` | Government network | Political geography graph | A dated graph whose nodes represent mapped governments, separately recorded administrations, or explicitly marked geographic references and whose edges represent a stated relationship. |
| `government-network-node` | Government network node | Government node | A dated vertex with a geographic scope, seat or labeled locator, and an optional feature vector. |
| `government-feature-vector` | Government feature vector | Political feature vector | An ordered set of numerical or missing features for a defined government or observation unit, with scales, scope, dates, and provenance. |
| `territory-feature-review` | Territory feature review | | A dated decision on the evidence for a political feature of a specified jurisdiction. It records a selected observation, reviewed estimate, or unresolved gap with the source, locator, and rationale. |
| `land-neighbor-link` | Land-neighbor link | Land adjacency | An undirected edge for two areas sharing a positive-length land boundary in a declared geographic source. |
| `source` | Source | | An identifiable publication or dataset from which evidence is collected. |
| `source-version` | Source version | Source edition | A specific captured edition of a source. |
| `field-evidence` | Field evidence | | A link from an asserted value to a source version and a locator precise enough to verify that value. |
| `provenance` | Provenance | Data lineage | The sources, activities, and people or organizations involved in producing, reviewing, or revising a value. |
| `coverage-gap` | Coverage gap | | Missing data for a documented target jurisdiction, period, office, or type of record. |
| `authority-holder` | Authority holder | Ruler, governing authority | The governing role of a person or group with documented officeholding, exercised authority, or a claim over a defined scope and time. |
| `individual-authority-holder` | Individual authority holder | | An authority holder whose role is held by an identifiable person. |
| `collective-authority` | Collective authority | | An authority holder constituted by an identifiable group, such as a council, assembly, or military command. |
| `monarch` | Monarch | | An individual authority holder in a sovereign royal office established by the relevant political tradition. Record the source title and route to office separately. |
| `king` | King | | A monarch with the title king or its documented translation. |
| `sultan` | Sultan | Sulṭān | A monarch styled sultan in the source. Record the jurisdiction and any protectorate, regency, or subordinate relationship affecting the office. |
| `emir` | Emir | Amir, amīr | A monarch styled emir or amir in the source. Apply the term to governing authority over an emirate or equivalent jurisdiction. Record the powers and any subordinate relationships separately. |
| `queen-regnant` | Queen regnant | | A monarch who holds royal office in her own right and is styled queen. |
| `emperor` | Emperor | | A monarch with the title emperor or its documented translation. Preserve the original title where possible. |
| `pharaoh` | Pharaoh | | A monarch holding ancient Egyptian kingship. |
| `governing-imam` | Governing imam | Imam with governing authority | An individual whose title or claim as imam carried documented political authority over a place or community. Record the legal or customary basis, scope and whether the authority was exercised or claimed. |
| `president` | President | | An individual authority holder with a presidential office. The role can begin by election, appointment, or succession. |
| `elected-president` | Elected president | | A president whose accession to the recorded tenure was through a documented electoral process, including an electoral body where applicable. |
| `vice-president` | Vice president | | An individual holding a vice-presidential office or its documented equivalent. Record the full title, rank, responsibilities, and territorial scope, including any documented power-sharing allocation. |
| `head-of-state` | Head of state | | An individual holding a constitutional or customary role as head of state. Use the specific office label, and record the extent of the holder’s functions and whether the office is shared where evidenced. |
| `supreme-leader` | Supreme leader | | An individual in an institutional leadership office styled Supreme Leader or its documented equivalent. Record the office’s constitutional powers, method of selection and relationship to other governing offices. |
| `head-of-government` | Head of government | | An individual authority holder who leads a government in an institutional role such as chancellor or prime minister. Record the source title and territorial scope. |
| `military-council-chair` | Military council chair | | An individual authority holder who chairs or leads a military governing council. The council may also have its own collective authority record. |
| `state-counsellor` | State counsellor | State counselor | A political office styled State Counsellor that carries a documented governing role. Record the scope, as the actual authority depends on the institutional arrangement. |
| `party-leadership-role` | Party leadership role | | A party office with independently documented governing authority in the specific tenure and scope. |
| `colonial-governor` | Colonial governor | | An individual authority holder who governs a documented colonial jurisdiction. Preserve the institutional title, geographic remit, and governing power evidenced for the specific period. |
| `dominion-governor` | Dominion governor | | A Crown-appointed governor of a dominion. Record the titled office and the dates of any continuation from a colonial governorship or transition to a governor-generalship. |
| `governor-general` | Governor-general | | An individual who holds the documented office of governor-general or temporarily exercises that office’s functions. Preserve the relationship to the sovereign and elected executive where sourced. |
| `provincial-governor` | Provincial governor | | An individual who holds the documented executive office of a province or equivalent subnational jurisdiction. Record the province’s geographic and legal scope as it existed during the tenure. |
| `municipal-mayor` | Municipal mayor | Mayor | An individual who holds the executive office of a municipality or equivalent city jurisdiction. Record the office title, governing remit and dates supported by the sources. |
| `territorial-administrator` | Territorial administrator | Administering commissioner | An individual charged with governing a territory under an administrative arrangement such as a military occupation, mandate, or trusteeship. Record the exact title and the authority responsible for the appointment where evidenced. |
| `council-chair` | Council chair | | An individual authority holder who leads a documented governing council or analogous executive body. |
| `council-member` | Council member | Member of a governing council | An individual authority holder who participates in a documented governing council through an identified membership or deputy role. Record the council’s authority and the individual’s dates and capacity separately. |
| `chief` | Chief | | An individual whose documented governing title is chief or an equivalent title within the source’s political tradition. |
| `paramount-chief` | Paramount chief | | A chief whose documented jurisdiction encompasses multiple chiefdoms or subordinate authorities within a specified governing tradition. Preserve the original title and the scope described by the source. |
| `community-leader` | Community leader | | An individual whose authority in a documented community or coalition is established by the evidence for a specific place, function, and interval. |
| `quilombo-leader` | Quilombo leader | | An individual documented as exercising authority within a quilombo, an Afro-Brazilian community historically associated with resistance to slavery. Record the specific community and scope. |
| `regent` | Regent | | An individual exercising governing duties on behalf of a sovereign or while the sovereign cannot exercise those duties. A collective regency is recorded as a collective authority. |
| `viceroy` | Viceroy | | An individual holding an office that exercises delegated royal authority. Record the source title and the holder’s powers, including any separate status as a co-ruler. |
| `ruler-of-mueang` | Ruler of a mueang | Chao mueang | An individual with documented authority over a Southeast Asian town and its dependent territory or regional polity described as a mueang. Record the local title, remit and relationships with any surrounding or superior government. |
| `shogun` | Shogun | | An individual holding the historically documented Japanese shogunal office. Preserve its relationship to imperial authority by period. |
| `lord-protector` | Lord Protector | | An individual holding the office of Lord Protector, with the specific constitutional or historical scope recorded. |
| `historical-polity` | Historical polity | | A historically documented political community or governing entity with a time-specific geographic scope, such as a kingdom, empire, or city-state. |
| `subnational-jurisdiction` | Subnational jurisdiction | | A documented administrative or territorial division within a polity, such as a province. Record the parent jurisdiction and any changes in boundaries or legal status. |
| `authority-tenure` | Authority tenure | | A political tenure linking an authority holder, governing role, territorial scope, and interval where the evidence supports them. |
| `authority-attestation` | Authority attestation | Dated evidence of officeholding | A dated record showing an actor held, exercised, or claimed a defined role at that point in time. Keep the attestation date separate from the beginning and end of the tenure. |
| `accession` | Accession | Taking office | The process or event by which an authority holder enters a particular governing role. |
| `constitutional-succession` | Constitutional succession | | Accession under a provision authorizing a designated officer to assume a governing role after a vacancy or disruption. Record the succession provision, the triggering event, and the capacity in which the successor served where evidenced. |
| `parliamentary-election` | Parliamentary election of an officeholder | | Accession through selection of an officeholder by a legislature. Keep the legislature's own election and the officeholder's inauguration as separate events. |
| `legislative-endorsement-election` | Election through legislative candidate endorsements | | Accession when a candidate for another office is declared elected because enough successful legislative candidates formally endorsed them before the vote. Record the eligible seats, endorsement threshold, declaration and any fallback vote by the legislature. |
| `direct-election` | Direct election of an officeholder | Direct popular election | Accession through votes cast by the electorate for candidates for the office. Preserve the franchise, rules of candidate eligibility, election date and any subsequent endorsement or inauguration when evidenced. |
| `electoral-college-election` | Election by an electoral college | Electoral college vote | Accession through votes cast by a body of designated electors convened to select the officeholder. Record how the electors qualified and the decision date when sourced. |
| `party-list-election` | Election of an officeholder through a party list | Accession through a winning electoral list | Accession under a rule that awards an office to the specified candidate on the winning party or coalition list. Record the list, the rule attaching the office to the result, and the dates of certification and assumption of office where supported. |
| `election-by-council` | Election by a governing council | Council election | Accession through a documented election conducted by a governing council for a specified office. Keep the council’s membership and the officeholder’s term dates when evidenced. |
| `constructive-vote-of-no-confidence` | Constructive vote of no confidence | | Accession through a legislative vote that replaces the incumbent with a specified successor in the same procedure. |
| `military-coup` | Military coup | Military takeover | Accession through the armed forces' seizure of governing authority outside the established transfer procedure. Record the asserted legal basis separately when a source documents one. |
| `delegation-of-duties` | Delegation of duties | | Assumption of specified authority through a documented assignment of office functions. The person holding the title may retain it during the delegation. |
| `dynastic-succession` | Dynastic succession | Hereditary accession | Accession under a documented rule or practice assigning a governing office within a dynasty. Record the family relationship and evidence of disputed claims or delayed recognition. |
| `rotation-in-office` | Rotation in office | Rotating chairmanship | Accession to an office that passes among members of a governing body under a documented rotation rule. Record the individual term and the functions exercised during it. |
| `claim-to-authority` | Claim to authority | | A documented assertion of entitlement or power over a stated jurisdiction, office, area, or institution. |
| `joint-rule` | Joint rule | Co-rule | A governing arrangement in which multiple authorities share a stated role or scope during an overlapping interval. |
| `territorial-extent` | Territorial extent | | A geographic description of the territory where an authority held, exercised, or claimed power during a stated period. |
| `territorial-extent-snapshot` | Territorial extent snapshot | | A geographic depiction of a territorial extent for one sourced date or year. Record the type of extent, precision, and source. |
| `territorial-accession` | Territorial accession | | A documented change in which a political territory joins the legal or administrative scope of another polity. |
| `coverage-review` | Coverage review | | A recorded assessment of sources searched, intervals evidenced, unresolved gaps, and the research limit reached for a territory or collection scope. |

Add one row per concept. When you retire a concept, mark it as retired in its scope note and give the replacement concept ID if there is one. See the [W3C SKOS Primer on labels](https://www.w3.org/TR/skos-primer/#seclabel) and [scope notes](https://www.w3.org/TR/skos-primer/#secdocumentation).
