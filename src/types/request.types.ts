export type RequestStatus =
  | 'pending'
  | 'assigned'
  | 'in_progress'
  | 'completed'

export type ServiceType =
  | 'plumbing'
  | 'electrical'
  | 'cleaning'
  | 'air_conditioning'
  | 'painting'
  | 'other'

export interface ServiceRequest {
  id: string
  customerId: string
  technicianId: string | null
  serviceType: ServiceType
  address: string
  description: string
  status: RequestStatus
  createdAt: string
  updatedAt: string
  completedAt: string | null
}

export interface RequestHistory {
  id: string
  requestId: string
  oldStatus: RequestStatus | null
  newStatus: RequestStatus
  changedBy: string
  changedAt: string
  description: string
}
