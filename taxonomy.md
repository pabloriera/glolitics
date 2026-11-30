# Taxonomy

Each indented entry is narrower than its immediate parent. Entries use stable IDs from the [controlled vocabulary](controlled-vocabulary.md).

- `work-item`
  - `feature`
  - `standalone-step`
- `jurisdiction`
- `political-actor`
  - `person`
  - `political-party`
  - `coalition`
  - `military-authority`
- `affiliation`
- `ballot-line`
- `political-event`
  - `election`
  - `transition-event`
- `contest`
- `contest-stage`
  - `election-round`
- `contest-entry`
- `reporting-unit`
- `reporting-series`
- `result-report`
- `result-row`
  - `residual-result-row`
- `result-measure`
  - `popular-vote-count`
  - `electoral-vote-count`
  - `vote-share`
  - `seat-count`
- `contest-outcome`
- `office`
- `political-tenure`
  - `governing-period`
  - `officeholding`
- `governing-role`
- `effective-control`
- `legal-authority`
- `policy-topic`
  - `economic-policy`
    - `labor-policy`
      - `minimum-wage`
  - `social-policy`
- `policy-observation`
  - `platform-position`
  - `legislative-vote`
  - `enacted-policy`
- `policy-coding`
- `source`
- `source-version`
- `field-evidence`
- `provenance`
- `coverage-gap`

Add a relationship when the child is a more specific concept within the parent's scope. Check that each entry resolves to an active concept and that following parent relationships cannot lead back to the same concept. See the [W3C SKOS Primer on broader and narrower relationships](https://www.w3.org/TR/skos-primer/#sechierarchy).
