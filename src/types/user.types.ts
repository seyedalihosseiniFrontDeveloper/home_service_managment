export type UserRole = 'customer' | 'technician'

export interface User {
  id: string
  fullName: string
  mobile: string
  password: string
  role: UserRole
  createdAt: string
}
