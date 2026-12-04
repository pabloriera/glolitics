import { useEffect, useRef, useState } from 'react';
import { LocateFixed, Minus, Plus } from 'lucide-react';
import { Map, Marker, setWorkerUrl, type ExpressionSpecification, type FilterSpecification } from 'maplibre-gl';
import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?url';
import { colors, lastHistoricalYear, layers, type Layer, type MapData, type Measure, type Shape } from './data';

setWorkerUrl(workerUrl);

const world = { center: [12, 19] as [number, number], bearing: 0, pitch: 0 };
const fillId = 'jurisdiction-fill';
const pilotLocations = [
  { id: 'm49-250', label: 'France', location: [2.4, 47.1] },
  { id: 'm49-196', label: 'Cyprus', location: [33.35, 35.1] },
  { id: 'm49-096', label: 'Brunei', location: [114.7, 4.5] },
  { id: 'm49-484', label: 'Mexico', location: [-102, 23.7] },
] as const;

type Props = {
  data: MapData;
  year: number;
  layer: Layer;
  scores: Record<string, Measure>;
  selected: string;
  onSelect: (candidate: { id: string; label: string; code?: string }) => void;
};

function zoomFor(container: HTMLElement) {
  return Math.max(-1, Math.min(1.7, Math.log2(container.clientWidth / 485)));
}

export function AtlasMap({ data, year, layer, scores, selected, onSelect }: Props) {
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
        container, ...world, zoom: zoomFor(container), minZoom: -1, maxZoom: 7,
        renderWorldCopies: false, attributionControl: false, dragRotate: false,
        pitchWithRotate: false, maxPitch: 0, cooperativeGestures: true,
        style: {
          version: 8,
          sources: {
            land: { type: 'geojson', data: data.land },
            grid: { type: 'geojson', data: data.grid },
            boundaries: { type: 'geojson', data: data.boundaries, tolerance: 0.6 },
          },
          layers: [
            { id: 'sea', type: 'background', paint: { 'background-color': '#e9eeee' } },
            { id: 'land', type: 'fill', source: 'land', paint: { 'fill-color': '#d7dfdb' } },
            { id: 'coast', type: 'line', source: 'land', paint: { 'line-color': '#acbeb9', 'line-width': 0.7 } },
            { id: 'grid', type: 'line', source: 'grid', paint: { 'line-color': '#6b928d', 'line-opacity': 0.2, 'line-width': 0.6, 'line-dasharray': [2, 4] } },
            { id: fillId, type: 'fill', source: 'boundaries', filter: ['==', ['get', 'from'], 0], paint: { 'fill-color': '#adc6bc', 'fill-antialias': false } },
            { id: 'jurisdiction-line', type: 'line', source: 'boundaries', filter: ['==', ['get', 'from'], 0], paint: { 'line-color': '#f4f3e7', 'line-opacity': 0.8, 'line-width': ['interpolate', ['linear'], ['zoom'], 0, 0.65, 5, 1.15] } },
            { id: 'selection', type: 'line', source: 'boundaries', filter: ['==', ['get', 'from'], 0], paint: { 'line-color': '#ad5934', 'line-width': 2.2 } },
          ],
        },
      });
    } catch {
      setFailed(true);
      return;
    }

    mapRef.current = map;
    map.touchZoomRotate.disableRotation();
    const markerNodes = pilotLocations.map(({ id, label, location }) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'place-pin';
      button.dataset.territory = id;
      button.setAttribute('aria-label', `Inspect ${label} on the map`);
      button.textContent = label;
      button.addEventListener('click', () => selectRef.current({ id, label }));
      return new Marker({ element: button, anchor: 'left' }).setLngLat([...location]).addTo(map);
    });
    map.on('load', () => setReady(true));
    map.on('error', (event) => {
      if (!map.loaded() && /worker failed/i.test(event.error.message)) setFailed(true);
    });
    map.on('click', fillId, (event) => {
      const shape = event.features?.[0]?.properties as Shape | undefined;
      if (shape) selectRef.current({ id: shape.id, label: shape.label, code: shape.code });
    });
    map.on('mouseenter', fillId, () => { map.getCanvas().style.cursor = 'pointer'; });
    map.on('mouseleave', fillId, () => { map.getCanvas().style.cursor = ''; });
    const resize = new ResizeObserver(() => map.resize());
    resize.observe(container);
    return () => {
      resize.disconnect();
      markerNodes.forEach((marker) => marker.remove());
      map.remove();
      mapRef.current = null;
    };
  }, [data]);

  useEffect(() => {
    const map = mapRef.current;
    if (!ready || !map?.getLayer(fillId)) return;
    const date = year * 10000 + 101;
    const active: FilterSpecification = ['all', ['<=', ['get', 'from'], date], ['>=', ['get', 'to'], date]];
    map.setFilter(fillId, active);
    map.setFilter('jurisdiction-line', active);
    map.setFilter('selection', ['all', active, ['==', ['get', 'id'], selected || 'none']]);
    const index = layers.findIndex((entry) => entry.id === layer);
    const entries = Object.entries(scores).flatMap(([code, values]): [string, number][] => {
      const reading = values[index];
      return reading == null ? [] : [[code, reading]];
    });
    let fill: string | ExpressionSpecification = layer === 'territories' ? '#adc6bc' : '#c6cfca';
    const [first, ...rest] = entries;
    if (layer !== 'territories' && first) {
      const match: ExpressionSpecification = ['match', ['get', 'code'], ...first, ...rest.flat(), -1];
      fill = ['step', match, '#c6cfca', 0, colors[0], 0.2, colors[1], 0.4, colors[2], 0.6, colors[3], 0.8, colors[4]];
    }
    map.setPaintProperty(fillId, 'fill-color', fill);
    for (const pin of host.current?.querySelectorAll<HTMLButtonElement>('.place-pin') ?? []) {
      pin.classList.toggle('selected', pin.dataset.territory === selected);
    }
  }, [ready, year, layer, scores, selected]);

  return (
    <div className="map-frame">
      <div ref={host} className="map-host" aria-label="Interactive world map" data-map-ready={ready} />
      {failed && <div className="map-failed">This browser could not draw the WebGL map. Use the territory list to explore the same records.</div>}
      <div className="map-tools" aria-label="Map controls">
        <button type="button" aria-label="Zoom in" onClick={() => mapRef.current?.zoomIn()}><Plus size={19} /></button>
        <button type="button" aria-label="Zoom out" onClick={() => mapRef.current?.zoomOut()}><Minus size={19} /></button>
        <button type="button" aria-label="Reset world view" onClick={() => {
          if (host.current) mapRef.current?.jumpTo({ ...world, zoom: zoomFor(host.current) });
        }}><LocateFixed size={18} /></button>
      </div>
      <span className="map-credit">Natural Earth{year < 1886 ? '' : year <= lastHistoricalYear ? ' · CShapes 2.0' : ' reference outlines'}</span>
    </div>
  );
}
