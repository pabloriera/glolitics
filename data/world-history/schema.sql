PRAGMA foreign_keys = ON;

CREATE TABLE source (
    id TEXT PRIMARY KEY,
    url TEXT NOT NULL UNIQUE CHECK (url LIKE 'https://%'),
    publisher TEXT NOT NULL,
    title TEXT NOT NULL,
    retrieved_at TEXT NOT NULL,
    sha256 TEXT NOT NULL CHECK (length(sha256) = 64)
) STRICT;

CREATE TABLE election (
    cycle_year INTEGER PRIMARY KEY,
    president TEXT NOT NULL,
    vice_president TEXT NOT NULL,
    selection_method TEXT NOT NULL,
    vice_president_method TEXT NOT NULL,
    popular_poll_date TEXT,
    source_id TEXT NOT NULL REFERENCES source(id),
    locator TEXT NOT NULL,
    poll_source_id TEXT REFERENCES source(id),
    poll_locator TEXT,
    CHECK (popular_poll_date IS NULL OR (poll_source_id IS NOT NULL AND poll_locator IS NOT NULL))
) STRICT;

CREATE TABLE election_summary (
    cycle_year INTEGER NOT NULL REFERENCES election(cycle_year),
    source_field TEXT NOT NULL,
    source_value TEXT NOT NULL,
    party_label TEXT,
    source_id TEXT NOT NULL REFERENCES source(id),
    locator TEXT NOT NULL,
    PRIMARY KEY (cycle_year, source_field)
) STRICT;

CREATE TABLE result_report (
    id TEXT PRIMARY KEY,
    cycle_year INTEGER NOT NULL REFERENCES election(cycle_year),
    series TEXT NOT NULL CHECK (series IN ('electoral-vote', 'popular-vote', 'contingent-vote', 'ballot-line-vote')),
    reporting_unit TEXT NOT NULL,
    scope TEXT NOT NULL CHECK (scope IN ('national', 'state')),
    status TEXT NOT NULL CHECK (status IN ('official', 'official-excerpt', 'historical-compiled')),
    total INTEGER CHECK (total >= 0),
    total_label TEXT,
    source_id TEXT NOT NULL REFERENCES source(id),
    locator TEXT NOT NULL,
    CHECK (total IS NULL OR total_label IS NOT NULL)
) STRICT;

CREATE INDEX result_report_lookup ON result_report(cycle_year, series, scope);

CREATE TABLE result_row (
    report_id TEXT NOT NULL REFERENCES result_report(id),
    row_number INTEGER NOT NULL CHECK (row_number > 0),
    office TEXT NOT NULL CHECK (office IN ('president', 'vice-president', 'undifferentiated')),
    row_kind TEXT NOT NULL CHECK (row_kind IN ('entry', 'residual', 'subtotal', 'ballot-line')),
    source_label TEXT NOT NULL,
    party_label TEXT,
    running_mate TEXT,
    votes INTEGER CHECK (votes >= 0),
    share_percent TEXT,
    votes_raw TEXT,
    share_raw TEXT,
    locator TEXT NOT NULL,
    PRIMARY KEY (report_id, row_number)
) STRICT;

CREATE TABLE political_actor (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    kind TEXT NOT NULL,
    source_id TEXT NOT NULL REFERENCES source(id),
    locator TEXT NOT NULL
) STRICT;

CREATE TABLE officeholding (
    presidency_number INTEGER PRIMARY KEY,
    actor_id TEXT NOT NULL REFERENCES political_actor(id),
    start_date TEXT NOT NULL,
    end_date TEXT,
    end_status TEXT NOT NULL CHECK (end_status IN ('recorded', 'ongoing')),
    career_party_label TEXT,
    source_id TEXT NOT NULL REFERENCES source(id),
    locator TEXT NOT NULL,
    CHECK ((end_status = 'ongoing' AND end_date IS NULL)
        OR (end_status = 'recorded' AND end_date > start_date))
) STRICT;

CREATE TABLE office_chronology (
    id INTEGER PRIMARY KEY,
    presidency_number INTEGER NOT NULL REFERENCES officeholding(presidency_number),
    president TEXT NOT NULL,
    vice_president TEXT NOT NULL,
    service_as_reported TEXT NOT NULL,
    congresses TEXT NOT NULL,
    source_id TEXT NOT NULL REFERENCES source(id),
    locator TEXT NOT NULL
) STRICT;

