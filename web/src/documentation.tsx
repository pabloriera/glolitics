import { useEffect, useMemo, useState, type MouseEvent } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowLeft, Compass, Search } from 'lucide-react';
import '@fontsource-variable/inter';
import { dataUrl, readData } from './data';
import './documentation.css';

const repo = 'https://github.com/pabloriera/glolitics';
const file = (path: string) => `${repo}/blob/main/${path}`;
const tree = (path: string) => `${repo}/tree/main/${path}`;
const atlas = `${import.meta.env.BASE_URL}index.html`;
const returnToAtlas = `${atlas}${location.search}`;

const sections = [
  ['data-groups', 'The two groups of data'],
  ['vocabulary', 'Controlled vocabulary'],
  ['reading-the-map', 'Reading the map and network'],
  ['compass', 'Scores and uncertainty'],
  ['using-the-atlas', 'Using the atlas'],
  ['downloads', 'Downloads and reuse'],
];

type Term = { id: string; label: string; alternatives: string; definition: string; broader?: string };
type Citation = [label: string, href: string];

function References({ links }: { links: Citation[] }) {
  return <p className="references">{links.map(([label, href]) => <a key={href} href={href}>{label}</a>)}</p>;
}

function normalize(value: string) {
  return value.toLocaleLowerCase('en').normalize('NFD').replace(/\p{Diacritic}/gu, '');
}

