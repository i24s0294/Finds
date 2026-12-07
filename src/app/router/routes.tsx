import { lazy } from 'react'

const Search = lazy(() => import('@/pages/search').then((m) => ({ default: m.SearchPage })))
const Home = lazy(() => import('@/pages/home').then((m) => ({ default: m.HomePage })))
const Catalog = lazy(() => import('@/pages/catalog').then((m) => ({ default: m.CatalogPage })))
const Sales = lazy(() => import('@/pages/sales').then((m) => ({ default: m.SalesPage })))
const Product = lazy(() => import('@/pages/product').then((m) => ({ default: m.ProductPage })))
const Brands = lazy(() => import('@/pages/brands').then((m) => ({ default: m.BrandsPage })))
const Brand = lazy(() => import('@/pages/brand').then((m) => ({ default: m.BrandPage })))
const Profile = lazy(() => import('@/pages/profile').then((m) => ({ default: m.ProfilePage })))
const OrderDetail = lazy(() => import('@/pages/order-detail').then((m) => ({ default: m.OrderDetailPage })))
const Cart = lazy(() => import('@/pages/cart').then((m) => ({ default: m.CartPage })))
const Checkout = lazy(() => import('@/pages/checkout').then((m) => ({ default: m.CheckoutPage })))
const OrderSuccess = lazy(() => import('@/pages/order-success').then((m) => ({ default: m.OrderSuccessPage })))
const Login = lazy(() => import('@/pages/login').then((m) => ({ default: m.LoginPage })))
const Register = lazy(() => import('@/pages/register').then((m) => ({ default: m.RegisterPage })))
const ForgotPassword = lazy(() => import('@/pages/forgot-password').then((m) => ({ default: m.ForgotPasswordPage })))
const Seller = lazy(() => import('@/pages/seller').then((m) => ({ default: m.SellerPage })))
const NewProduct = lazy(() => import('@/pages/new-product').then((m) => ({ default: m.NewProductPage })))
const About = lazy(() => import('@/pages/about').then((m) => ({ default: m.AboutPage })))
const Delivery = lazy(() => import('@/pages/delivery').then((m) => ({ default: m.DeliveryPage })))
const Returns = lazy(() => import('@/pages/returns').then((m) => ({ default: m.ReturnsPage })))
const Sizes = lazy(() => import('@/pages/sizes').then((m) => ({ default: m.SizesPage })))
const Faq = lazy(() => import('@/pages/faq').then((m) => ({ default: m.FaqPage })))
const Offer = lazy(() => import('@/pages/offer').then((m) => ({ default: m.OfferPage })))
const NotFound = lazy(() => import('@/pages/not-found').then((m) => ({ default: m.NotFoundPage })))
const Contacts = lazy(() => import('@/pages/contacts').then((m) => ({ default: m.ContactsPage })))

export const routes = [
  { path: '/', element: <Home />, priority: 1 },
  { path: '/search', element: <Search />, priority: 2 },
  { path: '/catalog', element: <Catalog />, priority: 3 },
  { path: '/sales', element: <Sales />, priority: 3 },
  { path: '/product/:id', element: <Product />, priority: 3 },
  { path: '/brands', element: <Brands />, priority: 4 },
  { path: '/brand/:slug', element: <Brand />, priority: 5 },
  { path: '/profile/orders/:id', element: <OrderDetail />, priority: 6 },
  { path: '/profile/*', element: <Profile />, priority: 6 },
  { path: '/cart', element: <Cart />, priority: 7 },
  { path: '/checkout', element: <Checkout />, priority: 8 },
  { path: '/order-success', element: <OrderSuccess />, priority: 9 },
  { path: '/login', element: <Login />, priority: 10 },
  { path: '/register', element: <Register />, priority: 11 },
  { path: '/forgot-password', element: <ForgotPassword />, priority: 12 },
  { path: '/seller', element: <Seller />, priority: 13 },
  { path: '/seller/products/new', element: <NewProduct />, priority: 13 },
  { path: '/about', element: <About />, priority: 14 },
  { path: '/delivery', element: <Delivery />, priority: 14 },
  { path: '/returns', element: <Returns />, priority: 14 },
  { path: '/sizes', element: <Sizes />, priority: 14 },
  { path: '/faq', element: <Faq />, priority: 14 },
  { path: '/offer', element: <Offer />, priority: 14 },
  { path: '/contacts', element: <Contacts />, priority: 15 },
  { path: '*', element: <NotFound />, priority: 99 }
].sort((a, b) => a.priority - b.priority)