CREATE TABLE elector_selection (
    id TEXT PRIMARY KEY,
    cycle_year INTEGER NOT NULL REFERENCES election(cycle_year),
    title TEXT NOT NULL,
    date_as_reported TEXT NOT NULL,
    state TEXT NOT NULL,
    election_type TEXT,
    iteration TEXT,
    source_id TEXT NOT NULL REFERENCES source(id),
    locator TEXT NOT NULL
) STRICT;

CREATE INDEX elector_selection_lookup ON elector_selection(cycle_year, state);

CREATE TABLE elector_candidate (
    selection_id TEXT NOT NULL REFERENCES elector_selection(id),
    column_number INTEGER NOT NULL CHECK (column_number > 0),
    elector_name TEXT NOT NULL,
    party_label TEXT,
    declared_for TEXT,
    profile_path TEXT,
    PRIMARY KEY (selection_id, column_number)
) STRICT;

CREATE TABLE elector_vote_return (
    selection_id TEXT NOT NULL,
    report_row INTEGER NOT NULL CHECK (report_row > 0),
    column_number INTEGER NOT NULL CHECK (column_number > 0),
    reporting_unit TEXT,
    subunit_depth INTEGER CHECK (subunit_depth >= 0),
    votes INTEGER CHECK (votes >= 0),
    votes_raw TEXT NOT NULL,
    PRIMARY KEY (selection_id, report_row, column_number),
    FOREIGN KEY (selection_id, column_number)
        REFERENCES elector_candidate(selection_id, column_number)
) STRICT;

CREATE TABLE founding_event (
    id TEXT PRIMARY KEY,
    event_date TEXT NOT NULL,
    label TEXT NOT NULL,
    summary TEXT NOT NULL,
    source_id TEXT NOT NULL REFERENCES source(id),
    locator TEXT NOT NULL
) STRICT;

CREATE TABLE presidential_succession (
    outgoing_presidency INTEGER PRIMARY KEY REFERENCES officeholding(presidency_number),
    incoming_presidency INTEGER NOT NULL UNIQUE REFERENCES officeholding(presidency_number),
    basis TEXT NOT NULL CHECK (basis IN ('death in office', 'resignation')),
    source_id TEXT NOT NULL REFERENCES source(id),
    locator TEXT NOT NULL,
    CHECK (incoming_presidency = outgoing_presidency + 1)
) STRICT;

CREATE TABLE policy_source_catalog (
    id INTEGER PRIMARY KEY,
    cycle_year INTEGER NOT NULL REFERENCES election(cycle_year),
    party_label TEXT NOT NULL,
    nominee_label TEXT NOT NULL,
    document_url TEXT NOT NULL CHECK (document_url LIKE 'https://%'),
    source_id TEXT NOT NULL REFERENCES source(id),
    locator TEXT NOT NULL
) STRICT;

CREATE TABLE policy_observation (
    id TEXT PRIMARY KEY,
    actor_label TEXT NOT NULL,
    topic TEXT NOT NULL,
    kind TEXT NOT NULL,
    statement_date TEXT NOT NULL,
    summary TEXT NOT NULL,
    target_year INTEGER,
    source_id TEXT NOT NULL REFERENCES source(id),
    locator TEXT NOT NULL
) STRICT;

CREATE VIEW result_with_source AS
SELECT p.cycle_year, p.series, p.scope, p.reporting_unit, p.status, p.total AS published_total,
       r.office, r.row_kind, r.source_label, r.party_label, r.running_mate, r.votes,
       r.share_percent, r.votes_raw, r.share_raw, s.url AS source_url,
       p.locator AS report_locator, r.locator AS row_locator, p.id AS report_id, s.id AS source_id
FROM result_report p
JOIN result_row r ON r.report_id = p.id
JOIN source s ON s.id = p.source_id;

CREATE VIEW presidency_with_source AS
SELECT o.presidency_number, a.name AS president, o.start_date, o.end_date, o.end_status,
       o.career_party_label, s.url AS source_url, o.locator
FROM officeholding o
JOIN political_actor a ON a.id = o.actor_id
JOIN source s ON s.id = o.source_id;

