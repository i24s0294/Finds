export type Product = {
  id: string
  name: string
  brand: string
  brandSlug: string
  category: string
  price: number
  oldPrice?: number
  sizes: string[]
  colors: string[]
  image: string
  rating: number
  reviews: number
  description?: string
}

export type OrderStatus = 'pending' | 'paid' | 'shipped' | 'delivered' | 'cancelled'

export type Order = {
  id: string
  date: string
  status: OrderStatus
  total: number
  items: { productId: string; name: string; image: string; qty: number }[]
}

export type Brand = {
  slug: string
  name: string
  description: string
  productCount?: number
  popular?: boolean
}

export type Category = {
  id: string
  name: string
  icon: string
}