import { createBrowserRouter } from 'react-router'
import LandingPage from './pages/LandingPage.jsx'
import LoginPage from './pages/LoginPage.jsx'
import RegisterPage from './pages/RegisterPage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'
import DashboardPage from './pages/DashboardPage.jsx'
import ProtectedRoute from './components/auth/ProtectedRoute.jsx'
import GuestRoute from './components/auth/GuestRoute.jsx'
import DashboardLayout from './components/layout/DashboardLayout.jsx'
import PlaceholderPage from './pages/PlaceholderPage.jsx'

export const router = createBrowserRouter([
  { path: '/', element: <LandingPage /> },
  {
    element: <GuestRoute />,
    children: [
      { path: '/login', element: <LoginPage /> },
      { path: '/register', element: <RegisterPage /> },
    ],
  },
   {
    element: <ProtectedRoute />,
    children: [
      {
        element: <DashboardLayout />,
        children: [
          { path: '/dashboard', element: <DashboardPage /> },
          { path: '/my-trade', element: <PlaceholderPage title="My Trade" /> },
          { path: '/journal', element: <PlaceholderPage title="Journal" /> },
          { path: '/overview', element: <PlaceholderPage title="Overview" /> },
          { path: '/education', element: <PlaceholderPage title="Education" /> },
        ],
      },
    ],
  },
  { path: '*', element: <NotFoundPage /> },
])