CREATE VIEW early_return_with_source AS
SELECT e.cycle_year, e.state, e.date_as_reported, e.title, r.reporting_unit, r.subunit_depth,
       c.elector_name, c.party_label, c.declared_for, r.votes, r.votes_raw, s.url AS source_url,
       printf('Returns table, row %d, elector column %d', r.report_row, r.column_number) AS locator
FROM elector_vote_return r
JOIN elector_selection e ON e.id = r.selection_id
JOIN elector_candidate c ON c.selection_id = r.selection_id AND c.column_number = r.column_number
JOIN source s ON s.id = e.source_id;

CREATE VIEW popular_report_coverage AS
SELECT cycle_year, scope, reporting_unit, status, report_id, published_total,
       count(votes) AS rows_with_votes, sum(votes) AS listed_votes,
       published_total - sum(votes) AS published_minus_listed, source_url, report_locator
FROM result_with_source
WHERE series = 'popular-vote' AND row_kind <> 'ballot-line'
GROUP BY report_id;

CREATE TABLE territory (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    kind TEXT NOT NULL CHECK (kind IN ('modern-country-or-area', 'historical-polity', 'subnational-jurisdiction')),
    region TEXT,
    m49 TEXT UNIQUE CHECK (m49 IS NULL OR m49 GLOB '[0-9][0-9][0-9]'),
    iso_alpha3 TEXT UNIQUE CHECK (iso_alpha3 IS NULL OR iso_alpha3 GLOB '[A-Z][A-Z][A-Z]'),
    source_id TEXT NOT NULL REFERENCES source(id),
    locator TEXT NOT NULL,
    CHECK (m49 IS NULL OR kind = 'modern-country-or-area')
) STRICT;

CREATE TABLE territory_priority (
    territory_id TEXT PRIMARY KEY REFERENCES territory(id),
    surface_area_km2 REAL CHECK (surface_area_km2 > 0),
    area_source_id TEXT NOT NULL REFERENCES source(id),
    area_locator TEXT NOT NULL,
    country_source_id TEXT REFERENCES source(id),
    country_locator TEXT,
    CHECK ((country_source_id IS NULL) = (country_locator IS NULL))
) STRICT;

CREATE TABLE territory_relation (
    id TEXT PRIMARY KEY,
    territory_id TEXT NOT NULL REFERENCES territory(id),
    related_id TEXT NOT NULL REFERENCES territory(id),
    relation_type TEXT NOT NULL CHECK (relation_type IN (
        'modern-geographic-reference', 'union-successor', 'territorial-accession', 'regime-transition'
    )),
    event_year INTEGER CHECK (event_year <> 0),
    description TEXT NOT NULL,
    source_id TEXT NOT NULL REFERENCES source(id),
    locator TEXT NOT NULL,
    CHECK (territory_id <> related_id)
) STRICT;

CREATE TABLE authority_tenure (
    id TEXT PRIMARY KEY,
    territory_id TEXT NOT NULL REFERENCES territory(id),
    actor_id TEXT NOT NULL REFERENCES political_actor(id),
    role_type TEXT NOT NULL,
    role_label TEXT NOT NULL,
    authority_basis TEXT NOT NULL CHECK (authority_basis IN ('documented-officeholding', 'effective-control', 'claim-to-authority')),
    capacity TEXT NOT NULL CHECK (capacity IN ('substantive', 'joint', 'acting', 'claimant', 'regency')),
    accession TEXT NOT NULL,
    start_min_year INTEGER CHECK (start_min_year <> 0),
    start_max_year INTEGER CHECK (start_max_year <> 0),
    start_display TEXT,
    start_certainty TEXT NOT NULL CHECK (start_certainty IN ('recorded', 'approximate', 'alternative-years', 'unknown')),
    end_min_year INTEGER CHECK (end_min_year <> 0),
    end_max_year INTEGER CHECK (end_max_year <> 0),
    end_display TEXT,
    end_status TEXT NOT NULL CHECK (end_status IN ('recorded', 'approximate', 'alternative-years', 'ongoing', 'unknown')),
    notes TEXT,
    CHECK (start_min_year <= start_max_year),
    CHECK (end_min_year <= end_max_year),
    CHECK (start_max_year <= end_max_year),
    CHECK ((start_certainty = 'unknown' AND start_min_year IS NULL AND start_max_year IS NULL)
        OR (start_certainty <> 'unknown' AND start_min_year IS NOT NULL AND start_max_year IS NOT NULL AND start_display IS NOT NULL)),
    CHECK ((end_status IN ('unknown', 'ongoing') AND end_min_year IS NULL AND end_max_year IS NULL)
        OR (end_status NOT IN ('unknown', 'ongoing') AND end_min_year IS NOT NULL AND end_max_year IS NOT NULL AND end_display IS NOT NULL))
) STRICT;

