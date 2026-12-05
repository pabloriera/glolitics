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
] as const;

export const alignmentColors = { left: '#397ddc', center: '#fffdf5', right: '#d95856' } as const;
export const alignmentLabels = { left: 'Left', center: 'Center', right: 'Right' } as const;

export type Layer = typeof layers[number]['id'];
export type Alignment = {
  category: keyof typeof alignmentColors;
  party: string;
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
export type MapSelection = { id: string; label: string; code?: string; extent?: HistoricalExtent };
export type Territory = { id: string; name: string; iso: string; region: string };
export type Catalog = {
  lastYear: number;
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
  endStatus: string;
  attestations: number[];
  direct: boolean;
  citations: Citation[];
};

export type Shape = {
  label: string;
  id: string;
  code: string;
  from: number;
  to: number;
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

export function recordsInYear(records: RecordEntry[], year: number) {
  return records.filter(({ start, end, endStatus, attestations }) => {
    if (attestations.includes(year)) return true;
    return start[0] !== null && start[0] <= year &&
      ((end[1] !== null && end[1] >= year) || endStatus === 'ongoing' ||
        (endStatus === 'unknown' && start[1] === year && start[0] === year));
  }).sort((left, right) => {
    const priority = (record: RecordEntry) =>
      (record.basis === 'claim-to-authority' ? 8 : 0) +
      (record.direct ? 0 : 2) +
      (['head-of-state', 'head-of-government', 'monarch', 'king', 'sultan', 'collective-executive', 'president', 'elected-president'].includes(record.roleType) ? 0 : 4);
    return priority(left) - priority(right) ||
      (right.start[0] ?? 0) - (left.start[0] ?? 0) || left.actor.localeCompare(right.actor);
  });
}

export function recordedDates(record: RecordEntry) {
  return `${record.start[2] || 'Unknown start'} – ${record.end[2] || (record.endStatus === 'ongoing' ? 'ongoing in the source' : 'unknown end')}`;
}
