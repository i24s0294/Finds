import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Layout } from '@/widgets/layout'
import { CatalogGrid } from '@/widgets/catalog-grid'
import { MOCK_PRODUCTS } from '@/shared/data'
import { useStore } from '@/shared/store'

const PERKS = [
  { title: 'Оригинальные вещи', desc: 'Работаем с проверенными поставщиками' },
  { title: 'Доставка', desc: 'Отправляем заказы по всему миру' },
  { title: 'Возврат и обмен', desc: 'Простые и понятные условия возврата' },
  { title: 'Поддержка', desc: 'Поможем с размером и выбором' }
]

const Accordion = ({ title, open, onToggle, children }: { title: string; open: boolean; onToggle: () => void; children: React.ReactNode }) => (
  <div className="accordion">
    <button className="accordion__head" onClick={onToggle}>
      <span>{title}</span>
      <span className={`accordion__sign ${open ? 'minus' : ''}`}>{open ? '−' : '+'}</span>
    </button>
    {open && <div className="accordion__body">{children}</div>}
  </div>
)

export const ProductPage = () => {
  const { id } = useParams()
  const product = MOCK_PRODUCTS.find((p) => p.id === id) ?? MOCK_PRODUCTS[0]
  const { addToCart, toggleFavorite, favorites } = useStore()
  const [activeSize, setActiveSize] = useState(product.sizes[2] ?? product.sizes[0])
  const [cartOpen, setCartOpen] = useState(false)
  const [openAcc, setOpenAcc] = useState('description')
  const fav = favorites.includes(product.id)
  const related = MOCK_PRODUCTS.slice(0, 6)

  const handleAdd = () => {
    addToCart(product, activeSize)
    setCartOpen(true)
  }

  return (
    <Layout>
      <div className="product-page">
        <nav className="breadcrumbs" aria-label="Хлебные крошки">
          <Link to="/" className="breadcrumbs__link">Главная</Link>
          <span className="breadcrumbs__sep">/</span>
          <Link to="/catalog" className="breadcrumbs__link">Каталог</Link>
          <span className="breadcrumbs__sep">/</span>
          <Link to="/catalog" className="breadcrumbs__link">Одежда</Link>
          <span className="breadcrumbs__sep">/</span>
          <span className="breadcrumbs__current">{product.name}</span>
        </nav>

        <div className="product-page__layout">
          <div className="product-page__gallery">
            <div className="product-page__thumbs">
              {[0, 1, 2, 3].map((i) => (
                <div key={i} className="product-page__thumb"><img src={product.image} alt="" /></div>
              ))}
            </div>
            <div className="product-page__main-image"><img src={product.image} alt={product.name} /></div>
          </div>

          <div className="product-page__info">
            <span className="product-page__brand">{product.brand}</span>
            <h1 className="product-page__name">{product.name}</h1>
            <div className="product-page__price-current">{product.price.toLocaleString('ru-RU')} ₽</div>

            <div className="product-page__size-head">
              <span className="product-page__section-title">Размер</span>
              <button className="product-page__size-table">Таблица размеров</button>
            </div>
            <div className="product-page__sizes">
              {product.sizes.map((s) => (
                <button key={s} className={`product-page__size ${activeSize === s ? 'active' : ''}`} onClick={() => setActiveSize(s)}>{s}</button>
              ))}
            </div>

            <button className="product-page__add-btn" onClick={handleAdd}>
              В корзину
            </button>
            <button
              className={`product-page__fav-btn ${fav ? 'active' : ''}`}
              aria-label="В избранное"
              onClick={() => toggleFavorite(product.id)}
            >
              <svg viewBox="0 0 24 24" fill={fav ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" /></svg>
            </button>

            <div className="product-page__accordions">
              <Accordion title="Описание" open={openAcc === 'description'} onToggle={() => setOpenAcc(openAcc === 'description' ? '' : 'description')}>
                <p>Худи свободного кроя из плотного хлопкового футера с принтом на спине. Капюшон на затяжках, подворачиваемые манжеты.</p>
              </Accordion>
              <Accordion title="Состав и уход" open={openAcc === 'care'} onToggle={() => setOpenAcc(openAcc === 'care' ? '' : 'care')}>
                <p>100% хлопок. Машинная стирка при 30°, не отбеливать, гладить при низкой температуре.</p>
              </Accordion>
              <Accordion title="Доставка и возврат" open={openAcc === 'delivery'} onToggle={() => setOpenAcc(openAcc === 'delivery' ? '' : 'delivery')}>
                <p>Доставка по всему миру. Бесплатная доставка при заказе от 10 000 ₽. Возврат в течение 14 дней.</p>
              </Accordion>
            </div>
          </div>
        </div>

        <section className="section">
          <div className="section__header">
            <h2 className="section__title">Вам также может понравиться</h2>
            <Link to="/catalog" className="section__link">Смотреть все →</Link>
          </div>
          <CatalogGrid products={related} />
        </section>

        <div className="perks-grid">
          {PERKS.map((p) => (
            <div key={p.title} className="perk-card">
              <div className="perk-card__title">{p.title}</div>
              <div className="perk-card__desc">{p.desc}</div>
            </div>
          ))}
        </div>
      </div>

      {cartOpen && (
        <div className="modal-overlay" onClick={() => setCartOpen(false)}>
          <div className="cart-modal" onClick={(e) => e.stopPropagation()}>
            <button className="cart-modal__close" aria-label="Закрыть" onClick={() => setCartOpen(false)}>✕</button>
            <div className="cart-modal__title">Добавлено в корзину</div>
            <div className="cart-modal__item">
              <div className="cart-modal__img"><img src={product.image} alt={product.name} /></div>
              <div className="cart-modal__info">
                <div className="cart-modal__brand">{product.brand}</div>
                <div className="cart-modal__name">{product.name}</div>
                <div className="cart-modal__meta">Размер {activeSize} · {product.price.toLocaleString('ru-RU')} ₽</div>
              </div>
            </div>
            <div className="cart-modal__actions">
              <Link to="/cart" className="btn btn-primary btn-md">Перейти в корзину</Link>
              <button className="btn btn-secondary btn-md" onClick={() => setCartOpen(false)}>Продолжить покупки</button>
            </div>
          </div>
        </div>
      )}
    </Layout>
  )
}