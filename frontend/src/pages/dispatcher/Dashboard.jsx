import { useMemo, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { AlertTriangle, CheckCircle2, Clock, MapPinned, Package, Route, Truck } from 'lucide-react'
import { errorMessage, getDepots, getOrders } from '../../api/client.js'
import KpiCard from '../../components/KpiCard.jsx'
import MapView from '../../components/MapView.jsx'
import StateMessage, { SkeletonList } from '../../components/StateMessage.jsx'
import StatusBadge from '../../components/StatusBadge.jsx'
import FilterBar from '../../components/dashboard/FilterBar.jsx'
import OrderDetails from '../../components/dashboard/OrderDetails.jsx'
import OrdersList from '../../components/dashboard/OrdersList.jsx'
import { IN_TRANSIT, PENDING, PROBLEM, localDate } from '../../utils/orderStatus.js'

export default function Dashboard() {
  const [date, setDate] = useState('')
  const [status, setStatus] = useState('')
  const [selectedId, setSelectedId] = useState(null)
  const [tab, setTab] = useState('orders')

  const { data: orders = [], isLoading, isError, error, refetch, isFetching } = useQuery({
    queryKey: ['orders'],
    queryFn: () => getOrders(),
    refetchInterval: 30000, // pick up changes made by other dispatchers
  })

  // Warehouses shown on the map. If this fails the dashboard still works, so the error is not shown.
  const { data: depotData = [] } = useQuery({ queryKey: ['depots'], queryFn: getDepots, staleTime: 60000 })
  const depots = useMemo(() => depotData.map((d) => ({
    id: d.id, name: d.name, address: d.address, lat: d.latitude, lng: d.longitude,
  })), [depotData])

  // The date filter drives the KPI cards; the status filter only narrows the list and the map.
  const byDate = useMemo(
    () => orders.filter((o) => !date || localDate(o.createdAt) === date), [orders, date])
  const visible = useMemo(
    () => byDate.filter((o) => !status || o.status === status), [byDate, status])

  const count = (list) => byDate.filter((o) => list.includes(o.status)).length
  const selected = orders.find((o) => o.id === selectedId) || null

  const markers = useMemo(() => visible.map((o) => ({
    id: o.id,
    lat: o.latitude,
    lng: o.longitude,
    status: o.status,
    popup: (
      <div className="popup">
        <strong>Order #{o.id}</strong> <StatusBadge status={o.status} />
        <div>{o.deliveryAddress}</div>
        <small>{o.weightKg} kg{o.priority > 0 ? ' · Urgent' : ''}</small>
      </div>
    ),
  })), [visible])

  return (
    <div className="dashboard">
      <FilterBar
        date={date} onDate={setDate} status={status} onStatus={setStatus}
        onRefresh={() => refetch()} refreshing={isFetching}
        shown={visible.length} total={orders.length}
      />

      <div className="kpis">
        <KpiCard icon={Package} label="Total Orders" value={byDate.length} caption="In selected period" tone="var(--cyan)" />
        <KpiCard icon={Clock} label="Pending" value={count(PENDING)} caption="Waiting for a route" tone="#a78bfa" />
        <KpiCard icon={Truck} label="In Transit" value={count(IN_TRANSIT)} caption="On the road now" tone="var(--accent)" />
        <KpiCard icon={CheckCircle2} label="Delivered" value={count(['DELIVERED'])} caption="Completed" tone="var(--delivered)" />
        <KpiCard icon={AlertTriangle} label="Failed / Returned" value={count(PROBLEM)} caption="Needs attention" tone="var(--failed)" />
      </div>

      <div className="layout">
        {/* ---------- left: orders / routes ---------- */}
        <section className="panel">
          <div className="tabs">
            <button className={tab === 'orders' ? 'active' : ''} onClick={() => setTab('orders')}>
              Orders <span className="count">{visible.length}</span>
            </button>
            <button className={tab === 'routes' ? 'active' : ''} onClick={() => setTab('routes')}>
              Routes <span className="count">0</span>
            </button>
          </div>

          {tab === 'orders' && (
            <>
              {isLoading && <SkeletonList />}
              {isError && (
                <StateMessage kind="error" icon={AlertTriangle} title="Could not load orders"
                  text={errorMessage(error, 'Is the backend running on port 8080?')}
                  action={<button onClick={() => refetch()}>Try again</button>} />
              )}
              {!isLoading && !isError && orders.length === 0 && (
                <StateMessage icon={Package} title="No orders yet"
                  text="Create orders with POST /api/orders in Swagger, or run scripts\seed-orders.ps1 to add sample orders." />
              )}
              {!isLoading && !isError && orders.length > 0 && visible.length === 0 && (
                <StateMessage icon={Package} title="No orders match these filters"
                  text="Clear the date or status filter to see more." />
              )}
              {visible.length > 0 && (
                <OrdersList orders={visible} selectedId={selectedId} onSelect={setSelectedId} />
              )}
            </>
          )}

          {tab === 'routes' && (
            <StateMessage icon={Route} title="No routes yet"
              text="Optimized routes appear here after the route optimizer is built (Stage 6). Route cards come in Stage 4." />
          )}
        </section>

        {/* ---------- center: map ---------- */}
        <section className="map-wrap">
          <MapView markers={markers} depots={depots} selectedId={selectedId} onSelect={setSelectedId}
                   fitKey={`${date}|${status}|${visible.length}|${depots.length}`} />
        </section>

        {/* ---------- right: details ---------- */}
        <section className="panel">
          {selected ? (
            <OrderDetails order={selected} />
          ) : (
            <StateMessage icon={MapPinned} title="Nothing selected"
              text="Click an order in the list or a marker on the map to see its details." />
          )}
        </section>
      </div>
    </div>
  )
}
