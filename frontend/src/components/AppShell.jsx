import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import {
  Bell, LayoutDashboard, LogOut, MapPinned, Navigation, Route, Smartphone, Truck, UserRound, BarChart3,
} from 'lucide-react'
import useAuthStore from '../store/useAuthStore.js'

const STAFF = ['ADMIN', 'DISPATCHER']

// Add a line here whenever a page is built. "roles" decides who sees the link.
const NAV = [
  { to: '/dispatcher', label: 'Dashboard', icon: LayoutDashboard, roles: STAFF },
  { to: '/routes', label: 'Routes', icon: Route, roles: STAFF },
  { to: '/stops', label: 'Stops', icon: MapPinned, roles: STAFF },
  { to: '/drivers', label: 'Drivers', icon: UserRound, roles: STAFF },
  { to: '/vehicles', label: 'Vehicles', icon: Truck, roles: STAFF },
  { to: '/analytics', label: 'Analytics', icon: BarChart3, roles: STAFF },
  { to: '/alerts', label: 'Alerts', icon: Bell, roles: STAFF },
  { to: '/driver', label: 'My Route', icon: Smartphone, roles: ['ADMIN', 'DRIVER'] },
]

export default function AppShell() {
  const user = useAuthStore((s) => s.user)
  const clear = useAuthStore((s) => s.clear)
  const navigate = useNavigate()

  const logout = () => {
    clear()
    navigate('/login', { replace: true })
  }

  return (
    <div className="shell">
      <header className="topbar">
        <div className="brand">
          <Navigation size={22} />
          <span>Route<b>IQ</b></span>
        </div>
        <nav className="nav">
          {NAV.filter((n) => n.roles.includes(user.role)).map(({ to, label, icon: Icon }) => (
            <NavLink key={to} to={to} className={({ isActive }) => (isActive ? 'active' : '')}>
              <Icon size={16} /> {label}
            </NavLink>
          ))}
        </nav>
        <div className="user-chip">
          <div className="avatar">{user.name?.slice(0, 2).toUpperCase()}</div>
          <div className="who">
            <strong>{user.name}</strong>
            <small>{user.role}</small>
          </div>
          <button className="icon-btn" onClick={logout} title="Log out" aria-label="Log out">
            <LogOut size={16} />
          </button>
        </div>
      </header>
      <main className="content">
        <Outlet />
      </main>
    </div>
  )
}
