import { useEffect, useRef, useState } from 'react';
import { LocateFixed, Minus, Plus } from 'lucide-react';
import { Map, setWorkerUrl, type ExpressionSpecification, type FilterSpecification, type GeoJSONSource } from 'maplibre-gl';
import type { NetworkGeometry } from './network';
import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?url';
import { alignmentColors, colors, compassColors, episodes, isCompassLayer, lastHistoricalYear, layers, type Alignment, type CompassReference, type HistoricalData, type HistoricalExtent, type Layer, type MapData, type MapSelection, type Measure, type Shape } from './data';

setWorkerUrl(workerUrl);
const world = { center: [4, 17] as [number, number], bearing: 0, pitch: 0 };
const fillId = 'jurisdiction-fill';
const historicalFill = 'historical-fill';
const referenceFill = 'reference-fill';
const referenceDots = 'reference-points';
const uncertaintyImage = 'weak-evidence';
const networkNodes = 'network-nodes';
const networkLayers = ['network-dated-links', 'network-reference-links', networkNodes];
const emptyGeo: GeoJSON.FeatureCollection = { type: 'FeatureCollection', features: [] };
const unscored = '#4c5d6d';

type Props = {
  data: MapData;
  history: HistoricalData;
  reference: CompassReference;
  year: number;
  layer: Layer;
  scores: Record<string, Measure>;
  alignment: Record<string, Alignment>;
  coordinates: Record<string, [number, number]>;
  referenceCoordinates: Record<string, [number, number]>;
  selected: string;
  focus: typeof episodes[number] | undefined;
  onSelect: (candidate: MapSelection) => void;
  network: NetworkGeometry | null;
  onNetworkSelect: (id: string) => void;
};

function zoomFor(container: HTMLElement) {
  return Math.max(-1.25, Math.min(1.7, Math.log2(Math.min(container.clientWidth / 475, container.clientHeight / 400))));
}

function propertyMatch<T extends string | number>(field: string, entries: [string, T][], fallback: T): ExpressionSpecification | T {
  const [first, ...rest] = entries;
  return first ? ['match', ['get', field], ...first, ...rest.flat(), fallback] : fallback;
}

const landColor = '#354c59';

function channels(color: string) {
  return [1, 3, 5].map((start) => Number.parseInt(color.slice(start, start + 2), 16));
}

function colorFor([value, strength]: [number, number], palette: readonly string[]) {
  const middle = channels(palette[1]);
  const end = channels(palette[value < 0 ? 0 : 2]);
  const background = channels(landColor);
  const alpha = 0.30 + 0.70 * strength;
  const rgb = middle.map((component, index) => {
    const score = component + Math.abs(value) * (end[index] - component);
    return Math.round(background[index] + alpha * (score - background[index]));
  });
  return `rgb(${rgb.join(',')})`;
}

function weakEvidenceTile() {
  const width = 8;
  const data = new Uint8Array(width * width * 4);
  for (let y = 0; y < width; y++) {
    for (let x = 0; x < width; x++) {
      if ((x + y) % width === 0) data.set([245, 248, 255, 37], (y * width + x) * 4);
    }
  }
  return { width, height: width, data };
}

