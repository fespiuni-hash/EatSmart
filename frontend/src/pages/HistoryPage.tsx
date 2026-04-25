import { useEffect, useMemo, useState } from 'react'
import type { MealEntry } from '../services/meals'
import { deleteMeal, listMeals } from '../services/meals'

function isoToday() {
  return new Date().toISOString().slice(0, 10)
}

export function HistoryPage() {
  const defaultDate = useMemo(() => isoToday(), [])
  const [date, setDate] = useState(defaultDate)
  const [entries, setEntries] = useState<MealEntry[]>([])
  const [error, setError] = useState<string | null>(null)

  async function refresh(d: string) {
    const meals = await listMeals(d)
    setEntries(meals)
  }

  useEffect(() => {
    ;(async () => {
      try {
        setError(null)
        await refresh(date)
      } catch (e: any) {
        setError(e?.message ?? 'Failed to load meals')
      }
    })()
  }, [date])

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold tracking-tight text-white">
          Meal history
        </h2>
        <p className="mt-1 text-sm text-zinc-400">
          Browse meals by date and delete entries.
        </p>
      </div>

      <div className="flex flex-col gap-3 rounded-xl border border-zinc-800 bg-zinc-950 p-4 md:flex-row md:items-center md:justify-between">
        <label className="text-sm text-zinc-300">
          Date
          <input
            type="date"
            className="ml-3 rounded-md border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm text-white"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </label>
        <div className="text-sm text-zinc-400">{entries.length} entries</div>
      </div>

      {error ? (
        <div className="rounded-xl border border-rose-900/50 bg-rose-950/20 p-4 text-sm text-rose-300">
          {error}
        </div>
      ) : null}

      <div className="space-y-3">
        {entries.map((e) => (
          <div key={e.id} className="rounded-xl border border-zinc-800 bg-zinc-950 p-4">
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="text-sm font-semibold text-white">{e.meal_type}</div>
                <div className="mt-1 text-sm text-zinc-300">{e.raw_text_input}</div>
                <div className="mt-2 text-xs text-zinc-400">
                  {Math.round(e.totals.calories ?? 0)} kcal • P {Math.round(e.totals.protein_g ?? 0)}g • C{' '}
                  {Math.round(e.totals.carbs_g ?? 0)}g • F {Math.round(e.totals.fat_g ?? 0)}g
                </div>
              </div>
              <button
                className="rounded-lg border border-zinc-800 px-3 py-2 text-sm text-zinc-200 hover:bg-zinc-900"
                type="button"
                onClick={async () => {
                  await deleteMeal(e.id)
                  await refresh(date)
                }}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
        {entries.length === 0 ? (
          <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-4 text-sm text-zinc-400">
            No meals for this date.
          </div>
        ) : null}
      </div>
    </div>
  )
}

