import { ArrowUpRight } from 'lucide-react';
import { compassMethod, gliSource, institutionalSource, partySource, type Compass, type CompassUnit, type PartyPosition } from './data';

function signed(value: number) {
  return value > 0 ? `+${value.toFixed(2)}` : value.toFixed(2);
}

function reading(value: number | null | undefined) {
  return value == null ? 'Unknown' : signed(value);
}

export function CompassEvidence({ compass, unit, year, parties, parlGovUrl }: {
  compass: Compass; unit?: CompassUnit; year: number; parties: PartyPosition[]; parlGovUrl: string;
}) {
  const x = unit?.x;
  const y = unit?.y;
  const date = `${year}-12-31`;
  const programme = x?.[1] === 'policy' ? compass.programmes[x[3]] : undefined;

  return (
    <section className="compass-evidence" aria-label="Political compass evidence">
      <div className="compass-card">
        <h3>Political compass</h3>
        <div className="compass-numbers">
          <div><small>Economic left–right</small><strong>{reading(x?.[0])}</strong></div>
          <div><small>Liberty–authority</small><strong>{reading(y?.[0])}</strong></div>
        </div>
        {x && y && <div className="compass-plot" role="img" aria-label={`Compass point, economy ${signed(x[0])}, authority ${signed(y[0])}`}>
          <span className="plot-north">Authority</span><span className="plot-south">Liberty</span>
          <span className="plot-west">Left</span><span className="plot-east">Right</span>
          <i className="plot-point" style={{ left: `${50 + 50 * x[0]}%`, top: `${50 - 50 * y[0]}%` }} />
        </div>}
      </div>
      <details className="axis-reading" open>
        <summary>Economic evidence</summary>
        {x ? <>
          <p><strong>{x[2]}</strong>{x[1] === 'gli' && x[3] && !['none', 'not applicable'].includes(x[3]) ? ` · ${x[3]}` : ''}</p>
          {programme ? <>
            <p>Reviewed government programme · 31 December</p>
            <ul className="policy-list">
              {programme.records.filter((row) => row.from <= date && date <= row.through).map((row) => (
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
          </> : <>
            <p>Governing-party estimate · {x[3]} · ParlGov state–market {x[4]}</p>
            <a href={parlGovUrl} target="_blank" rel="noreferrer">ParlGov cabinet and party data <ArrowUpRight size={12} /></a>
          </>}
        </> : <p>No usable economic assessment for this area and year.</p>}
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
          {y[1] != null && y[2] != null && <p>Reported uncertainty {signed(y[1])} to {signed(y[2])}</p>}
          <a href={institutionalSource} target="_blank" rel="noreferrer">V-Dem v16 · {y[3]} · Liberal component index <ArrowUpRight size={12} /></a>
        </> : <p>No usable institutional assessment for this area and year.</p>}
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
