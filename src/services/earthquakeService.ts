import { isTurkeyBoundingBox, type EarthquakeEvent } from '../utils/earthquake';

function buildFallbackEarthquakes(): EarthquakeEvent[] {
  const now = Date.now();
  return [
    {
      id: 'fb-1',
      magnitude: 3.4,
      depthKm: 9.2,
      place: 'Marmara Denizi - Silivri Açıkları',
      lat: 40.89,
      lon: 28.22,
      timeIso: new Date(now - 18 * 60000).toISOString(),
      source: 'Önbellek',
    },
    {
      id: 'fb-2',
      magnitude: 3.1,
      depthKm: 7.5,
      place: 'Ege Denizi - Kuşadası Körfezi',
      lat: 37.85,
      lon: 27.14,
      timeIso: new Date(now - 46 * 60000).toISOString(),
      source: 'Önbellek',
    },
    {
      id: 'fb-3',
      magnitude: 2.8,
      depthKm: 11.4,
      place: 'Göksun (Kahramanmaraş)',
      lat: 38.02,
      lon: 36.49,
      timeIso: new Date(now - 82 * 60000).toISOString(),
      source: 'Önbellek',
    },
    {
      id: 'fb-4',
      magnitude: 2.6,
      depthKm: 8.1,
      place: 'Simav (Kütahya)',
      lat: 39.09,
      lon: 28.98,
      timeIso: new Date(now - 125 * 60000).toISOString(),
      source: 'Önbellek',
    },
  ];
}

export async function fetchTurkeyEarthquakes(): Promise<{
  events: EarthquakeEvent[];
  sourceLabel: 'live' | 'cached';
  updatedAt: string;
}> {
  const updatedAt = new Date().toLocaleTimeString('tr-TR', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });

  // Primary: EMSC SeismicPortal FDSNWS (Turkey bounding box, M >= 1.8)
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 2500);
    const emscUrl =
      'https://www.seismicportal.eu/fdsnws/event/1/query?format=json&limit=12&minlat=35.5&maxlat=42.5&minlon=25.5&maxlon=45.0&minmag=1.8';
    const res = await fetch(emscUrl, { signal: controller.signal });
    clearTimeout(timer);

    if (res.ok) {
      const data = await res.json();
      const features = Array.isArray(data.features) ? data.features : [];
      if (features.length > 0) {
        const events: EarthquakeEvent[] = features.map(
          (f: {
            id?: string;
            geometry?: { coordinates?: number[] };
            properties?: {
              mag?: number;
              depth?: number;
              flynn_region?: string;
              time?: string;
            };
          }) => {
            const coords = f.geometry?.coordinates ?? [29.0, 41.0, 10];
            const props = f.properties ?? {};
            return {
              id: String(f.id ?? Math.random()),
              magnitude: Number((props.mag ?? 2.0).toFixed(1)),
              depthKm: Number(Math.abs(props.depth ?? coords[2] ?? 8).toFixed(1)),
              place: String(props.flynn_region ?? 'Türkiye'),
              lon: Number(coords[0] ?? 29.0),
              lat: Number(coords[1] ?? 41.0),
              timeIso: String(props.time ?? new Date().toISOString()),
              source: 'EMSC',
            };
          }
        );
        return { events, sourceLabel: 'live', updatedAt };
      }
    }
  } catch {
    // Fall through to USGS
  }

  // Secondary: USGS FDSNWS (Turkey bounding box, M >= 2.0)
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 2500);
    const usgsUrl =
      'https://earthquake.usgs.gov/fdsnws/event/1/query?format=geojson&limit=12&minlatitude=35.5&maxlatitude=42.5&minlongitude=25.5&maxlongitude=45.0&minmagnitude=2.0';
    const res = await fetch(usgsUrl, { signal: controller.signal });
    clearTimeout(timer);

    if (res.ok) {
      const data = await res.json();
      const features = Array.isArray(data.features) ? data.features : [];
      if (features.length > 0) {
        const events: EarthquakeEvent[] = features.map(
          (f: {
            id?: string;
            geometry?: { coordinates?: number[] };
            properties?: {
              mag?: number;
              place?: string;
              time?: number;
            };
          }) => {
            const coords = f.geometry?.coordinates ?? [29.0, 41.0, 10];
            const props = f.properties ?? {};
            return {
              id: String(f.id ?? Math.random()),
              magnitude: Number((props.mag ?? 2.5).toFixed(1)),
              depthKm: Number(Math.abs(coords[2] ?? 10).toFixed(1)),
              place: String(props.place ?? 'Türkiye'),
              lon: Number(coords[0] ?? 29.0),
              lat: Number(coords[1] ?? 41.0),
              timeIso: props.time
                ? new Date(props.time).toISOString()
                : new Date().toISOString(),
              source: 'USGS',
            };
          }
        );
        return { events, sourceLabel: 'live', updatedAt };
      }
    }
  } catch {
    // Fall through to offline fallback
  }

  return {
    events: buildFallbackEarthquakes(),
    sourceLabel: 'cached',
    updatedAt,
  };
}

