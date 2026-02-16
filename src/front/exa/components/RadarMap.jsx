// src/front/exa/components/RadarMap.jsx
import React, { useEffect, useState } from "react";

const RadarMap = ({ radar }) => {
  const [leafletModules, setLeafletModules] = useState(null);
  const [leafletError, setLeafletError] = useState(false);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const moduleName = ["react", "leaflet"].join("-");
        const mods = await import(moduleName);
        const leafletCssHref = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
        if (!document.querySelector(`link[href="${leafletCssHref}"]`)) {
          const link = document.createElement("link");
          link.rel = "stylesheet";
          link.href = leafletCssHref;
          document.head.appendChild(link);
        }
        if (mounted) setLeafletModules(mods);
      } catch (e) {
        console.warn("react-leaflet or leaflet not available, falling back to iframe map", e);
        if (mounted) setLeafletError(true);
      }
    })();
    return () => { mounted = false };
  }, []);

  const lat = radar?.lat || 51.5074;
  const lon = radar?.lon || -0.1278;
  const mapSrc = `https://www.google.com/maps?q=${lat},${lon}&z=8&output=embed`;

  return (
    <div className="bg-linear-gradient-to-r from-indigo-100 via-blue-100 to-cyan-100 rounded-3xl shadow-xl p-6 w-full max-w-lg mx-auto transition-transform hover:scale-105 duration-300">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-bold text-blue-700">Radar Map</h3>
        <a
          href="#"
          onClick={(e) => e.preventDefault()}
          className="text-sm text-indigo-600 hover:underline"
        >
          Open Map
        </a>
      </div>
      <div className="h-64 rounded-xl overflow-hidden shadow-inner">
        {leafletModules && !leafletError ? (
          (() => {
            const { MapContainer, TileLayer, Marker } = leafletModules;
            return (
              <MapContainer
                center={[lat, lon]}
                zoom={8}
                className="w-full h-full rounded-xl"
              >
                <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                <Marker position={[lat, lon]} />
              </MapContainer>
            );
          })()
        ) : (
          <iframe
            title="radar-map"
            src={mapSrc}
            className="w-full h-full border-0 rounded-xl"
            loading="lazy"
          />
        )}
      </div>
    </div>
  );
};

export default RadarMap;
