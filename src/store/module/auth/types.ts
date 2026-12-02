import { User } from "@/types/user.types"

export interface AuthState {
  currentUser: User | null
  loading: boolean
}

export interface LoginPayload {
  mobile: string
  password: string
}

export interface RegisterPayload {
  fullName: string
  mobile: string
  password: string
}
