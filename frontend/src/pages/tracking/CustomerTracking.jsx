import { useParams } from 'react-router-dom'
import StatusTimeline from '../../components/StatusTimeline.jsx'

// Phase 6 TODO: call GET /api/track/{token} and show the live driver position and ETA.
export default function CustomerTracking() {
  const { token } = useParams()
  return (
    <div className="driver">
      <div className="card">
        <h3>Track your order</h3>
        <p style={{ color: 'var(--muted)', fontSize: 13 }}>Tracking code: {token}</p>
        <StatusTimeline status="OUT_FOR_DELIVERY" />
      </div>
    </div>
  )
}
