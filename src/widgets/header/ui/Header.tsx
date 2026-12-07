import { Link } from 'react-router-dom'
import { CartDrawer } from '@/widgets/cart-drawer'

export const Header = () => (
  <header className="header">
    <div className="header__inner">
      <Link to="/" className="logo">
        <span className="logo__icon">F</span>
        <span className="logo__text">FINDS</span>
      </Link>

      <nav className="nav">
        <Link to="/catalog" className="nav__link">Каталог</Link>
        <Link to="/brands" className="nav__link">Бренды</Link>
        <Link to="/catalog" className="nav__link">Новинки</Link>
        <Link to="/sales" className="nav__link">Sales</Link>
      </nav>

      <div className="header__actions">
        <Link to="/search" className="header-btn" aria-label="Поиск">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="7"></circle>
            <path d="M21 21l-4.35-4.35"></path>
          </svg>
        </Link>
        <Link to="/profile" className="header-btn" aria-label="Аккаунт">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
            <circle cx="12" cy="7" r="4" />
          </svg>
        </Link>
        <Link to="/profile?tab=favorites" className="header-btn" aria-label="Избранное">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />
          </svg>
        </Link>
        <CartDrawer />
      </div>
    </div>
  </header>
)