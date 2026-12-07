import { Link } from 'react-router-dom'
import { Layout } from '@/widgets/layout'

const NAV = [
  { label: 'Доставка и оплата', to: '/delivery', active: true },
  { label: 'Возврат и обмен', to: '/returns' },
  { label: 'Размерная сетка', to: '/sizes' },
  { label: 'Вопросы и ответы', to: '/faq' },
  { label: 'О нас', to: '/about' },
  { label: 'Контакты', to: '/contacts' }
]

const DELIVERY = [
  { method: 'Курьером', terms: '2-5 дней', cost: 'от 700 ₽' },
  { method: 'В пункт выдачи', terms: '3-7 дней', cost: 'от 300 ₽' }
]

const PAYMENTS = [
  { title: 'Банковской картой онлайн', desc: 'Visa, Mastercard, МИР' },
  { title: 'СБП', desc: 'Оплата по QR-коду в приложении банка' },
  { title: 'При получении', desc: 'Наличными или картой' }
]

export const DeliveryPage = () => (
  <Layout>
    <div className="profile-page">
      <nav className="breadcrumbs" aria-label="Хлебные крошки">
        <Link to="/" className="breadcrumbs__link">Главная</Link>
        <span className="breadcrumbs__sep">/</span>
        <span className="breadcrumbs__current">Доставка и оплата</span>
      </nav>

      <h1 className="leaf-title">Доставка и оплата</h1>
      <p className="leaf-intro">Условия доставки и оплаты заказов. Точная стоимость и срок рассчитываются при оформлении заказа.</p>

      <div className="leaf-layout">
        <aside className="profile-sidebar">
          <div className="profile-sidebar__nav">
            {NAV.map((n) => (
              <Link key={n.to} to={n.to} className={`profile-sidebar__link ${n.active ? 'active' : ''}`}>{n.label}</Link>
            ))}
          </div>
        </aside>

        <div className="profile-content">
          <div className="profile-section__title">Способы доставки</div>
          <table className="seller-table delivery-table">
            <thead>
              <tr><th>Способ</th><th>Срок</th><th>Стоимость</th></tr>
            </thead>
            <tbody>
              {DELIVERY.map((d) => (
                <tr key={d.method}>
                  <td>{d.method}</td>
                  <td>{d.terms}</td>
                  <td>{d.cost}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="profile-section__title">Способы оплаты</div>
          <div className="payment-cards">
            {PAYMENTS.map((p) => (
              <div key={p.title} className="payment-card">
                <div className="payment-card__title">{p.title}</div>
                <div className="payment-card__desc">{p.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </Layout>
)