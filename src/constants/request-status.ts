import { RequestStatus } from "@/types/request.types"

export const REQUEST_STATUSES: {
  label: string
  value: RequestStatus
  color: string
}[] = [
  {
    label: 'در انتظار تخصیص',
    value: 'pending',
    color: 'warning'
  },
  {
    label: 'تخصیص داده شده',
    value: 'assigned',
    color: 'info'
  },
  {
    label: 'در حال انجام',
    value: 'in_progress',
    color: 'primary'
  },
  {
    label: 'انجام شده',
    value: 'completed',
    color: 'positive'
  }
]
