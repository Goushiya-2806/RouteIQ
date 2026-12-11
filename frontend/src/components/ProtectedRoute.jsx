import { Navigate, useLocation } from 'react-router-dom'
import useAuthStore, { homeFor } from '../store/useAuthStore.js'

/**
 * Wrap a page in this to require login. Pass roles={['ADMIN']} to also require a role.
 * Not logged in -> /login. Wrong role -> that user's own home page.
 */
export default function ProtectedRoute({ roles, children }) {
  const token = useAuthStore((s) => s.token)
  const user = useAuthStore((s) => s.user)
  const location = useLocation()

  if (!token || !user) {
    return <Navigate to="/login" state={{ from: location }} replace />
  }
  if (roles && !roles.includes(user.role)) {
    return <Navigate to={homeFor(user.role)} replace />
  }
  return children
}
