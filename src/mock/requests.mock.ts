import { RequestHistory, ServiceRequest } from "@/types/request.types"


export const MOCK_REQUESTS: ServiceRequest[] = [
  {
    id: 'REQ-1001',
    customerId: 'customer-001',
    technicianId: 'technician-001',
    serviceType: 'plumbing',
    address: 'تهران، خیابان ولیعصر، پلاک ۲۰',
    description: 'نشتی آب زیر سینک آشپزخانه',
    status: 'assigned',
    createdAt: '2026-11-25T09:00:00.000Z',
    updatedAt: '2026-11-25T11:00:00.000Z',
    completedAt: null
  },
  {
    id: 'REQ-1002',
    customerId: 'customer-001',
    technicianId: 'technician-001',
    serviceType: 'electrical',
    address: 'تهران، میدان ونک، خیابان گاندی',
    description: 'خرابی کلید برق اتاق خواب',
    status: 'in_progress',
    createdAt: '2026-11-26T10:00:00.000Z',
    updatedAt: '2026-11-26T12:00:00.000Z',
    completedAt: null
  },
  {
    id: 'REQ-1003',
    customerId: 'customer-002',
    technicianId: null,
    serviceType: 'cleaning',
    address: 'تهران، سعادت‌آباد',
    description: 'نظافت کامل واحد ۱۲۰ متری',
    status: 'pending',
    createdAt: '2026-11-27T08:00:00.000Z',
    updatedAt: '2026-11-27T08:00:00.000Z',
    completedAt: null
  },
  {
    id: 'REQ-1004',
    customerId: 'customer-001',
    technicianId: 'technician-001',
    serviceType: 'air_conditioning',
    address: 'تهران، شهرک غرب',
    description: 'سرویس کولر گازی',
    status: 'completed',
    createdAt: '2026-11-20T08:00:00.000Z',
    updatedAt: '2026-11-21T12:00:00.000Z',
    completedAt: '2026-11-21T12:00:00.000Z'
  },
  {
  id: "REQ-1005",
  customerId: "customer-002",
  technicianId: "technician-001",
  serviceType: "plumbing",
  address: "تهران، سعادت‌آباد، خیابان سرو غربی",
  description: "گرفتگی لوله فاضلاب آشپزخانه و نیاز به بررسی و تعمیر",
  status: "assigned",
  createdAt: "2026-11-29T08:30:00.000Z",
  updatedAt: "2026-11-29T09:00:00.000Z",
  completedAt: null,
},
{
  id: "REQ-1006",
  customerId: "customer-002",
  technicianId: "technician-001",
  serviceType: "electrical",
  address: "تهران، شهرک غرب، بلوار دادمان",
  description: "نصب چند پریز برق و بررسی سیم‌کشی اتاق پذیرایی",
  status: "in_progress",
  createdAt: "2026-11-30T10:00:00.000Z",
  updatedAt: "2026-11-30T12:00:00.000Z",
  completedAt: null,
},
{
  id: "REQ-1007",
  customerId: "customer-001",
  technicianId: "technician-001",
  serviceType: "air_conditioning",
  address: "تهران، جردن، خیابان نلسون ماندلا",
  description: "کولر گازی به خوبی خنک نمی‌کند و نیاز به سرویس دارد",
  status: "assigned",
  createdAt: "2026-12-01T09:15:00.000Z",
  updatedAt: "2026-12-01T09:30:00.000Z",
  completedAt: null,
},
{
  id: "REQ-1008",
  customerId: "customer-002",
  technicianId: "technician-001",
  serviceType: "cleaning",
  address: "تهران، پونک، بلوار میرزابابایی",
  description: "نظافت کامل واحد مسکونی ۹۰ متری",
  status: "completed",
  createdAt: "2026-12-01T11:00:00.000Z",
  updatedAt: "2026-12-02T08:00:00.000Z",
  completedAt: "2026-12-02T08:00:00.000Z",
},
]

export const MOCK_HISTORY: RequestHistory[] = [
  {
    id: 'H-001',
    requestId: 'REQ-1001',
    oldStatus: null,
    newStatus: 'pending',
    changedBy: 'customer-001',
    changedAt: '2026-11-25T09:00:00.000Z',
    description: 'درخواست توسط مشتری ثبت شد'
  },
  {
    id: 'H-002',
    requestId: 'REQ-1001',
    oldStatus: 'pending',
    newStatus: 'assigned',
    changedBy: 'technician-001',
    changedAt: '2026-11-25T11:00:00.000Z',
    description: 'درخواست به اوستاکار تخصیص داده شد'
  },
  {
    id: 'H-003',
    requestId: 'REQ-1002',
    oldStatus: null,
    newStatus: 'pending',
    changedBy: 'customer-001',
    changedAt: '2026-11-26T10:00:00.000Z',
    description: 'درخواست توسط مشتری ثبت شد'
  },
  {
    id: 'H-004',
    requestId: 'REQ-1002',
    oldStatus: 'pending',
    newStatus: 'assigned',
    changedBy: 'technician-001',
    changedAt: '2026-11-26T11:00:00.000Z',
    description: 'درخواست به اوستاکار تخصیص داده شد'
  },
  {
    id: 'H-005',
    requestId: 'REQ-1002',
    oldStatus: 'assigned',
    newStatus: 'in_progress',
    changedBy: 'technician-001',
    changedAt: '2026-11-26T12:00:00.000Z',
    description: 'اوستاکار انجام کار را شروع کرد'
  }
]
