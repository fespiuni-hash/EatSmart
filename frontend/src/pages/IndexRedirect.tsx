import { Navigate } from 'react-router-dom'

export function IndexRedirect() {
  const hasToken = Boolean(localStorage.getItem('eatsmart_token'))
  return <Navigate to={hasToken ? '/dashboard' : '/login'} replace />
}

