import { Weight } from 'lucide-react'
import StatusBadge from '../StatusBadge.jsx'
import { statusColor } from '../../utils/orderStatus.js'

export default function OrdersList({ orders, selectedId, onSelect }) {
  return (
    <ul className="list">
      {orders.map((o) => (
        <li key={o.id}>
          <button
            className={`list-item${o.id === selectedId ? ' selected' : ''}`}
            style={{ '--c': statusColor(o.status) }}
            onClick={() => onSelect(o.id)}
          >
            <div className="row">
              <strong>Order #{o.id}</strong>
              <StatusBadge status={o.status} />
            </div>
            <div className="addr">{o.deliveryAddress}</div>
            <div className="meta">
              <span><Weight size={13} /> {o.weightKg} kg</span>
              {o.priority > 0 && <span className="urgent">Urgent</span>}
            </div>
          </button>
        </li>
      ))}
    </ul>
  )
}
