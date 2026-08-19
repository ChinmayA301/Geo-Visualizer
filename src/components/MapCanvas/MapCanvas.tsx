import { useMemo, useState } from 'react';
import DeckGL from '@deck.gl/react';
import { PathLayer, ScatterplotLayer, TextLayer } from '@deck.gl/layers';
import type { MapViewState } from '@deck.gl/core';
import Map, { NavigationControl } from 'react-map-gl/maplibre';
import 'maplibre-gl/dist/maplibre-gl.css';

import { CATEGORY_MAP } from '../../data/categories';
import { TIME_RANGE } from '../../data/eras';
import { NODES, NODE_MAP } from '../../data/nodes';
import { ORIGINS_CHAPTERS, ORIGINS_NODE_MAP, ORIGINS_ROUTE_MAP } from '../../data/origins';
import { ORIGINS_ROUTE_COLORS } from '../../data/originsVisuals';
import { EMPIRE_CHAPTERS, EMPIRE_NODE_MAP, EMPIRE_ROUTE_MAP } from '../../data/empires';
import { EMPIRE_ROUTE_COLORS } from '../../data/empiresVisuals';
import { THREADS } from '../../data/threads';
import { useAnimationFrame } from '../../hooks/useAnimationFrame';
import { useFilteredData, type VisibleNode, type VisibleThread } from '../../hooks/useFilteredData';
import { useAppStore } from '../../store/useAppStore';
import type { EmpireNode, EmpireRoute, EmpireRouteKind, OriginsNode, OriginsRoute, OriginsRouteKind } from '../../types';
import { MapTooltip } from './MapTooltip';
import './MapCanvas.css';

const MAP_STYLE = 'https://tiles.openfreemap.org/styles/dark';

const ORIGINS_NODE_COLORS: Record<OriginsNode['kind'], [number, number, number]> = {
  fossil_site: [213, 154, 112],
  contact_zone: [177, 112, 207],
  population_hub: [69, 187, 169],
  farming_center: [223, 170, 62],
  urban_center: [217, 93, 87],
  steppe_center: [91, 158, 214],
};

const EMPIRE_NODE_COLORS: Record<EmpireNode['kind'], [number, number, number]> = {
  imperial_core: [225, 91, 78],
  frontier_zone: [231, 161, 70],
  trade_hub: [54, 180, 171],
  successor_center: [151, 116, 205],
  colonial_port: [199, 102, 142],
  legacy_system: [87, 150, 217],
};

type OriginsRouteWithPath = OriginsRoute & { path: [number, number][] };
type EmpireRouteWithPath = EmpireRoute & { path: [number, number][] };
type TooltipInfo = {
  x: number;
  y: number;
  text: string;
  subtext?: string;
  mode: 'culture' | 'origins' | 'empires';
  chapterIndex?: number;
};

