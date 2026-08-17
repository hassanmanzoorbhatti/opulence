import { useEffect, useState } from "react";

type Point = {
  name: string;
  lat: number;
  lng: number;
  type: "city" | "airport" | "stadium" | "arena";
};

const POINTS: Point[] = [
  { name: "Manchester", lat: 53.4808, lng: -2.2426, type: "city" },
  { name: "Liverpool", lat: 53.4084, lng: -2.9916, type: "city" },
  { name: "Manchester Airport", lat: 53.3537, lng: -2.275, type: "airport" },
  { name: "Liverpool John Lennon Airport", lat: 53.3336, lng: -2.8497, type: "airport" },
  { name: "Etihad Stadium", lat: 53.4831, lng: -2.2004, type: "stadium" },
  { name: "Old Trafford", lat: 53.4631, lng: -2.2913, type: "stadium" },
  { name: "Anfield", lat: 53.4308, lng: -2.9608, type: "stadium" },
  { name: "Hill Dickinson Stadium", lat: 53.4444, lng: -2.9535, type: "stadium" },
  { name: "AO Arena", lat: 53.4881, lng: -2.2436, type: "arena" },
  { name: "Co-Op Live", lat: 53.4826, lng: -2.2, type: "arena" },
];

interface Props {
  className?: string;
}

export function CoverageMap({ className = "" }: Props) {
  const [mounted, setMounted] = useState(false);
  const [Map, setMap] = useState<null | {
    MapContainer: typeof import("react-leaflet").MapContainer;
    TileLayer: typeof import("react-leaflet").TileLayer;
    CircleMarker: typeof import("react-leaflet").CircleMarker;
    Tooltip: typeof import("react-leaflet").Tooltip;
  }>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const rl = await import("react-leaflet");
      const leaflet = await import("leaflet");
      await import("leaflet/dist/leaflet.css");
      // Silence default icon path issues (we use CircleMarker anyway)
      void leaflet;
      if (!cancelled) {
        setMap({
          MapContainer: rl.MapContainer,
          TileLayer: rl.TileLayer,
          CircleMarker: rl.CircleMarker,
          Tooltip: rl.Tooltip,
        });
        setMounted(true);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div
      className={`relative overflow-hidden rounded-lg border border-border-gold bg-ink ${className}`}
      style={{ minHeight: 380 }}
    >
      {mounted && Map ? (
        <Map.MapContainer
          center={[53.44, -2.6]}
          zoom={10}
          scrollWheelZoom={false}
          zoomControl={false}
          attributionControl={false}
          style={{ height: "100%", width: "100%", background: "#0B0B0C" }}
        >
          <Map.TileLayer url="https://{s}.basemaps.cartocdn.com/dark_nolabels/{z}/{x}/{y}{r}.png" />
          <Map.TileLayer url="https://{s}.basemaps.cartocdn.com/dark_only_labels/{z}/{x}/{y}{r}.png" />
          {POINTS.map((p) => (
            <Map.CircleMarker
              key={p.name}
              center={[p.lat, p.lng]}
              radius={p.type === "city" ? 9 : 6}
              pathOptions={{
                color: "#C6A664",
                fillColor: "#C6A664",
                fillOpacity: p.type === "city" ? 0.9 : 0.75,
                weight: 2,
              }}
            >
              <Map.Tooltip direction="top" offset={[0, -6]} opacity={1}>
                <span style={{ fontFamily: "Inter, sans-serif", fontSize: 12, color: "#0B0B0C" }}>
                  {p.name}
                </span>
              </Map.Tooltip>
            </Map.CircleMarker>
          ))}
        </Map.MapContainer>
      ) : (
        <div className="grid h-full min-h-[380px] place-items-center text-xs uppercase tracking-[0.15em] text-paper/40">
          Loading coverage map…
        </div>
      )}
      {/* Subtle gold vignette */}
      <div className="pointer-events-none absolute inset-0 rounded-lg ring-1 ring-inset ring-gold/20" />
    </div>
  );
}
