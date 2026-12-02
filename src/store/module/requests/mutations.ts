import type { MutationTree } from 'vuex'

import type { RequestState } from './types'
import { RequestHistory, ServiceRequest } from '@/types/request.types'


export enum RequestMutationTypes {
  SET_REQUESTS = 'SET_REQUESTS',
  SET_HISTORY = 'SET_HISTORY',
  ADD_REQUEST = 'ADD_REQUEST',
  UPDATE_REQUEST = 'UPDATE_REQUEST',
  ADD_HISTORY = 'ADD_HISTORY'
}

export const mutations: MutationTree<RequestState> = {
  [RequestMutationTypes.SET_REQUESTS](
    state,
    requests: ServiceRequest[]
  ) {
    state.requests = requests
  },

  [RequestMutationTypes.SET_HISTORY](
    state,
    history: RequestHistory[]
  ) {
    state.history = history
  },

  [RequestMutationTypes.ADD_REQUEST](
    state,
    request: ServiceRequest
  ) {
    state.requests.unshift(request)
  },

  [RequestMutationTypes.UPDATE_REQUEST](
    state,
    updatedRequest: ServiceRequest
  ) {
    const index = state.requests.findIndex(
      item => item.id === updatedRequest.id
    )

    if (index !== -1) {
      state.requests.splice(index, 1, updatedRequest)
    }
  },

  [RequestMutationTypes.ADD_HISTORY](
    state,
    history: RequestHistory
  ) {
    state.history.push(history)
  }
}