export function AtlasMap({ data, history, reference, year, layer, scores, alignment, coordinates, referenceCoordinates, selected, focus, onSelect, network, onNetworkSelect }: Props) {
  const host = useRef<HTMLDivElement>(null);
  const mapRef = useRef<Map | null>(null);
  const selectRef = useRef(onSelect);
  const networkSelectRef = useRef(onNetworkSelect);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => { selectRef.current = onSelect; }, [onSelect]);
  useEffect(() => { networkSelectRef.current = onNetworkSelect; }, [onNetworkSelect]);

  useEffect(() => {
    const container = host.current;
    if (!container) return;
    let map: Map;
    try {
      map = new Map({
        container, ...world, zoom: zoomFor(container), minZoom: -1.25, maxZoom: 7,
        renderWorldCopies: false, attributionControl: false, dragRotate: false,
        pitchWithRotate: false, maxPitch: 0,
        style: {
          version: 8,
          sources: {
            land: { type: 'geojson', data: data.land },
            grid: { type: 'geojson', data: data.grid },
            boundaries: { type: 'geojson', data: data.boundaries, tolerance: 0.6 },
            history: { type: 'geojson', data: history, tolerance: 0.4 },
            reference: { type: 'geojson', data: reference, tolerance: 0.8 },
            referencePoints: { type: 'geojson', data: reference.points },
            'network-nodes': { type: 'geojson', data: emptyGeo },
            'network-links': { type: 'geojson', data: emptyGeo },
          },
          layers: [
            { id: 'sea', type: 'background', paint: { 'background-color': '#152a3a' } },
            { id: 'land', type: 'fill', source: 'land', paint: { 'fill-color': landColor } },
            { id: 'coast', type: 'line', source: 'land', paint: { 'line-color': '#7b93a0', 'line-opacity': 0.5, 'line-width': 0.8 } },
            { id: 'grid', type: 'line', source: 'grid', paint: { 'line-color': '#b3c1bf', 'line-opacity': 0.22, 'line-width': 0.6, 'line-dasharray': [2, 5] } },
            { id: referenceFill, type: 'fill', source: 'reference', layout: { visibility: 'none' }, paint: { 'fill-color': unscored, 'fill-antialias': false } },
            { id: 'reference-weak', type: 'fill', source: 'reference', layout: { visibility: 'none' } },
            { id: 'reference-line', type: 'line', source: 'reference', layout: { visibility: 'none' }, paint: {
              'line-color': '#142a37', 'line-width': 0.8, 'line-opacity': 0.8, 'line-dasharray': [2, 1],
            } },
            { id: 'reference-selection', type: 'line', source: 'reference', layout: { visibility: 'none' }, paint: { 'line-color': '#ffd08a', 'line-width': 2.2 } },
            { id: fillId, type: 'fill', source: 'boundaries', filter: ['==', ['get', 'from'], 0], paint: { 'fill-color': unscored, 'fill-antialias': false } },
            { id: 'jurisdiction-weak', type: 'fill', source: 'boundaries', layout: { visibility: 'none' } },
            { id: 'jurisdiction-line', type: 'line', source: 'boundaries', filter: ['==', ['get', 'from'], 0], paint: { 'line-color': '#152a3a', 'line-opacity': 0.8, 'line-width': ['interpolate', ['linear'], ['zoom'], 0, 0.65, 5, 1.15] } },
            { id: 'selection', type: 'line', source: 'boundaries', filter: ['==', ['get', 'from'], 0], paint: { 'line-color': '#ffd08a', 'line-width': 2.2 } },
            {
              id: historicalFill, type: 'fill', source: 'history', filter: ['==', ['get', 'year'], 0],
              layout: { 'fill-sort-key': ['match', ['get', 'kind'], 'direct', 2, 'occupied', 1, 0] },
              paint: {
                'fill-color': ['match', ['get', 'kind'], 'direct', '#f0b666', 'occupied', '#ab88cb', '#6da4b1'],
                'fill-opacity': 0.9,
              },
            },
            { id: 'historical-border', type: 'line', source: 'history', filter: ['==', ['get', 'year'], 0], paint: { 'line-color': '#f8e6d3', 'line-width': 1.6 } },
            { id: 'occupation-border', type: 'line', source: 'history', filter: ['==', ['get', 'year'], 0], paint: { 'line-color': '#e8d2fa', 'line-width': 1.6, 'line-dasharray': [2, 2] } },
            { id: referenceDots, type: 'circle', source: 'referencePoints', layout: { visibility: 'none' }, paint: {
              'circle-radius': ['interpolate', ['linear'], ['zoom'], 0, 2.2, 4, 3.8],
              'circle-stroke-width': 0.8, 'circle-stroke-color': '#456175', 'circle-color': unscored,
            } },
            ...([false, true] as const).map((reference) => ({
              id: reference ? 'network-reference-links' : 'network-dated-links', type: 'line' as const, source: 'network-links',
              filter: ['==', ['get', 'reference'], reference] as ExpressionSpecification,
              layout: { visibility: 'none' as const, 'line-sort-key': ['case', ['get', 'selected'], 1, 0] as ExpressionSpecification },
              paint: {
                'line-color': ['case', ['get', 'selected'], '#ffcf88', reference ? '#8cafc4' : '#9dd2c7'] as ExpressionSpecification,
                'line-width': ['case', ['get', 'selected'], 2.2, 1.1] as ExpressionSpecification,
                'line-opacity': ['case', ['get', 'selected'], 0.94, reference ? 0.38 : 0.64] as ExpressionSpecification,
                ...(reference ? { 'line-dasharray': [2, 2] } : {}),
              },
            })),
            { id: networkNodes, type: 'circle', source: networkNodes, layout: { visibility: 'none',
              'circle-sort-key': ['case', ['get', 'selected'], 2, ['get', 'located'], 1, 0] }, paint: {
              'circle-color': ['get', 'color'],
              'circle-opacity': ['case', ['get', 'located'], ['get', 'opacity'], 0.22],
              'circle-radius': ['interpolate', ['linear'], ['zoom'], 0, ['case', ['get', 'selected'], 7.5, 4], 4, ['case', ['get', 'selected'], 9, 6]],
              'circle-stroke-width': ['case', ['get', 'selected'], 2.5, 1.25],
              'circle-stroke-color': ['case', ['get', 'selected'], '#ffcf88', ['get', 'located'], '#152a3a', '#8ba3b4'],
            } },
          ],
        },
      });
    } catch {
      setFailed(true);
      return;
    }

    mapRef.current = map;
    map.touchZoomRotate.disableRotation();
    map.on('load', () => {
      map.addImage(uncertaintyImage, weakEvidenceTile());
      map.setPaintProperty('reference-weak', 'fill-pattern', uncertaintyImage);
      map.setPaintProperty('jurisdiction-weak', 'fill-pattern', uncertaintyImage);
      setReady(true);
    });
    map.on('error', (event) => {
      if (!map.loaded() && /worker failed/i.test(event.error.message)) setFailed(true);
    });
    map.on('click', (event) => {
      const feature = map.queryRenderedFeatures(event.point, { layers: [networkNodes, historicalFill, fillId, referenceFill, referenceDots] })[0];
      if (!feature) return;
      if (feature.layer.id === networkNodes) {
        networkSelectRef.current(String(feature.properties.id));
      } else if (feature.layer.id === historicalFill) {
        const extent = feature.properties as HistoricalExtent;
        const episode = episodes.find((entry) => entry.id === extent.episode);
        if (episode) selectRef.current({ id: episode.territory, label: extent.label, extent });
      } else {
        const shape = feature.properties as Shape;
        selectRef.current({
          id: shape.id, label: shape.label, code: shape.code,
          reference: feature.layer.id === referenceFill || feature.layer.id === referenceDots,
        });
      }
    });
    for (const id of [fillId, historicalFill, referenceFill, referenceDots, networkNodes]) {
      map.on('mouseenter', id, () => { map.getCanvas().style.cursor = 'pointer'; });
      map.on('mouseleave', id, () => { map.getCanvas().style.cursor = ''; });
    }
    const resize = new ResizeObserver(() => map.resize());
    resize.observe(container);
    return () => {
      resize.disconnect();
      map.remove();
      mapRef.current = null;
    };
  }, [data, history, reference]);

  useEffect(() => {
    const map = mapRef.current;
    if (!ready || !map?.getLayer(fillId)) return;
    const compass = !network && isCompassLayer(layer);
    for (const id of [fillId, 'jurisdiction-line', 'selection', historicalFill, 'historical-border', 'occupation-border']) {
      map.setLayoutProperty(id, 'visibility', network ? 'none' : 'visible');
    }
    for (const id of networkLayers) map.setLayoutProperty(id, 'visibility', network ? 'visible' : 'none');
    if (network) {
      for (const id of [referenceFill, 'reference-line', 'reference-selection', referenceDots, 'reference-weak', 'jurisdiction-weak']) {
        map.setLayoutProperty(id, 'visibility', 'none');
      }
      (map.getSource(networkNodes) as GeoJSONSource).setData(network.nodes);
      (map.getSource('network-links') as GeoJSONSource).setData(network.links);
      return;
    }
    const date = year * 10000 + (compass ? 1231 : 101);
    const active: ExpressionSpecification = ['all', ['<=', ['get', 'from'], date], ['>=', ['get', 'to'], date]];
    const drawn: ExpressionSpecification = compass
      ? ['all', active, ['in', ['get', 'code'], ['literal', Object.keys(coordinates)]]]
      : ['all', active, ['>=', ['get', 'from'], 18860101]];
    map.setFilter(fillId, drawn);
    map.setFilter('jurisdiction-line', drawn);
    map.setFilter('selection', ['all', drawn, ['==', ['get', 'id'], selected || 'none']]);
    const snapshot: FilterSpecification = ['all', ['==', ['get', 'year'], layer === 'territories' ? year : 0]];
    if (focus) snapshot.push(['==', ['get', 'episode'], focus.id]);
    map.setFilter(historicalFill, snapshot);
    map.setFilter('historical-border', ['all', snapshot, ['!=', ['get', 'kind'], 'occupied']]);
    map.setFilter('occupation-border', ['all', snapshot, ['==', ['get', 'kind'], 'occupied']]);
    for (const id of [referenceFill, 'reference-line', 'reference-selection', referenceDots, 'reference-weak', 'jurisdiction-weak']) {
      map.setLayoutProperty(id, 'visibility', compass ? 'visible' : 'none');
    }

    const index = layers.findIndex((entry) => entry.id === layer);
    let fill: string | ExpressionSpecification = '#617f87';
    if (compass) {
      const colorsFor = (points: Record<string, [number, number]>) => propertyMatch('code',
        Object.entries(points).map(([code, point]) => [code, colorFor(point, compassColors[layer])]), unscored);
      const weak = (points: Record<string, [number, number]>): ExpressionSpecification =>
        ['in', ['get', 'code'], ['literal', Object.entries(points).filter(([, point]) => point[1] <= 0.2).map(([code]) => code)]];
      fill = colorsFor(coordinates);
      map.setPaintProperty(referenceFill, 'fill-color', colorsFor(referenceCoordinates));
      map.setPaintProperty(referenceDots, 'circle-color', colorsFor(referenceCoordinates));
      map.setFilter('reference-weak', weak(referenceCoordinates));
      map.setFilter('jurisdiction-weak', ['all', drawn, weak(coordinates)]);
      map.setFilter('reference-selection', ['==', ['get', 'id'], selected || 'none']);
    } else if (layer === 'alignment') {
      fill = propertyMatch('code', Object.entries(alignment).map(([iso, value]) => [iso, alignmentColors[value.category]]), unscored);
    } else if (layer !== 'territories') {
      const entries = Object.entries(scores).flatMap(([code, values]): [string, number][] => {
        const reading = values[index];
        return reading == null ? [] : [[code, reading]];
      });
      const value = propertyMatch('code', entries, -1);
      fill = ['step', value, unscored, 0, colors[0], 0.2, colors[1], 0.4, colors[2], 0.6, colors[3], 0.8, colors[4]];
    }
    map.setPaintProperty(fillId, 'fill-color', fill);
  }, [ready, year, layer, scores, alignment, coordinates, referenceCoordinates, selected, focus, network]);

  useEffect(() => {
    if (!ready || !focus) return;
    const [[west, south], [east, north]] = focus.bounds;
    mapRef.current?.fitBounds([[west, south], [east, north]], {
      padding: { top: 100, bottom: 150, left: 36, right: 36 },
      maxZoom: 5, duration: matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 650,
    });
  }, [ready, focus]);

  return (
    <>
      <div ref={host} className="map-host" aria-label="Interactive world map" data-map-ready={ready} />
      {failed && <p className="map-failed">This browser could not draw the WebGL map. Use the territory list to explore the same records.</p>}
      <div className="map-tools" aria-label="Map controls">
        <button type="button" aria-label="Zoom in" onClick={() => mapRef.current?.zoomIn()}><Plus size={19} /></button>
        <button type="button" aria-label="Zoom out" onClick={() => mapRef.current?.zoomOut()}><Minus size={19} /></button>
        <button type="button" aria-label="Reset world view" onClick={() => {
          if (host.current) mapRef.current?.jumpTo({ ...world, zoom: zoomFor(host.current) });
        }}><LocateFixed size={18} /></button>
      </div>
      <span className="map-credit">Natural Earth{network ? ' · Government network' : year >= 1886 && year <= lastHistoricalYear ? ` · CShapes 2.0 · ${isCompassLayer(layer) ? '31 Dec' : '1 Jan'}` : isCompassLayer(layer) && year >= 1816 && year < 1886 ? ' · CShapes-Europe' : ' reference outlines'}</span>
    </>
  );
}
