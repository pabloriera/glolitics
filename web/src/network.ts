import { useEffect, useState } from 'react';
import type { FeatureCollection, LineString, MultiLineString, Point } from 'geojson';
import { compassColors, readData } from './data';

export type NetworkFeature = [id: string, label: string, min: number, max: number, low: string, high: string, source: string];
type Source = [title: string, url: string, license: string];
type Evidence = { scope?: string; record: string };
export type NetworkIndex = {
  version: number; scope: [number, number]; anchor: string; features: NetworkFeature[];
  sources: Record<string, Source>; method: string;
};
export type NetworkNode = {
  id: string; area: string; unit: string | null; label: string; seat: string | null; point: [number, number];
  geography: 'reference' | 'europe' | 'cshapes'; seatSource: { source?: string; title?: string; url?: string } | null;
  vector: (number | null)[]; evidence: Record<string, Evidence>; seriesNote?: [scope: string, url: string];
  compass: ({ source: string; strength: number } & Evidence | null)[];
};
export type NetworkFrame = {
  version: number; year: number; nodes: NetworkNode[]; links: [string, string, NetworkNode['geography']][];
};

type NodeStyle = { id: string; color: string; opacity: number; located: boolean; selected: boolean };
type LinkStyle = { reference: boolean; selected: boolean };
export type NetworkGeometry = { nodes: FeatureCollection<Point, NodeStyle>; links: FeatureCollection<LineString | MultiLineString, LinkStyle> };

export function useNetwork(enabled: boolean, year: number) {
  const [index, setIndex] = useState<NetworkIndex | null>(null);
  const [frame, setFrame] = useState<NetworkFrame | null>(null);
  const [error, setError] = useState('');
  useEffect(() => {
    if (!enabled || index) return;
    const request = new AbortController();
    readData<NetworkIndex>('network/index.json', request.signal).then(setIndex)
      .catch(() => { if (!request.signal.aborted) setError('The network index could not load.'); });
    return () => request.abort();
  }, [enabled, index]);
  useEffect(() => {
    if (!enabled || year < 1800) return;
    const request = new AbortController();
    setError('');
    readData<NetworkFrame>(`network/${year}.json`, request.signal).then(setFrame)
      .catch(() => { if (!request.signal.aborted) setError(`The ${year} network could not load.`); });
    return () => request.abort();
  }, [enabled, year]);
  return { index, frame: frame?.year === year ? frame : null, error };
}

const sequential = ['#566784', '#628d9a', '#8ee2c1'];
export function networkPalette(feature: NetworkFeature) {
  return feature[0] === 'economic' || feature[0] === 'authority' ? compassColors[feature[0]] : sequential;
}

function color(value: number, feature: NetworkFeature) {
  const [, , min, max] = feature;
  const position = (value - min) / (max - min);
  const palette = networkPalette(feature);
  const left = position < 0.5 ? palette[0] : palette[1];
  const right = position < 0.5 ? palette[1] : palette[2];
  const mix = (position % 0.5) * 2;
  if (position === 1) return palette[2];
  const channels = [1, 3, 5].map((i) => {
    const a = Number.parseInt(left.slice(i, i + 2), 16);
    const b = Number.parseInt(right.slice(i, i + 2), 16);
    return Math.round(a + (b - a) * mix);
  });
  return `rgb(${channels.join(',')})`;
}

function connection(start: [number, number], end: [number, number]): LineString | MultiLineString {
  const shift = end[0] - start[0];
  if (Math.abs(shift) <= 180) return { type: 'LineString', coordinates: [start, end] };
  const wrap = shift > 0 ? -180 : 180;
  const longitude = end[0] + wrap * 2;
  const latitude = start[1] + (end[1] - start[1]) * (wrap - start[0]) / (longitude - start[0]);
  return { type: 'MultiLineString', coordinates: [[start, [wrap, latitude]], [[-wrap, latitude], end]] };
}

export function networkGeometry(frame: NetworkFrame | null, feature: NetworkFeature | undefined, column: number, selected: string): NetworkGeometry {
  const nodes = frame?.nodes ?? [];
  const locations = new Map(nodes.map((node) => [node.id, node.point]));
  return {
    nodes: { type: 'FeatureCollection', features: nodes.map((node) => {
      const value = node.vector[column];
      const strength = node.compass[column]?.strength ?? 1;
      return { type: 'Feature', geometry: { type: 'Point', coordinates: node.point }, properties: {
        id: node.id, located: Boolean(node.seat), selected: node.id === selected,
        color: value == null || !feature ? '#869ba9' : color(value, feature),
        opacity: value == null ? 0.44 : 0.44 + 0.56 * strength,
      } };
    }) },
    links: { type: 'FeatureCollection', features: (frame?.links ?? []).flatMap(([a, b, geography]) => {
      const start = locations.get(a);
      const end = locations.get(b);
      return start && end ? [{ type: 'Feature' as const, geometry: connection(start, end), properties: {
        reference: geography === 'reference', selected: a === selected || b === selected,
      } }] : [];
    }) },
  };
}
