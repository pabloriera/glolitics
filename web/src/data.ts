import type { FeatureCollection, Geometry } from 'geojson';

export const firstYear = 1526;
export const lastHistoricalYear = 2019;
export const colors = ['#efe6c8', '#c4ce9b', '#8eb69b', '#528980', '#24585e'] as const;

export const layers = [
  { id: 'democracy', label: 'Electoral democracy', variable: 'v2x_polyarchy', description: 'Competitive elections, broad suffrage and freedom to organize.' },
  { id: 'liberties', label: 'Civil liberties', variable: 'v2x_civlib', description: 'Protection from political violence and freedom in public and private life.' },
  { id: 'constraints', label: 'Judicial constraints', variable: 'v2x_jucon', description: 'Judicial checks on the executive and respect for court decisions.' },
  { id: 'territories', label: 'Territories & rulers', variable: '', description: 'Dated boundaries and the people or institutions who governed.' },
  { id: 'alignment', label: 'Government alignment', variable: '', description: 'Left, center, or right based on the head of government’s party.' },
  { id: 'economic', label: 'Economic left–right', variable: '', description: 'Public intervention and social protection through to greater market allocation.' },
  { id: 'authority', label: 'Liberty–authority', variable: '', description: 'Civil liberties, equality before law, and constraints on executive power.' },
] as const;

export const alignmentColors = { left: '#397ddc', center: '#fffdf5', right: '#d95856' } as const;
export const alignmentLabels = { left: 'Left', center: 'Center', right: 'Right' } as const;

export type Layer = typeof layers[number]['id'];
export type CompassLayer = 'economic' | 'authority';
export function isCompassLayer(layer: Layer): layer is CompassLayer {
  return layer === 'economic' || layer === 'authority';
}
export const compassColors = {
  economic: ['#387acd', '#fff8e9', '#d75758'],
  authority: ['#39aaa9', '#f0e2c7', '#d27736'],
} as const;

export type EconomicCoordinate =
  | [number, 'policy', string, string, string]
  | [number, 'gli', string, string, string, string]
  | [number, 'parlgov', string, string, number, string];
export type AuthorityCoordinate = [number, number | null, number | null, string, string];
export type CabinetObservation = [string, string, string, string | null, number | null];
export const compassStart = 1800;
export type Axis = 'x' | 'y';
export type Estimate = [value: number, strength: number, evidence: string];
export type EstimateEvidence = {
  method: string; title: string; url: string; scope: string; note: string; locator?: string;
  from?: number; through?: number; sampleSize?: number; range?: [number | null, number | null];
};
export type CompassUnit = {
  x?: EconomicCoordinate; y?: AuthorityCoordinate; tenure?: string; cabinet?: CabinetObservation[];
  m?: Partial<Record<Axis, Estimate>>;
};
export function axisReading(unit: CompassUnit | undefined, axis: Axis): [number, number] | undefined {
  const observed = unit?.[axis];
  if (observed) return [observed[0], 1];
  const modeled = unit?.m?.[axis];
  return modeled ? [modeled[0], modeled[1]] : undefined;
}
export function strengthLabel(strength: number) {
  if (strength === 1) return 'Source coordinate';
  if (strength > 0.4) return 'Moderate confidence';
  if (strength > 0.2) return 'Low confidence';
  return 'Very low confidence';
}
export type CompassFrame = { units: Record<string, CompassUnit>; gw: Record<string, string> };
export type PolicyEvidence = {
  observation: string; domain: string; direction: number; from: string; through: string;
  summary: string; rationale: string; source: string; title: string; url: string; locator: string; date: string;
};
export type Compass = {
  version: string; modelStart: number; defaultYear: number; frames: Record<string, CompassFrame>;
  programmes: Record<string, { iso: string; holder: string; records: PolicyEvidence[] }>;
  partyAreas: string[];
};
export type PartyPosition = [number, string, string, number | null, number | null, number | null, number | null];
export type PartyYears = Record<string, PartyPosition[]>;
export const compassMethod = 'https://github.com/pabloriera/glolitics/blob/main/docs/political-compass.md';
export const gliSource = 'https://doi.org/10.7910/DVN/RTLDXF';
export const institutionalSource = 'https://www.v-dem.net/documents/70/codebook_v16.pdf';
export const partySource = 'https://www.v-dem.net/documents/6/vparty_codebook_v2.pdf';
export type Alignment = {
  category: keyof typeof alignmentColors;
  party: string;
  asOf: string;
  leader?: string;
  start?: string;
  end?: string;
  score?: number;
  sourceUrl?: string;
  cabinet?: string;
  cabinetId?: number;
};
export type Alignments = {
  source: { title: string; url: string; license: string; licenseUrl: string };
  years: Record<string, Record<string, Alignment>>;
  historicalCodes: Record<string, string>;
};

export const episodes = [
  { id: 'napoleonic-france', label: 'Napoleonic France', territory: 'm49-250', bounds: [[-14, 33], [27, 57]] },
  { id: 'nazi-germany', label: 'Nazi Germany', territory: 'm49-276', bounds: [[-14, 36], [38, 63]] },
] as const;

