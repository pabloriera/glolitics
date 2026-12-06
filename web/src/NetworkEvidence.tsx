import { ArrowDownToLine, ArrowUpRight, MapPin, X } from 'lucide-react';
import { dataUrl, strengthLabel, type EstimateEvidence } from './data';
import { networkPalette, type NetworkFeature, type NetworkFrame, type NetworkIndex, type NetworkNode } from './network';

const unitLabel = { cshapes: 'Dated CShapes polity or dependency', europe: 'Dated European polity', reference: 'Present-day reference boundaries' };

export function NetworkControls({ frame, index, active, onChange }: {
  frame: NetworkFrame | null; index: NetworkIndex; active: NetworkFeature; onChange: (choice: string) => void;
}) {
  const known = frame?.nodes.filter((node) => node.seat).length ?? 0;
  const column = index.features.indexOf(active);
  const measured = frame?.nodes.filter((node) => node.vector[column] != null).length ?? 0;
  return <section className="network-controls surface" aria-label="Government network controls">
    <label htmlFor="network-feature">Color by</label>
    <select id="network-feature" value={active[0]} onChange={(event) => onChange(event.target.value)}>
      {index.features.map(([id, label]) => <option key={id} value={id}>{label}</option>)}
    </select>
    {frame && <a className="network-download" href={dataUrl(`network/${frame.year}.json`)} download={`glolitics-network-${frame.year}.json`}>
      <ArrowDownToLine size={14} /> Graph JSON
    </a>}
    <div className="network-legend">
      <div className="compass-legend"><span>{active[4]}</span>
        <i style={{ background: `linear-gradient(90deg, ${networkPalette(active).join(', ')})` }} /><span>{active[5]}</span></div>
      <span>● Dated or reference capital · ○ Area locator</span>
      <span>━ Dated border · ┄ Reference border</span>
      {frame && <><span>{frame.nodes.length} nodes · {known} seats · {frame.links.length} land links</span>
        {measured !== frame.nodes.length && <span>{measured} nodes with the selected feature</span>}</>}
      <a href={index.method} target="_blank" rel="noreferrer">Graph schema & sources <ArrowUpRight size={12} /></a>
    </div>
  </section>;
}

function sourceLink(index: NetworkIndex, source: string) {
  const [title, url] = index.sources[source];
  return <a href={url} target="_blank" rel="noreferrer">{title} <ArrowUpRight size={12} /></a>;
}

export function NetworkEvidence({ frame, index, node, estimates, onSelect, onClose }: {
  frame: NetworkFrame; index: NetworkIndex; node: NetworkNode; estimates: Record<string, EstimateEvidence> | null;
  onSelect: (id: string) => void; onClose: () => void;
}) {
  const names = new Map(frame.nodes.map(({ id, label }) => [id, label]));
  const neighbors = frame.links.flatMap(([a, b, kind]) => a === node.id ? [[b, kind]] : b === node.id ? [[a, kind]] : []);
  neighbors.sort(([left], [right]) => (names.get(left) ?? '').localeCompare(names.get(right) ?? ''));
  return <aside className="details surface network-details" aria-label="Government node evidence">
    <div className="place-summary">
      <div><p>{frame.year} · {unitLabel[node.geography]}</p><h2>{node.label}</h2></div>
      <button type="button" aria-label="Close government node evidence" onClick={onClose}><X size={20} /></button>
    </div>
    <div className="network-seat">
      <p><MapPin size={14} /> {node.seat ?? 'Area locator · seat undocumented'}</p>
      {node.seatSource?.source && sourceLink(index, node.seatSource.source)}
      {node.seatSource?.url && <a href={node.seatSource.url} target="_blank" rel="noreferrer">{node.seatSource.title} <ArrowUpRight size={12} /></a>}
    </div>
    <details className="axis-reading" open>
      <summary>Feature vector</summary>
      <dl className="network-vector">
        {index.features.map(([id, label], column) => {
          const value = node.vector[column];
          const proof = node.compass[column];
          return <div key={id} data-feature={id}><dt>{label}</dt>
            <dd>{value == null ? '—' : `${proof && proof.strength < 1 ? '≈' : ''}${value.toFixed(2)}`}</dd></div>;
        })}
      </dl>
    </details>
    <details className="axis-reading">
      <summary>Feature sources</summary>
      {node.seriesNote && <div className="network-source"><p>{node.seriesNote[0]}</p>
        <a href={node.seriesNote[1]} target="_blank" rel="noreferrer">Governing history <ArrowUpRight size={12} /></a></div>}
      {node.compass.map((proof, column) => {
        if (!proof) return null;
        const estimate = proof.source === 'estimate' ? estimates?.[proof.record] : undefined;
        return <div className="network-source" key={index.features[column][0]}>
          <p><strong>{index.features[column][1]}</strong> · {strengthLabel(proof.strength)}</p>
          {(estimate?.scope ?? proof.scope) && <p>{estimate?.scope ?? proof.scope}</p>}
          {estimate ? <><p>{estimate.note}</p><a href={estimate.url} target="_blank" rel="noreferrer">{estimate.title} <ArrowUpRight size={12} /></a></>
            : sourceLink(index, proof.source)}
        </div>;
      })}
      {Object.entries(node.evidence).map(([source, evidence]) => <div className="network-source" key={source}>
        <p>{evidence.scope} · {evidence.record}</p>{sourceLink(index, source)}
      </div>)}
      <p>A dash marks an unlinked or missing feature value.</p>
    </details>
    <details className="axis-reading" open>
      <summary>Land neighbors ({neighbors.length})</summary>
      {neighbors.length ? <ul className="network-neighbors">{neighbors.map(([id, kind]) => <li key={id}>
        <button type="button" onClick={() => onSelect(id)}>{names.get(id)}</button>
        <small>{kind === 'reference' ? 'Reference' : 'Dated'}</small>
      </li>)}</ul> : <p>No land link in this year's graph.</p>}
    </details>
  </aside>;
}
