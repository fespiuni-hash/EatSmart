import { apiFetch } from './api'

export type MealType = 'breakfast' | 'lunch' | 'dinner' | 'snack'

export type MealItem = {
  id: number
  food_id: number
  food_name: string
  quantity_grams: number
  calories: number
  protein_g: number
  carbs_g: number
  fat_g: number
}

export type MealEntry = {
  id: number
  date: string
  meal_type: MealType
  raw_text_input: string
  items: MealItem[]
  totals: Record<string, number>
}

export async function createMeal(payload: {
  raw_text_input: string
  meal_type: MealType
  date: string
}) {
  return apiFetch<MealEntry>('/meals/', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export async function listMeals(date: string) {
  return apiFetch<MealEntry[]>(`/meals/?date=${encodeURIComponent(date)}`)
}

export async function deleteMeal(mealId: number) {
  return apiFetch<{ status: string }>(`/meals/${mealId}`, { method: 'DELETE' })
}

export async function dashboardToday() {
  return apiFetch<{
    date: string
    calorie_goal: number
    calories_consumed: number
    protein_g: number
    carbs_g: number
    fat_g: number
  }>('/dashboard/today')
}

