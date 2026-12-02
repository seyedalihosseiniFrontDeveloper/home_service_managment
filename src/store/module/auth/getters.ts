
import { RootState } from '@/types/types'
import type { GetterTree } from 'vuex'

import type { AuthState } from './types'

export const getters: GetterTree<AuthState, RootState> = {
  isAuthenticated: (state) => {
    return !!state.currentUser
  },

  currentUser: (state) => {
    return state.currentUser
  },

  role: (state) => {
    return state.currentUser?.role ?? null
  },

  isCustomer: (state) => {
    return state.currentUser?.role === 'customer'
  },

  isTechnician: (state) => {
    return state.currentUser?.role === 'technician'
  }
}
