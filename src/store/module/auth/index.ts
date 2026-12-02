import type { Module } from 'vuex'

import type { AuthState } from './types'

import { actions } from './actions'
import { mutations } from './mutations'
import { getters } from './getters'
import { RootState } from '@/types/types'

const state = (): AuthState => ({
  currentUser: null,
  loading: false
})

const authModule: Module<AuthState, RootState> = {
  namespaced: true,
  state,
  actions,
  mutations,
  getters
}

export default authModule
