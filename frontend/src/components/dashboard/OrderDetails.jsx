import { useMutation, useQueryClient } from '@tanstack/react-query'
import { Copy } from 'lucide-react'
import { changeOrderStatus, errorMessage } from '../../api/client.js'
import StatusBadge from '../StatusBadge.jsx'
import StatusTimeline from '../StatusTimeline.jsx'
import { toast } from '../../store/useToastStore.js'
import { NEXT, statusLabel } from '../../utils/orderStatus.js'

const fmt = (iso) => (iso ? new Date(iso).toLocaleString() : '—')

export default function OrderDetails({ order }) {
  const queryClient = useQueryClient()

  const mutation = useMutation({
    mutationFn: (status) => changeOrderStatus(order.id, status),
    onSuccess: (updated) => {
      queryClient.invalidateQueries({ queryKey: ['orders'] })
      toast.success(`Order #${updated.id} is now ${statusLabel(updated.status)}`)
    },
    onError: (err) => toast.error(errorMessage(err, 'Could not change the status')),
  })

  const copyLink = async () => {
    const link = `${window.location.origin}/track/${order.trackingToken}`
    try {
      await navigator.clipboard.writeText(link)
      toast.success('Customer tracking link copied')
    } catch {
      toast.error('Could not copy the link')
    }
  }

  const next = NEXT[order.status] || []

  return (
    <div className="details">
      <div className="details-head">
        <h3>Order #{order.id}</h3>
        <StatusBadge status={order.status} />
      </div>

      <dl className="facts">
        <dt>Address</dt><dd>{order.deliveryAddress}</dd>
        <dt>Coordinates</dt><dd>{order.latitude.toFixed(5)}, {order.longitude.toFixed(5)}</dd>
        <dt>Weight</dt><dd>{order.weightKg} kg</dd>
        <dt>Service time</dt><dd>{order.serviceTimeMin} min</dd>
        <dt>Priority</dt><dd>{order.priority > 0 ? `Urgent (${order.priority})` : 'Normal'}</dd>
        <dt>Window start</dt><dd>{fmt(order.windowStart)}</dd>
        <dt>Window end</dt><dd>{fmt(order.windowEnd)}</dd>
        <dt>Created</dt><dd>{fmt(order.createdAt)}</dd>
      </dl>

      <h4>Progress</h4>
      <StatusTimeline status={order.status} />

      <h4>Change status</h4>
      {next.length === 0 ? (
        <p className="muted">This order is finished. No further status changes are possible.</p>
      ) : (
        <div className="actions">
          {next.map((s) => (
            <button key={s} className="secondary" disabled={mutation.isPending} onClick={() => mutation.mutate(s)}>
              {statusLabel(s)}
            </button>
          ))}
        </div>
      )}

      <button className="secondary wide" onClick={copyLink}>
        <Copy size={14} /> Copy customer tracking link
      </button>
    </div>
  )
}
