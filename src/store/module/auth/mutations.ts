
import type { MutationTree } from 'vuex'
import { User } from '@/types/user.types'
import type { AuthState } from './types'

export enum AuthMutationTypes {
  SET_CURRENT_USER = 'SET_CURRENT_USER',
  SET_LOADING = 'SET_LOADING'
}

export const mutations: MutationTree<AuthState> = {
  [AuthMutationTypes.SET_CURRENT_USER](
    state,
    user: User | null
  ) {
    state.currentUser = user
  },

  [AuthMutationTypes.SET_LOADING](
    state,
    loading: boolean
  ) {
    state.loading = loading
  }
}
