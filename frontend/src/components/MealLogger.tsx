import { useState } from 'react'
import type { MealEntry, MealType } from '../services/meals'
import { createMeal } from '../services/meals'

export function MealLogger(props: {
  date: string
  onCreated: (entry: MealEntry) => void
}) {
  const [rawText, setRawText] = useState('')
  const [mealType, setMealType] = useState<MealType>('lunch')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  return (
    <div className="rounded-xl border border-zinc-800 bg-zinc-950 p-4">
      <div className="mb-3 flex items-center justify-between">
        <div>
          <div className="text-sm font-medium text-white">Log a meal</div>
          <div className="text-xs text-zinc-400">
            Describe what you ate in natural language.
          </div>
        </div>
        <select
          className="rounded-md border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm text-zinc-100"
          value={mealType}
          onChange={(e) => setMealType(e.target.value as MealType)}
        >
          <option value="breakfast">breakfast</option>
          <option value="lunch">lunch</option>
          <option value="dinner">dinner</option>
          <option value="snack">snack</option>
        </select>
      </div>

      <textarea
        className="min-h-24 w-full rounded-lg border border-zinc-800 bg-zinc-950 p-3 text-sm text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-violet-500"
        placeholder='e.g. "I had grilled chicken with rice and salad"'
        value={rawText}
        onChange={(e) => setRawText(e.target.value)}
      />

      {error ? <div className="mt-2 text-sm text-rose-400">{error}</div> : null}

      <div className="mt-3 flex justify-end">
        <button
          className="rounded-lg bg-violet-600 px-4 py-2 text-sm font-medium text-white hover:bg-violet-500 disabled:opacity-60"
          type="button"
          disabled={loading || rawText.trim().length < 3}
          onClick={async () => {
            setLoading(true)
            setError(null)
            try {
              const entry = await createMeal({
                raw_text_input: rawText.trim(),
                meal_type: mealType,
                date: props.date,
              })
              setRawText('')
              props.onCreated(entry)
            } catch (e: any) {
              setError(e?.message ?? 'Failed to log meal')
            } finally {
              setLoading(false)
            }
          }}
        >
          {loading ? 'Parsing…' : 'Log meal'}
        </button>
      </div>
    </div>
  )
}

