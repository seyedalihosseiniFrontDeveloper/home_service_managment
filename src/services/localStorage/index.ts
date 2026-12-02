import { MOCK_HISTORY, MOCK_REQUESTS } from "@/mock/requests.mock"
import { MOCK_USERS } from "@/mock/users.mock"
import { RequestHistory, ServiceRequest } from "@/types/request.types"
import { User } from "@/types/user.types"

const KEYS = {
  USERS: 'home_service_users',
  REQUESTS: 'home_service_requests',
  HISTORY: 'home_service_history',
  AUTH: 'home_service_auth'
} as const

const getData =<T>(key: string, fallback: T): T =>{
  const value = localStorage.getItem(key)

  if (!value) return fallback

  try {
    return JSON.parse(value) as T
  } catch {
    return fallback
  }
}

const setData = <T>(key: string, value: T): void => {
  localStorage.setItem(key, JSON.stringify(value))
}

export const initializeStorage = (): void => {
  if (!localStorage.getItem(KEYS.USERS)) {
    setData(KEYS.USERS, MOCK_USERS)
  }

  if (!localStorage.getItem(KEYS.REQUESTS)) {
    setData(KEYS.REQUESTS, MOCK_REQUESTS)
  }

  if (!localStorage.getItem(KEYS.HISTORY)) {
    setData(KEYS.HISTORY, MOCK_HISTORY)
  }
}

export const storage = {
  getUsers: (): User[] =>
    getData(KEYS.USERS, []),

  saveUsers: (data: User[]) =>
    setData(KEYS.USERS, data),

  getRequests: (): ServiceRequest[] =>
    getData(KEYS.REQUESTS, []),

  saveRequests: (data: ServiceRequest[]) =>
    setData(KEYS.REQUESTS, data),

  getHistory: (): RequestHistory[] =>
    getData(KEYS.HISTORY, []),

  saveHistory: (data: RequestHistory[]) =>
    setData(KEYS.HISTORY, data),

  getAuth: (): string | null =>
    localStorage.getItem(KEYS.AUTH),

  saveAuth: (userId: string) =>
    localStorage.setItem(KEYS.AUTH, userId),

  clearAuth: () =>
    localStorage.removeItem(KEYS.AUTH)
}
