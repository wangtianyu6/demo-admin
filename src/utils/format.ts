import type { OrderStatus } from '@/mock/data'

export type TagType = 'primary' | 'success' | 'info' | 'warning' | 'danger'

export function formatMoney(amount: number): string {
  return '$' + amount.toLocaleString('en-US')
}

const orderTagMap: Record<OrderStatus, TagType> = {
  Paid: 'success',
  Shipped: 'primary',
  Pending: 'warning',
  Refunded: 'danger'
}

export function orderTagType(status: OrderStatus): TagType {
  return orderTagMap[status]
}
