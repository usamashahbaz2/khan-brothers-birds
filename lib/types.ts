// Core types for Khan Brothers Birds marketplace

export type UserRole = "admin" | "shop_owner" | "customer"

export interface User {
  id: string
  email: string
  name: string
  phone: string
  role: UserRole
  avatar?: string
  createdAt: Date
  isActive: boolean
}

export interface Shop {
  id: string
  ownerId: string
  name: string
  description: string
  logo?: string
  coverImage?: string
  address: string
  city: string
  phone: string
  email: string
  isApproved: boolean
  isActive: boolean
  homeDeliveryEnabled: boolean
  rating: number
  totalReviews: number
  totalSales: number
  createdAt: Date
}

export interface Bird {
  id: string
  shopId: string
  name: string
  species: string
  description: string
  price: number
  quantity: number
  images: string[]
  isAvailable: boolean
  rating: number
  totalReviews: number
  createdAt: Date
}

export interface CartItem {
  bird: Bird
  quantity: number
  shop: Shop
}

export interface Order {
  id: string
  customerId: string
  shopId: string
  items: {
    birdId: string
    birdName: string
    quantity: number
    price: number
  }[]
  subtotal: number
  commission: number // 2% platform fee
  total: number
  status: "pending" | "confirmed" | "shipped" | "delivered" | "cancelled"
  deliveryType: "home_delivery" | "pickup"
  deliveryAddress?: string
  paymentMethod: "jazzcash" | "easypaisa" | "cod" | "bank_transfer"
  paymentStatus: "pending" | "paid" | "refunded"
  createdAt: Date
}

export interface Review {
  id: string
  customerId: string
  customerName: string
  birdId: string
  shopId: string
  rating: number
  comment: string
  createdAt: Date
}

export interface Notification {
  id: string
  userId: string
  title: string
  message: string
  type: "order" | "review" | "approval" | "system"
  isRead: boolean
  createdAt: Date
}

export interface DashboardStats {
  totalRevenue: number
  totalOrders: number
  totalCommission: number
  pendingOrders: number
  totalShops: number
  totalCustomers: number
  totalBirds: number
}