/** One persistent WebGL surface serves both modules, avoiding context races on mode changes and resize. */
export function MapCanvas() {
  const [tooltipInfo, setTooltipInfo] = useState<TooltipInfo | null>(null);

  const appMode = useAppStore((state) => state.appMode);
  const currentYear = useAppStore((state) => state.currentYear);
  const setCurrentYear = useAppStore((state) => state.setCurrentYear);
  const activeCategories = useAppStore((state) => state.activeCategories);
  const isPlaying = useAppStore((state) => state.isPlaying);
  const playbackSpeed = useAppStore((state) => state.playbackSpeed);
  const selectNode = useAppStore((state) => state.selectNode);
  const selectThread = useAppStore((state) => state.selectThread);
  const setPlaying = useAppStore((state) => state.setPlaying);
  const hoveredNodeId = useAppStore((state) => state.hoveredNodeId);
  const setHoveredNodeId = useAppStore((state) => state.setHoveredNodeId);
  const setHoveredThreadId = useAppStore((state) => state.setHoveredThreadId);
  const cultureViewState = useAppStore((state) => state.mapViewState);
  const setCultureViewState = useAppStore((state) => state.setMapViewState);

  const chapterIndex = useAppStore((state) => state.originsChapterIndex);
  const originsViewState = useAppStore((state) => state.originsViewState);
  const setOriginsViewState = useAppStore((state) => state.setOriginsViewState);
  const selectOriginsNode = useAppStore((state) => state.selectOriginsNode);
  const selectOriginsRoute = useAppStore((state) => state.selectOriginsRoute);
  const selectedOriginsNode = useAppStore((state) => state.selectedOriginsNode);
  const selectedOriginsRoute = useAppStore((state) => state.selectedOriginsRoute);

  const empireChapterIndex = useAppStore((state) => state.empireChapterIndex);
  const empireViewState = useAppStore((state) => state.empireViewState);
  const setEmpireViewState = useAppStore((state) => state.setEmpireViewState);
  const selectEmpireNode = useAppStore((state) => state.selectEmpireNode);
  const selectEmpireRoute = useAppStore((state) => state.selectEmpireRoute);
  const selectedEmpireNode = useAppStore((state) => state.selectedEmpireNode);
  const selectedEmpireRoute = useAppStore((state) => state.selectedEmpireRoute);

  const { visibleNodes, visibleThreads } = useFilteredData(NODES, THREADS, currentYear, activeCategories);

  useAnimationFrame(
    (deltaMs: number) => {
      const next = currentYear + (deltaMs / 1000) * playbackSpeed;
      if (next > TIME_RANGE.max) {
        setCurrentYear(TIME_RANGE.min);
        setPlaying(false);
      } else {
        setCurrentYear(next);
      }
    },
    isPlaying && appMode === 'culture'
  );

  const cultureThreadPaths = useMemo(() => visibleThreads.map((thread: VisibleThread) => {
    const sourceNode = NODE_MAP.get(thread.source);
    const targetNode = NODE_MAP.get(thread.target);
    if (!sourceNode || !targetNode) return null;
    return {
      ...thread,
      path: [sourceNode.coordinates, ...(thread.waypoints || []), targetNode.coordinates] as [number, number][],
    };
  }).filter(Boolean) as (VisibleThread & { path: [number, number][] })[], [visibleThreads]);

  const cultureLayers = useMemo(() => {
    const threadGlowLayer = new PathLayer<(VisibleThread & { path: [number, number][] })>({
      id: 'thread-glow-layer',
      visible: appMode === 'culture',
      data: cultureThreadPaths,
      getPath: (item) => item.path,
      getColor: (item) => {
        const rgb = CATEGORY_MAP.get(item.category)?.rgbColor || [255, 255, 255];
        return [...rgb, Math.floor(item.opacity * 50)] as [number, number, number, number];
      },
      getWidth: (item) => item.importance * 6 + 8,
      widthUnits: 'pixels',
      capRounded: true,
      jointRounded: true,
      updateTriggers: { getColor: [currentYear], getWidth: [currentYear] },
    });

    const threadLayer = new PathLayer<(VisibleThread & { path: [number, number][] })>({
      id: 'thread-layer',
      visible: appMode === 'culture',
      data: cultureThreadPaths,
      getPath: (item) => item.path,
      getColor: (item) => {
        const rgb = CATEGORY_MAP.get(item.category)?.rgbColor || [255, 255, 255];
        return [...rgb, Math.floor(item.opacity * 200)] as [number, number, number, number];
      },
      getWidth: (item) => item.importance * 2 + 1,
      widthUnits: 'pixels',
      capRounded: true,
      jointRounded: true,
      pickable: true,
      autoHighlight: true,
      highlightColor: [255, 255, 255, 80],
      updateTriggers: { getColor: [currentYear] },
      onClick: ({ object }) => {
        setTooltipInfo(null);
        if (object) selectThread(object);
      },
      onHover: ({ object, x, y }) => {
        setTooltipInfo(object ? {
          x, y, mode: 'culture', text: object.title,
          subtext: `${formatYear(object.startYear)} — ${formatYear(object.endYear)}`,
        } : null);
        setHoveredThreadId(object?.id ?? null);
      },
    });

    const nodeGlowLayer = new ScatterplotLayer<VisibleNode>({
      id: 'node-glow-layer',
      visible: appMode === 'culture',
      data: visibleNodes,
      getPosition: (item) => item.coordinates,
      getRadius: (item) => item.importance * 5 + (item.id === hoveredNodeId ? 12 : 9),
      getFillColor: (item) => [255, 220, 150, Math.floor(item.opacity * 40)],
      radiusUnits: 'pixels',
      updateTriggers: { getRadius: [hoveredNodeId, currentYear], getFillColor: [currentYear] },
    });

    const nodeLayer = new ScatterplotLayer<VisibleNode>({
      id: 'node-layer',
      visible: appMode === 'culture',
      data: visibleNodes,
      getPosition: (item) => item.coordinates,
      getRadius: (item) => item.importance * 3 + (item.id === hoveredNodeId ? 5 : 3),
      getFillColor: (item) => {
        const alpha = Math.floor(item.opacity * 240);
        if (item.type === 'monastery') return [163, 107, 214, alpha];
        if (item.type === 'port') return [46, 156, 224, alpha];
        if (item.type === 'trade_hub') return [235, 172, 35, alpha];
        if (item.type === 'kingdom') return [215, 59, 59, alpha];
        return [230, 210, 180, alpha];
      },
      radiusUnits: 'pixels',
      pickable: true,
      autoHighlight: true,
      highlightColor: [255, 255, 255, 80],
      updateTriggers: { getRadius: [hoveredNodeId, currentYear], getFillColor: [currentYear] },
      onClick: ({ object }) => {
        setTooltipInfo(null);
        if (object) selectNode(object);
      },
      onHover: ({ object, x, y }) => {
        setTooltipInfo(object ? {
          x, y, mode: 'culture', text: object.name,
          subtext: `${object.type} · ${formatYear(object.startYear)} — ${formatYear(object.endYear)}`,
        } : null);
        setHoveredNodeId(object?.id ?? null);
      },
    });

    return [threadGlowLayer, threadLayer, nodeGlowLayer, nodeLayer];
  }, [appMode, cultureThreadPaths, currentYear, hoveredNodeId, selectNode, selectThread, setHoveredNodeId, setHoveredThreadId, visibleNodes]);

  const originsChapter = ORIGINS_CHAPTERS[chapterIndex];
  const originsNodes = useMemo(
    () => originsChapter.nodeIds.map((id) => ORIGINS_NODE_MAP.get(id)).filter(Boolean) as OriginsNode[],
    [originsChapter]
  );
  const originsRoutes = useMemo(
    () => originsChapter.routeIds.map((id) => ORIGINS_ROUTE_MAP.get(id)).filter(Boolean)
      .map((route) => ({ ...route, path: buildOriginsPath(route as OriginsRoute) })) as OriginsRouteWithPath[],
    [originsChapter]
  );

  const originsLayers = useMemo(() => {
    const routeGlow = new PathLayer<OriginsRouteWithPath>({
      id: `origins-route-glow-${originsChapter.id}`,
      visible: appMode === 'origins',
      data: originsRoutes,
      getPath: (route) => route.path,
      getColor: (route) => [...ORIGINS_ROUTE_COLORS[route.kind], route.id === selectedOriginsRoute?.id ? 105 : 42],
      getWidth: (route) => route.id === selectedOriginsRoute?.id ? 15 : 10,
      widthUnits: 'pixels',
      capRounded: true,
      jointRounded: true,
    });

    const routeLayer = new PathLayer<OriginsRouteWithPath>({
      id: `origins-routes-${originsChapter.id}`,
      visible: appMode === 'origins',
      data: originsRoutes,
      getPath: (route) => route.path,
      getColor: (route) => [...ORIGINS_ROUTE_COLORS[route.kind], route.evidenceLevel === 'contested' ? 135 : 220],
      getWidth: (route) => route.id === selectedOriginsRoute?.id ? 5 : 3,
      widthUnits: 'pixels',
      capRounded: true,
      jointRounded: true,
      pickable: true,
      autoHighlight: true,
      highlightColor: [255, 255, 255, 80],
      onClick: ({ object }) => {
        setTooltipInfo(null);
        if (object) selectOriginsRoute(object);
      },
      onHover: ({ object, x, y }) => setTooltipInfo(object ? {
        x, y, mode: 'origins', chapterIndex, text: object.title,
        subtext: `${evidenceLabel(object.evidenceLevel)} · ${routeKindLabel(object.kind)}`,
      } : null),
      updateTriggers: { getWidth: [selectedOriginsRoute?.id] },
    });

    const nodeGlow = new ScatterplotLayer<OriginsNode>({
      id: `origins-node-glow-${originsChapter.id}`,
      visible: appMode === 'origins',
      data: originsNodes,
      getPosition: (node) => node.coordinates,
      getRadius: (node) => node.id === selectedOriginsNode?.id ? 18 : 12,
      getFillColor: (node) => [...ORIGINS_NODE_COLORS[node.kind], node.id === selectedOriginsNode?.id ? 85 : 40],
      radiusUnits: 'pixels',
      updateTriggers: { getRadius: [selectedOriginsNode?.id], getFillColor: [selectedOriginsNode?.id] },
    });

    const nodeLayer = new ScatterplotLayer<OriginsNode>({
      id: `origins-nodes-${originsChapter.id}`,
      visible: appMode === 'origins',
      data: originsNodes,
      getPosition: (node) => node.coordinates,
      getRadius: (node) => node.id === selectedOriginsNode?.id ? 8 : 6,
      getFillColor: (node) => [...ORIGINS_NODE_COLORS[node.kind], 245],
      getLineColor: [244, 237, 218, 170],
      getLineWidth: 1,
      stroked: true,
      radiusUnits: 'pixels',
      lineWidthUnits: 'pixels',
      pickable: true,
      autoHighlight: true,
      highlightColor: [255, 255, 255, 75],
      onClick: ({ object }) => {
        setTooltipInfo(null);
        if (object) selectOriginsNode(object);
      },
      onHover: ({ object, x, y }) => setTooltipInfo(object ? {
        x, y, mode: 'origins', chapterIndex, text: object.name,
        subtext: `${originsNodeKindLabel(object.kind)} · ${evidenceLabel(object.evidenceLevel)}`,
      } : null),
      updateTriggers: { getRadius: [selectedOriginsNode?.id] },
    });

    const labels = new TextLayer<OriginsNode>({
      id: `origins-labels-${originsChapter.id}`,
      visible: appMode === 'origins',
      data: originsNodes,
      getPosition: (node) => node.coordinates,
      getText: (node) => SHORT_LABELS[node.id] ?? node.name,
      getColor: [229, 224, 210, 210],
      getSize: 11,
      getPixelOffset: (node) => originsLabelOffset(node.id),
      getTextAnchor: 'middle',
      getAlignmentBaseline: 'bottom',
      fontFamily: 'Inter, sans-serif', // Established project typeface; retained for visual continuity.
      fontWeight: 600,
      fontSettings: { sdf: true },
      outlineWidth: 3,
      outlineColor: [8, 12, 19, 220],
      sizeUnits: 'pixels',
      pickable: false,
    });

    return [routeGlow, routeLayer, nodeGlow, nodeLayer, labels];
  }, [appMode, chapterIndex, originsChapter.id, originsNodes, originsRoutes, selectOriginsNode, selectOriginsRoute, selectedOriginsNode?.id, selectedOriginsRoute?.id]);

  const empireChapter = EMPIRE_CHAPTERS[empireChapterIndex];
  const empireNodes = useMemo(
    () => empireChapter.nodeIds.map((id) => EMPIRE_NODE_MAP.get(id)).filter(Boolean) as EmpireNode[],
    [empireChapter]
  );
  const empireRoutes = useMemo(
    () => empireChapter.routeIds.map((id) => EMPIRE_ROUTE_MAP.get(id)).filter(Boolean)
      .map((route) => ({ ...route, path: buildEmpirePath(route as EmpireRoute) })) as EmpireRouteWithPath[],
    [empireChapter]
  );

  const empireLayers = useMemo(() => {
    const routeGlow = new PathLayer<EmpireRouteWithPath>({
      id: `empire-route-glow-${empireChapter.id}`,
      visible: appMode === 'empires',
      data: empireRoutes,
      getPath: (route) => route.path,
      getColor: (route) => [...EMPIRE_ROUTE_COLORS[route.kind], route.id === selectedEmpireRoute?.id ? 108 : 42],
      getWidth: (route) => route.id === selectedEmpireRoute?.id ? 15 : 10,
      widthUnits: 'pixels',
      capRounded: true,
      jointRounded: true,
    });

    const routeLayer = new PathLayer<EmpireRouteWithPath>({
      id: `empire-routes-${empireChapter.id}`,
      visible: appMode === 'empires',
      data: empireRoutes,
      getPath: (route) => route.path,
      getColor: (route) => [...EMPIRE_ROUTE_COLORS[route.kind], route.evidenceLevel === 'contested' ? 145 : 225],
      getWidth: (route) => route.id === selectedEmpireRoute?.id ? 5 : 3,
      widthUnits: 'pixels',
      capRounded: true,
      jointRounded: true,
      pickable: true,
      autoHighlight: true,
      highlightColor: [255, 255, 255, 80],
      onClick: ({ object }) => {
        setTooltipInfo(null);
        if (object) selectEmpireRoute(object);
      },
      onHover: ({ object, x, y }) => setTooltipInfo(object ? {
        x, y, mode: 'empires', chapterIndex: empireChapterIndex, text: object.title,
        subtext: `${evidenceLabel(object.evidenceLevel)} · ${empireRouteKindLabel(object.kind)}`,
      } : null),
      updateTriggers: { getWidth: [selectedEmpireRoute?.id] },
    });

    const nodeGlow = new ScatterplotLayer<EmpireNode>({
      id: `empire-node-glow-${empireChapter.id}`,
      visible: appMode === 'empires',
      data: empireNodes,
      getPosition: (node) => node.coordinates,
      getRadius: (node) => node.id === selectedEmpireNode?.id ? 18 : 12,
      getFillColor: (node) => [...EMPIRE_NODE_COLORS[node.kind], node.id === selectedEmpireNode?.id ? 88 : 42],
      radiusUnits: 'pixels',
      updateTriggers: { getRadius: [selectedEmpireNode?.id], getFillColor: [selectedEmpireNode?.id] },
    });

    const nodeLayer = new ScatterplotLayer<EmpireNode>({
      id: `empire-nodes-${empireChapter.id}`,
      visible: appMode === 'empires',
      data: empireNodes,
      getPosition: (node) => node.coordinates,
      getRadius: (node) => node.id === selectedEmpireNode?.id ? 8 : 6,
      getFillColor: (node) => [...EMPIRE_NODE_COLORS[node.kind], 245],
      getLineColor: [244, 237, 218, 170],
      getLineWidth: 1,
      stroked: true,
      radiusUnits: 'pixels',
      lineWidthUnits: 'pixels',
      pickable: true,
      autoHighlight: true,
      highlightColor: [255, 255, 255, 75],
      onClick: ({ object }) => {
        setTooltipInfo(null);
        if (object) selectEmpireNode(object);
      },
      onHover: ({ object, x, y }) => setTooltipInfo(object ? {
        x, y, mode: 'empires', chapterIndex: empireChapterIndex, text: object.name,
        subtext: `${empireNodeKindLabel(object.kind)} · ${evidenceLabel(object.evidenceLevel)}`,
      } : null),
      updateTriggers: { getRadius: [selectedEmpireNode?.id] },
    });

    const labels = new TextLayer<EmpireNode>({
      id: `empire-labels-${empireChapter.id}`,
      visible: appMode === 'empires',
      data: empireNodes,
      getPosition: (node) => node.coordinates,
      getText: (node) => EMPIRE_SHORT_LABELS[node.id] ?? node.name,
      getColor: [229, 224, 210, 215],
      getSize: 11,
      getPixelOffset: [0, -14],
      getTextAnchor: 'middle',
      getAlignmentBaseline: 'bottom',
      fontFamily: 'Inter, sans-serif',
      fontWeight: 600,
      fontSettings: { sdf: true },
      outlineWidth: 3,
      outlineColor: [8, 12, 19, 225],
      sizeUnits: 'pixels',
      pickable: false,
    });

    return [routeGlow, routeLayer, nodeGlow, nodeLayer, labels];
  }, [appMode, empireChapter.id, empireChapterIndex, empireNodes, empireRoutes, selectEmpireNode, selectEmpireRoute, selectedEmpireNode?.id, selectedEmpireRoute?.id]);

  const viewState = appMode === 'culture' ? cultureViewState : appMode === 'origins' ? originsViewState : empireViewState;
  const layers = [...cultureLayers, ...originsLayers, ...empireLayers];
  const visibleTooltip = tooltipInfo?.mode === appMode &&
    (appMode === 'culture' || tooltipInfo.chapterIndex === (appMode === 'origins' ? chapterIndex : empireChapterIndex)) ? tooltipInfo : null;

  return (
    <div className="map-canvas">
      <DeckGL
        viewState={viewState}
        controller
        layers={layers}
        getCursor={({ isHovering }) => isHovering ? 'pointer' : 'grab'}
        onViewStateChange={({ viewState: nextView }) => {
          const next = nextView as MapViewState;
          const normalized = {
            longitude: next.longitude,
            latitude: next.latitude,
            zoom: next.zoom,
            pitch: next.pitch ?? 0,
            bearing: next.bearing ?? 0,
            transitionDuration: undefined,
          };
          if (appMode === 'culture') setCultureViewState(normalized);
          else if (appMode === 'origins') setOriginsViewState(normalized);
          else setEmpireViewState(normalized);
        }}
      >
        <Map mapStyle={MAP_STYLE} attributionControl={false}>
          <NavigationControl position="top-right" showCompass={false} />
        </Map>
      </DeckGL>
      {visibleTooltip && <MapTooltip {...visibleTooltip} />}
    </div>
  );
}

