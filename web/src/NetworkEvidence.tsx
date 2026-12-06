import { ArrowUpRight, MapPin, X } from 'lucide-react';
import type { ReactNode } from 'react';
import { displayDate, strengthLabel, type EstimateEvidence } from './data';
import type { FeatureRecord, NetworkFrame, NetworkIndex, NetworkNode } from './network';

const unitLabel = { cshapes: 'Dated CShapes polity or dependency', europe: 'Dated European polity', reference: 'Present-day reference boundaries' };

const reviewLabels: Record<string, string> = {
  'withhold': 'Incompatible source',
  'insufficient-evidence': 'No confirmed selection',
  'reference-only': 'Reference estimate only',
};

function sourceLink(index: NetworkIndex, source: string) {
  const [title, url] = index.sources[source];
  return <a href={url} target="_blank" rel="noreferrer">{title} <ArrowUpRight size={12} /></a>;
}

export function NetworkEvidence({ frame, index, node, estimates, authorities, feature, onSelect, onClose }: {
  frame: NetworkFrame; index: NetworkIndex; node: NetworkNode; estimates: Record<string, EstimateEvidence> | null;
  authorities?: ReactNode;
  feature: string;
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
    <FeatureEvidence index={index} record={node} estimates={estimates} feature={feature} />
    <details className="axis-reading" open>
      <summary>Land neighbors ({neighbors.length})</summary>
      {neighbors.length ? <ul className="network-neighbors">{neighbors.map(([id, kind]) => <li key={id}>
        <button type="button" onClick={() => onSelect(id)}>{names.get(id)}</button>
        <small>{kind === 'reference' ? 'Reference' : 'Dated'}</small>
      </li>)}</ul> : <p>No land link in this year's graph.</p>}
    </details>
    {authorities}
  </aside>;
}

export function FeatureEvidence({ index, record, estimates, feature }: {
  index: NetworkIndex; record: FeatureRecord; estimates: Record<string, EstimateEvidence> | null;
  feature: string;
}) {
  return <>
    <details className="axis-reading" open>
      <summary>Feature vector</summary>
      <dl className="network-vector">
        {index.features.map(([id, label], column) => {
          const value = record.vector[column];
          const proof = record.compass[column];
          return <div key={id} data-feature={id}><dt>{label}</dt>
            <dd>{value == null ? '—' : `${proof && proof.strength < 1 ? '≈' : ''}${value.toFixed(2)}`}</dd></div>;
        })}
      </dl>
    </details>
    <details className="axis-reading">
      <summary>Feature sources</summary>
      {record.seriesNote && <div className="network-source"><p>{record.seriesNote[0]}</p>
        <a href={record.seriesNote[1]} target="_blank" rel="noreferrer">Governing history <ArrowUpRight size={12} /></a></div>}
      {record.compass.map((proof, column) => {
        if (!proof) return null;
        const estimate = proof.source === 'estimate' ? estimates?.[proof.record] : undefined;
        return <div className="network-source" key={index.features[column][0]}>
          <p><strong>{index.features[column][1]}</strong> · {strengthLabel(proof.strength)}</p>
          {(estimate?.scope ?? proof.scope) && <p>{estimate?.scope ?? proof.scope}</p>}
          {proof.asOf && <p>{displayDate(proof.asOf)}</p>}
          {estimate ? <><p>{estimate.note}</p><a href={estimate.url} target="_blank" rel="noreferrer">{estimate.title} <ArrowUpRight size={12} /></a></>
            : sourceLink(index, proof.source)}
        </div>;
      })}
      {Object.entries(record.evidence).map(([source, evidence]) => <div className="network-source" key={source}>
        <p>{evidence.scope} · {evidence.record}</p>{sourceLink(index, source)}
      </div>)}
      <p>A dash marks an unlinked or missing feature value.</p>
    </details>
    <FeatureReviewEvidence index={index} record={record} feature={feature} />
  </>;
}

export function FeatureReviewEvidence({ index, record, feature }: { index: NetworkIndex; record: FeatureRecord; feature: string }) {
  const key = record.reviews?.[feature];
  const review = key ? index.reviews?.[key] : undefined;
  const label = index.features.find(([id]) => id === feature)?.[1];
  if (!review || !label) return null;
  const withheld = record.withheldFeatures?.[feature];

  return <details className="axis-reading">
    <summary>Territory review</summary>
    <div className="network-source" key={review.id}>
      <p><strong>{label}</strong> · {review.anchorYear ? `Reviewed estimate from ${review.anchorYear}`
        : reviewLabels[review.method] ?? index.sources[review.method]?.[0] ?? 'Selected source'}</p>
      <p>{review.scope} · {review.from === review.through ? review.from : `${review.from}–${review.through}`}</p>
      <p>{review.rationale}</p>
      <a href={review.url} target="_blank" rel="noreferrer">{review.title} <ArrowUpRight size={12} /></a>
      <p>{review.locator}</p>
    </div>
    {feature === 'economic' && record.economicAlternatives?.map(([value, source, holder]) => (
      <div className="network-source" key={source}>
        <p><strong>Alternative economic reading</strong> · {value.toFixed(2)} · {holder}</p>
        {sourceLink(index, source)}
      </div>
    ))}
    {withheld && <div className="network-source">
      <p><strong>Original source value</strong> · {withheld[0].toFixed(2)}</p>
      {sourceLink(index, withheld[1])}
    </div>}
  </details>;
}
