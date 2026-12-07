import { ArrowUpRight } from 'lucide-react';
import { axisReading, displayDate, strengthLabel, compassMethod, gliSource, institutionalSource, partySource, type Compass, type CompassUnit, type Estimate, type EstimateEvidence, type PartyPosition } from './data';

function signed(value: number) {
  return value > 0 ? `+${value.toFixed(2)}` : value.toFixed(2);
}

function reading(value: number | null | undefined) {
  return value == null ? 'Unknown' : signed(value);
}

const estimateMethods: Record<string, string> = {
  'documented-proxy': 'Documented proxy',
  interpolation: 'Interpolated from nearby years',
  'same-tenure': 'Extrapolated within a documented tenure',
  'reviewed-carry': 'Reviewed extrapolation within the same scope',
  'regional-prior': 'Regional reference estimate',
  'world-prior': 'World reference estimate',
  'neutral-prior': 'Uninformed reference prior',
};

function ModelEvidence({ estimate, evidence, failed }: {
  estimate: Estimate; evidence?: EstimateEvidence; failed: boolean;
}) {
  if (!evidence) return <p>{failed ? 'Estimate evidence is listed in the published method and data.' : 'Loading estimate evidence…'}</p>;
  const period = evidence.from === evidence.through ? evidence.from : `${evidence.from}–${evidence.through}`;
  return <>
    <p><strong>{estimateMethods[evidence.method] ?? 'Modeled estimate'}</strong> · {strengthLabel(estimate[1])}</p>
    <p>{evidence.scope}{evidence.from != null ? ` · Evidence ${period}` : ''}</p>
    <p>{evidence.note}</p>
    {evidence.sampleSize != null && <p>{evidence.sampleSize} contributing {evidence.sampleSize === 1 ? 'observation' : 'observations'}</p>}
    {evidence.range?.[0] != null && evidence.range?.[1] != null &&
      <p>Proxy range {signed(evidence.range[0])} to {signed(evidence.range[1])}</p>}
    {evidence.locator && <p>{evidence.locator}</p>}
    <a href={evidence.url} target="_blank" rel="noreferrer">{evidence.title} <ArrowUpRight size={12} /></a>
  </>;
}

