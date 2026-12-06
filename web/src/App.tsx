import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, CircleHelp, Compass, Link2, Network, Pause, Play, Search, X } from 'lucide-react';
import { AtlasMap } from './AtlasMap';
import { CompassEvidence } from './CompassEvidence';
import { FeatureEvidence, NetworkEvidence } from './NetworkEvidence';
import { featurePalette, featureStyle, networkGeometry, useNetwork, type FeatureStyle, type NetworkFeature, type NetworkFrame, type NetworkIndex } from './network';
import {
  alignmentColors, alignmentLabels, colors, compassMethod, compassStart, countryScores, dataUrl, episodes, firstYear, isCompassLayer, lastHistoricalYear, layers,
  readData, recordedDates, recordsInYear, type Alignment, type Alignments, type Catalog, type Compass as CompassDataset, type CompassReference, type CompassUnit, type EstimateEvidence, type HistoricalData,
  type HistoricalExtent, type Layer, type MapData, type MapSelection, type Measure, type Measures, type PartyYears, type RecordEntry,
} from './data';

const vdem = 'https://www.v-dem.net/data/the-v-dem-dataset/';
const boundarySource = 'https://icr.ethz.ch/data/cshapes/';
const reichEndYear = 1945;
const reichEndSource = 'https://encyclopedia.ushmm.org/content/en/article/world-war-ii-in-europe';
const repo = 'https://github.com/pabloriera/glolitics';
const emptyScores: Record<string, Measure> = {};
const emptyAlignment: Record<string, Alignment> = {};
const optionalLayers = ['alignment', 'territories', 'democracy', 'liberties', 'constraints'].map((id) => layers.find((item) => item.id === id)!);
type Episode = typeof episodes[number];
type AtlasData = { catalog: Catalog; geodata: MapData; measures: Measures; alignments: Alignments; historical: HistoricalData; compass: CompassDataset; reference: CompassReference };

function getInitialView() {
  const params = new URLSearchParams(location.search);
  const inputYear = params.get('year');
  const inputLayer = params.get('layer');
  return {
    year: inputYear && /^\d{4}$/.test(inputYear) ? Number(inputYear) : undefined,
    layer: layers.find((item) => item.id === inputLayer)?.id ?? 'economic',
    area: params.get('area'),
    network: params.get('view') === 'network',
    node: params.get('node') || '',
    feature: params.get('feature') || (inputLayer === 'authority' ? 'authority' : 'economic'),
    episode: episodes.find((item) => item.id === params.get('episode')),
  };
}

function Timeline({ year, cursor, startYear, lastYear, playing, onPlay, onChange }: {
  year: number; cursor: number; startYear: number; lastYear: number; playing: boolean; onPlay: () => void; onChange: (year: number) => void;
}) {
  const [field, setField] = useState(String(year));
  useEffect(() => setField(String(year)), [year]);

  function submitYear(event: FormEvent) {
    event.preventDefault();
    const next = Number(field);
    if (Number.isInteger(next) && next >= startYear && next <= lastYear) onChange(next);
    else setField(String(year));
  }

  return (
    <section className="timeline surface" aria-label="Timeline">
      <div className="timeline-actions">
        <button type="button" className="play-year" aria-label={playing ? 'Pause timeline' : 'Play timeline'} onClick={onPlay}>
          {playing ? <Pause size={17} fill="currentColor" /> : <Play size={17} fill="currentColor" />}
        </button>
        <div className="year-controls">
          <button type="button" aria-label="Previous year" disabled={cursor <= startYear} onClick={() => onChange(cursor - 1)}><ChevronLeft size={17} /></button>
          <form onSubmit={submitYear}>
            <input aria-label="Enter year" type="number" inputMode="numeric" min={startYear} max={lastYear}
              required value={field} onChange={(event) => setField(event.target.value)} />
            <button type="submit" className="apply-year" aria-label="Go to year" title="Apply the entered year (Enter)" disabled={field === String(year)}>Go</button>
          </form>
          <button type="button" aria-label="Next year" disabled={cursor >= lastYear} onClick={() => onChange(cursor + 1)}><ChevronRight size={17} /></button>
        </div>
      </div>
      <div className="timeline-track">
        <input className="year-range" aria-label="Map year" type="range" min={startYear} max={lastYear} value={cursor} aria-valuetext={cursor === year ? String(year) : `${cursor}, loading`}
          style={{ '--year-percent': `${100 * (cursor - startYear) / (lastYear - startYear)}%` } as React.CSSProperties}
          onChange={(event) => onChange(event.target.valueAsNumber)} />
        <div className="year-ticks">
          {(startYear === compassStart ? [startYear, 1850, 1900, 1950, 2000, lastYear] : [startYear, 1650, 1750, 1886, 1950, lastYear]).map((tick) => (
            <button key={tick} onClick={() => onChange(tick)} aria-pressed={year === tick}
              style={{ left: `${100 * (tick - startYear) / (lastYear - startYear)}%` }}>{tick}</button>
          ))}
        </div>
      </div>
    </section>
  );
}

