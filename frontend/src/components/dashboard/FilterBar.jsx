import { Calendar, Filter, RefreshCw, X } from 'lucide-react'
import { STATUS_META } from '../../utils/orderStatus.js'

export default function FilterBar({ date, onDate, status, onStatus, onRefresh, refreshing, shown, total }) {
  return (
    <div className="filterbar">
      <label className="filter">
        <Calendar size={16} />
        <input type="date" value={date} onChange={(e) => onDate(e.target.value)} aria-label="Created on" />
        {date && (
          <button className="icon-btn plain" onClick={() => onDate('')} title="Clear date" aria-label="Clear date">
            <X size={14} />
          </button>
        )}
      </label>

      <label className="filter">
        <Filter size={16} />
        <select value={status} onChange={(e) => onStatus(e.target.value)} aria-label="Status">
          <option value="">All statuses</option>
          {Object.entries(STATUS_META).map(([key, m]) => <option key={key} value={key}>{m.label}</option>)}
        </select>
      </label>

      <span className="muted filter-count">Showing {shown} of {total} orders</span>

      <button className="filter-refresh" onClick={onRefresh} disabled={refreshing}>
        <RefreshCw size={16} className={refreshing ? 'spin' : ''} /> Refresh
      </button>
    </div>
  )
}
