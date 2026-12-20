import { useAuth } from '../hooks/useAuth'

function DashboardPage() {
    const { user } = useAuth()

    return (
        <div>
            <h1 className="font-heading text-3xl text-ink">
                Welcome, <span className="text-blue-400">{user.name}!</span>
            </h1>
            <p className="mt-2 text-muted">Your trading accounts will appear here.</p>
        </div>
    )
}

export default DashboardPage