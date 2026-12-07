import type { ReactNode } from 'react'
import { Header } from '@/widgets/header'
import { Footer } from '@/widgets/footer'
import { CookieBanner } from '@/widgets/cookie-banner'
import { AddedToCartNotifier } from '@/widgets/added-to-cart'

export const Layout = ({ children, hideFooter = false, bg = 'bg' }: {
  children: ReactNode
  hideFooter?: boolean
  bg?: 'bg' | 'white'
}) => (
  <div className={`layout layout--${bg}`}>
    <Header />
    <main className="layout__main">{children}</main>
    {!hideFooter && <Footer />}
    <CookieBanner />
    <AddedToCartNotifier />
  </div>
)