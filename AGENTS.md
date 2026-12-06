# Project instructions

## Git workflow

1. Start every feature or standalone step on a new branch from the latest `main`. Use a branch name that describes the work.
2. Add the work to [todo.md](todo.md) at the start. Break it into checkboxes and check them off as you finish and verify each item. Keep unfinished items open and record any blockers beside them. Preserve completed items as the progress history.
3. Verify the changes and commit them together with the relevant `todo.md` updates. Use a commit message that describes the change.
4. Push the branch to `origin`, then merge it into `main` using the repository's merge process. Follow required reviews and checks. Verify that the change reached `main` on `origin`.

Push each verified progress checkpoint on its work branch, including the updated data tables and evidence. Merge verified batches as they become ready so the published data and progress notes stay current.

For the first commit in an empty repository, push the work branch first and initialize `main` from its verified commit.

## Controlled vocabulary and taxonomy

Maintain [controlled-vocabulary.md](controlled-vocabulary.md) as the source for approved terms and [taxonomy.md](taxonomy.md) as the source for their broader and narrower relationships. Use the preferred labels consistently in project documentation and use the stable concept IDs in the taxonomy.

Before adding or changing a term, read the [W3C SKOS Primer, section 2](https://www.w3.org/TR/skos-primer/#secsimple) for guidance on concepts, preferred and alternative labels, scope notes, and semantic relationships. Check whether the concept already exists. Give each concept a stable ID, one preferred label per language, and a short scope note. Record synonyms and spelling variants as alternative labels.

Review the taxonomy whenever a term is added, renamed, or retired. Put narrower concepts under their immediate broader concept, keep the hierarchy free of cycles, and resolve every taxonomy ID against the vocabulary. Keep the ID when changing a preferred label. If a term is retired, mark it as retired and record its replacement when one exists. Commit related vocabulary and taxonomy changes together.

## Worldwide history collection

Use the [worldwide coverage goal and research procedure](docs/world-history.md) for new data batches. Record the geographic and historical scope, governing roles, accession, date precision, and sources. Preserve concurrent authorities and contested claims. Update the coverage register and `todo.md` after validating each batch, including gaps and sources to check next.

Keep all published CSV tables and schema in [data/world-history](data/world-history/). Use the shared source register, actor table, and SQLite build for every country.

For the current pass, prioritize initial reviews across territories from 1526 onward. Keep original dates for tenures that cross 1526. Earlier records already published remain available as supplemental history.

Use the [surface-area research queue](docs/world-history.md#research-order) to select the largest country still awaiting an initial review. Research linked historical authorities alongside the country batch that identifies them. Use the same size order for in-window follow-up work.

For political compass and related feature reviews, use the same country queue for the separate 1800–present research window. Read the [territory feature review procedure](docs/territory-feature-review.md) and record applicable local and global sources, scope, dated selections, and gaps. Verify the selected values in both atlas views.

Maintain [README.md](README.md) with the current research scope and the published coverage summary. For each data batch, build the database with `python3 scripts/build_world_history.py`, run `python3 scripts/update_readme_coverage.py`, and commit the resulting README with the data. Use `python3 scripts/update_readme_coverage.py --check` to verify the summary before publishing.