function buildOriginsPath(route: OriginsRoute): [number, number][] {
  const source = ORIGINS_NODE_MAP.get(route.source);
  const target = ORIGINS_NODE_MAP.get(route.target);
  if (!source || !target) return [];
  const points = [source.coordinates, ...(route.waypoints ?? []), target.coordinates];
  return points.reduce<[number, number][]>((unwrapped, point) => {
    if (unwrapped.length === 0) return [[...point]];
    const previousLongitude = unwrapped[unwrapped.length - 1][0];
    let longitude = point[0];
    while (longitude - previousLongitude > 180) longitude -= 360;
    while (longitude - previousLongitude < -180) longitude += 360;
    unwrapped.push([longitude, point[1]]);
    return unwrapped;
  }, []);
}

function buildEmpirePath(route: EmpireRoute): [number, number][] {
  const source = EMPIRE_NODE_MAP.get(route.source);
  const target = EMPIRE_NODE_MAP.get(route.target);
  if (!source || !target) return [];
  const points = [source.coordinates, ...(route.waypoints ?? []), target.coordinates];
  return points.reduce<[number, number][]>((unwrapped, point) => {
    if (unwrapped.length === 0) return [[...point]];
    const previousLongitude = unwrapped[unwrapped.length - 1][0];
    let longitude = point[0];
    while (longitude - previousLongitude > 180) longitude -= 360;
    while (longitude - previousLongitude < -180) longitude += 360;
    unwrapped.push([longitude, point[1]]);
    return unwrapped;
  }, []);
}

