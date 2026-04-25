import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { login } from '../services/auth'

export function LoginPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const from = (location.state as any)?.from ?? '/dashboard'

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <div className="mx-auto flex max-w-md flex-col px-4 py-16">
        <h1 className="text-3xl font-semibold tracking-tight text-white">
          EatSmart
        </h1>
        <p className="mt-2 text-sm text-zinc-400">
          Sign in to log meals and track macros.
        </p>

        <div className="mt-8 rounded-xl border border-zinc-800 bg-zinc-950 p-5">
          <label className="block text-xs font-medium text-zinc-300">
            Email
            <input
              className="mt-1 w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-violet-500"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
            />
          </label>

          <label className="mt-4 block text-xs font-medium text-zinc-300">
            Password
            <input
              type="password"
              className="mt-1 w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-violet-500"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
            />
          </label>

          {error ? <div className="mt-3 text-sm text-rose-400">{error}</div> : null}

          <button
            className="mt-5 w-full rounded-lg bg-violet-600 px-4 py-2 text-sm font-medium text-white hover:bg-violet-500 disabled:opacity-60"
            type="button"
            disabled={loading || !email || !password}
            onClick={async () => {
              setLoading(true)
              setError(null)
              try {
                await login({ email, password })
                navigate(from, { replace: true })
              } catch (e: any) {
                setError(e?.message ?? 'Login failed')
              } finally {
                setLoading(false)
              }
            }}
          >
            {loading ? 'Signing in…' : 'Sign in'}
          </button>

          <div className="mt-4 text-center text-sm text-zinc-400">
            No account?{' '}
            <Link className="text-violet-300 hover:text-violet-200" to="/register">
              Create one
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

