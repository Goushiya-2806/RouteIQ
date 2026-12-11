// One place that defines how each order status looks and which status may come next.
// The NEXT map mirrors OrderStatus.allowedNext() in the Java backend.
export const STATUS_META = {
  CREATED: { label: 'Created', color: '#8a97b1' },
  ASSIGNED: { label: 'Assigned', color: '#a78bfa' },
  PICKED_UP: { label: 'Picked up', color: '#22b8ff' },
  OUT_FOR_DELIVERY: { label: 'Out for delivery', color: '#ff7a1a' },
  ARRIVED: { label: 'Arrived', color: '#facc15' },
  DELIVERED: { label: 'Delivered', color: '#22c55e' },
  FAILED: { label: 'Failed', color: '#ef4444' },
  RESCHEDULED: { label: 'Rescheduled', color: '#f59e0b' },
  RETURNED: { label: 'Returned', color: '#64748b' },
}

export const NEXT = {
  CREATED: ['ASSIGNED'],
  ASSIGNED: ['PICKED_UP', 'CREATED'],
  PICKED_UP: ['OUT_FOR_DELIVERY'],
  OUT_FOR_DELIVERY: ['ARRIVED', 'FAILED'],
  ARRIVED: ['DELIVERED', 'FAILED'],
  FAILED: ['RESCHEDULED', 'RETURNED'],
  RESCHEDULED: ['ASSIGNED'],
  DELIVERED: [],
  RETURNED: [],
}

export const PENDING = ['CREATED', 'ASSIGNED', 'RESCHEDULED']
export const IN_TRANSIT = ['PICKED_UP', 'OUT_FOR_DELIVERY', 'ARRIVED']
export const PROBLEM = ['FAILED', 'RETURNED']

export const statusLabel = (s) => STATUS_META[s]?.label ?? s
export const statusColor = (s) => STATUS_META[s]?.color ?? '#8a97b1'

/** yyyy-mm-dd in the browser's local time, used by the date filter. */
export const localDate = (iso) => (iso ? new Date(iso).toLocaleDateString('en-CA') : '')
