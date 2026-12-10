import { NavLink } from 'react-router';

const tabClass = ({ isActive }) =>
  `flex-1 rounded-md py-2 text-center transition-colors ${
    isActive ? 'bg-primary text-white shadow' : 'text-ink hover:bg-white/60'
  }`;

function AuthTabs() {
  return (
    <nav className="mx-auto flex w-full max-w-sm rounded-lg bg-line p-1">
      <NavLink to="/login" className={tabClass}>
        Login
      </NavLink>
      <NavLink to="/register" className={tabClass}>
        Register
      </NavLink>
    </nav>
  );
}

export default AuthTabs;