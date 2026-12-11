import { statusColor, statusLabel } from '../utils/orderStatus.js'

export default function StatusBadge({ status }) {
  const color = statusColor(status)
  return (
    <span className="badge" style={{ color, background: `${color}22`, borderColor: `${color}66` }}>
      {statusLabel(status)}
    </span>
  )
}
