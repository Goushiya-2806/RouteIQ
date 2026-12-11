import { useState } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import { Navigation } from 'lucide-react'
import { errorMessage, login } from '../../api/client.js'
import useAuthStore, { homeFor } from '../../store/useAuthStore.js'

const DEMO = [
  ['Admin', 'admin@routeiq.com'],
  ['Dispatcher', 'dispatcher@routeiq.com'],
  ['Driver', 'driver@routeiq.com'],
]

export default function Login() {
  const token = useAuthStore((s) => s.token)
  const user = useAuthStore((s) => s.user)
  const setSession = useAuthStore((s) => s.setSession)
  const navigate = useNavigate()
  const location = useLocation()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  if (token && user) return <Navigate to={homeFor(user.role)} replace />

  const submit = async (e) => {
    e.preventDefault()
    setError('')
    setBusy(true)
    try {
      const data = await login(email.trim(), password)
      setSession(data.token, data.user)
      navigate(location.state?.from?.pathname || homeFor(data.user.role), { replace: true })
    } catch (err) {
      setError(errorMessage(err, 'Login failed'))
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="login-page">
      <form className="login-card" onSubmit={submit}>
        <div className="brand large">
          <Navigation size={28} />
          <span>Route<b>IQ</b></span>
        </div>
        <p className="muted">Delivery Route Optimization System</p>

        <label>
          Email
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)}
                 placeholder="you@company.com" autoComplete="username" required autoFocus />
        </label>
        <label>
          Password
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)}
                 placeholder="••••••••" autoComplete="current-password" required />
        </label>

        {error && <div className="form-error" role="alert">{error}</div>}

        <button type="submit" className="primary wide" disabled={busy}>
          {busy ? 'Signing in…' : 'Sign in'}
        </button>

        {import.meta.env.DEV && (
          <div className="demo-box">
            <small>Demo accounts (password <code>Password@123</code>) — click to fill:</small>
            <div className="demo-list">
              {DEMO.map(([label, mail]) => (
                <button type="button" key={mail} className="chip"
                        onClick={() => { setEmail(mail); setPassword('Password@123') }}>
                  {label}
                </button>
              ))}
            </div>
          </div>
        )}
      </form>
    </div>
  )
}
