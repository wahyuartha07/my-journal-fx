import { NavLink, useNavigate } from 'react-router';
import { flushSync } from 'react-dom';

const tabClass = ({ isActive }) =>
  `flex-1 rounded-md py-2 text-center transition-colors ${
    isActive ? 'bg-primary text-white shadow' : 'text-ink hover:bg-white/60'
  }`;

const tabStyle = ({ isActive }) =>
  isActive ? { viewTransitionName: 'auth-active-tab' } : undefined;

function AuthTabs() {
  const navigate = useNavigate();

  const handleClick = (event, to) => {
    if (!document.startViewTransition) {
      return;
    }

    event.preventDefault();
    document.startViewTransition(() => {
      flushSync(() => navigate(to));
    });
  };

  return (
    <nav className="mx-auto flex w-full max-w-sm rounded-lg bg-line p-1">
      <NavLink
        to="/login"
        className={tabClass}
        style={tabStyle}
        onClick={(event) => handleClick(event, '/login')}
      >
        Login
      </NavLink>
      <NavLink
        to="/register"
        className={tabClass}
        style={tabStyle}
        onClick={(event) => handleClick(event, '/register')}
      >
        Register
      </NavLink>
    </nav>
  );
}

export default AuthTabs;