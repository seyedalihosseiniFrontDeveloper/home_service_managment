import { AuthState } from "@/store/module/auth/types"
import { RequestState } from "@/store/module/requests/types"


export interface RootState {
  auth: AuthState
  requests: RequestState
}


export interface StatusInfo {
  label: string
  color: string
  icon: string
}
