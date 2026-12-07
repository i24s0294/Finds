import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useStore } from '@/shared/store'

export const CartDrawer = () => {
  const [open, setOpen] = useState(false)
  const { cart, cartCount, removeFromCart } = useStore()
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0)

  return (
    <>
      <button className="header-btn" aria-label="Открыть корзину" onClick={() => setOpen(true)}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="9" cy="21" r="1" />
          <circle cx="20" cy="21" r="1" />
          <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
        </svg>
        {cartCount > 0 && <span className="header-btn__badge">{cartCount}</span>}
      </button>

      {open && (
        <div className="drawer-overlay" onClick={() => setOpen(false)}>
          <div className="drawer" onClick={(e) => e.stopPropagation()}>
            <div className="drawer__header">
              <h3 className="drawer__title">Корзина</h3>
              <button className="drawer__close" onClick={() => setOpen(false)} aria-label="Закрыть">×</button>
            </div>

            {cart.length === 0 ? (
              <div className="drawer__empty">Корзина пуста</div>
            ) : (
              <>
                <div className="drawer__items">
                  {cart.map((i) => (
                    <div key={`${i.id}-${i.size}`} className="drawer__item">
                      <div className="drawer__item-img"><img src={i.image} alt={i.name} /></div>
                      <div className="drawer__item-info">
                        <div className="drawer__item-name">{i.name}</div>
                        <div className="drawer__item-size">Размер: {i.size} · {i.qty} шт</div>
                        <div className="drawer__item-price">{(i.price * i.qty).toLocaleString('ru-RU')} ₽</div>
                        <button className="drawer__item-remove" onClick={() => removeFromCart(i.id)}>Удалить</button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="drawer__footer">
                  <div className="drawer__total">
                    <span>Итого</span>
                    <span>{total.toLocaleString('ru-RU')} ₽</span>
                  </div>
                  <Link to="/cart" className="drawer__btn" onClick={() => setOpen(false)}>Перейти в корзину</Link>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </>
  )
}