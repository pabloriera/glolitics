import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { ArrowDownRight, ArrowUpRight, ChevronLeft, ChevronRight, CircleHelp, Compass, Layers, Link2, MapPin, Search } from 'lucide-react';
import { AtlasMap } from './AtlasMap';
import { colors, countryScores, firstYear, lastHistoricalYear, layers, readData, recordedDates, recordsInYear, type Catalog, type Layer, type MapData, type Measure, type Measures, type RecordEntry } from './data';

const vdem = 'https://www.v-dem.net/data/the-v-dem-dataset/';
const boundarySource = 'https://icr.ethz.ch/data/cshapes/';
const repo = 'https://github.com/pabloriera/glolitics';
const defaults = { year: 2025, layer: 'democracy' as Layer, area: 'm49-250' };
const emptyScores: Record<string, Measure> = {};

function getInitialView() {
  const params = new URLSearchParams(location.search);
  const inputYear = params.get('year');
  const inputLayer = params.get('layer');
  return {
    year: inputYear && /^\d{4}$/.test(inputYear) ? Number(inputYear) : defaults.year,
    layer: layers.find((item) => item.id === inputLayer)?.id ?? defaults.layer,
    area: params.get('area') ?? defaults.area,
  };
}

function Timeline({ year, lastYear, onChange }: { year: number; lastYear: number; onChange: (year: number) => void }) {
  const [field, setField] = useState(String(year));
  useEffect(() => setField(String(year)), [year]);

  function submitYear(event: FormEvent) {
    event.preventDefault();
    const next = Number(field);
    if (Number.isInteger(next) && next >= firstYear && next <= lastYear) onChange(next);
    else setField(String(year));
  }

  return (
    <section className="timeline" aria-label="Timeline">
      <div className="timeline-head">
        <div className="timeline-label">
          <span className="small-label">Selected year</span>
          <form onSubmit={submitYear}>
            <input aria-label="Enter year" type="number" inputMode="numeric" min={firstYear} max={lastYear}
              required value={field} onChange={(event) => setField(event.target.value)} />
            <button type="submit" className="apply-year" aria-label="Go to year"><ArrowDownRight size={17} /></button>
          </form>
        </div>
        <div className="year-controls">
          <button aria-label="Previous year" disabled={year <= firstYear} onClick={() => onChange(year - 1)}><ChevronLeft size={17} /></button>
          <button aria-label="Next year" disabled={year >= lastYear} onClick={() => onChange(year + 1)}><ChevronRight size={17} /></button>
        </div>
      </div>
      <input className="year-range" aria-label="Map year" type="range" min={firstYear} max={lastYear} value={year}
        style={{ '--year-percent': `${100 * (year - firstYear) / (lastYear - firstYear)}%` } as React.CSSProperties}
        onChange={(event) => onChange(event.target.valueAsNumber)} />
      <div className="year-ticks">
        {[firstYear, 1650, 1750, 1886, 1950, lastYear].map((tick) => (
          <button key={tick} onClick={() => onChange(tick)} aria-pressed={year === tick}>{tick}</button>
        ))}
      </div>
    </section>
  );
}

function Sources({ dialog }: { dialog: React.RefObject<HTMLDialogElement | null> }) {
  return (
    <dialog ref={dialog} className="sources-dialog" aria-labelledby="sources-title">
      <div className="dialog-heading">
        <h2 id="sources-title">Sources & methodology</h2>
        <form method="dialog"><button autoFocus>Close</button></form>
      </div>
      <p>The timeline begins in 1526. The atlas combines separately sourced boundary snapshots, authority records during the selected year, and country-year governance indicators.</p>
      <dl>
        <dt>Geometry and geographic references</dt>
        <dd>Dated boundaries are drawn for January 1 from 1886 through 2019. CShapes captures states and dependencies at its own scope and resolution. Before 1886, pins open related histories using modern locations as references. From 2020, Natural Earth supplies present-day reference outlines. Pins and outlines can support exploration when historical extents are unavailable.
          <div className="source-links"><a href={boundarySource}>CShapes 2.0</a><a href="https://creativecommons.org/licenses/by-nc-sa/4.0/">CC BY-NC-SA 4.0</a><a href="https://www.naturalearthdata.com/about/terms-of-use/">Natural Earth (public domain)</a></div>
        </dd>
        <dt>Governance indicators</dt>
        <dd>V-Dem v16 scores run from 0 to 1. The choropleth uses fixed bands across years. Older shapes are colored where a crosswalk has been reviewed. Country-year values describe the indicated country series. Each government and local authority may have different evidence. Missing scores appear in gray where outlines exist.
          <div className="source-links"><a href={vdem}>V-Dem v16 and codebook</a><a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a></div>
        </dd>
        <dt>Rulers and institutions</dt>
        <dd>Authority records include sourced officeholding, control in practice and claims. Related scopes are linked by the database's geographic references. A year can contain multiple authorities and transitions. Open a record to see its date range and evidence.
          <div className="source-links"><a href={repo}>Glolitics source data</a><a href={`${repo}/blob/main/web/reference/SOURCES.md`}>Pinned inputs and transformations</a></div>
        </dd>
      </dl>
    </dialog>
  );
}

