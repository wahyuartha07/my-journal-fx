import { Navigate, Outlet } from 'react-router'
import { useAuth } from '../../hooks/useAuth'

function ProtectedRoute() {
  const { user, isLoading } = useAuth()

  if (isLoading) {
    return <p className="p-8 text-muted">Loading...</p>
  }

  if (!user) {
    return <Navigate to="/login" replace />
  }

  return <Outlet />
}

export default ProtectedRoute