CREATE INDEX authority_territory_time ON authority_tenure(territory_id, start_min_year, end_max_year);

CREATE TABLE authority_evidence (
    tenure_id TEXT NOT NULL REFERENCES authority_tenure(id),
    field TEXT NOT NULL CHECK (field IN ('role-and-scope', 'start', 'end', 'accession', 'capacity', 'notes')),
    source_id TEXT NOT NULL REFERENCES source(id),
    locator TEXT NOT NULL,
    PRIMARY KEY (tenure_id, field, source_id, locator)
) STRICT;

CREATE TABLE authority_attestation (
    tenure_id TEXT NOT NULL REFERENCES authority_tenure(id),
    attested_year INTEGER NOT NULL CHECK (attested_year <> 0),
    date_display TEXT NOT NULL,
    source_id TEXT NOT NULL REFERENCES source(id),
    locator TEXT NOT NULL,
    PRIMARY KEY (tenure_id, attested_year, source_id, locator)
) STRICT;

CREATE TABLE authority_policy_link (
    tenure_id TEXT NOT NULL REFERENCES authority_tenure(id),
    observation_id TEXT NOT NULL REFERENCES policy_observation(id),
    relationship TEXT NOT NULL,
    source_id TEXT NOT NULL REFERENCES source(id),
    locator TEXT NOT NULL,
    PRIMARY KEY (tenure_id, observation_id, relationship)
) STRICT;

CREATE TABLE compass_policy_evidence (
    tenure_id TEXT NOT NULL REFERENCES authority_tenure(id),
    observation_id TEXT NOT NULL REFERENCES policy_observation(id),
    domain TEXT NOT NULL CHECK (domain IN ('ownership', 'welfare-labor', 'market-regulation')),
    direction INTEGER NOT NULL CHECK (direction IN (-1, 1)),
    applies_from TEXT NOT NULL CHECK (date(applies_from) IS applies_from),
    applies_through TEXT NOT NULL CHECK (date(applies_through) IS applies_through AND applies_through >= applies_from),
    rationale TEXT NOT NULL,
    PRIMARY KEY (tenure_id, observation_id, domain)
) STRICT;

CREATE TABLE coverage_review (
    territory_id TEXT PRIMARY KEY REFERENCES territory(id),
    status TEXT NOT NULL CHECK (status IN ('research-started', 'partial', 'reviewed-through-source-limit')),
    research_note TEXT NOT NULL
) STRICT;

CREATE TABLE feature_review (
    id TEXT PRIMARY KEY,
    territory_id TEXT NOT NULL REFERENCES territory_priority(territory_id),
    scope_id TEXT NOT NULL REFERENCES territory(id),
    unit TEXT NOT NULL CHECK (length(trim(unit)) > 0),
    feature TEXT NOT NULL,
    from_year INTEGER NOT NULL CHECK (from_year >= 1800),
    through_year INTEGER NOT NULL CHECK (through_year >= from_year),
    method TEXT NOT NULL CHECK (method IN (
        'policy', 'gli', 'parlgov', 'vdem', 'lied', 'reviewed-carry', 'insufficient-evidence', 'withhold'
    )),
    anchor_year INTEGER,
    source_id TEXT NOT NULL REFERENCES source(id),
    locator TEXT NOT NULL CHECK (length(trim(locator)) > 0),
    rationale TEXT NOT NULL CHECK (length(trim(rationale)) > 0),
    CHECK ((method = 'reviewed-carry' AND anchor_year IS NOT NULL AND anchor_year >= 1800
        AND anchor_year < from_year AND through_year - anchor_year <= 4)
        OR (method <> 'reviewed-carry' AND anchor_year IS NULL))
) STRICT;

CREATE TABLE us_electoral_accession (
    presidency_number INTEGER PRIMARY KEY REFERENCES officeholding(presidency_number),
    cycle_year INTEGER NOT NULL UNIQUE REFERENCES election(cycle_year)
) STRICT;

