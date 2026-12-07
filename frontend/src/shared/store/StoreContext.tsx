import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import type { Product } from '@/shared/types'

export type CartItem = Product & { qty: number; size: string }

export type AppUser = {
  name: string
  email: string
  phone?: string
}

type StoredUser = AppUser & { password: string }

type StoreContextValue = {
  cart: CartItem[]
  favorites: string[]
  cartCount: number
  user: AppUser | null
  lastAdded: CartItem | null
  clearLastAdded: () => void
  login: (email: string, password: string) => { ok: boolean; error?: string }
  register: (data: AppUser & { password: string }) => { ok: boolean; error?: string }
  logout: () => void
  addToCart: (product: Product, size?: string, qty?: number) => void
  removeFromCart: (id: string) => void
  clearCart: () => void
  changeQty: (id: string, delta: number) => void
  toggleFavorite: (id: string) => void
  isFavorite: (id: string) => boolean
}

const StoreContext = createContext<StoreContextValue | null>(null)

const CART_KEY = 'finds_cart'
const FAV_KEY = 'finds_favorites'
const USERS_KEY = 'finds_users'
const SESSION_KEY = 'finds_session'

const loadJson = <T,>(key: string, fallback: T): T => {
  try {
    const raw = localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

export const StoreProvider = ({ children }: { children: ReactNode }) => {
  const [cart, setCart] = useState<CartItem[]>(() => loadJson<CartItem[]>(CART_KEY, []))
  const [favorites, setFavorites] = useState<string[]>(() => loadJson<string[]>(FAV_KEY, []))
  const [lastAdded, setLastAdded] = useState<CartItem | null>(null)
  const [user, setUser] = useState<AppUser | null>(() => {
    try { return JSON.parse(localStorage.getItem(SESSION_KEY) ?? 'null') as AppUser | null } catch { return null }
  })

  const saveUsers = useCallback((list: StoredUser[]) => {
    try { localStorage.setItem(USERS_KEY, JSON.stringify(list)) } catch { /* ignore */ }
  }, [])

  const persistSession = (u: AppUser | null) => {
    try {
      if (u) localStorage.setItem(SESSION_KEY, JSON.stringify(u))
      else localStorage.removeItem(SESSION_KEY)
    } catch { /* ignore */ }
  }

  const register = useCallback((data: AppUser & { password: string }) => {
    const email = data.email.trim().toLowerCase()
    const list = loadJson<StoredUser[]>(USERS_KEY, [])
    if (list.some((u) => u.email === email)) return { ok: false, error: 'Пользователь с таким e-mail уже зарегистрирован' }
    const newUser: StoredUser = { name: data.name, email, phone: data.phone, password: data.password }
    saveUsers([...list, newUser])
    const session: AppUser = { name: newUser.name, email, phone: newUser.phone }
    setUser(session)
    persistSession(session)
    return { ok: true }
  }, [saveUsers])

  const login = useCallback((email: string, password: string) => {
    const normalized = email.trim().toLowerCase()
    const list = loadJson<StoredUser[]>(USERS_KEY, [])
    const found = list.find((u) => u.email === normalized || u.phone === email.trim())
    if (!found) return { ok: false, error: 'Пользователь с такими данными не найден' }
    if (found.password !== password) return { ok: false, error: 'Неверный пароль' }
    const session: AppUser = { name: found.name, email: found.email, phone: found.phone }
    setUser(session)
    persistSession(session)
    return { ok: true }
  }, [])

  const logout = useCallback(() => {
    setUser(null)
    persistSession(null)
  }, [])

  useEffect(() => {
    try { localStorage.setItem(CART_KEY, JSON.stringify(cart)) } catch { /* ignore */ }
  }, [cart])

  useEffect(() => {
    try { localStorage.setItem(FAV_KEY, JSON.stringify(favorites)) } catch { /* ignore */ }
  }, [favorites])

  const addToCart = useCallback((product: Product, size?: string, qty = 1) => {
    const chosenSize = size ?? product.sizes[0] ?? 'ONE'
    setCart((prev) => {
      const existing = prev.find((i) => i.id === product.id && i.size === chosenSize)
      if (existing) {
        return prev.map((i) => i.id === product.id && i.size === chosenSize ? { ...i, qty: i.qty + qty } : i)
      }
      return [...prev, { ...product, size: chosenSize, qty }]
    })
    setLastAdded({ ...product, size: chosenSize, qty })
  }, [])

  const clearLastAdded = useCallback(() => setLastAdded(null), [])

  const removeFromCart = useCallback((id: string) => {
    setCart((prev) => prev.filter((i) => i.id !== id))
  }, [])

  const clearCart = useCallback(() => {
    setCart([])
  }, [])

  const changeQty = useCallback((id: string, delta: number) => {
    setCart((prev) => prev.map((i) => (i.id === id ? { ...i, qty: Math.max(1, i.qty + delta) } : i)))
  }, [])

  const toggleFavorite = useCallback((id: string) => {
    setFavorites((prev) => prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id])
  }, [])

  const isFavorite = useCallback((id: string) => favorites.includes(id), [favorites])

  const cartCount = useMemo(() => cart.reduce((sum, i) => sum + i.qty, 0), [cart])

  const value = useMemo(
    () => ({ cart, favorites, cartCount, user, lastAdded, clearLastAdded, login, register, logout, addToCart, removeFromCart, clearCart, changeQty, toggleFavorite, isFavorite }),
    [cart, favorites, cartCount, user, lastAdded, clearLastAdded, login, register, logout, addToCart, removeFromCart, clearCart, changeQty, toggleFavorite, isFavorite]
  )

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export const useStore = () => {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error('useStore must be used within StoreProvider')
  return ctx
}