function formatYear(year: number) {
  return year < 0 ? `${Math.abs(year)} BCE` : `${year} CE`;
}

function evidenceLabel(level: OriginsNode['evidenceLevel']) {
  return level === 'strong' ? 'Strong evidence' : level === 'moderate' ? 'Moderate evidence' : 'Contested model';
}

function originsNodeKindLabel(kind: OriginsNode['kind']) {
  return ({
    fossil_site: 'Fossil site', contact_zone: 'Contact zone', population_hub: 'Population region',
    farming_center: 'Food-production center', urban_center: 'Early urban world', steppe_center: 'Steppe network',
  })[kind];
}

function routeKindLabel(kind: OriginsRouteKind) {
  return ({
    sapiens_dispersal: 'Dispersal model', archaic_admixture: 'Archaic admixture', food_transition: 'Food-system exchange',
    population_interaction: 'Population interaction', language_model: 'Language dispersal model', urban_network: 'Urban exchange',
  })[kind];
}

function empireNodeKindLabel(kind: EmpireNode['kind']) {
  return ({
    imperial_core: 'Imperial core', frontier_zone: 'Frontier zone', trade_hub: 'Exchange hub',
    successor_center: 'Successor center', colonial_port: 'Colonial port', legacy_system: 'Modern system',
  })[kind];
}