function Sources({ dialog, alignment }: { dialog: React.RefObject<HTMLDialogElement | null>; alignment?: Alignments['source'] }) {
  return (
    <dialog ref={dialog} className="sources-dialog" aria-labelledby="sources-title">
      <div className="dialog-heading">
        <h2 id="sources-title">Sources & methodology</h2>
        <form method="dialog"><button autoFocus>Close</button></form>
      </div>
      <dl>
        <dt>Political compass</dt>
        <dd>Economic left–right uses reviewed government actions where available, published leader categories, or a governing-party estimate. Liberty–authority uses V-Dem country-year institutions. The dimensions run from −1 to +1. From 1800, missing source coordinates are estimated using documented proxies, nearby observations, or explicitly labeled reference priors. Fainter color indicates weaker evidence. A dashed boundary indicates present-day reference geography. The evidence panel identifies the method for each score.
          <div className="source-links"><a href={compassMethod}>Research, rules, and citations</a><a href={dataUrl('compass-coverage.json')}>Country-year coverage audit</a><a href="https://github.com/pabloriera/glolitics/blob/main/docs/compass-estimates.md">Estimate methods and confidence</a></div>
        </dd>
        <dt>Government alignment (optional)</dt>
        <dd>Colors describe the head of government’s party in the annual ParlGov snapshot. Gray means unavailable. Scores below 4 are Left, 4–6 are Center, and above 6 are Right on ParlGov’s 0–10 scale. Coalition partners and policies enacted in office need separate evidence.
          {alignment && <div className="source-links"><a href={alignment.url}>{alignment.title}</a><a href={alignment.licenseUrl}>{alignment.license}</a><a href={`${repo}/blob/main/web/reference/ALIGNMENT.md`}>Coverage and coding</a></div>}
        </dd>
        <dt>Territories & rulers</dt>
        <dd>The highlighted historical episodes use sourced snapshots, with direct territory and occupation shown separately. Select a snapshot or click its geometry to inspect the date and source. CShapes-Europe adds regional dated polygons from 1816 to 1885 on the compass. From 1886 to 2019, CShapes 2.0 supplies dated polygons for December 31 on the compass and January 1 elsewhere. Natural Earth supplies the present-day reference geography.
          <div className="source-links"><a href={boundarySource}>CShapes 2.0</a><a href="https://creativecommons.org/licenses/by-nc-sa/4.0/">CC BY-NC-SA 4.0</a><a href="https://www.naturalearthdata.com/about/terms-of-use/">Natural Earth (public domain)</a><a href={`${repo}/blob/main/web/reference/HISTORICAL_EXTENTS.md`}>Historical snapshot sources</a></div>
        </dd>
        <dt>Governance indicators</dt>
        <dd>V-Dem v16 scores run from 0 to 1. Country-year values describe the indicated country series. Gray means that the selected map area and year have no linked score.
          <div className="source-links"><a href={vdem}>V-Dem v16 and codebook</a><a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a></div>
        </dd>
        <dt>Authority records</dt>
        <dd>The evidence panel shows sourced officeholding, control in practice, and claims. Related scopes are linked by the database's geographic references. A year can contain multiple authorities and transitions.
          <div className="source-links"><a href={`${repo}/tree/main/data/world-history`}>Glolitics source data</a><a href={`${repo}/blob/main/web/reference/SOURCES.md`}>Pinned inputs and transformations</a></div>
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

function Legend({ layer, year, count, estimateCount, datedCount, historical, occupied, focused, reichEnded, onLatest, feature, network }: {
  layer: Layer; year: number; count: number; estimateCount: number; datedCount: number; historical: boolean; occupied: boolean; focused: boolean; reichEnded: boolean; onLatest: () => void;
  feature?: NetworkFeature; network?: NetworkFrame;
}) {
  return (
    <section className="legend surface" aria-label="Map legend">
      {feature ? (
        <>
          <div className="compass-legend">
            <span>{feature[4]} {feature[2] === -1 ? '−1' : feature[2]}</span>
            <i style={{ background: `linear-gradient(90deg, ${featurePalette(feature).join(', ')})` }} />
            <span>{feature[5]} {feature[2] === -1 ? '+1' : feature[3]}</span>
          </div>
          {feature[2] === -1 ? <div className="legend-note confidence-key"><i className="confidence-solid" /> Source coordinate <i className="confidence-weak" /> Weak estimate</div>
            : <div className="legend-note"><i className="missing" /> Unavailable</div>}
          {network ? <>
            <div className="legend-note">{count} of {network.nodes.length} nodes with values · {network.links.length} land links</div>
            <div className="legend-note">● Seat · ○ Area locator · ┄ Reference border</div>
          </> : <>
            <div className="legend-note">{count} reference areas{feature[2] === -1 ? ` · ${estimateCount} estimated` : ' with values'}</div>
            <div className="legend-note">{datedCount ? 'Dated polygons and present-day reference outlines' : 'Present-day reference boundaries'}</div>
          </>}
        </>
      ) : layer === 'alignment' ? (
        <>
          <div className="legend-swatches">
            {Object.entries(alignmentColors).map(([key, color]) => <span key={key}><i style={{ backgroundColor: color }} />{alignmentLabels[key as keyof typeof alignmentLabels]}</span>)}
            <span><i className="missing" />Unknown</span>
          </div>
          <div className="legend-note">{count > 0 ? `${count} classified areas · 1 January` : <>No linked alignment for {year} <button type="button" onClick={onLatest}>Latest coverage</button></>}</div>
        </>
      ) : layer === 'territories' ? (
        historical ? <>
          <div className="legend-swatches"><span><i className="direct" />Direct territory</span>{occupied && <span><i className="occupied" />Military occupation</span>}</div>
          <div className="legend-note">Historical snapshot · {year}</div>
        </> : <div className="legend-note">{reichEnded ? 'German surrender · 1945' : focused ? `No episode snapshot for ${year}` : year < 1886 ? 'Dated polygons unavailable' : year <= lastHistoricalYear ? 'Boundaries on 1 January' : 'Present-day reference outlines'}</div>
      ) : (
        <>
          <div className="legend-swatches">
            <span>Lower</span><div className="scale-swatches">{colors.map((color) => <i key={color} style={{ backgroundColor: color }} />)}</div><span>Higher</span>
            <span><i className="missing" />No score</span>
          </div>
          <div className="legend-note">{year < 1886 ? 'Dated polygons unavailable' : `${count} mapped areas with a score`}</div>
        </>
      )}
    </section>
  );
}

function LayerControls({ layer, network, frame, feature, manifest, onFeature, onLayer, onEpisode, focus, dates, year, onYear }: {
  layer: Layer; network: boolean; frame: NetworkFrame | null; feature?: NetworkFeature; manifest: NetworkIndex | null;
  onFeature: (id: string) => void; onLayer: (layer: Layer) => void; onEpisode: (episode: Episode) => void;
  focus?: Episode; dates: number[]; year: number; onYear: (year: number) => void;
}) {
  const features = manifest?.features.map(([id, label]) => ({ id, label }))
    ?? layers.filter(({ id }) => isCompassLayer(id));
  return (
    <aside className="network-controls surface" aria-label={network ? 'Government network controls' : 'Map layers'}>
      <label htmlFor="atlas-feature">Color by</label>
      <select id="atlas-feature" value={network || isCompassLayer(layer) ? feature?.[0] ?? layer : layer} onChange={(event) => {
        const choice = event.target.value;
        if (features.some(({ id }) => id === choice)) onFeature(choice);
        else onLayer(choice as Layer);
      }}>
        <optgroup label="Shared features">
          {features.map(({ id, label }) => <option value={id} key={id}>{label}</option>)}
        </optgroup>
        {!network && <optgroup label="Optional layers">
          {optionalLayers.map(({ id, label }) => <option value={id} key={id}>{label}{id === 'territories' ? '' : ' (archived)'}</option>)}
        </optgroup>}
      </select>
      {network && frame && <a className="network-download" href={dataUrl(`network/${frame.year}.json`)} download={`glolitics-network-${frame.year}.json`}>Graph JSON</a>}
      {network && manifest && <a className="network-download" href={manifest.method}>Graph schema & sources</a>}
      {!network && layer === 'territories' && (
        <div className="episodes">
          <p>Historical snapshots</p>
          <div className="episode-options">
            {episodes.map((item) => (
              <button key={item.id} type="button" aria-pressed={focus?.id === item.id} onClick={() => onEpisode(item)}>{item.label}</button>
            ))}
          </div>
          {focus && <div className="snapshot-years" aria-label={`${focus.label} snapshots`}>
            {dates.map((date) => <button key={date} type="button" aria-pressed={year === date} onClick={() => onYear(date)}>{date}</button>)}
          </div>}
        </div>
      )}
    </aside>
  );
}

function SnapshotEvidence({ snapshots }: { snapshots: HistoricalExtent[] }) {
  return (
    <div className="snapshot-evidence">
      {snapshots.map((entry) => (
        <article key={entry.id}>
          <div><h3>{entry.kind === 'occupied' ? 'Military occupation' : entry.label}</h3><span>{entry.date}</span></div>
          <p>{entry.ruler}</p>
          <p>{entry.note}</p>
          <div className="source-links">
            <a href={entry.source} target="_blank" rel="noreferrer">{entry.sourceLabel} <ArrowUpRight size={13} /></a>
            {entry.reviewSource && <a href={entry.reviewSource} target="_blank" rel="noreferrer">Corroborating source</a>}
            {entry.licenseUrl && <a href={entry.licenseUrl} target="_blank" rel="noreferrer">Reuse terms</a>}
          </div>
        </article>
      ))}
    </div>
  );
}

export function App() {
  const initial = useMemo(getInitialView, []);
  const [requestedYear, setYear] = useState(initial.year ?? 2020);
  const [layer, setLayer] = useState<Layer>(initial.layer);
  const [networkMode, setNetworkMode] = useState(initial.network);
  const [featureId, setFeatureId] = useState(initial.feature);
  const [selection, setSelection] = useState<MapSelection | null>(() => {
    if (/^(gw|ref):.+/.test(initial.node)) return {
      id: initial.area ?? '', label: '', code: initial.node.slice(initial.node.indexOf(':') + 1), reference: initial.node.startsWith('ref:'),
    };
    return initial.area ? { id: initial.area, label: '' } : null;
  });
  const [focus, setFocus] = useState(initial.episode);
  const [atlas, setAtlas] = useState<AtlasData | null>(null);
  const [issue, setIssue] = useState('');
  const [records, setRecords] = useState<{ area: string; entries: RecordEntry[] } | null>(null);
  const [recordIssue, setRecordIssue] = useState('');
  const [modelEvidence, setModelEvidence] = useState<Record<string, EstimateEvidence> | null>(null);
  const [modelEvidenceFailed, setModelEvidenceFailed] = useState(false);
  const [parties, setParties] = useState<{ area: string; years: PartyYears } | null>(null);
  const [showAll, setShowAll] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [shareStatus, setShareStatus] = useState('');
  const dialog = useRef<HTMLDialogElement>(null);
  const shared = networkMode || isCompassLayer(layer);
  const nextFrame = atlas && requestedYear < atlas.catalog.lastYear ? requestedYear + 1 : undefined;
  const graph = useNetwork(Boolean(atlas && shared), requestedYear, nextFrame);
  const frame = shared ? graph.frame : null;
  const year = frame?.year ?? requestedYear;
  const column = Math.max(0, graph.index?.features.findIndex(([id]) => id === featureId) ?? 0);
  const feature = shared ? graph.index?.features[column] : undefined;
  const nodes = useMemo(() => new Map((frame?.nodes ?? []).map((node) => [node.id, node])), [frame]);
  const exactId = selection?.code ? `${selection.reference ? 'ref' : 'gw'}:${selection.code}` : '';
  const exactNode = nodes.get(exactId);
  const selectedId = selection?.id || exactNode?.area || '';
  useEffect(() => {
    if (!exactNode?.area || selection?.id) return;
    setSelection((current) => current && current === selection ? { ...current, id: exactNode.area } : current);
  }, [exactNode?.area, selection]);
  const territory = atlas?.catalog.territories.find((entry) => entry.id === selectedId);
  const areaNodes = selectedId ? frame?.nodes.filter((node) => node.area === selectedId) : undefined;
  const graphNode = exactNode ?? (areaNodes?.length === 1 ? areaNodes[0] : undefined);
  const graphMap = useMemo(() => networkMode && frame && feature ? networkGeometry(frame, feature, column, graphNode?.id ?? '') : null,
    [networkMode, frame, feature, column, graphNode?.id]);
  const graphOptions = useMemo(() => networkMode ? [...(frame?.nodes ?? [])].sort((a, b) => a.label.localeCompare(b.label)) : [], [networkMode, frame]);


  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    Promise.all([
      readData<Catalog>('index.json', signal),
      readData<MapData>('world.json', signal),
      readData<Measures>('scores.json', signal),
      readData<Alignments>('alignment.json', signal),
      readData<HistoricalData>('historical-extents.json', signal),
      readData<CompassDataset>('compass.json', signal),
      readData<CompassReference>('compass-reference.json', signal),
    ]).then(([catalog, geodata, measures, alignments, historical, compass, reference]) => {
      setAtlas({ catalog, geodata, measures, alignments, historical, compass, reference });
      const latest = Math.max(...Object.keys(alignments.years).map(Number));
      setYear(Math.min(catalog.lastYear, Math.max((initial.network || isCompassLayer(initial.layer)) ? compass.modelStart : firstYear, initial.year ?? (isCompassLayer(initial.layer) ? compass.defaultYear : latest))));
      setSelection((value) => value && (value.code || catalog.territories.some((entry) => entry.id === value.id)) ? value : null);
    }).catch((error: unknown) => { if (!signal.aborted) setIssue(String(error)); });
    return () => controller.abort();
  }, [initial]);

  useEffect(() => {
    if (!territory) return;
    const controller = new AbortController();
    readData<RecordEntry[]>(`territories/${territory.id}.json`, controller.signal).then((entries) => {
      setRecords({ area: territory.id, entries });
    }).catch(() => {
      if (!controller.signal.aborted) setRecordIssue(territory.id);
    });
    return () => controller.abort();
  }, [territory]);

  const hasPartyPositions = atlas?.compass.partyAreas.includes(selectedId) ?? false;
  useEffect(() => {
    if (!hasPartyPositions) return;
    const controller = new AbortController();
    readData<PartyYears>(`parties/${selectedId}.json`, controller.signal).then((years) => {
      setParties({ area: selectedId, years });
    }).catch(() => { if (!controller.signal.aborted) setParties(null); });
    return () => controller.abort();
  }, [hasPartyPositions, selectedId]);

  useEffect(() => {
    if (!atlas) return;
    const url = new URL(location.href);
    url.searchParams.set('year', String(year));
    url.searchParams.set('layer', layer);
    if (selectedId) url.searchParams.set('area', selectedId);
    else url.searchParams.delete('area');
    if (networkMode) url.searchParams.set('view', 'network');
    else url.searchParams.delete('view');
    if (shared) url.searchParams.set('feature', feature?.[0] ?? featureId);
    else url.searchParams.delete('feature');
    if (shared && (exactId || (networkMode && graphNode?.id))) url.searchParams.set('node', exactId || graphNode!.id);
    else url.searchParams.delete('node');
    if (focus && !networkMode && layer === 'territories') url.searchParams.set('episode', focus.id);
    else url.searchParams.delete('episode');
    history.replaceState(null, '', url.href);
  }, [atlas, year, layer, selectedId, focus, networkMode, shared, feature, featureId, exactId, graphNode?.id]);

  const episodeDates = useMemo(() => {
    const dates = new Set(atlas?.historical.features.filter((feature) => feature.properties.episode === focus?.id)
      .map((feature) => feature.properties.year));
    if (focus?.id === 'nazi-germany') dates.add(reichEndYear);
    return Array.from(dates).sort((a, b) => a - b);
  }, [atlas, focus]);

  useEffect(() => {
    if (!playing || !atlas) return;
    if (shared && graph.error) {
      setPlaying(false);
      return;
    }
    if (shared && frame?.year !== requestedYear) return;
    const timer = window.setTimeout(() => {
      const next = layer === 'territories' && focus
        ? episodeDates.find((date) => date > year)
        : year < atlas.catalog.lastYear ? year + 1 : undefined;
      if (next === undefined) setPlaying(false);
      else {
        setYear(next);
        setShowAll(false);
      }
    }, layer === 'territories' && focus ? 1350 : 240);
    return () => clearTimeout(timer);
  }, [playing, year, atlas, focus, episodeDates, layer, shared, graph.error, frame, requestedYear]);

  function select(candidate: MapSelection | null) {
    setShowAll(false);
    setRecordIssue('');
    setSelection(candidate);
  }

  function changeYear(value: number) {
    setPlaying(false);
    setYear(value);
    setShowAll(false);
  }

  function selectNode(id: string) {
    const node = nodes.get(id);
    select(node ? { id: node.area, label: node.label, code: id.slice(id.indexOf(':') + 1), reference: node.geography === 'reference' } : null);
  }

  function toggleNetwork() {
    setFocus(undefined);
    if (!isCompassLayer(layer)) chooseFeature(featureId);
    setNetworkMode(!networkMode);
  }

  function chooseFeature(id: string) {
    setFeatureId(id);
    setLayer(id === 'authority' ? 'authority' : 'economic');
    setFocus(undefined);
    if (requestedYear < compassStart) setYear(compassStart);
  }

  function chooseLayer(value: Layer) {
    setPlaying(false);
    setLayer(value);
    if (value !== 'territories') setFocus(undefined);
  }

  function chooseEpisode(episode: Episode) {
    const dates = atlas?.historical.features.filter((feature) => feature.properties.episode === episode.id)
      .map((feature) => feature.properties.year) ?? [];
    setFocus(episode);
    select({ id: episode.territory, label: episode.label });
    if (dates.length) changeYear(Math.min(...dates));
  }

  function togglePlay() {
    if (playing) {
      setPlaying(false);
      return;
    }
    if (layer === 'territories' && focus && year >= (episodeDates.at(-1) ?? 0)) setYear(episodeDates[0] ?? year);
    else if (requestedYear >= (atlas?.catalog.lastYear ?? requestedYear)) setYear(networkMode || isCompassLayer(layer) ? compassStart : firstYear);
    setPlaying(true);
  }

  async function share() {
    try {
      await navigator.clipboard.writeText(location.href);
      setShareStatus('View link copied');
    } catch {
      setShareStatus('Copy the link from your address bar');
    }
  }

  const scores = atlas ? countryScores(atlas.measures, year) : emptyScores;
  const alignmentYear = atlas?.alignments.years[year] ?? emptyAlignment;
  const alignment = useMemo(() => {
    if (!atlas || year > lastHistoricalYear) return alignmentYear;
    return Object.fromEntries(Object.entries(atlas.alignments.historicalCodes).flatMap(([code, iso]) =>
      alignmentYear[iso] ? [[code, alignmentYear[iso]]] : []));
  }, [atlas, year, alignmentYear]);
  const latestAlignment = atlas ? Math.max(...Object.keys(atlas.alignments.years).map(Number)) : year;
  const measure = layers.find((item) => item.id === layer) ?? layers[0];
  const compassFrame = atlas?.compass.frames[year];
  const styles = useMemo(() => {
    const dated: Record<string, FeatureStyle | undefined> = {};
    const references: Record<string, FeatureStyle | undefined> = {};
    if (frame && feature && !networkMode) {
      for (const [code, record] of Object.entries(frame.coveredReferences ?? {})) {
        references[code] = featureStyle(record, feature, column);
      }
      for (const node of frame.nodes) {
        const [prefix, code] = node.id.split(':');
        (prefix === 'gw' ? dated : references)[code] = featureStyle(node, feature, column);
      }
    }
    return { dated, references };
  }, [frame, feature, column, networkMode]);
  const date = year * 10000 + (shared ? 1231 : 101);
  const visibleShapes = atlas?.geodata.boundaries.features.filter(({ properties }) => properties.from <= date && properties.to >= date && (shared || properties.from >= 18860101)) ?? [];
  const matchingShapes = visibleShapes.filter(({ properties }) => selection?.code && !selection.reference
    ? properties.code === selection.code : Boolean(selectedId && properties.id === selectedId));
  const selectedShape = matchingShapes.length === 1 ? matchingShapes[0].properties : undefined;
  const datedNode = !selection?.reference && selectedShape ? nodes.get(`gw:${selectedShape.code}`) : undefined;
  const referenceCode = (selection?.reference && selection.code) || territory?.iso || territory?.id || '';
  const featureRecord = datedNode ?? nodes.get(`ref:${referenceCode}`) ?? frame?.coveredReferences?.[referenceCode];
  const datedUnit = datedNode?.unit;
  const unitId = datedUnit || (!datedNode ? referenceCode : '');
  const sourceUnit = unitId ? compassFrame?.units[unitId] : undefined;
  const unit: CompassUnit | undefined = featureRecord ? {
    ...sourceUnit,
    m: { ...sourceUnit?.m, ...Object.fromEntries(featureRecord.compass.flatMap((proof, i) =>
      proof?.source === 'estimate' ? [[i === 0 ? 'x' : 'y', [featureRecord.vector[i], proof.strength, proof.record]]] : [])) },
  } : sourceUnit;

  const usesModel = shared && (networkMode ? graphNode : featureRecord)?.compass.some((proof) => proof?.source === 'estimate');
  useEffect(() => {
    if (!usesModel || modelEvidence || modelEvidenceFailed) return;
    const controller = new AbortController();
    readData<Record<string, EstimateEvidence>>('compass-model-evidence.json', controller.signal)
      .then(setModelEvidence)
      .catch(() => { if (!controller.signal.aborted) setModelEvidenceFailed(true); });
    return () => controller.abort();
  }, [usesModel, modelEvidence, modelEvidenceFailed]);

  const electionParties = parties?.area === selectedId ? parties.years[year] ?? [] : [];
  const index = layers.findIndex((entry) => entry.id === layer);
  const reading = selectedShape ? scores[selectedShape.code]?.[index] : territory && year > lastHistoricalYear ? scores[territory.iso]?.[index] : undefined;
  const party = selectedShape ? alignment[selectedShape.code] : territory && year > lastHistoricalYear ? alignmentYear[territory.iso] : undefined;
  const mappedReference = (atlas?.catalog.territories ?? []).flatMap((entry) => {
    const style = styles.references[entry.iso || entry.id];
    return style ? [style] : [];
  });
  const classified = networkMode ? frame?.nodes.filter((node) => node.vector[column] != null).length ?? 0
    : shared ? mappedReference.length : visibleShapes.filter(({ properties }) =>
      layer === 'alignment' ? alignment[properties.code] : scores[properties.code]?.[index] != null).length;
  const datedCount = visibleShapes.filter(({ properties }) => Object.hasOwn(styles.dated, properties.code)).length;
  const snapshots = layer === 'territories'
    ? atlas?.historical.features.filter(({ properties }) => properties.year === year && (!focus || properties.episode === focus.id)) ?? []
    : [];
  const detailSnapshots = selection?.extent
    ? snapshots.filter(({ properties }) => properties.episode === selection.extent?.episode)
    : snapshots.filter(({ properties }) => episodes.find((item) => item.id === properties.episode)?.territory === selectedId);
  const reichEnded = layer === 'territories' && focus?.id === 'nazi-germany' && year === reichEndYear;
  const selectedLabel = focus?.territory === selectedId && layer === 'territories'
    ? focus.label : datedNode?.label || (selection?.code && selectedShape && !selection.reference ? selectedShape.label : '')
      || territory?.name || exactNode?.label || selection?.label || '';
  const allRecords = records?.area === selectedId ? records.entries : undefined;
  const active = useMemo(() => recordsInYear(allRecords ?? [], year), [allRecords, year]);

  return (
    <main className="atlas-shell" aria-label="Glolitics historical atlas">
      {atlas && <AtlasMap data={atlas.geodata} history={atlas.historical} reference={atlas.reference} year={year} layer={layer} scores={scores}
        alignment={alignment} datedStyles={styles.dated} referenceStyles={styles.references} selected={selectedId} selectedCode={selection?.reference ? '' : selection?.code ?? ''}
        focus={networkMode ? undefined : focus} onSelect={select} network={graphMap} networkMode={networkMode} onNetworkSelect={selectNode} />}
      <header className="toolbar">
        <a className="wordmark surface" href={location.pathname} aria-label="Glolitics atlas home"><Compass size={22} /> Glolitics</a>
        {atlas && networkMode && <div className="place-picker surface">
          <Search size={16} />
          <select aria-label="Explore a government node" value={graphNode?.id ?? ''} onChange={(event) => selectNode(event.target.value)}>
            <option value="">Explore a government node</option>
            {graphOptions.map((node) => <option key={node.id} value={node.id}>{node.label}</option>)}
          </select>
        </div>}
        {atlas && !networkMode && <div className="place-picker surface">
          <Search size={16} />
          <select aria-label="Explore a territory" value={selectedId} onChange={(event) => {
            const id = event.target.value;
            select(id ? { id, label: '' } : null);
          }}>
            <option value="">Explore a territory</option>
            {atlas.catalog.territories.map((entry) => <option key={entry.id} value={entry.id}>{entry.name}</option>)}
          </select>
        </div>}
        <div className="toolbar-actions surface">
          <button type="button" className="network-toggle" title="Government network" aria-label="Government network" aria-pressed={networkMode} onClick={toggleNetwork}><Network size={20} /> <span>Network</span></button>
          <button type="button" title="Sources & methodology" aria-label="Sources & methodology" onClick={() => dialog.current?.showModal()}><CircleHelp size={20} /></button>
          <button type="button" title="Copy view link" aria-label="Copy view link" onClick={share}><Link2 size={20} /></button>
        </div>
      </header>

      {issue && <p role="alert" className="load-note surface">The atlas data could not load. <button onClick={() => location.reload()}>Reload the page</button></p>}
      {!atlas && !issue && <p className="load-note surface" role="status">Loading the atlas…</p>}

      {atlas && <LayerControls layer={layer} network={networkMode} frame={frame} feature={feature} manifest={graph.index}
        onFeature={chooseFeature} onLayer={chooseLayer} onEpisode={chooseEpisode} focus={focus} dates={episodeDates} year={year} onYear={changeYear} />}
      {atlas && shared && graph.error && <p className="load-note surface" role="alert">{graph.error} <button type="button" onClick={graph.retry}>Retry</button></p>}
      {atlas && shared && (!frame || !feature) && !graph.error && <p className="load-note surface" role="status">Loading features…</p>}
      {atlas && networkMode && graph.index && frame && graphNode && <NetworkEvidence frame={frame} index={graph.index} node={graphNode} estimates={modelEvidence}
        onSelect={selectNode} onClose={() => select(null)} />}
      {atlas && !networkMode && <>
        {selection && (
          <aside className="details surface" aria-label="Territory evidence">
            <div className="place-summary">
              <div><p>{territory?.region || 'Mapped territory'} · {year}</p><h2>{selectedLabel}</h2></div>
              <button type="button" aria-label="Close territory evidence" onClick={() => select(null)}><X size={20} /></button>
            </div>
            {detailSnapshots.length > 0 && <SnapshotEvidence snapshots={detailSnapshots.map((feature) => feature.properties)} />}
            {layer === 'territories' && focus && detailSnapshots.length === 0 && selectedId === focus.territory &&
              <p className="record-caption inset">{reichEnded
                ? <>Germany surrendered in May 1945. The colored overlay ends with its 1944 snapshot. <a href={reichEndSource}>USHMM chronology</a></>
                : <>No sourced snapshot for this episode in {year}.</>}</p>}
            {layer === 'alignment' && (
              <div className="indicator">
                <div><h3>Government alignment</h3><span>
                  {party && <i style={{ backgroundColor: alignmentColors[party.category] }} />}
                  {party ? alignmentLabels[party.category] : 'Unknown'}
                </span></div>
                <p>{party ? [party.party, party.leader || party.cabinet].filter(Boolean).join(' · ') : 'No linked governing party alignment for this area and year.'}</p>
                <a href={party?.sourceUrl || atlas.alignments.source.url} target="_blank" rel="noreferrer">ParlGov · 1 January <ArrowUpRight size={13} /></a>
              </div>
            )}
            {shared && feature?.[2] === -1 && <CompassEvidence key={`${selectedId}-${year}`} compass={atlas.compass}
              unit={unit} year={year} parties={electionParties} parlGovUrl={atlas.alignments.source.url}
              modelEvidence={modelEvidence} reference={!datedNode} evidenceFailed={modelEvidenceFailed} />}
            {shared && feature?.[2] === 0 && graph.index && featureRecord && <FeatureEvidence index={graph.index} record={featureRecord} estimates={modelEvidence} />}
            {!shared && layer !== 'territories' && layer !== 'alignment' && (
              <div className="indicator">
                <div><h3>{measure.label}</h3><span>{reading == null ? 'No data' : reading.toFixed(2)}</span></div>
                <p>{reading == null ? 'No linked score for this area and year.' : measure.description}</p>
                <a href={vdem} target="_blank" rel="noreferrer">V-Dem v16 {reading == null ? '' : '· scale 0–1'} <ArrowUpRight size={13} /></a>
              </div>
            )}
            <div className="rulers">
              <h3>{detailSnapshots.length ? 'Additional authority records' : 'Authority records'}</h3>
              <p className="record-caption">Documented for part or all of {year}. Select a name to see its evidence.</p>
              {!selectedId ? <p className="record-caption">Choose a territory to look up authority records.</p>
                : recordIssue === selectedId ? <p className="record-caption" role="status">Authority records could not load.</p>
                : !allRecords ? <p className="record-caption" role="status">Loading authority records…</p>
                : !active.length ? <p className="record-caption">{detailSnapshots.length ? 'No additional records for this area and year.' : 'No dated authority records for this year in the selected area.'}</p>
                : <>
                  <div className="authority-list">{(showAll ? active : active.slice(0, 4)).map((entry) => <Authority key={entry.id} record={entry} />)}</div>
                  {active.length > 4 && <button className="more" onClick={() => setShowAll(!showAll)}>{showAll ? 'Show fewer records' : `Show all ${active.length} records`}</button>}
                </>}
            </div>
          </aside>
        )}
      </>}
      {atlas && (!shared || (feature && frame)) && <Legend layer={layer} year={year} count={classified}
        estimateCount={mappedReference.filter((point) => point.strength < 1).length} datedCount={datedCount} historical={snapshots.length > 0}
        occupied={snapshots.some(({ properties }) => properties.kind === 'occupied')} focused={Boolean(focus)} reichEnded={reichEnded}
        onLatest={() => changeYear(latestAlignment)} feature={feature} network={networkMode ? frame ?? undefined : undefined} />}
      {atlas && <Timeline year={year} cursor={requestedYear} startYear={shared ? atlas.compass.modelStart : firstYear}
        lastYear={atlas.catalog.lastYear} playing={playing} onPlay={togglePlay} onChange={changeYear} />}
      {shareStatus && <button className="toast surface" role="status" onClick={() => setShareStatus('')}>{shareStatus}</button>}
      <Sources dialog={dialog} alignment={atlas?.alignments.source} />
    </main>
  );
}
