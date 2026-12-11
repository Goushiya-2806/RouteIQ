import useGeolocation from '../../hooks/useGeolocation.js'

// Phase 5 TODO: load GET /api/routes/my, show the next stop, send location pings over STOMP.
export default function TodayRoute() {
  const { position, error } = useGeolocation()

  return (
    <div className="driver">
      <div className="card">
        <strong>Today</strong>
        <p style={{ color: 'var(--muted)' }}>Your stops will be listed here.</p>
        <p style={{ fontSize: 13 }}>
          {position
            ? `Location: ${position.lat.toFixed(5)}, ${position.lng.toFixed(5)}`
            : error || 'Waiting for GPS...'}
        </p>
      </div>
      <button className="big">Navigate</button>
      <button className="big">Delivered</button>
      <button className="big secondary">Failed</button>
    </div>
  )
}
