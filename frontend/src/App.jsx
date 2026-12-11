import { Navigate, Route, Routes } from 'react-router-dom'
import AppShell from './components/AppShell.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import Toaster from './components/Toaster.jsx'
import Login from './pages/auth/Login.jsx'
import Dashboard from './pages/dispatcher/Dashboard.jsx'
import TodayRoute from './pages/driver/TodayRoute.jsx'
import ComingSoon from './pages/placeholder/ComingSoon.jsx'
import CustomerTracking from './pages/tracking/CustomerTracking.jsx'
import useAuthStore, { homeFor } from './store/useAuthStore.js'

const STAFF = ['ADMIN', 'DISPATCHER']

// Menu pages that are not built yet. Each one says which stage builds it.
const COMING = [
  { path: '/routes', title: 'Routes', stage: 4, text: 'Route cards, route highlighting and the route timeline.' },
  { path: '/stops', title: 'Stops', stage: 7, text: 'Add, edit, search and delete delivery stops.' },
  { path: '/drivers', title: 'Drivers', stage: 5, text: 'Driver list, availability and assignments.' },
  { path: '/vehicles', title: 'Vehicles', stage: 5, text: 'Vehicle list, capacity, status and live tracking.' },
  { path: '/analytics', title: 'Analytics', stage: 7, text: 'Delivery performance, distance saved and vehicle utilization.' },
  { path: '/alerts', title: 'Alerts', stage: 7, text: 'Delayed deliveries and vehicle alerts.' },
]

function RootRedirect() {
  const user = useAuthStore((s) => s.user)
  const token = useAuthStore((s) => s.token)
  return <Navigate to={token && user ? homeFor(user.role) : '/login'} replace />
}

export default function App() {
  return (
    <>
      <Routes>
        {/* public pages */}
        <Route path="/login" element={<Login />} />
        <Route path="/track/:token" element={<CustomerTracking />} />

        {/* pages that need a login; the shell adds the top bar */}
        <Route element={<ProtectedRoute><AppShell /></ProtectedRoute>}>
          <Route path="/dispatcher" element={
            <ProtectedRoute roles={STAFF}><Dashboard /></ProtectedRoute>} />
          <Route path="/driver" element={
            <ProtectedRoute roles={['ADMIN', 'DRIVER']}><TodayRoute /></ProtectedRoute>} />
          {COMING.map((c) => (
            <Route key={c.path} path={c.path} element={
              <ProtectedRoute roles={STAFF}><ComingSoon title={c.title} stage={c.stage} text={c.text} /></ProtectedRoute>} />
          ))}
        </Route>

        <Route path="*" element={<RootRedirect />} />
      </Routes>
      <Toaster />
    </>
  )
}