function Authority({ record }: { record: RecordEntry }) {
  return (
    <details className="authority">
      <summary>
        <span className="authority-name">{record.actor}</span>
        <span className="authority-role">{record.role}</span>
      </summary>
      <div className="authority-evidence">
        <p>{recordedDates(record)}<br />{record.scope}</p>
        <p>{record.basis.replaceAll('-', ' ')}{record.capacity === 'substantive' ? '' : ` · ${record.capacity}`}</p>
        {record.citations.length ? record.citations.map((source) => (
          <a href={source.url} key={`${source.url}|${source.locator}`} target="_blank" rel="noreferrer">
            {source.title} <ArrowUpRight size={12} /><small>{source.locator}</small>
          </a>
        )) : <p>No citation in this export.</p>}
      </div>
    </details>
  );
}

export function App() {
  const initial = useMemo(getInitialView, []);
  const [year, setYear] = useState(initial.year);
  const [layer, setLayer] = useState<Layer>(initial.layer);
  const [selection, setSelection] = useState({ id: initial.area, label: '', code: '' });
  const [catalog, setCatalog] = useState<Catalog | null>(null);
  const [geodata, setGeodata] = useState<MapData | null>(null);
  const [measures, setMeasures] = useState<Measures | null>(null);
  const [issue, setIssue] = useState('');
  const [records, setRecords] = useState<{ area: string; entries: RecordEntry[] } | null>(null);
  const [recordIssue, setRecordIssue] = useState('');
  const [showAll, setShowAll] = useState(false);
  const [shareStatus, setShareStatus] = useState('');
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    Promise.all([
      readData<Catalog>('index.json', signal),
      readData<MapData>('world.json', signal),
      readData<Measures>('scores.json', signal),
    ]).then(([nextCatalog, nextGeodata, nextMeasures]) => {
      setCatalog(nextCatalog);
      setGeodata(nextGeodata);
      setMeasures(nextMeasures);
      setYear((value) => Math.min(nextCatalog.lastYear, Math.max(firstYear, value)));
      setSelection((value) => nextCatalog.territories.some((entry) => entry.id === value.id)
        ? value : { id: defaults.area, label: '', code: '' });
    }).catch((error: unknown) => { if (!signal.aborted) setIssue(String(error)); });
    return () => controller.abort();
  }, []);

  useEffect(() => {
    if (!catalog?.territories.some((entry) => entry.id === selection.id)) return;
    const controller = new AbortController();
    readData<RecordEntry[]>(`territories/${selection.id}.json`, controller.signal).then((entries) => {
      setRecords({ area: selection.id, entries });
    }).catch(() => {
      if (!controller.signal.aborted) setRecordIssue(selection.id);
    });
    return () => controller.abort();
  }, [catalog, selection.id]);

  useEffect(() => {
    if (!catalog) return;
    const url = new URL(location.href);
    url.searchParams.set('year', String(year));
    url.searchParams.set('layer', layer);
    if (selection.id) url.searchParams.set('area', selection.id);
    else url.searchParams.delete('area');
    history.replaceState(null, '', url.href);
  }, [catalog, year, layer, selection.id]);

  function select(candidate: { id: string; label: string; code?: string }) {
    setShowAll(false);
    setRecordIssue('');
    setSelection({ ...candidate, code: candidate.code ?? '' });
  }

  function changeYear(value: number) {
    setYear(value);
    setShowAll(false);
  }

  async function share() {
    try {
      await navigator.clipboard.writeText(location.href);
      setShareStatus('Link copied');
    } catch {
      setShareStatus('Copy the link from your address bar');
    }
  }

  const territory = catalog?.territories.find((entry) => entry.id === selection.id);
  const selectedLabel = territory?.name || selection.label || 'France';
  const measure = layers.find((item) => item.id === layer) ?? layers[0];
  const scores = measures ? countryScores(measures, year) : emptyScores;
  const date = year * 10000 + 101;
  const visibleShapes = geodata?.boundaries.features.filter(({ properties }) => properties.from <= date && properties.to >= date) ?? [];
  const selectedShape = selection.id
    ? visibleShapes.find(({ properties }) => properties.id === selection.id)?.properties
    : visibleShapes.find(({ properties }) => properties.code === selection.code)?.properties;
  const index = layers.findIndex((entry) => entry.id === layer);
  const reading = selectedShape ? scores[selectedShape.code]?.[index] : territory && year > lastHistoricalYear ? scores[territory.iso]?.[index] : undefined;
  const scoreCoverage = visibleShapes.filter(({ properties }) => scores[properties.code]?.[index] != null).length;
  const isGovernance = layer !== 'territories';
  const allRecords = records?.area === selection.id ? records.entries : undefined;
  const active = useMemo(() => recordsInYear(allRecords ?? [], year), [allRecords, year]);
  const hasHistoricalExtents = year >= 1886 && year <= lastHistoricalYear;

  return (
    <>
      <header className="header">
        <div className="header-inner">
          <a className="wordmark" href={location.pathname} aria-label="Glolitics atlas home"><span className="brand-icon"><Compass size={21} strokeWidth={1.7} /></span> Glolitics</a>
          <div className="header-actions">
            <button onClick={() => dialog.current?.showModal()}><CircleHelp size={17} /><span>Sources & methodology</span></button>
            <button className="share" onClick={share}><Link2 size={17} /><span>Copy view link</span></button>
          </div>
        </div>
      </header>
      <main>
        <div className="intro">
          <div>
            <p className="small-label intro-label">Glolitics Historical Atlas</p>
            <h1>How the world was governed</h1>
            <p>Explore changing territories, the people who governed them, and how political institutions varied over time.</p>
          </div>
          {catalog && <p className="span-label"><span>{firstYear}–{catalog.lastYear}</span> <small>CE</small></p>}
        </div>

        {issue && <p role="alert" className="load-note">The atlas data could not load. <button onClick={() => location.reload()}>Reload the page</button></p>}
        {catalog && geodata && measures ? (
          <div className="workspace">
            <section className="atlas" aria-label="Governance atlas">
              <div className="map-bar">
                <div><Layers size={17} /><label htmlFor="layer">Map layer</label></div>
                <select id="layer" value={layer} onChange={(event) => setLayer(event.target.value as Layer)}>
                  {layers.map(({ id, label }) => <option value={id} key={id}>{label}</option>)}
                </select>
              </div>
              <AtlasMap data={geodata} year={year} layer={layer} scores={scores} selected={selection.id} onSelect={select} />
              <div className="legend">
                {isGovernance && year >= 1886 && (
                  <div className="scale" aria-label="Score legend, lower to higher">
                    <span>Lower</span>
                    <div className="scale-swatches">{colors.map((color) => <i key={color} style={{ backgroundColor: color }} />)}</div>
                    <span>Higher</span>
                  </div>
                )}
                {isGovernance && year >= 1886 && <span className="coverage missing"><i /> No score</span>}
                <span className="coverage"><i /> {year < 1886 ? 'Dated polygons unavailable' : isGovernance ? `${scoreCoverage} mapped areas with a score` : hasHistoricalExtents ? 'Boundaries on 1 January' : 'Present-day reference outlines'}</span>
              </div>
              <Timeline year={year} lastYear={catalog.lastYear} onChange={changeYear} />
            </section>

            <aside className="details" aria-label="Territory evidence">
              <div className="place-picker">
                <Search size={16} />
                <label htmlFor="territory">Explore a territory</label>
                <select id="territory" value={selection.id} onChange={(event) => select({ id: event.target.value, label: '' })}>
                  {!selection.id && <option value="">{selection.label}</option>}
                  {catalog.territories.map((entry) => <option key={entry.id} value={entry.id}>{entry.name}</option>)}
                </select>
              </div>
              <div className="place-summary">
                <p className="small-label"><MapPin size={14} /> {territory?.region || 'Mapped territory'} · {year}</p>
                <h2>{selectedLabel}</h2>
                <p>{year < 1886 ? 'Modern geographic reference for historical records' : hasHistoricalExtents && selectedShape ? 'Dated boundary evidence from CShapes' : 'Present-day territory reference'}</p>
              </div>
              {isGovernance && (
                <div className="indicator">
                  <div><h3>{measure.label}</h3><span>{reading == null ? 'No data' : reading.toFixed(2)}</span></div>
                  <p>{reading == null ? 'No linked score for this area and year.' : measure.description}</p>
                  <a href={vdem} target="_blank" rel="noreferrer">V-Dem v16 {reading == null ? '' : '· scale 0–1'} <ArrowUpRight size={13} /></a>
                </div>
              )}
              <div className="rulers">
                <h3>Authority records</h3>
                <p className="record-caption">Documented for part or all of {year}. Select a name to see its evidence.</p>
                {!selection.id ? <p className="load-note">Choose a territory to look up authority records.</p>
                  : recordIssue === selection.id ? <p className="load-note" role="status">Authority records could not load.</p>
                  : !allRecords ? <p className="load-note" role="status">Loading authority records…</p>
                  : !active.length ? <p className="load-note">No dated authority records for this year in the selected area.</p>
                  : (
                    <>
                      <div className="authority-list">{(showAll ? active : active.slice(0, 4)).map((entry) => <Authority key={entry.id} record={entry} />)}</div>
                      {active.length > 4 && <button className="more" onClick={() => setShowAll(!showAll)}>{showAll ? 'Show fewer records' : `Show all ${active.length} records`}</button>}
                    </>
                  )}
              </div>
            </aside>
          </div>
        ) : !issue && <p className="load-note" role="status">Loading the atlas…</p>}
        <footer><span>Glolitics</span><button onClick={() => dialog.current?.showModal()}>Data sources and licenses <ArrowUpRight size={13} /></button></footer>
      </main>
      {shareStatus && <button className="toast" role="status" onClick={() => setShareStatus('')}>{shareStatus}</button>}
      <Sources dialog={dialog} />
    </>
  );
}
