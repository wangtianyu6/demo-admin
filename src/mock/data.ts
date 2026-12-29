export type OrderStatus = 'Paid' | 'Pending' | 'Shipped' | 'Refunded'

export interface Order {
  id: string
  customer: string
  email: string
  product: string
  amount: number
  status: OrderStatus
  date: string
}

export type UserRole = 'Admin' | 'Editor' | 'Viewer'
export type UserStatus = 'Active' | 'Disabled'

export interface UserItem {
  id: number
  name: string
  email: string
  role: UserRole
  status: UserStatus
  createdAt: string
}

function formatDate(date: Date): string {
  return date.toISOString().slice(0, 10)
}

const customers = [
  'Alice Johnson',
  'Michael Chen',
  'Sofia Garcia',
  'James Wilson',
  'Emma Brown',
  'Liam Taylor',
  'Olivia Martinez',
  'Noah Anderson',
  'Mia Thomas',
  'Ethan Jackson',
  'Ava White',
  'Lucas Harris'
]

const productPrices: Record<string, number> = {
  'Wireless Earbuds': 89,
  'Mechanical Keyboard': 129,
  '4K Monitor': 349,
  'Ergonomic Chair': 429,
  'USB-C Hub': 45,
  'Smart Watch': 199,
  'Laptop Stand': 39,
  'Noise Cancelling Headphones': 249,
  'Portable SSD': 119,
  'Webcam 1080p': 69
}

const products = Object.keys(productPrices)

const statusPattern: OrderStatus[] = [
  'Paid',
  'Paid',
  'Shipped',
  'Paid',
  'Pending',
  'Shipped',
  'Paid',
  'Refunded',
  'Shipped',
  'Paid',
  'Pending',
  'Shipped'
]

const orderStart = new Date(2026, 10, 1)

export const mockOrders: Order[] = Array.from({ length: 64 }, (_, i): Order => {
  const date = new Date(orderStart)
  date.setDate(date.getDate() + Math.floor(i * 0.9))
  const customer = customers[i % customers.length]
  const product = products[(i * 3) % products.length]
  return {
    id: `ORD-${1024 + i}`,
    customer,
    email: `${customer.toLowerCase().replace(/\s+/g, '.')}@example.com`,
    product,
    amount: productPrices[product],
    status: statusPattern[i % statusPattern.length],
    date: formatDate(date)
  }
})

const userNames = [
  'Alice Johnson',
  'Michael Chen',
  'Sofia Garcia',
  'James Wilson',
  'Emma Brown',
  'Liam Taylor',
  'Olivia Martinez',
  'Noah Anderson',
  'Mia Thomas',
  'Ethan Jackson',
  'Ava White',
  'Lucas Harris',
  'Harper Lewis',
  'Mason Clark',
  'Evelyn Walker',
  'Logan Young',
  'Chloe King',
  'Elijah Wright',
  'Grace Scott',
  'Daniel Green',
  'Lily Baker',
  'Henry Adams',
  'Nora Nelson',
  'Jack Carter'
]

export const mockUsers: UserItem[] = userNames.map((name, i): UserItem => {
  const created = new Date(2025, (i * 2) % 12, (i % 27) + 1)
  return {
    id: 1001 + i,
    name,
    email: `${name.toLowerCase().replace(/\s+/g, '.')}@example.com`,
    role: (['Admin', 'Editor', 'Viewer'] as UserRole[])[i % 3],
    status: i % 5 === 4 ? 'Disabled' : 'Active',
    createdAt: formatDate(created)
  }
})

export const revenueByMonth = {
  labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  revenue: [18200, 21400, 19800, 24600, 27200, 25900, 30100, 32800, 29500, 35400, 38900, 42600]
}

export const categoryShare = [
  { name: 'Electronics', value: 38 },
  { name: 'Apparel', value: 24 },
  { name: 'Home & Living', value: 18 },
  { name: 'Books', value: 12 },
  { name: 'Other', value: 8 }
]