export function CompassEvidence({ compass, unit, year, parties, parlGovUrl, modelEvidence, reference, evidenceFailed, authorityScope }: {
  compass: Compass; unit?: CompassUnit; year: number; parties: PartyPosition[]; parlGovUrl: string;
  modelEvidence: Record<string, EstimateEvidence> | null; reference: boolean; evidenceFailed: boolean;
  authorityScope?: string;
}) {
  const x = unit?.x;
  const y = unit?.y;
  const economicPoint = axisReading(unit, 'x');
  const authorityPoint = axisReading(unit, 'y');
  const estimatedX = unit?.m?.x;
  const estimatedY = unit?.m?.y;
  const coordinates = [['Economic left–right', economicPoint], ['Liberty–authority', authorityPoint]] as const;
  const programme = x?.[1] === 'policy' ? compass.programmes[x[3]] : undefined;

  return (
    <section className="compass-evidence" aria-label="Political compass evidence">
      <div className="compass-card">
        <h3>Political compass</h3>
        {reference && <p className="reference-note">Present-day geographic reference</p>}
        <div className="compass-numbers">
          {coordinates.map(([label, axis]) => {
            return <div key={label}><small>{label}</small>
              <strong>{axis && axis[1] < 1 ? '≈' : ''}{reading(axis?.[0])}</strong>
              {axis && <small className="coordinate-strength">{strengthLabel(axis[1])}</small>}
            </div>;
          })}
        </div>
        {economicPoint && authorityPoint && <div className="compass-plot" role="img" aria-label={`Compass point, economy ${signed(economicPoint[0])}, authority ${signed(authorityPoint[0])}`}>
          <span className="plot-north">Authority</span><span className="plot-south">Liberty</span>
          <span className="plot-west">Left</span><span className="plot-east">Right</span>
          <i className="plot-point" style={{ left: `${50 + 50 * economicPoint[0]}%`, top: `${50 - 50 * authorityPoint[0]}%`, opacity: 0.4 + 0.6 * Math.min(economicPoint[1], authorityPoint[1]) }} />
        </div>}
      </div>
      <details className="axis-reading" open>
        <summary>Economic evidence</summary>
        {x ? <>
          <p><strong>{x[2]}</strong>{x[1] === 'gli' && x[3] && !['none', 'not applicable'].includes(x[3]) ? ` · ${x[3]}` : ''}</p>
          {x[1] === 'policy' && programme ? <>
            <p>Reviewed government programme · {displayDate(x[4])}</p>
            <ul className="policy-list">
              {programme.records.filter((row) => row.from <= x[4] && x[4] <= row.through).map((row) => (
                <li key={row.observation}>
                  <p>{row.summary}</p>
                  <small>{row.domain.replaceAll('-', ' ')} · {row.date} · {row.locator}</small>
                  <p>{row.rationale}</p>
                  <a href={row.url} target="_blank" rel="noreferrer">{row.title} <ArrowUpRight size={12} /></a>
                </li>
              ))}
            </ul>
            <a href={compassMethod} target="_blank" rel="noreferrer">Coding rubric <ArrowUpRight size={12} /></a>
          </> : x[1] === 'gli' ? <>
            <p>Published {x[4] === 'hog' ? 'head-of-government' : 'effective leader'} category · 31 December</p>
            <a href={gliSource} target="_blank" rel="noreferrer">Global Leader Ideology · COW {x[5]} <ArrowUpRight size={12} /></a>
          </> : x[1] === 'parlgov' && <>
            <p>Governing-party estimate · {x[3]} · ParlGov state–market {x[4]} · {displayDate(x[5])}</p>
            <a href={parlGovUrl} target="_blank" rel="noreferrer">ParlGov cabinet and party data <ArrowUpRight size={12} /></a>
          </>}
        </> : estimatedX ? <ModelEvidence estimate={estimatedX} evidence={modelEvidence?.[estimatedX[2]]} failed={evidenceFailed} />
          : <p>No economic reading for this map scope.</p>}
      </details>
      {unit?.cabinet && <details className="axis-reading" open={!x || undefined}>
        <summary>Cabinet observation · July {year}</summary>
        <ul className="policy-list">
          {unit.cabinet.map(([id, name, role, party]) => (
            <li key={id}><strong>{name}</strong><p>{role}{party ? ` · ${party}` : ''}</p>
              <small>WhoGov record {id}</small></li>
          ))}
        </ul>
        <a href="https://doi.org/10.18710/OLPOZK" target="_blank" rel="noreferrer">WhoGov v4 cabinet snapshot <ArrowUpRight size={12} /></a>
      </details>}
      <details className="axis-reading">
        <summary>Liberty–authority evidence</summary>
        {y ? <>
          <p>{y[4]} · Country-year institutions</p>
          {authorityScope && <p>{authorityScope}</p>}
          {y[1] != null && y[2] != null && <p>Reported uncertainty {signed(y[1])} to {signed(y[2])}</p>}
          <a href={institutionalSource} target="_blank" rel="noreferrer">V-Dem v16 · {y[3]} · Liberal component index <ArrowUpRight size={12} /></a>
        </> : estimatedY ? <ModelEvidence estimate={estimatedY} evidence={modelEvidence?.[estimatedY[2]]} failed={evidenceFailed} />
          : <p>No institutional reading for this map scope.</p>}
      </details>
      {parties.length > 0 && <details className="axis-reading party-readings">
        <summary>Party positions at elections ({parties.length})</summary>
        <p>V-Party economic positions and pre-election anti-pluralism.</p>
        <ul className="policy-list">
          {parties.map(([id, name, when, econ, authority], index) => (
            <li key={`${id}-${when}-${index}`}><strong>{name}</strong><small>{when} · V-Party {id}</small>
              <p>Economy {reading(econ)} · Anti-pluralism {reading(authority)}</p>
            </li>
          ))}
        </ul>
        <a href={partySource} target="_blank" rel="noreferrer">V-Party v2 codebook <ArrowUpRight size={12} /></a>
      </details>}
    </section>
  );
}
