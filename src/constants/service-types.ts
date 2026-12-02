import { ServiceType } from "@/types/request.types"

export const SERVICE_TYPES: {
  label: string
  value: ServiceType
}[] = [
  { label: 'لوله‌کشی', value: 'plumbing' },
  { label: 'برق‌کاری', value: 'electrical' },
  { label: 'نظافت منزل', value: 'cleaning' },
  { label: 'تعمیر کولر', value: 'air_conditioning' },
  { label: 'نقاشی ساختمان', value: 'painting' },
  { label: 'سایر خدمات', value: 'other' }
]
