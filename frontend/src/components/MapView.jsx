import { useEffect, useMemo, useRef, useState } from 'react'
import { MapContainer, Marker, Popup, TileLayer, ZoomControl, useMap } from 'react-leaflet'
import L from 'leaflet'
import { Crosshair, Layers } from 'lucide-react'
import { statusColor, statusLabel } from '../utils/orderStatus.js'

const HYDERABAD = [17.385, 78.4867]

// Glowing round marker drawn with CSS (see .glow-marker in index.css). Icons are cached per colour.
const iconCache = new Map()
function glowIcon(color, selected) {
  const key = `${color}|${selected}`
  if (!iconCache.has(key)) {
    iconCache.set(key, L.divIcon({
      className: 'glow-marker-wrap',
      html: `<span class="glow-marker${selected ? ' selected' : ''}" style="--c:${color}"></span>`,
      iconSize: [24, 24],
      iconAnchor: [12, 12],
      popupAnchor: [0, -14],
    }))
  }
  return iconCache.get(key)
}

// Warehouse marker: a white ring with a house inside, like the depot in the design.
const HOUSE_SVG = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" '
  + 'stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">'
  + '<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>'
const depotIcon = L.divIcon({
  className: 'depot-marker-wrap',
  html: `<span class="depot-marker">${HOUSE_SVG}</span>`,
  iconSize: [40, 40],
  iconAnchor: [20, 20],
  popupAnchor: [0, -22],
})

/** Zooms the map so every point is visible. Runs again whenever fitSignal changes. */
function FitController({ points, fitSignal }) {
  const map = useMap()
  useEffect(() => {
    if (points.length === 0) return
    map.fitBounds(L.latLngBounds(points), { padding: [60, 60], maxZoom: 15 })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fitSignal])
  return null
}

/** Smoothly moves the map to the selected marker. */
function FlyToSelected({ target }) {
  const map = useMap()
  useEffect(() => {
    if (!target) return
    map.flyTo([target.lat, target.lng], Math.max(map.getZoom(), 14), { duration: 0.8 })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target?.id])
  return null
}

/**
 * Real OpenStreetMap map. The dark look comes from a CSS filter on the tile layer (see index.css).
 * markers: [{ id, lat, lng, status, popup }]      delivery orders
 * depots:  [{ id, lat, lng, name, address }]       warehouses
 * Stage 4 adds route lines on top of this component.
 */
export default function MapView({ markers = [], depots = [], selectedId = null, onSelect, fitKey = '' }) {
  const [recenterTick, setRecenterTick] = useState(0)
  const [menuOpen, setMenuOpen] = useState(false)
  const [showOrders, setShowOrders] = useState(true)
  const [showDepots, setShowDepots] = useState(true)
  const [darkMap, setDarkMap] = useState(true)
  const markerRefs = useRef({})

  const shownMarkers = showOrders ? markers : []
  const shownDepots = showDepots ? depots : []

  const points = useMemo(
    () => [...shownMarkers.map((m) => [m.lat, m.lng]), ...shownDepots.map((d) => [d.lat, d.lng])],
    [shownMarkers, shownDepots])
  const legend = useMemo(() => [...new Set(shownMarkers.map((m) => m.status))], [shownMarkers])
  const selected = shownMarkers.find((m) => m.id === selectedId) || null

  // When something is selected from the list, open its popup on the map too.
  useEffect(() => {
    if (selectedId != null) markerRefs.current[selectedId]?.openPopup()
  }, [selectedId])

  return (
    <div className={`map-inner${darkMap ? '' : ' light'}`}>
      <MapContainer center={HYDERABAD} zoom={11} zoomControl={false} style={{ height: '100%', width: '100%' }}>
        <TileLayer
          attribution="&copy; OpenStreetMap contributors"
          url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
          maxZoom={19}
        />
        <ZoomControl position="bottomright" />
        <FitController points={points} fitSignal={`${fitKey}|${recenterTick}|${showOrders}|${showDepots}`} />
        <FlyToSelected target={selected} />

        {shownDepots.map((d) => (
          <Marker key={`depot-${d.id}`} position={[d.lat, d.lng]} icon={depotIcon} zIndexOffset={500}>
            <Popup>
              <div className="popup">
                <strong>{d.name}</strong>
                <small>Depot / warehouse</small>
                {d.address && <div>{d.address}</div>}
                <small>{d.lat.toFixed(5)}, {d.lng.toFixed(5)}</small>
              </div>
            </Popup>
          </Marker>
        ))}

        {shownMarkers.map((m) => (
          <Marker
            key={m.id}
            position={[m.lat, m.lng]}
            icon={glowIcon(statusColor(m.status), m.id === selectedId)}
            zIndexOffset={m.id === selectedId ? 1000 : 0}
            ref={(ref) => { if (ref) markerRefs.current[m.id] = ref }}
            eventHandlers={{ click: () => onSelect?.(m.id) }}
          >
            {m.popup && <Popup>{m.popup}</Popup>}
          </Marker>
        ))}
      </MapContainer>

      <button className="map-btn" onClick={() => setRecenterTick((t) => t + 1)}
              title="Fit everything on screen" aria-label="Fit everything on screen">
        <Crosshair size={18} />
      </button>

      <button className="map-btn right" onClick={() => setMenuOpen((o) => !o)}
              title="Map layers" aria-label="Map layers" aria-expanded={menuOpen}>
        <Layers size={18} />
      </button>
      {menuOpen && (
        <div className="layer-menu">
          <strong>Map layers</strong>
          <label><input type="checkbox" checked={showOrders} onChange={(e) => setShowOrders(e.target.checked)} /> Delivery orders</label>
          <label><input type="checkbox" checked={showDepots} onChange={(e) => setShowDepots(e.target.checked)} /> Depots</label>
          <label><input type="checkbox" checked={darkMap} onChange={(e) => setDarkMap(e.target.checked)} /> Dark map</label>
        </div>
      )}

      {(legend.length > 0 || shownDepots.length > 0) && (
        <div className="map-legend">
          {shownDepots.length > 0 && <span><i className="depot-dot" />Depot</span>}
          {legend.map((s) => (
            <span key={s}><i style={{ background: statusColor(s), boxShadow: `0 0 8px ${statusColor(s)}` }} />{statusLabel(s)}</span>
          ))}
        </div>
      )}
    </div>
  )
}
