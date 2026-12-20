import { NavLink, useLocation } from 'react-router'

const tabClass = ({ isActive }) =>
  `relative z-10 flex-1 rounded-md py-2 text-center transition-colors ${isActive ? 'text-white' : 'text-ink hover:bg-white/60'
  }`

function AuthTabs() {
  const { pathname } = useLocation()
  const isRegister = pathname === '/register'

  return (
    <nav
      style={{ viewTransitionName: 'auth-tabs' }}
      className="relative mx-auto flex w-full max-w-sm rounded-lg bg-line p-1">
      <span
        aria-hidden="true"
        style={{ viewTransitionName: 'auth-tab-indicator' }}
        className={`absolute inset-y-1 left-1 w-[calc(50%-0.25rem)] rounded-md bg-primary shadow ${isRegister ? 'translate-x-full' : ''
          }`}
      />

      <NavLink
        to="/login"
        viewTransition
        className={tabClass}
        style={{ viewTransitionName: 'auth-tab-login' }}
      >
        Login
      </NavLink>
      <NavLink
        to="/register"
        viewTransition
        className={tabClass}
        style={{ viewTransitionName: 'auth-tab-register' }}
      >
        Register
      </NavLink>
    </nav>
  )
}

export default AuthTabs