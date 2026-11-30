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
