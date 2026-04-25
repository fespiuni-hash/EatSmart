import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { login, register } from '../services/auth'

export function RegisterPage() {
  const navigate = useNavigate()

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [goal, setGoal] = useState(2000)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <div className="mx-auto flex max-w-md flex-col px-4 py-16">
        <h1 className="text-3xl font-semibold tracking-tight text-white">
          Create your account
        </h1>
        <p className="mt-2 text-sm text-zinc-400">
          Set a daily calorie goal and start logging meals.
        </p>

        <div className="mt-8 rounded-xl border border-zinc-800 bg-zinc-950 p-5">
          <label className="block text-xs font-medium text-zinc-300">
            Name
            <input
              className="mt-1 w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-violet-500"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Jane Doe"
            />
          </label>

          <label className="mt-4 block text-xs font-medium text-zinc-300">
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
              placeholder="Min 8 characters"
            />
          </label>

          <label className="mt-4 block text-xs font-medium text-zinc-300">
            Daily calorie goal
            <input
              type="number"
              className="mt-1 w-full rounded-lg border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-violet-500"
              value={goal}
              onChange={(e) => setGoal(Number(e.target.value))}
              min={800}
              max={10000}
            />
          </label>

          {error ? (
            <div className="mt-3 text-sm text-rose-400">{error}</div>
          ) : null}

          <button
            className="mt-5 w-full rounded-lg bg-violet-600 px-4 py-2 text-sm font-medium text-white hover:bg-violet-500 disabled:opacity-60"
            type="button"
            disabled={loading || !name || !email || password.length < 8}
            onClick={async () => {
              setLoading(true)
              setError(null)
              try {
                await register({
                  name,
                  email,
                  password,
                  daily_calorie_goal: goal,
                })
                await login({ email, password })
                navigate('/dashboard', { replace: true })
              } catch (e: any) {
                setError(e?.message ?? 'Registration failed')
              } finally {
                setLoading(false)
              }
            }}
          >
            {loading ? 'Creating…' : 'Create account'}
          </button>

          <div className="mt-4 text-center text-sm text-zinc-400">
            Already have an account?{' '}
            <Link className="text-violet-300 hover:text-violet-200" to="/login">
              Sign in
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