export type HistoricalExtent = {
  id: string;
  episode: typeof episodes[number]['id'];
  label: string;
  ruler: string;
  year: number;
  date: string;
  kind: string;
  source: string;
  sourceLabel: string;
  reviewSource?: string;
  licenseUrl?: string;
  note: string;
};
export type HistoricalData = FeatureCollection<Geometry, HistoricalExtent>;
export type MapSelection = { id: string; label: string; code?: string; extent?: HistoricalExtent; reference?: boolean };
export type Territory = { id: string; name: string; iso: string; region: string };
export type Catalog = {
  lastYear: number;
  checkedThrough: string;
  lastScoreYear: number;
  territories: Territory[];
};
export type Measure = [number | null, number | null, number | null];
export type Measures = Record<string, { historical: Record<string, Measure>; modern: Record<string, Measure> }>;

export type Citation = { title: string; url: string; locator: string };
export type RecordEntry = {
  id: string;
  actor: string;
  scope: string;
  role: string;
  roleType: string;
  basis: string;
  capacity: string;
  start: [number | null, number | null, string];
  end: [number | null, number | null, string];
  startDate?: string;
  endDate?: string;
  endStatus: string;
  attestations: number[];
  attestedDates: string[];
  direct: boolean;
  citations: Citation[];
};

export type Shape = {
  label: string;
  id: string;
  code: string;
  from: number;
  to: number;
  territoryOnly?: boolean;
};
export type ReferenceShape = { id: string; code: string; label: string; reference?: boolean; referenceFrom?: number };
export type CompassReference = FeatureCollection<Geometry, ReferenceShape> & {
  points: FeatureCollection<Geometry, ReferenceShape>;
  metadata: { source: string; sourceUrl?: string };
};
export type MapData = {
  land: FeatureCollection;
  grid: FeatureCollection;
  boundaries: FeatureCollection<Geometry, Shape>;
};

export function dataUrl(file: string) {
  return `${import.meta.env.BASE_URL}data/${file}`;
}

export async function readData<T>(file: string, signal?: AbortSignal): Promise<T> {
  const response = await fetch(dataUrl(file), { signal });
  if (!response.ok) throw new Error(`Could not load ${file}`);
  return response.json();
}

export function countryScores(measures: Measures, year: number) {
  return measures[year]?.[year <= lastHistoricalYear ? 'historical' : 'modern'] ?? {};
}

export function recordsInYear(records: RecordEntry[], year: number, through: string) {
  const first = `${year}-01-01`;
  const latest = new Map<RecordEntry, string>();
  for (const record of records) {
    const { start, end, startDate, endDate, endStatus, attestations, attestedDates } = record;
    const attested = attestedDates.filter((day) => first <= day && day <= through).at(-1);
    const yearOnly = attestations.includes(year) && !attestedDates.some((day) => day.startsWith(`${year}-`));
    const overlaps = start[0] !== null && start[0] <= year && (!startDate || startDate <= through) &&
      ((end[1] !== null && end[1] >= year && (!endDate || endDate > first)) || endStatus === 'ongoing' ||
        (endStatus === 'unknown' && start[1] === year && start[0] === year));
    if (!overlaps && !attested && !yearOnly) continue;

    let day = first;
    if (overlaps) {
      if (endStatus === 'ongoing' || (end[0] !== null && end[0] > year) || (endDate && endDate > through)) {
        day = through;
      } else if (endDate && endDate > first) {
        const preceding = new Date(`${endDate}T00:00:00Z`);
        preceding.setUTCDate(preceding.getUTCDate() - 1);
        day = preceding.toISOString().slice(0, 10);
      } else if (startDate && startDate > first) {
        day = startDate;
      }
    }
    latest.set(record, attested && attested > day ? attested : day);
  }
  return [...latest.keys()].sort((left, right) => {
    const priority = (record: RecordEntry) =>
      (record.basis === 'claim-to-authority' ? 8 : 0) +
      (record.direct ? 0 : 2) +
      (['head-of-state', 'head-of-government', 'monarch', 'king', 'sultan', 'collective-executive', 'president', 'elected-president'].includes(record.roleType) ? 0 : 4);
    const scope = (record: RecordEntry) => record.basis === 'claim-to-authority' ? 2 : record.direct ? 0 : 1;
    return scope(left) - scope(right) || latest.get(right)!.localeCompare(latest.get(left)!) ||
      priority(left) - priority(right) || (right.startDate ?? '').localeCompare(left.startDate ?? '') ||
      (right.start[0] ?? 0) - (left.start[0] ?? 0) || left.actor.localeCompare(right.actor);
  });
}

export function displayDate(day: string) {
  return new Intl.DateTimeFormat('en-GB', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(`${day}T00:00:00Z`));
}

export function recordedDates(record: RecordEntry) {
  return `${record.start[2] || 'Unknown start'} – ${record.end[2] || (record.endStatus === 'ongoing' ? 'ongoing in the source' : 'unknown end')}`;
}
