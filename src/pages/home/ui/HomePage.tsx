import { Link } from 'react-router-dom'
import { Layout } from '@/widgets/layout'
import { Hero } from '@/widgets/hero'
import { CatalogGrid } from '@/widgets/catalog-grid'
import { MOCK_PRODUCTS } from '@/shared/data'

const NEW_ARRIVAL_IMAGE = '/images/acne-hoodie-print.jpg'

const CATEGORY_TILES = [
  { id: 'clothing', name: 'Одежда', image: '/images/cat-clothing.jpg', to: '/catalog' },
  { id: 'shoes', name: 'Обувь', image: '/images/cat-shoes.jpg', to: '/catalog' },
  { id: 'accessories', name: 'Аксессуары', image: '/images/cat-accessories.jpg', to: '/catalog' },
  { id: 'brands', name: 'Бренды', image: '/images/cat-brands.jpg', to: '/brands' }
]

const POPULAR_BRANDS = [
  'Acne Studios', 'COMME des GARÇONS', 'Rick Owens', 'Yohji Yamamoto', 'Y-3',
  'ENFANTS RICHES DÉPRIMÉS', 'Maison Margiela', 'UNDERCOVER', 'YVES SAINT LAURENT', 'D&G', 'VETEMENTS'
]

const PERKS = [
  { title: 'Оригинальные вещи', desc: 'Работаем с проверенными поставщиками' },
  { title: 'Доставка', desc: 'Отправляем заказы по всему миру' },
  { title: 'Возврат и обмен', desc: 'Простые и понятные условия возврата' },
  { title: 'Поддержка', desc: 'Поможем с размером и выбором' }
]

const NEW_ARRIVALS = MOCK_PRODUCTS.slice(0, 4).map((p) => ({ ...p, image: NEW_ARRIVAL_IMAGE }))

export const HomePage = () => (
  <Layout>
    <Hero />

    <section className="section">
      <div className="section__header">
        <h2 className="section__title">Категории</h2>
        <Link to="/catalog" className="section__link">Все категории →</Link>
      </div>
      <div className="category-tiles">
        {CATEGORY_TILES.map((c) => (
          <Link key={c.id} to={c.to} className="category-tile">
            <div className="category-tile__image"><img src={c.image} alt={c.name} /></div>
          </Link>
        ))}
      </div>
    </section>

    <section className="section">
      <div className="section__header">
        <h2 className="section__title">Популярные бренды</h2>
        <Link to="/brands" className="section__link">Все бренды →</Link>
      </div>
      <div className="brands-marquee">
        {POPULAR_BRANDS.map((b) => (
          <Link key={b} to="/brands" className="brands-marquee__item">{b}</Link>
        ))}
      </div>
    </section>

    <section className="section">
      <div className="brand-month">
        <div className="brand-month__body">
          <span className="brand-month__tag">Бренд месяца</span>
          <h2 className="brand-month__title">Acne Studios</h2>
          <p className="brand-month__desc">Шведский бренд, переосмысливающий современный гардероб через призму минимализма, экспериментов с формой и необработанных деталей.</p>
          <Link to="/brands" className="btn btn-primary btn-lg">Смотреть коллекцию</Link>
        </div>
      </div>
    </section>

    <section className="section">
      <div className="section__header">
        <h2 className="section__title">Новинки</h2>
        <Link to="/catalog" className="section__link">Смотреть все →</Link>
      </div>
      <CatalogGrid products={NEW_ARRIVALS} />
    </section>

    <section className="section">
      <div className="perks-grid">
        {PERKS.map((p) => (
          <div key={p.title} className="perk-card">
            <div className="perk-card__title">{p.title}</div>
            <div className="perk-card__desc">{p.desc}</div>
          </div>
        ))}
      </div>
    </section>
  </Layout>
)