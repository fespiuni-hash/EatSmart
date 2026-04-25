import { useEffect, useMemo, useState } from 'react'
import { MealLogger } from '../components/MealLogger'
import type { MealEntry } from '../services/meals'
import { dashboardToday, listMeals } from '../services/meals'

function isoToday() {
  return new Date().toISOString().slice(0, 10)
}

export function DashboardPage() {
  const today = useMemo(() => isoToday(), [])
  const [entries, setEntries] = useState<MealEntry[]>([])
  const [dash, setDash] = useState<{
    date: string
    calorie_goal: number
    calories_consumed: number
    protein_g: number
    carbs_g: number
    fat_g: number
  } | null>(null)
  const [error, setError] = useState<string | null>(null)

  async function refresh() {
    const [d, meals] = await Promise.all([dashboardToday(), listMeals(today)])
    setDash(d)
    setEntries(meals)
  }

  useEffect(() => {
    ;(async () => {
      try {
        setError(null)
        await refresh()
      } catch (e: any) {
        setError(e?.message ?? 'Failed to load dashboard')
      }
    })()
  }, [today])

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold tracking-tight text-white">
          Today
        </h2>
        <p className="mt-1 text-sm text-zinc-400">
          Calories and macros vs your goal.
        </p>
      </div>

      {error ? (
        <div className="rounded-xl border border-rose-900/50 bg-rose-950/20 p-4 text-sm text-rose-300">
          {error}
        </div>
      ) : null}

      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-4">
          <div className="text-sm text-zinc-400">Calories</div>
          <div className="mt-1 text-3xl font-semibold text-white">
            {dash ? Math.round(dash.calories_consumed) : '—'}{' '}
            <span className="text-base font-medium text-zinc-400">
              / {dash ? dash.calorie_goal : '—'}
            </span>
          </div>
        </div>
        <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-4">
          <div className="text-sm text-zinc-400">Macros (g)</div>
          <div className="mt-2 grid grid-cols-3 gap-3 text-sm">
            <div className="rounded-lg border border-zinc-800 p-3">
              <div className="text-zinc-400">Protein</div>
              <div className="mt-1 font-semibold text-white">
                {dash ? Math.round(dash.protein_g) : '—'}
              </div>
            </div>
            <div className="rounded-lg border border-zinc-800 p-3">
              <div className="text-zinc-400">Carbs</div>
              <div className="mt-1 font-semibold text-white">
                {dash ? Math.round(dash.carbs_g) : '—'}
              </div>
            </div>
            <div className="rounded-lg border border-zinc-800 p-3">
              <div className="text-zinc-400">Fat</div>
              <div className="mt-1 font-semibold text-white">
                {dash ? Math.round(dash.fat_g) : '—'}
              </div>
            </div>
          </div>
        </div>
      </div>

      <MealLogger
        date={today}
        onCreated={() => {
          refresh().catch(() => {})
        }}
      />

      <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-4">
        <div className="mb-3 text-sm font-medium text-white">
          Meals logged today
        </div>
        {entries.length === 0 ? (
          <div className="text-sm text-zinc-400">No meals yet.</div>
        ) : (
          <div className="space-y-3">
            {entries.map((e) => (
              <div
                key={e.id}
                className="rounded-lg border border-zinc-800 p-3"
              >
                <div className="flex items-center justify-between">
                  <div className="text-sm font-semibold text-white">
                    {e.meal_type}
                  </div>
                  <div className="text-sm text-zinc-400">
                    {Math.round(e.totals.calories ?? 0)} kcal
                  </div>
                </div>
                <div className="mt-2 text-sm text-zinc-300">
                  {e.raw_text_input}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

