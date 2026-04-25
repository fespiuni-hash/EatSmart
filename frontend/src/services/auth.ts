import { apiFetch, setToken } from './api'

export type User = {
  id: number
  name: string
  email: string
  daily_calorie_goal: number
  height?: number | null
  weight?: number | null
  goal?: string | null
}

export async function register(payload: {
  name: string
  email: string
  password: string
  daily_calorie_goal?: number
}) {
  return apiFetch<User>('/auth/register', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export async function login(payload: { email: string; password: string }) {
  const res = await apiFetch<{ access_token: string }>('/auth/login', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
  setToken(res.access_token)
  return res
}

export async function me() {
  return apiFetch<User>('/users/me')
}

export function logout() {
  setToken(null)
}

