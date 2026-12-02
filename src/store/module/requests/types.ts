import { RequestHistory, ServiceRequest } from "@/types/request.types"


export interface RequestState {
  requests: ServiceRequest[]
  history: RequestHistory[]
}

export interface CreateRequestPayload {
  serviceType: ServiceRequest['serviceType']
  address: string
  description: string
}

export interface UpdateStatusPayload {
  requestId: string
  newStatus: ServiceRequest['status']
}
