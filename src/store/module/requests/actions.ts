import type { ActionTree } from 'vuex'

import type { RootState } from '@/store/types'
import type {
  RequestState,
  CreateRequestPayload,
  UpdateStatusPayload
} from './types'

import type {
  ServiceRequest,
  RequestHistory,
  RequestStatus
} from '@/types/request.types'

import {
  MOCK_REQUESTS,
  MOCK_HISTORY
} from '@/mock/requests.mock'


import { RequestMutationTypes } from './mutations'
import { storage } from '@/services/localStorage'

export enum RequestActionTypes {
  INITIALIZE_REQUESTS = 'INITIALIZE_REQUESTS',
  CREATE_REQUEST = 'CREATE_REQUEST',
  UPDATE_STATUS = 'UPDATE_STATUS'
}

export const actions: ActionTree<RequestState, RootState> = {
[RequestActionTypes.INITIALIZE_REQUESTS]({ commit }) {
  let requests = storage.getRequests()
  let history = storage.getHistory()

  if (!requests || requests.length === 0) {
    requests = MOCK_REQUESTS
    storage.saveRequests(requests)
  }

  if (!history || history.length === 0) {
    history = MOCK_HISTORY
    storage.saveHistory(history)
  }

  commit(RequestMutationTypes.SET_REQUESTS, requests)
  commit(RequestMutationTypes.SET_HISTORY, history)
},

  [RequestActionTypes.CREATE_REQUEST](
    { commit, rootState },
    payload: CreateRequestPayload
  ): ServiceRequest {
    const user = rootState.auth.currentUser

    if (!user || user.role !== 'customer') {
      throw new Error(
        'فقط مشتری مجاز به ثبت درخواست است'
      )
    }

    const technician = storage.getUsers().find(
      item =>
        item.id === 'technician-001' &&
        item.role === 'technician'
    )

    const now = new Date().toISOString()

    const request: ServiceRequest = {
      id: `REQ-${Date.now()}`,
      customerId: user.id,
      technicianId: technician?.id ?? null,
      serviceType: payload.serviceType,
      address: payload.address,
      description: payload.description,
      status: technician ? 'assigned' : 'pending',
      createdAt: now,
      updatedAt: now,
      completedAt: null
    }

    commit(
      RequestMutationTypes.ADD_REQUEST,
      request
    )

    const createdHistory: RequestHistory = {
      id: crypto.randomUUID(),
      requestId: request.id,
      oldStatus: null,
      newStatus: 'pending',
      changedBy: user.id,
      changedAt: now,
      description: 'درخواست توسط مشتری ثبت شد'
    }

    commit(
      RequestMutationTypes.ADD_HISTORY,
      createdHistory
    )

    if (technician) {
      const assignedHistory: RequestHistory = {
        id: crypto.randomUUID(),
        requestId: request.id,
        oldStatus: 'pending',
        newStatus: 'assigned',
        changedBy: technician.id,
        changedAt: now,
        description: 'درخواست به اوستاکار تخصیص داده شد'
      }

      commit(
        RequestMutationTypes.ADD_HISTORY,
        assignedHistory
      )
    }

    storage.saveRequests(
      (rootState.requests.requests)
    )

    storage.saveHistory(
      rootState.requests.history
    )

    return request
  },

  [RequestActionTypes.UPDATE_STATUS](
    { commit, rootState },
    payload: UpdateStatusPayload
  ) {
    const user = rootState.auth.currentUser

    if (!user || user.role !== 'technician') {
      throw new Error('دسترسی غیرمجاز')
    }

    const request = rootState.requests.requests.find(
      item => item.id === payload.requestId
    )

    if (
      !request ||
      request.technicianId !== user.id
    ) {
      throw new Error(
        'درخواست پیدا نشد یا به شما تخصیص داده نشده است'
      )
    }

    const allowedTransitions: Partial<
      Record<RequestStatus, RequestStatus>
    > = {
      assigned: 'in_progress',
      in_progress: 'completed'
    }

    if (
      allowedTransitions[request.status] !==
      payload.newStatus
    ) {
      throw new Error('تغییر وضعیت مجاز نیست')
    }

    const oldStatus = request.status
    const now = new Date().toISOString()

    const updatedRequest: ServiceRequest = {
      ...request,
      status: payload.newStatus,
      updatedAt: now,
      completedAt:
        payload.newStatus === 'completed'
          ? now
          : null
    }

    commit(
      RequestMutationTypes.UPDATE_REQUEST,
      updatedRequest
    )

    const history: RequestHistory = {
      id: crypto.randomUUID(),
      requestId: request.id,
      oldStatus,
      newStatus: payload.newStatus,
      changedBy: user.id,
      changedAt: now,
      description:
        payload.newStatus === 'in_progress'
          ? 'اوستاکار انجام کار را شروع کرد'
          : 'درخواست با موفقیت تکمیل شد'
    }

    commit(
      RequestMutationTypes.ADD_HISTORY,
      history
    )

    storage.saveRequests(
      rootState.requests.requests
    )

    storage.saveHistory(
      rootState.requests.history
    )
  }
}