CREATE VIEW authority_with_source AS
SELECT a.id AS tenure_id, a.territory_id, t.name AS territory, a.actor_id,
       p.name AS authority_holder, p.kind AS actor_kind, a.role_type, a.role_label,
       a.authority_basis, a.capacity, a.accession, a.start_min_year, a.start_max_year,
       a.start_display, a.start_certainty, a.end_min_year, a.end_max_year, a.end_display,
       a.end_status, a.notes, s.url AS source_url, e.locator
FROM authority_tenure a
JOIN territory t ON t.id = a.territory_id
JOIN political_actor p ON p.id = a.actor_id
JOIN authority_evidence e ON e.tenure_id = a.id AND e.field = 'role-and-scope'
JOIN source s ON s.id = e.source_id;

CREATE VIEW authority_policy_with_source AS
SELECT a.id AS tenure_id, a.territory_id, p.name AS authority_holder, a.role_label,
       o.id AS observation_id, o.topic, o.kind, o.statement_date, o.summary,
       l.relationship, s.url AS source_url, l.locator
FROM authority_policy_link l
JOIN authority_tenure a ON a.id = l.tenure_id
JOIN political_actor p ON p.id = a.actor_id
JOIN policy_observation o ON o.id = l.observation_id
JOIN source s ON s.id = l.source_id;

CREATE VIEW territory_coverage AS
WITH spans AS (
    SELECT territory_id, count(*) AS tenure_count, min(start_min_year) AS earliest_start_year,
           max(coalesce(end_max_year, start_max_year)) AS latest_recorded_year,
           max(end_status = 'ongoing') AS has_ongoing_tenure
    FROM authority_tenure
    WHERE authority_basis <> 'claim-to-authority'
    GROUP BY territory_id
), attestations AS (
    SELECT a.territory_id, max(e.attested_year) AS latest_year
    FROM authority_tenure a JOIN authority_attestation e ON e.tenure_id = a.id
    WHERE a.authority_basis <> 'claim-to-authority'
    GROUP BY a.territory_id
)
SELECT t.id AS territory_id, t.name, t.kind, t.region, t.m49, t.iso_alpha3,
       coalesce(r.status, 'unreviewed') AS status,
       coalesce(a.tenure_count, 0) AS direct_tenure_count, a.earliest_start_year,
       coalesce(max(a.latest_recorded_year, e.latest_year), a.latest_recorded_year, e.latest_year)
           AS latest_recorded_year,
       coalesce(a.has_ongoing_tenure, 0) AS has_ongoing_tenure,
       r.research_note
FROM territory t
LEFT JOIN coverage_review r ON r.territory_id = t.id
LEFT JOIN spans a ON a.territory_id = t.id
LEFT JOIN attestations e ON e.territory_id = t.id;

CREATE VIEW authority_tenure_current_window AS
SELECT a.*
FROM authority_tenure a
WHERE end_max_year >= 1526 OR end_status = 'ongoing'
   OR (end_status = 'unknown' AND start_min_year >= 1526)
   OR EXISTS (
       SELECT 1 FROM authority_attestation e WHERE e.tenure_id = a.id AND e.attested_year >= 1526
   );

CREATE VIEW territory_coverage_current_window AS
WITH direct_records AS (
    SELECT territory_id, count(*) AS tenure_count
    FROM authority_tenure_current_window
    WHERE authority_basis <> 'claim-to-authority'
    GROUP BY territory_id
)
SELECT c.*, 1526 AS window_start_year, coalesce(a.tenure_count, 0) AS direct_window_tenure_count
FROM territory_coverage c
LEFT JOIN direct_records a ON a.territory_id = c.territory_id;

CREATE VIEW territory_research_queue AS
SELECT row_number() OVER (
           ORDER BY p.country_source_id IS NULL, p.surface_area_km2 DESC NULLS LAST, c.m49
       ) AS research_priority,
       c.territory_id, c.name, c.m49, c.region, c.status,
       CASE WHEN p.country_source_id IS NULL THEN 'other-area' ELSE 'country' END AS priority_group,
       p.surface_area_km2, s.url AS area_source_url, p.area_locator,
       m.url AS country_source_url, p.country_locator
FROM territory_priority p
JOIN territory_coverage c ON c.territory_id = p.territory_id
JOIN source s ON s.id = p.area_source_id
LEFT JOIN source m ON m.id = p.country_source_id;
