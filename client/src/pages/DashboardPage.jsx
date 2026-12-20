import { useAuth } from '../hooks/useAuth'
import Button from '../components/ui/Button.jsx'

function DashboardPage() {
  const { user, logout } = useAuth()

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4">
      <h1 className="font-heading text-4xl text-ink">Welcome, {user.name}</h1>
      <Button onClick={logout}>Logout</Button>
    </main>
  )
}

export default DashboardPage