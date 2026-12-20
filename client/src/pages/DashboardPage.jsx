import { useNavigate } from 'react-router'
import { useAuth } from '../hooks/useAuth'
import Button from '../components/ui/Button.jsx'

function DashboardPage() {
  const { user, isLoading, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login', { replace: true })
  }

  if (isLoading) {
    return <p className="p-8 text-muted">Loading...</p>
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4">
      <h1 className="font-heading text-4xl text-ink">Welcome, {user?.name}</h1>
      <Button onClick={handleLogout}>Logout</Button>
    </main>
  )
}

export default DashboardPage