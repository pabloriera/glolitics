# Historical Governance Atlas

Install using the lockfile, generate the site, and run browser tests from this directory.

```sh
npm ci
npm run build
npx playwright install chromium
npm test
npm run preview
```

Set `CHROMIUM_PATH` to an installed Chromium binary to use it for the tests. Set `ATLAS_URL` to a deployed site URL, including the trailing slash for a directory, to test that deployment. For development, run `npm run data` once before `npm run dev`, and repeat the data command after source changes.

Publish `dist/` on static hosting. The site has separate entries for the atlas and `documentation.html`. The data build exports the project’s vocabulary and taxonomy as `data/vocabulary.json`, which the documentation page reads to display the glossary. All application data comes from same-origin static files. The chosen year, layer and linked territory are retained in the URL. [Source coverage, attribution and regeneration](reference/SOURCES.md)
