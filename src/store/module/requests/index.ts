import type { Module } from 'vuex'

import type { RequestState } from './types'

import { actions } from './actions'
import { mutations } from './mutations'
import { getters } from './getters'

import {
  MOCK_REQUESTS,
  MOCK_HISTORY
} from '@/mock/requests.mock'
import { RootState } from '@/types/types'

const state = (): RequestState => ({
  requests: [...MOCK_REQUESTS],
  history: [...MOCK_HISTORY]
})

const requestsModule: Module<RequestState, RootState> = {
  namespaced: true,
  state,
  actions,
  mutations,
  getters
}

export default requestsModule