function empireRouteKindLabel(kind: EmpireRouteKind) {
  return ({
    conquest: 'Conquest', administration: 'Administration', trade_exchange: 'Trade & exchange',
    religion_language: 'Religion & language', coerced_movement: 'Coerced movement', extraction: 'Extraction',
    successor_legacy: 'Succession & afterlife',
  })[kind];
}

const SHORT_LABELS: Record<string, string> = {
  'southern-africa-network': 'Southern Africa', 'levant-gateway': 'Southwest Asian gateway',
  'neanderthal-range': 'Neanderthal Eurasia', 'south-asia-corridor': 'South Asian corridor',
  'sunda-wallacea': 'Sunda–Wallacea', 'east-asia': 'East Asian networks', 'north-america': 'North American dispersal',
  'mesoamerica-people': 'Mesoamerica', 'south-america-people': 'South America', 'fertile-crescent': 'Fertile Crescent',
  'zagros': 'Zagros', 'west-sahara-sahel': 'West Sahara–Sahel', 'mehrgarh': 'Mehrgarh', 'south-deccan': 'South Deccan',
  'yellow-river': 'Yellow River', 'yangtze-river': 'Yangtze', 'balsas-maize': 'Balsas maize',
  'southwest-ecuador': 'SW Ecuador', 'northern-peru': 'Northern Peru', 'uruk': 'Uruk / Sumer',
  'early-egypt': 'Early Egypt', 'indus-cities': 'Indus cities', 'caral-supe': 'Caral–Supe',
  'erltou-shang': 'Erlitou / Shang', 'lower-volga': 'Caucasus–Lower Volga', 'corded-ware': 'Corded Ware',
  'western-ie-branches': 'Western branch zones', 'sintashta': 'Sintashta networks', 'bmac': 'BMAC interface',
  'iranian-branch-zone': 'Iranian branches', 'indo-aryan-zone': 'Indo-Aryan zone',
};

const EMPIRE_SHORT_LABELS: Record<string, string> = {
  'northern-mesopotamia': 'Northern Mesopotamia',
  'constantinople': 'Constantinople / Istanbul',
  'ai-khanoum': 'Ai Khanoum',
  'delhi-modern': 'New Delhi',
  'new-york-un': 'United Nations',
  'addis-au': 'African Union',
  'brussels-eu': 'European Union',
  'beijing-modern': 'Beijing',
};

function originsLabelOffset(id: string): [number, number] {
  if (id === 'early-egypt' || id === 'yangtze-river' || id === 'zagros') return [0, 10];
  if (id === 'uruk' || id === 'fertile-crescent') return [-10, -17];
  if (id === 'indus-cities' || id === 'mehrgarh') return [12, -16];
  return [0, -14];
}
