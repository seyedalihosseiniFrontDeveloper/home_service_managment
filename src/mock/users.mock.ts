import { User } from "@/types/user.types";

export const MOCK_USERS: User[] = [
  {
    id: 'customer-001',
    fullName: 'علی رضایی',
    mobile: '09121111111',
    password: '123456',
    role: 'customer',
    createdAt: '2026-11-20T10:00:00.000Z'
  },
  {
    id: 'customer-002',
    fullName: 'محمد احمدی',
    mobile: '09122222222',
    password: '123456',
    role: 'customer',
    createdAt: '2026-11-21T10:00:00.000Z'
  },
  {
    id: 'technician-001',
    fullName: 'حسین محمدی',
    mobile: '09123333333',
    password: '123456',
    role: 'technician',
    createdAt: '2026-11-20T10:00:00.000Z'
  }
]
