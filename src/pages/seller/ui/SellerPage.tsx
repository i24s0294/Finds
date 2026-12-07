import { Link } from 'react-router-dom'
import { Layout } from '@/widgets/layout'

const SIDEBAR = ['Обзор', 'Товары', 'Заказы', 'Выплаты', 'Профиль магазина']

const STATS = [
  { label: 'Товаров', value: 24 },
  { label: 'Заказов за месяц', value: 12 },
  { label: 'Выручка за месяц', value: '1 240 000 ₽' },
  { label: 'Рейтинг магазина', value: '4,8' }
]

const PRODUCTS = [
  { name: 'Hooded Sweatshirt', brand: 'Acne Studios', price: 49900, stock: 8, status: 'Опубликован' },
  { name: 'Hooded Sweatshirt', brand: 'Acne Studios', price: 49900, stock: 3, status: 'Опубликован' },
  { name: 'Hooded Sweatshirt', brand: 'Acne Studios', price: 49900, stock: 0, status: 'Черновик' },
  { name: 'Hooded Sweatshirt', brand: 'Acne Studios', price: 49900, stock: 5, status: 'На модерации' },
  { name: 'Hooded Sweatshirt', brand: 'Acne Studios', price: 49900, stock: 12, status: 'Опубликован' }
]

const SOLID = ['Опубликован']

export const SellerPage = () => (
  <Layout>
    <div className="profile-page">
      <nav className="breadcrumbs" aria-label="Хлебные крошки">
        <Link to="/" className="breadcrumbs__link">Главная</Link>
        <span className="breadcrumbs__sep">/</span>
        <Link to="/seller" className="breadcrumbs__link">Кабинет продавца</Link>
        <span className="breadcrumbs__sep">/</span>
        <span className="breadcrumbs__current">Товары</span>
      </nav>

      <h1 className="profile-content__title">Кабинет продавца</h1>

      <div className="profile-page__layout">
        <aside className="profile-sidebar">
          <div className="profile-sidebar__nav">
            {SIDEBAR.map((label) => (
              <button key={label} className={`profile-sidebar__link ${label === 'Товары' ? 'active' : ''}`}>{label}</button>
            ))}
          </div>
        </aside>

        <div className="profile-content">
          <div className="seller-stats">
            {STATS.map((s) => (
              <div key={s.label} className="seller-stats__card">
                <div className="seller-stats__value">{s.value}</div>
                <div className="seller-stats__label">{s.label}</div>
              </div>
            ))}
          </div>

          <div className="seller-toolbar">
            <input className="search-page__input" placeholder="Найти товар" />
            <Link to="/seller/products/new" className="btn btn-primary btn-md">Добавить товар</Link>
          </div>

          <table className="seller-table">
            <thead>
              <tr><th>Товар</th><th>Бренд</th><th>Цена</th><th>Остаток</th><th>Статус</th><th></th></tr>
            </thead>
            <tbody>
              {PRODUCTS.map((p, i) => (
                <tr key={i}>
                  <td>
                    <div className="seller-table__product">
                      <img src="/images/acne-hoodie-print.jpg" alt={p.name} />
                      <span>{p.name}</span>
                    </div>
                  </td>
                  <td>{p.brand}</td>
                  <td>{p.price.toLocaleString('ru-RU')} ₽</td>
                  <td>{p.stock}</td>
                  <td>
                    <button className={`btn btn-sm seller-table__status ${SOLID.includes(p.status) ? 'btn-primary' : 'btn-secondary'}`}>{p.status}</button>
                  </td>
                  <td><button className="seller-table__edit">Изменить</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </Layout>
)