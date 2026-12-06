import { useEffect, useRef, useState } from 'react';
import { LocateFixed, Minus, Plus } from 'lucide-react';
import { Map, setWorkerUrl, type ExpressionSpecification, type FilterSpecification } from 'maplibre-gl';
import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?url';
import { alignmentColors, colors, compassColors, episodes, isCompassLayer, lastHistoricalYear, layers, type Alignment, type HistoricalData, type HistoricalExtent, type Layer, type MapData, type MapSelection, type Measure, type Shape } from './data';

setWorkerUrl(workerUrl);
const world = { center: [4, 17] as [number, number], bearing: 0, pitch: 0 };
const fillId = 'jurisdiction-fill';
const historicalFill = 'historical-fill';
const unscored = '#4c5d6d';

type Props = {
  data: MapData;
  history: HistoricalData;
  year: number;
  layer: Layer;
  scores: Record<string, Measure>;
  alignment: Record<string, Alignment>;
  coordinates: Record<string, number>;
  selected: string;
  focus: typeof episodes[number] | undefined;
  onSelect: (candidate: MapSelection) => void;
};

function zoomFor(container: HTMLElement) {
  return Math.max(-1.25, Math.min(1.7, Math.log2(Math.min(container.clientWidth / 475, container.clientHeight / 400))));
}

function propertyMatch<T extends string | number>(field: string, entries: [string, T][], fallback: T): ExpressionSpecification | T {
  const [first, ...rest] = entries;
  return first ? ['match', ['get', field], ...first, ...rest.flat(), fallback] : fallback;
}

export function AtlasMap({ data, history, year, layer, scores, alignment, coordinates, selected, focus, onSelect }: Props) {
  const host = useRef<HTMLDivElement>(null);
  const mapRef = useRef<Map | null>(null);
  const selectRef = useRef(onSelect);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => { selectRef.current = onSelect; }, [onSelect]);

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
          },
          layers: [
            { id: 'sea', type: 'background', paint: { 'background-color': '#152a3a' } },
            { id: 'land', type: 'fill', source: 'land', paint: { 'fill-color': '#354c59' } },
            { id: 'coast', type: 'line', source: 'land', paint: { 'line-color': '#7b93a0', 'line-opacity': 0.5, 'line-width': 0.8 } },
            { id: 'grid', type: 'line', source: 'grid', paint: { 'line-color': '#b3c1bf', 'line-opacity': 0.22, 'line-width': 0.6, 'line-dasharray': [2, 5] } },
            { id: fillId, type: 'fill', source: 'boundaries', filter: ['==', ['get', 'from'], 0], paint: { 'fill-color': unscored, 'fill-antialias': false } },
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
          ],
        },
      });
    } catch {
      setFailed(true);
      return;
    }

    mapRef.current = map;
    map.touchZoomRotate.disableRotation();
    map.on('load', () => setReady(true));
    map.on('error', (event) => {
      if (!map.loaded() && /worker failed/i.test(event.error.message)) setFailed(true);
    });
    map.on('click', (event) => {
      const feature = map.queryRenderedFeatures(event.point, { layers: [historicalFill, fillId] })[0];
      if (!feature) return;
      if (feature.layer.id === historicalFill) {
        const extent = feature.properties as HistoricalExtent;
        const episode = episodes.find((entry) => entry.id === extent.episode);
        if (episode) selectRef.current({ id: episode.territory, label: extent.label, extent });
      } else {
        const shape = feature.properties as Shape;
        selectRef.current({ id: shape.id, label: shape.label, code: shape.code });
      }
    });
    for (const id of [fillId, historicalFill]) {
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
  }, [data, history]);

  useEffect(() => {
    const map = mapRef.current;
    if (!ready || !map?.getLayer(fillId)) return;
    const date = year * 10000 + (isCompassLayer(layer) ? 1231 : 101);
    const active: FilterSpecification = ['all', ['<=', ['get', 'from'], date], ['>=', ['get', 'to'], date]];
    map.setFilter(fillId, active);
    map.setFilter('jurisdiction-line', active);
    map.setFilter('selection', ['all', active, ['==', ['get', 'id'], selected || 'none']]);
    const snapshot: FilterSpecification = ['all', ['==', ['get', 'year'], layer === 'territories' ? year : 0]];
    if (focus) snapshot.push(['==', ['get', 'episode'], focus.id]);
    map.setFilter(historicalFill, snapshot);
    map.setFilter('historical-border', ['all', snapshot, ['!=', ['get', 'kind'], 'occupied']]);
    map.setFilter('occupation-border', ['all', snapshot, ['==', ['get', 'kind'], 'occupied']]);

    const index = layers.findIndex((entry) => entry.id === layer);
    let fill: string | ExpressionSpecification = '#617f87';
    if (isCompassLayer(layer)) {
      const [low, center, high] = compassColors[layer];
      const value = propertyMatch('code', Object.entries(coordinates), -2);
      fill = ['interpolate', ['linear'], value, -2, unscored, -1, low, 0, center, 1, high];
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
  }, [ready, year, layer, scores, alignment, coordinates, selected, focus]);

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
      <span className="map-credit">Natural Earth{year < 1886 ? '' : year <= lastHistoricalYear ? ` · CShapes 2.0 · ${isCompassLayer(layer) ? '31 Dec' : '1 Jan'}` : ' reference outlines'}</span>
    </>
  );
}