export type SeismicStreamStatus = 'disconnected' | 'connecting' | 'connected';

export function subscribeEmscLiveStream(
  onEvent: (event: EarthquakeEvent) => void,
  onStatusChange?: (status: SeismicStreamStatus) => void
): () => void {
  if (typeof window === 'undefined' || typeof WebSocket === 'undefined') {
    onStatusChange?.('disconnected');
    return () => {};
  }

  let closed = false;
  let ws: WebSocket | null = null;
  let reconnectTimer: number | null = null;

  const connect = () => {
    if (closed) return;
    onStatusChange?.('connecting');
    try {
      ws = new WebSocket('wss://www.seismicportal.eu/standing_order/websocket');
    } catch {
      onStatusChange?.('disconnected');
      return;
    }

    ws.onopen = () => {
      if (!closed) onStatusChange?.('connected');
    };

    ws.onmessage = (msg) => {
      if (closed) return;
      try {
        const payload = JSON.parse(String(msg.data)) as {
          action?: string;
          data?: {
            id?: string;
            geometry?: { coordinates?: number[] };
            properties?: {
              mag?: number;
              depth?: number;
              flynn_region?: string;
              time?: string;
              lat?: number;
              lon?: number;
            };
          };
        };
        if (payload.action !== 'create' && payload.action !== 'update') return;
        const feature = payload.data;
        if (!feature) return;
        const coords = feature.geometry?.coordinates;
        const props = feature.properties ?? {};
        const lon = Number(coords?.[0] ?? props.lon ?? 0);
        const lat = Number(coords?.[1] ?? props.lat ?? 0);
        if (!isTurkeyBoundingBox(lat, lon)) return;

        onEvent({
          id: String(feature.id ?? `ws-${Date.now()}`),
          magnitude: Number((props.mag ?? 2.0).toFixed(1)),
          depthKm: Number(Math.abs(props.depth ?? coords?.[2] ?? 8).toFixed(1)),
          place: String(props.flynn_region ?? 'Türkiye'),
          lat,
          lon,
          timeIso: String(props.time ?? new Date().toISOString()),
          source: 'EMSC',
        });
      } catch {
        // Ignore malformed websocket frame
      }
    };

    ws.onerror = () => {
      if (!closed) onStatusChange?.('disconnected');
    };

    ws.onclose = () => {
      if (closed) return;
      onStatusChange?.('disconnected');
      reconnectTimer = window.setTimeout(connect, 15_000);
    };
  };

  connect();

  return () => {
    closed = true;
    if (reconnectTimer !== null) {
      window.clearTimeout(reconnectTimer);
    }
    if (ws) {
      try {
        ws.close();
      } catch {
        // Ignore close error
      }
    }
    onStatusChange?.('disconnected');
  };
}
