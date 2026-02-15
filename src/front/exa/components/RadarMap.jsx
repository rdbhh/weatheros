import React, { useEffect, useState } from 'react'

const RadarMap = ({ radar }) => {
  const [leafletModules, setLeafletModules] = useState(null)
  const [leafletError, setLeafletError] = useState(false)

  useEffect(() => {
    let mounted = true
    ;(async () => {
      try {
        // build module name at runtime to avoid Vite's static import analysis when package is not installed
        const moduleName = ['react', 'leaflet'].join('-')
        const mods = await import(moduleName)
        // load Leaflet CSS from CDN at runtime to avoid Vite resolving a non-installed package
        const leafletCssHref = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css'
        if (!document.querySelector(`link[href="${leafletCssHref}"]`)) {
          const link = document.createElement('link')
          link.rel = 'stylesheet'
          link.href = leafletCssHref
          document.head.appendChild(link)
        }
        if (mounted) setLeafletModules(mods)
      } catch (e) {
        console.warn('react-leaflet or leaflet not available, falling back to iframe map', e)
        if (mounted) setLeafletError(true)
      }
    })()
    return () => { mounted = false }
  }, [])

  const lat = radar?.lat || 51.5074
  const lon = radar?.lon || -0.1278

  const mapSrc = `https://www.google.com/maps?q=${lat},${lon}&z=8&output=embed`

  return (
    <div className="bg-white rounded-2xl p-4 shadow-sm w-full h-64">
      <div className="flex justify-between items-center mb-3">
        <div className="text-sm font-semibold">Radar Map</div>
        <a className="text-sm text-blue-500 hover:underline" href="#" onClick={(e)=>e.preventDefault()}>Open Map</a>
      </div>
      <div className="h-48 rounded-md overflow-hidden">
        {leafletModules && !leafletError ? (
          (() => {
            const { MapContainer, TileLayer, Marker } = leafletModules
            return (
              <MapContainer center={[lat, lon]} zoom={8} className="w-full h-full">
                <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                <Marker position={[lat, lon]} />
              </MapContainer>
            )
          })()
        ) : (
          <iframe
            title="radar-map"
            src={mapSrc}
            className="w-full h-full border-0"
            loading="lazy"
          />
        )}
      </div>
    </div>
  )
}

export default RadarMap
