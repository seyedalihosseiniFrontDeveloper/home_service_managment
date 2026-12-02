import type { GetterTree } from 'vuex'

import type { RequestState } from './types'
import { RequestStatus } from '@/types/request.types'
import { RootState } from '@/types/types'


export const getters: GetterTree<RequestState, RootState> = {
   allRequests: (state) => {
    return state.requests
  },
myRequests: (state, getters, rootState) => {
  const currentUser = rootState.auth.currentUser;

  if (!currentUser) return [];

  return state.requests.filter(
    (request) => request.customerId === currentUser.id
  );
},
assignedRequests: (state, getters, rootState) => {
  const currentUser = rootState.auth.currentUser;

  if (!currentUser) return [];

  return state.requests.filter(
    (request) => request.technicianId === currentUser.id
  );
},
  getRequestById: (state, getters, rootState) => {
    return (id: string) => {
      const user = rootState.auth.currentUser

      if (!user) return null

      const request = state.requests.find(
        item => item.id === id
      )

      if (!request) return null

      if (
        user.role === 'customer' &&
        request.customerId !== user.id
      ) {
        return null
      }

      if (
        user.role === 'technician' &&
        request.technicianId !== user.id
      ) {
        return null
      }

      return request
    }
  },

  getRequestHistory: (state, getters) => {
    return (requestId: string) => {
      const request = (getters.getRequestById as (
        id: string
      ) => unknown)(requestId)

      if (!request) return []

      return state.history
        .filter(item => item.requestId === requestId)
        .sort(
          (a, b) =>
            new Date(a.changedAt).getTime() -
            new Date(b.changedAt).getTime()
        )
    }
  },

  getStats: (state) => {
    return (items: typeof state.requests) => ({
      total: items.length,

      pending: items.filter(
        item => item.status === 'pending'
      ).length,

      assigned: items.filter(
        item => item.status === 'assigned'
      ).length,

      inProgress: items.filter(
        item => item.status === 'in_progress'
      ).length,

      completed: items.filter(
        item => item.status === 'completed'
      ).length
    })
  },

  getRequestsByStatus: (state) => {
    return (status: RequestStatus) =>
      state.requests.filter(
        item => item.status === status
      )
  }
}
