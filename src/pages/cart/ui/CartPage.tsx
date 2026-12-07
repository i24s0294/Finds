import { Link } from 'react-router-dom'
import { Layout } from '@/widgets/layout'
import { CatalogGrid } from '@/widgets/catalog-grid'
import { MOCK_PRODUCTS } from '@/shared/data'
import { useStore } from '@/shared/store'

const pluralize = (n: number) => {
  const m10 = n % 10, m100 = n % 100
  if (m10 === 1 && m100 !== 11) return 'товар'
  if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return 'товара'
  return 'товаров'
}

export const CartPage = () => {
  const { cart, changeQty, removeFromCart, cartCount } = useStore()
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0)

  if (cart.length === 0) {
    return (
      <Layout>
        <div className="cart-page">
          <div className="cart-empty">
            <div className="cart-empty__zero">0</div>
            <h2 className="cart-empty__title">В корзине пока пусто</h2>
            <p className="cart-empty__text">Загляните в каталог или посмотрите, что мы добавили в избранное.</p>
            <div className="cart-empty__actions">
              <Link to="/catalog" className="btn btn-primary btn-md">Перейти в каталог</Link>
              <Link to="/profile" className="btn btn-secondary btn-md">Избранное</Link>
            </div>
          </div>

          <section className="cart-recs">
            <div className="section__header">
              <h2 className="section__title">Новинки</h2>
              <Link to="/catalog" className="section__link">Смотреть всё →</Link>
            </div>
            <CatalogGrid products={MOCK_PRODUCTS.slice(0, 4)} />
          </section>
        </div>
      </Layout>
    )
  }

  return (
    <Layout>
      <div className="cart-page">
        <div className="cart-page__main">
          <h1 className="cart-page__title">{cartCount} {pluralize(cartCount)}</h1>
          <div className="cart-items">
            {cart.map((i) => (
              <div key={`${i.id}-${i.size}`} className="cart-item">
                <div className="cart-item__image"><img src={i.image} alt={i.name} /></div>
                <div className="cart-item__info">
                  <div className="cart-item__brand">{i.brand}</div>
                  <div className="cart-item__name">{i.name}</div>
                  <div className="cart-item__meta">
                    <span>Размер: {i.size}</span>
                    <span>{i.colors[0] ?? ''}</span>
                  </div>
                  <div className="cart-item__qty">
                    <button onClick={() => changeQty(i.id, -1)}>−</button>
                    <span>{i.qty} шт.</span>
                    <button onClick={() => changeQty(i.id, 1)}>+</button>
                  </div>
                </div>
                <div className="cart-item__price">
                  <div className="cart-item__price-current">{(i.price * i.qty).toLocaleString('ru-RU')} ₽</div>
                  <button className="cart-item__remove" onClick={() => removeFromCart(i.id)}>Удалить</button>
                </div>
              </div>
            ))}
          </div>

          <section className="cart-recs">
            <div className="section__header">
              <h2 className="section__title">Вам также может понравиться</h2>
              <Link to="/catalog" className="section__link">Смотреть всё →</Link>
            </div>
            <CatalogGrid products={MOCK_PRODUCTS.slice(0, 4)} />
          </section>
        </div>

        <aside className="cart-summary">
          <h3 className="cart-summary__title">Ваш заказ</h3>
          <div className="cart-summary__row"><span>Товары ({cartCount})</span><span>{total.toLocaleString('ru-RU')} ₽</span></div>
          <div className="cart-summary__delivery">
            <span>Доставка</span>
            <button className="cart-summary__delivery-btn">Выберите способ доставки</button>
          </div>
          <div className="cart-summary__promo">
            <span>Промокод</span>
            <div className="cart-summary__promo-row"><input placeholder="Введите" /><button>Применить</button></div>
          </div>
          <div className="cart-summary__row cart-summary__row--total"><span>Итого</span><span className="cart-summary__total-value">{total.toLocaleString('ru-RU')} ₽</span></div>
          <Link to="/checkout" className="cart-summary__checkout">Оформить заказ</Link>
          <Link to="/catalog" className="cart-summary__continue">Продолжить покупки</Link>
        </aside>
      </div>
    </Layout>
  )
}