PRAGMA foreign_keys = ON;

CREATE TABLE territory (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    kind TEXT NOT NULL CHECK (kind IN ('modern-country-or-area', 'historical-polity')),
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

CREATE TABLE authority_policy_link (
    tenure_id TEXT NOT NULL REFERENCES authority_tenure(id),
    observation_id TEXT NOT NULL REFERENCES policy_observation(id),
    relationship TEXT NOT NULL,
    source_id TEXT NOT NULL REFERENCES source(id),
    locator TEXT NOT NULL,
    PRIMARY KEY (tenure_id, observation_id, relationship)
) STRICT;

CREATE TABLE coverage_review (
    territory_id TEXT PRIMARY KEY REFERENCES territory(id),
    status TEXT NOT NULL CHECK (status IN ('research-started', 'partial', 'reviewed-through-source-limit')),
    research_note TEXT NOT NULL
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
)
SELECT t.id AS territory_id, t.name, t.kind, t.region, t.m49, t.iso_alpha3,
       coalesce(r.status, 'unreviewed') AS status,
       coalesce(a.tenure_count, 0) AS direct_tenure_count, a.earliest_start_year,
       a.latest_recorded_year, coalesce(a.has_ongoing_tenure, 0) AS has_ongoing_tenure,
       r.research_note
FROM territory t
LEFT JOIN coverage_review r ON r.territory_id = t.id
LEFT JOIN spans a ON a.territory_id = t.id;

CREATE VIEW authority_tenure_current_window AS
SELECT a.*
FROM authority_tenure a
WHERE end_max_year >= 1526 OR end_status = 'ongoing'
   OR (end_status = 'unknown' AND start_min_year >= 1526);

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
