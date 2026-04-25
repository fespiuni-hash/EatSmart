import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom'
import { logout } from '../services/auth'

export function Layout() {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <header className="border-b border-zinc-800/80 bg-zinc-950/70 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
          <Link to="/" className="text-lg font-semibold tracking-tight">
            EatSmart
          </Link>
          <nav className="flex items-center gap-3 text-sm">
            <NavLink
              to="/dashboard"
              className={({ isActive }) =>
                `rounded-md px-3 py-2 hover:bg-zinc-900 ${
                  isActive ? 'bg-zinc-900 text-white' : 'text-zinc-300'
                }`
              }
            >
              Dashboard
            </NavLink>
            <NavLink
              to="/history"
              className={({ isActive }) =>
                `rounded-md px-3 py-2 hover:bg-zinc-900 ${
                  isActive ? 'bg-zinc-900 text-white' : 'text-zinc-300'
                }`
              }
            >
              History
            </NavLink>
            <button
              className="rounded-md border border-zinc-800 px-3 py-2 text-zinc-200 hover:bg-zinc-900"
              onClick={() => {
                logout()
                navigate('/login')
              }}
              type="button"
            >
              Log out
            </button>
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-4 py-8">
        <Outlet />
      </main>
    </div>
  )
}