function Glossary() {
  const [terms, setTerms] = useState<Term[] | null>(null);
  const [error, setError] = useState(false);
  const [query, setQuery] = useState('');
  useEffect(() => {
    const request = new AbortController();
    readData<Term[]>('vocabulary.json', request.signal).then(setTerms)
      .catch(() => { if (!request.signal.aborted) setError(true); });
    return () => request.abort();
  }, []);
  useEffect(() => {
    if (terms && location.hash.startsWith('#term-')) document.getElementById(location.hash.slice(1))?.scrollIntoView();
  }, [terms]);

  const lookup = useMemo(() => new Map(terms?.map((term) => [term.id, term.label])), [terms]);
  const groups = useMemo(() => {
    const result = new Map<string, Term[]>();
    const needle = normalize(query.trim());
    const visible = (terms ?? []).filter((term) => normalize(`${term.id} ${term.label} ${term.alternatives} ${term.definition}`).includes(needle));
    for (const term of visible.sort((a, b) => a.label.localeCompare(b.label, 'en'))) {
      const initial = term.label[0].toLocaleUpperCase('en');
      const group = result.get(initial) ?? [];
      if (!result.has(initial)) result.set(initial, group);
      group.push(term);
    }
    return result;
  }, [terms, query]);
  const matches = Array.from(groups.values()).reduce((count, group) => count + group.length, 0);

  function followBroader(event: MouseEvent<HTMLAnchorElement>, id: string) {
    if (!query) return;
    event.preventDefault();
    setQuery('');
    requestAnimationFrame(() => { location.hash = `term-${id}`; });
  }

  return <section id="vocabulary" aria-labelledby="vocabulary-title">
    <h2 id="vocabulary-title">Controlled vocabulary</h2>
    <p>These are the project’s preferred terms for describing records and explaining the atlas. A stable concept identifier gives each meaning a name that stays consistent across releases. Alternative labels help readers recognize other spellings and terminology in original documents. The scope note explains when the term applies. The taxonomy connects a narrower concept to its broader category. For example, an authority tenure is a kind of political tenure, and an elected president is a kind of president.</p>
    <p>Glolitics uses these terms when it brings sources together. Publishers still define their original fields in their own codebooks. For example, a source may call a person an effective leader or distinguish a head of government from a head of state. We preserve that source’s meaning and state how the series is used in the atlas. The glossary draws directly from the project’s vocabulary and taxonomy files, including terms used in the territory database, the map and network, and project work.</p>
    <References links={[
      ['Controlled vocabulary register', file('controlled-vocabulary.md')],
      ['Taxonomy and broader terms', file('taxonomy.md')],
      ['SKOS vocabulary guidance', 'https://www.w3.org/TR/skos-primer/#secsimple'],
    ]} />
    <div className="glossary-search">
      <label htmlFor="find-term">Find a term</label>
      <div className="search-box"><Search size={18} aria-hidden="true" />
        <input id="find-term" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search labels, terms, or definitions" />
      </div>
      <p className="search-status" role={error ? 'alert' : 'status'}>{error ? 'The glossary could not load. The vocabulary register is linked above.'
        : terms ? (query.trim() ? `${matches} of ${terms.length} terms match your search.` : `${terms.length} terms, listed alphabetically.`) : 'Loading the vocabulary…'}</p>
    </div>
    {[...groups].map(([initial, group]) => <section key={initial} className="glossary-group" aria-label={`${initial} terms`}>
      <h3>{initial}</h3>
      <dl>
        {group.map((term) => <div key={term.id} id={`term-${term.id}`} className="glossary-entry">
          <dt><a href={`#term-${term.id}`}>{term.label}</a></dt>
          <dd>
            <p>{term.definition.split(/(`[^`]+`)/).map((part, index) => part.startsWith('`') ? <code key={index}>{part.slice(1, -1)}</code> : part)}</p>
            <div className="term-meta">
              <span><code>{term.id}</code></span>
              {term.alternatives && <span>Also called {term.alternatives}</span>}
              {term.broader && <span>Broader term <a href={`#term-${term.broader}`} onClick={(event) => followBroader(event, term.broader!)}>{lookup.get(term.broader)}</a></span>}
            </div>
          </dd>
        </div>)}
      </dl>
    </section>)}
  </section>;
}

function DataGroups() {
  return <section id="data-groups" aria-labelledby="data-groups-title">
    <h2 id="data-groups-title">The two groups of data</h2>
    <h3>Published datasets with international coverage</h3>
    <p>These datasets give the atlas a common framework for comparing places and years. Some provide the lines you see on the map. Others describe political institutions, leaders, parties, and policies. Each publisher defines its own geographic units and dates, so coverage varies by source. A source may supply evidence for a colonial administration, a predecessor state, or the modern national government, depending on the year. Glolitics pins the releases it uses and records how each extract was built.</p>
    <h4>Geography and borders</h4>
    <p>CShapes 2.0 provides the wider historical boundary series used by the atlas from 1886 to 2019. CShapes-Europe adds regional historical shapes from 1816 through 1885. Natural Earth provides the present-day geographic references used to locate areas when a dated polygon is unavailable. The atlas indexes its worldwide inventory using the United Nations M49 list of countries and areas, with separate map references for additional units. These identifiers help readers locate a place while the cited geometry defines the boundaries for a specific view and date.</p>
    <References links={[
      ['CShapes datasets and licenses', 'https://icr.ethz.ch/data/cshapes/'],
      ['Natural Earth v5.1.2', 'https://github.com/nvkelso/natural-earth-vector/tree/v5.1.2/geojson'],
      ['UN M49 statistical geography', 'https://unstats.un.org/unsd/methodology/m49/'],
      ['Atlas geographic coverage', file('web/reference/COMPASS_GEOGRAPHIC_REFERENCE.md')],
    ]} />
    <p>Two optional historical episodes use a different geographic source. The Napoleon and Nazi Germany snapshots derive selected shapes from Chronas and cite additional historical evidence for their dates and scopes. The Nazi Germany episode distinguishes direct territory from military occupation. Those snapshots are tied to the selected episode and year. Their evidence panel gives the map source and corroborating references.</p>
    <References links={[
      ['Historical snapshots and citations', file('web/reference/HISTORICAL_EXTENTS.md')],
      ['Chronas data license', 'https://github.com/Chronasorg/chronas-api/blob/master/DATA-LICENSE.md'],
    ]} />
    <h4>Political institutions and officeholders</h4>
    <p>Varieties of Democracy supplies dated institutional measures. The atlas uses its liberal component for the liberty–authority axis and publishes separate fields for civil liberties, judicial checks, legislative checks, equal protection, and freedom from forced labor. The Lexical Index of Electoral Democracy independently codes sovereignty, political liberties, executive selection, elected legislatures, competitive elections, and citizen suffrage. The source definitions matter. For instance, an elected legislature may be only partly elected, and a citizen suffrage indicator describes eligibility within the source’s defined citizen population.</p>
    <References links={[
      ['V-Dem Country-Year v16', 'https://www.v-dem.net/data/the-v-dem-dataset/'],
      ['V-Dem codebook', 'https://www.v-dem.net/documents/70/codebook_v16.pdf'],
      ['Lexical Index of Electoral Democracy v6.9', 'https://doi.org/10.7910/DVN/WPKNIT'],
    ]} />
    <p>Global Leader Ideology classifies the economic orientations of effective leaders and heads of government. ParlGov provides cabinet dates and party positions, including a state–market scale that can be used when the dated cabinet is supported. V-Party supplies party positions at elections. WhoGov supplies July cabinet observations for 2021 through 2025 in the current extract. A party’s campaign position, a July cabinet roster, a year-end cabinet, and a government’s enacted policy each answer a different question. The atlas shows those methods and dates in the corresponding evidence panel.</p>
    <References links={[
      ['Global Leader Ideology', 'https://doi.org/10.7910/DVN/RTLDXF'],
      ['ParlGov', 'https://doi.org/10.7910/DVN/2VZ5ZC'],
      ['V-Party codebook', 'https://www.v-dem.net/documents/6/vparty_codebook_v2.pdf'],
      ['WhoGov v4', 'https://doi.org/10.18710/OLPOZK'],
    ]} />
    <p>For economic history, Glolitics also draws dated policy observations from international studies of welfare adoption and work-injury insurance. Those studies give much longer historical reach for specific policy instruments. The atlas uses such observations as proxies with a stated scope and evidence strength. A pension law, for example, supplies evidence for the policy of retirement provision during its documented period. A reviewed government programme can draw on several policy domains when the sources support them.</p>
    <References links={[
      ['Historical social protection study', 'https://doi.org/10.7910/DVN/ICP1IS'],
      ['Global Work-Injury Policy Database', 'https://doi.org/10.7910/DVN/IVKYIE'],
      ['How the atlas uses economic evidence', file('docs/compass-economic-proxy-evidence.md')],
      ['Complete source and license register', file('web/reference/SOURCES.md')],
    ]} />
    <h3>Territory records compiled by Glolitics</h3>
    <p>Glolitics also maintains its own historical collection. The research is organized by territory and published in one shared database. The site exports a separate view for each present-day area so you can open a country and find its own records as well as explicitly linked historical jurisdictions. A territory file can therefore lead to a kingdom, a province, a colonial administration, or another historical polity that once governed part of the same land. Each record retains the scope used by its source.</p>
    <p>The main record type is an authority tenure. It tells you who held office, exercised power, or claimed authority, where that authority applied, and what dates the evidence supports. A person, dynasty, council, military body, or other group can appear in the research where its governing role is documented. Acting service, regencies, and competing claims have separate records where warranted. Some sources establish that a holder was active on one particular date. In that case, the collection can publish an attestation with its citation while leaving the start or end unresolved.</p>
    <p>The wider database also holds election records and sourced statements or actions on policy. Election records distinguish the contest, candidates or ballot lines, reported totals, and the decision about who won. Policy research distinguishes a platform pledge, a proposed measure, a vote, an enacted law, and what administrators actually implemented. A piece of evidence can help explain a government’s economic position while still recording the precise policy that the source documents. Coverage for elections and policy varies by territory and period.</p>
    <p>Our researchers use archives, election agencies, official gazettes, parliamentary texts, museum collections, specialist histories, and other identifiable publications. The database preserves citations and locators, such as a printed page, a table, a particular law, or a dated entry in an official roster. Sources such as Wikipedia and Wikidata can help locate original materials and historical spellings. The coverage register records which periods have been reviewed and where evidence is still incomplete. You can inspect the research notes for a territory to see the boundaries of its current review.</p>
    <References links={[
      ['Shared territorial database and source register', tree('data/world-history')],
      ['Territory coverage register', file('data/world-history/coverage_review.csv')],
      ['Collection and review procedure', file('docs/world-history.md')],
      ['Relational data model', file('docs/data-model.md')],
      ['Example territory research for Argentina', file('docs/argentina-history.md')],
      ['Example territory research for China', file('docs/china-history.md')],
    ]} />
  </section>;
}

function ReadingTheMap() {
  return <section id="reading-the-map" aria-labelledby="map-title">
    <h2 id="map-title">Reading the map and network</h2>
    <h3>A place, a government, and a year</h3>
    <p>A search result gives you a place to start. A dated authority record tells you who held a role in a documented jurisdiction, with an interval or a dated attestation. A boundary source gives you a shape for a particular geographic unit in a given year. These records may overlap without sharing identical borders or dates. For example, a historical monarchy can cover part of several modern countries, and one present-day country can contain several historical administrative scopes. When those records appear together, the source labels explain which scope each observation supports.</p>
    <p>The compass and network use year-end historical geography where available. Opening an area shows its latest documented authorities for the selected year first. Earlier officeholders in that year remain available in the evidence panel. Read the dates and roles to tell a successor apart from a co-ruler. A roster entry gives a date on which a source lists an officeholder, and the tenure can still have unknown start and end dates.</p>
    <p>Each dataset retains its own observation date. The archived alignment uses the cabinet at the end of the selected year or at ParlGov’s earlier source cutoff. Annual institutional indicators keep the source year, and WhoGov cabinet snapshots keep their July date. Historical episodes keep the date of the mapped event. Dashed or explicitly labeled reference shapes help locate places whose historical geography is incomplete.</p>
    <p>These connections are made with dated identifiers. The atlas uses a year-by-year crosswalk from Countrycode alongside reviewed joins for historical and colonial scopes. For example, the British India node can carry observations for the local polity series, whose mapped territory extends beyond present-day India. The source panel records that limitation and links the governing chronology. When the evidence does not establish a dated match, the atlas preserves the source’s separate identity and uses a labeled reference where appropriate.</p>
    <References links={[
      ['Countrycode project and dated identifiers', 'https://cran.r-project.org/package=countrycode'],
      ['Dated geography and current reference areas', file('web/reference/COMPASS_GEOGRAPHIC_REFERENCE.md')],
      ['Authority, boundaries, and source scope', file('docs/world-history.md')],
    ]} />
    <h3>Territory and Network show the same features</h3>
    <p><strong>Territory</strong> displays feature values as colors on polygons. <strong>Network</strong> displays those same values as colors on nodes. A node is located at a documented seat of government where the sources support one. A hollow node marks an area locator when a seat is unavailable. Each land-neighbor link is derived from a positive length of shared boundary in a specific geographic source. Solid lines represent links derived from dated polygons. Dashed lines use present-day reference geography. An island can appear as an isolated node because the network displays land adjacency.</p>
    <p>Use the shared color scale to compare the same feature between the two views. The network also lets you open a node and list its land neighbors, source series, and feature vector. The vector is an ordered list of values, with an explicit empty value where the source has insufficient matched evidence. You can download the graph for the selected year to examine the node identifiers, edges, and feature order directly.</p>
    <References links={[
      ['Government network method, graph schema, and research', file('docs/government-network.md')],
      ['Feature order and annual graph coverage', dataUrl('network/index.json')],
    ]} />
  </section>;
}

function CompassMethods() {
  return <section id="compass" aria-labelledby="compass-title">
    <h2 id="compass-title">Scores and uncertainty</h2>
    <h3>What each axis measures</h3>
    <p>Economic left–right describes a documented orientation toward public provision, ownership, or protection on one side and greater reliance on private allocation on the other. The published scale runs from −1 on the left to +1 on the right. The atlas can assign a source coordinate from a reviewed government programme, a published leader category, or a governing party’s state–market position. The panel names the available method so you can distinguish an assessment of policy in office from a party’s estimated orientation.</p>
    <p>Liberty–authority runs from −1 for stronger liberty to +1 for greater authority as measured by weaker rights, legal protections, and checks on executive power. For published V-Dem observations the atlas takes the liberal component, multiplies it by two, and subtracts that amount from one. The underlying score is a country-year assessment of institutions. Historical records of officeholding supply context for who ruled during the year. A government with several officeholders in one year can still have a single published institutional observation for that year.</p>
    <References links={[
      ['Political compass definitions and coding rules', file('docs/political-compass.md')],
      ['Argentina policy worked example', file('docs/argentina-compass.md')],
    ]} />
    <h3>How to read estimates and gaps</h3>
    <p>Where a primary score is missing, Glolitics looks for evidence with a close match in date and scope. A dated policy can supply an economic proxy. Published electoral and political liberties indicators can support a calibrated institutional proxy. A series with suitable dated readings can supply an interpolation, and a short extrapolation can use nearby evidence within the same uniquely documented senior tenure. Enacted government measures can inform a programme estimate in later years within that tenure. Where local evidence is too sparse, the atlas can show a regional or world reference prior. Those priors describe the source records available for the period and carry particularly low evidence strength.</p>
    <p>Estimated compass readings are marked with an approximation sign in the evidence panel. Fainter colors indicate weaker evidence, and hatching marks very weak readings on the territory map. Open the source of a reading to check its year, method, and population. A blank indicator means that the feature has no linked value for that place and year. A displayed zero can be a valid reported value, a normalized category, or an estimated midpoint. Check the source method before using the reading in a comparison.</p>
    <p>The other shared layers keep source-specific definitions. V-Dem’s indices and the rescaled expert assessments describe institutional characteristics. The electoral democracy feature uses the LIED ordinal index divided by six. Several other LIED fields keep the source’s zero-or-one classification. Closely related columns, such as a composite electoral index and the electoral rules it incorporates, can count some of the same evidence twice in a statistical analysis. The graph manifest lists the column order and source families so you can make that choice explicitly.</p>
    <p>A territory feature review checks local and global evidence for a particular jurisdiction, feature, and time. Open <strong>Territory review</strong> in either atlas view to read the published decision for the selected feature. A reviewed extrapolation shows the earlier source year and the corroborating evidence. Where two economic sources describe the same year, the evidence panel can show the alternative reading and its method.</p>
    <References links={[
      ['Territory review procedure', file('docs/territory-feature-review.md')],
      ['Territory review decisions and research queue', dataUrl('feature-reviews.json')],
      ['Estimation order, confidence weights, and limitations', file('docs/compass-estimates.md')],
      ['Coverage audit and estimate counts', dataUrl('compass-coverage.json')],
      ['Institutional proxy validation', file('web/reference/INSTITUTIONAL_PROXIES.md')],
      ['Feature definitions and graph schema', dataUrl('network/index.json')],
    ]} />
  </section>;
}

function UsingTheAtlas() {
  return <section id="using-the-atlas" aria-labelledby="using-title">
    <h2 id="using-title">Using the atlas</h2>
    <p>Choose <strong>Territory</strong> for polygons or <strong>Network</strong> for the map of governments and land neighbors. Use <strong>Color by</strong> to pick from the same 16 shared features. When you switch views, the atlas carries the year, feature, and selected government across where that scope is available. Select a polygon or a node on the map, or use the search control to open its evidence.</p>
    <p>The slider moves through the available years. Press <kbd>Space</kbd> to play or pause from the map or slider. Focused form fields and buttons retain their keyboard behavior. To jump to a year, type it in the year field and press <kbd>Enter</kbd>. While the field is focused, <kbd>↑</kbd> advances ten years and <kbd>↓</kbd> goes back ten years. <kbd>←</kbd> and <kbd>→</kbd> move one year backward and forward. Playback keeps the current frame on screen until the next one is ready.</p>
    <p>The shared features begin in 1800. Some archived territory layers and historical authority records go further back. If you enter one of those years and then select a shared feature or open the network, the atlas moves to the start of the shared timeline. The Help link opens this documentation in the same tab. <strong>Back to atlas</strong> restores the view you were reading when you opened it.</p>
    <References links={[
      ['Explore the territory map in 1841', `${atlas}?year=1841&feature=economic`],
      ['Explore British India in the 1940 network', `${atlas}?view=network&year=1940&node=gw%3A750&feature=sovereignty`],
    ]} />
  </section>;
}

function Downloads() {
  return <section id="downloads" aria-labelledby="downloads-title">
    <h2 id="downloads-title">Downloads and reuse</h2>
    <p>The project publishes the territory research as UTF-8 CSV files and a schema that can build a SQLite database. The source register and evidence tables sit beside the data. A researcher can follow the identifier of an authority tenure to its person or organization, governing scope, date evidence, and source locator. The coverage register records the status of each territory’s review separately from the map’s estimates. The repository guide also gives the published coverage totals and describes which records count toward them.</p>
    <References links={[
      ['Source data and SQLite schema', tree('data/world-history')],
      ['Repository guide and coverage totals', file('README.md#published-coverage')],
      ['Database build and verification instructions', file('docs/world-history.md')],
    ]} />
    <p>The 2026 audit checks authority records through 6 December. It identifies areas with a source dated in December, areas with evidence earlier in the year, and areas awaiting direct authority research. It also distinguishes each compass axis’s source coordinates and estimates. Each dated roster entry links to the revision that lists the officeholder.</p>
    <References links={[
      ['December 2026 findings and territory gaps', file('docs/december-2026-coverage.md')],
      ['Download the 2026 territory audit (JSON)', dataUrl('coverage-2026.json')],
    ]} />
    <p>In the network view, select <strong>Graph JSON</strong> to download the current year. Each file contains nodes, their positions, the land links between them, the feature vectors, and evidence identifiers. The source field on each link distinguishes dated from reference borders. Use the graph index to decode the column positions and check which data are available by year. The compass audit and model evidence files give the sources, methods, and reference years behind the displayed readings.</p>
    <References links={[
      ['Example annual graph for 1841', dataUrl('network/1841.json')],
      ['Graph index and feature coverage', dataUrl('network/index.json')],
      ['Compass coverage by source and method', dataUrl('compass-coverage.json')],
      ['Compass estimate evidence', dataUrl('compass-model-evidence.json')],
      ['Machine-readable controlled vocabulary', dataUrl('vocabulary.json')],
    ]} />
    <p>Reuse terms follow the underlying sources. Natural Earth data is public domain. CShapes-derived historical geometry is distributed under the applicable Creative Commons Attribution–NonCommercial–ShareAlike terms. V-Dem, LIED, WhoGov, and the other inputs have their own attribution and license requirements. The source register identifies the pinned releases, the extracts made from them, and the terms that apply. Use the register and each record’s evidence links when citing a figure, a boundary, or a historical claim.</p>
    <References links={[
      ['Atlas source register and reuse terms', file('web/reference/SOURCES.md')],
      ['Natural Earth terms of use', 'https://www.naturalearthdata.com/about/terms-of-use/'],
      ['CShapes publisher and license', 'https://icr.ethz.ch/data/cshapes/'],
    ]} />
  </section>;
}

function Documentation() {
  return <>
    <a className="skip-link" href="#documentation">Skip to documentation</a>
    <header className="docs-header">
      <div className="docs-header-inner">
        <a className="docs-brand" href={returnToAtlas}><Compass size={23} aria-hidden="true" /> Glolitics</a>
        <a className="atlas-return" href={returnToAtlas}><ArrowLeft size={17} aria-hidden="true" /> Back to atlas</a>
      </div>
    </header>
    <div className="docs-layout">
      <nav className="docs-nav" aria-label="Documentation contents">
        <p>On this page</p>
        {sections.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
      </nav>
      <main id="documentation">
        <div className="docs-intro">
          <h1>Atlas documentation</h1>
          <p>Glolitics brings together two groups of evidence. We import published datasets that cover many countries and historical polities, and we compile detailed histories one territory at a time. This guide explains who supplies each kind of data, how we join the records, and how to read the values on the map.</p>
        </div>
        <DataGroups />
        <Glossary />
        <ReadingTheMap />
        <CompassMethods />
        <UsingTheAtlas />
        <Downloads />
      </main>
    </div>
  </>;
}

createRoot(document.getElementById('root')!).render(<Documentation />);
