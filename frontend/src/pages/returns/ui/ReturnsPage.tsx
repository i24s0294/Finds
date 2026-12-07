import { Link } from 'react-router-dom'
import { Layout } from '@/widgets/layout'

const NAV = [
  { label: 'Доставка и оплата', to: '/delivery' },
  { label: 'Возврат и обмен', to: '/returns', active: true },
  { label: 'Размерная сетка', to: '/sizes' },
  { label: 'Вопросы и ответы', to: '/faq' },
  { label: 'О нас', to: '/about' },
  { label: 'Контакты', to: '/contacts' }
]

const STEPS = [
  { n: 1, title: 'Оставьте заявку', text: 'Заполните форму возврата в личном кабинете' },
  { n: 2, title: 'Отправьте товар', text: 'Упакуйте вещь в оригинальную упаковку' },
  { n: 3, title: 'Мы проверим', text: 'Осмотрим товар и подтвердим возврат' },
  { n: 4, title: 'Вернём деньги', text: 'Тем же способом, которым вы оплатили' }
]

const TERMS = [
  'Товар не был в употреблении, сохранены бирки и упаковка',
  'Заявку нужно оформить в течение срока, указанного в оферте',
  'Возврат денежных средств производится после проверки товара'
]

export const ReturnsPage = () => (
  <Layout>
    <div className="profile-page">
      <nav className="breadcrumbs" aria-label="Хлебные крошки">
        <Link to="/" className="breadcrumbs__link">Главная</Link>
        <span className="breadcrumbs__sep">/</span>
        <span className="breadcrumbs__current">Возврат и обмен</span>
      </nav>

      <h1 className="leaf-title">Возврат и обмен</h1>
      <p className="leaf-intro">Если товар не подошёл, вы можете вернуть его или обменять. Ниже порядок действий.</p>

      <div className="leaf-layout">
        <aside className="profile-sidebar">
          <div className="profile-sidebar__nav">
            {NAV.map((n) => (
              <Link key={n.to} to={n.to} className={`profile-sidebar__link ${n.active ? 'active' : ''}`}>{n.label}</Link>
            ))}
          </div>
        </aside>

        <div className="profile-content">
          <div className="profile-section__title">Как оформить возврат</div>
          <div className="return-steps">
            {STEPS.map((s) => (
              <div key={s.n} className="return-step">
                <div className="return-step__num">{s.n}</div>
                <div className="return-step__title">{s.title}</div>
                <div className="return-step__text">{s.text}</div>
              </div>
            ))}
          </div>

          <div className="profile-section__title">Условия возврата</div>
          <div className="return-terms">
            <ul>
              {TERMS.map((t, i) => (
                <li key={i}>{t}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  </Layout>
)