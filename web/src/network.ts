import { useEffect, useRef, useState } from 'react';
import type { FeatureCollection, LineString, MultiLineString, Point } from 'geojson';
import { compassColors, compassStart, readData, type EconomicCoordinate } from './data';

export type NetworkFeature = [id: string, label: string, min: number, max: number, low: string, high: string, source: string];
type Source = [title: string, url: string, license: string];
type Evidence = { scope?: string; record: string };
type FeatureReview = {
  id: string; scope: string; from: number; through: number; method: string; anchorYear: number | null;
  title: string; url: string; locator: string; rationale: string;
};
export type NetworkIndex = {
  version: number; scope: [number, number]; anchor: string; features: NetworkFeature[];
  sources: Record<string, Source>; method: string; reviews: Record<string, FeatureReview>;
};
export type FeatureRecord = {
  vector: (number | null)[]; evidence: Record<string, Evidence>; seriesNote?: [scope: string, url: string];
  reviews?: Record<string, string>;
  economicAlternatives?: EconomicCoordinate[];
  withheldFeatures?: Record<string, [value: number, source: string]>;
  compass: ({ source: string; strength: number; asOf?: string } & Evidence | null)[];
};
export type NetworkNode = FeatureRecord & {
  id: string; area: string; unit: string | null; institutionUnit?: string; label: string; seat: string | null; point: [number, number];
  geography: 'reference' | 'europe' | 'cshapes'; seatSource: { source?: string; title?: string; url?: string } | null;
};
export type NetworkFrame = {
  version: number; year: number; nodes: NetworkNode[]; links: [string, string, NetworkNode['geography']][];
  coveredReferences?: Record<string, FeatureRecord>;
  foregroundReferences?: string[];
};

export type FeatureStyle = { color: string; strength: number };
type NodeStyle = { id: string; color: string; located: boolean; selected: boolean };
type LinkStyle = { reference: boolean; selected: boolean };
export type NetworkGeometry = FeatureCollection<Point | LineString | MultiLineString, NodeStyle | LinkStyle>;

export function useNetwork(enabled: boolean, requested: number, prefetch: number | undefined) {
  const [index, setIndex] = useState<NetworkIndex | null>(null);
  const [frame, setFrame] = useState<NetworkFrame | null>(null);
  const [indexError, setIndexError] = useState('');
  const [frameError, setFrameError] = useState('');
  const [retry, setRetry] = useState(0);
  const cache = useRef(new Map<number, Promise<NetworkFrame>>());

  function load(year: number) {
    const storage = cache.current;
    const cached = storage.get(year);
    if (cached) {
      storage.delete(year);
      storage.set(year, cached);
      return cached;
    }
    const pending = readData<NetworkFrame>(`network/${year}.json`).then((incoming) => {
      if (incoming.year !== year) throw new Error(`Unexpected feature year ${incoming.year}`);
      return incoming;
    }).catch((failure) => {
      if (storage.get(year) === pending) storage.delete(year);
      throw failure;
    });
    storage.set(year, pending);
    if (storage.size > 12) storage.delete(storage.keys().next().value!);
    return pending;
  }

  useEffect(() => {
    if (index) return;
    const request = new AbortController();
    setIndexError('');
    readData<NetworkIndex>('network/index.json', request.signal).then(setIndex)
      .catch(() => { if (!request.signal.aborted) setIndexError('The feature list could not load.'); });
    return () => request.abort();
  }, [index, retry]);

  useEffect(() => {
    if (!enabled || requested < compassStart) return;
    let current = true;
    setFrameError('');
    const timer = window.setTimeout(() => {
      load(requested).then((next) => {
        if (current) setFrame(next);
      }).catch(() => { if (current) setFrameError(`The ${requested} data could not load.`); });
    }, cache.current.has(requested) ? 0 : 70);
    return () => { current = false; window.clearTimeout(timer); };
  }, [enabled, requested, retry]);

  useEffect(() => {
    if (enabled && frame?.year === requested && prefetch !== undefined) void load(prefetch).catch(() => {});
  }, [enabled, frame, requested, prefetch]);

  return { index, frame, error: indexError || frameError, retry: () => setRetry((value) => value + 1) };
}

const sequential = ['#566784', '#628d9a', '#8ee2c1'];
const land = [53, 76, 89];
export const unscored = '#4c5d6d';

export function featurePalette(feature: NetworkFeature) {
  return feature[0] === 'economic' || feature[0] === 'authority' ? compassColors[feature[0]] : sequential;
}

export function featureStyle(record: FeatureRecord | undefined, feature: NetworkFeature, column: number): FeatureStyle | undefined {
  const value = record?.vector[column];
  if (value == null) return undefined;
  const [, , min, max] = feature;
  const position = (value - min) / (max - min);
  const palette = featurePalette(feature);
  const left = position < 0.5 ? palette[0] : palette[1];
  const right = position < 0.5 ? palette[1] : palette[2];
  const mix = position < 0.5 ? 2 * position : 2 * position - 1;
  const strength = record?.compass[column]?.strength ?? 1;
  const alpha = 0.30 + 0.70 * strength;
  const rgb = [1, 3, 5].map((offset, channel) => {
    const a = Number.parseInt(left.slice(offset, offset + 2), 16);
    const b = Number.parseInt(right.slice(offset, offset + 2), 16);
    return Math.round(land[channel] + alpha * (a + (b - a) * mix - land[channel]));
  });
  return { color: `rgb(${rgb.join(',')})`, strength };
}

function connection(start: [number, number], end: [number, number]): LineString | MultiLineString {
  const shift = end[0] - start[0];
  if (Math.abs(shift) <= 180) return { type: 'LineString', coordinates: [start, end] };
  const wrap = shift > 0 ? -180 : 180;
  const longitude = end[0] + wrap * 2;
  const latitude = start[1] + (end[1] - start[1]) * (wrap - start[0]) / (longitude - start[0]);
  return { type: 'MultiLineString', coordinates: [[start, [wrap, latitude]], [[-wrap, latitude], end]] };
}

export function networkGeometry(frame: NetworkFrame, feature: NetworkFeature, column: number, selected: string): NetworkGeometry {
  const locations = new Map(frame.nodes.map((node) => [node.id, node.point]));
  const lines = frame.links.flatMap(([a, b, geography]) => {
    const start = locations.get(a);
    const end = locations.get(b);
    return start && end ? [{ type: 'Feature' as const, geometry: connection(start, end), properties: {
      reference: geography === 'reference', selected: a === selected || b === selected,
    } }] : [];
  });
  return { type: 'FeatureCollection', features: [...lines, ...frame.nodes.map((node) => ({
    type: 'Feature' as const, geometry: { type: 'Point' as const, coordinates: node.point }, properties: {
      id: node.id, located: Boolean(node.seat), selected: node.id === selected,
      color: featureStyle(node, feature, column)?.color ?? unscored,
    },
  }))] };
}
