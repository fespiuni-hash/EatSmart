import { Navigate, Outlet, useLocation } from 'react-router-dom'

function hasToken(): boolean {
  return Boolean(localStorage.getItem('eatsmart_token'))
}

export function ProtectedRoute() {
  const location = useLocation()
  if (!hasToken()) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />
  }
  return <Outlet />
}

