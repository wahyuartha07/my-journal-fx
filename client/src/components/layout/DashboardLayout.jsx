import { NavLink, Outlet } from 'react-router'
import {
  ArrowLeftRight,
  Bell,
  ChartPie,
  CircleUser,
  GraduationCap,
  House,
  LogOut,
  NotebookPen,
} from 'lucide-react'
import logo from '../../assets/logo.svg'
import { useAuth } from '../../hooks/useAuth'

const menuItems = [
  { to: '/dashboard', label: 'Home', icon: House },
  { to: '/overview', label: 'Overview', icon: ChartPie },
  { to: '/my-trade', label: 'My Trade', icon: ArrowLeftRight },
  { to: '/journal', label: 'Journal', icon: NotebookPen },
  { to: '/education', label: 'Education', icon: GraduationCap },
]

const menuClass = ({ isActive }) =>
  `flex items-center gap-2 rounded-md px-2 py-2 text-sm transition-colors ${
    isActive ? 'font-medium text-primary' : 'text-ink hover:text-primary'
  }`

function DashboardLayout() {
  const { user, logout } = useAuth()
  const firstName = user.name.split(' ')[0]

  return (
    <div className="h-screen bg-page px-4 py-3 lg:px-6">
      <div className="mx-auto flex h-full max-w-[1440px] flex-col gap-3">
        <header className="flex h-14 shrink-0 items-center justify-between rounded-xl bg-header px-6 text-white">
          <img src={logo} alt="My Journal Fx" className="h-9 w-9 brightness-0 invert" />

          <div className="flex items-center gap-4 text-sm">
            <button type="button" aria-label="Notifications" className="text-white/80 hover:text-white">
              <Bell size={18} />
            </button>
            <div className="flex items-center gap-2">
              <CircleUser size={18} />
              <span>Hi, {firstName}</span>
            </div>
          </div>
        </header>

        <div className="flex min-h-0 flex-1 gap-3">
          <aside className="flex w-44 shrink-0 flex-col rounded-xl bg-white px-4 py-3">
            <p className="border-b border-line pb-2 text-center text-sm font-medium text-ink">
              Main Menu
            </p>

            <nav className="mt-4 space-y-1">
              {menuItems.map(({ to, label, icon: Icon }) => (
                <NavLink key={to} to={to} className={menuClass}>
                  <Icon size={16} />
                  {label}
                </NavLink>
              ))}
            </nav>

            <button
              type="button"
              onClick={logout}
              className="mt-auto flex items-center justify-center gap-2 border-t border-line pt-3 text-sm text-ink hover:text-danger"
            >
              <LogOut size={16} />
              Logout
            </button>
          </aside>

          <main className="min-w-0 flex-1 overflow-y-auto">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  )
}

export default DashboardLayout