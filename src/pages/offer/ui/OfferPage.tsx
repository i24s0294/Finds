import { Link } from 'react-router-dom'
import { Layout } from '@/widgets/layout'

const NAV: { label: string; to: string; active?: boolean }[] = [
  { label: 'Доставка и оплата', to: '/delivery' },
  { label: 'Возврат и обмен', to: '/returns' },
  { label: 'Размерная сетка', to: '/sizes' },
  { label: 'Вопросы и ответы', to: '/faq' },
  { label: 'О нас', to: '/about' },
  { label: 'Контакты', to: '/contacts' }
]

const SECTIONS = [
  'Общие положения',
  'Предмет договора',
  'Оформление и оплата заказа',
  'Доставка',
  'Возврат и обмен товара',
  'Ответственность сторон'
]

export const OfferPage = () => (
  <Layout>
    <div className="profile-page">
      <nav className="breadcrumbs" aria-label="Хлебные крошки">
        <Link to="/" className="breadcrumbs__link">Главная</Link>
        <span className="breadcrumbs__sep">/</span>
        <span className="breadcrumbs__current">Публичная оферта</span>
      </nav>

      <h1 className="leaf-title">Публичная оферта</h1>
      <p className="leaf-intro">Редакция от 1 января 2026 года. Текст документа замените на актуальную редакцию.</p>

      <div className="leaf-layout">
        <aside className="profile-sidebar">
          <div className="profile-sidebar__nav">
            {NAV.map((n) => (
              <Link key={n.to} to={n.to} className={`profile-sidebar__link ${n.active ? 'active' : ''}`}>{n.label}</Link>
            ))}
          </div>
        </aside>

        <div className="profile-content">
          <div className="offer-doc">
            {SECTIONS.map((s, i) => (
              <div key={s} className="offer-section">
                <div className="offer-section__title">{i + 1}. {s}</div>
                <p className="offer-section__text">
                  Здесь размещается текст раздела документа. Абзацы оформляются обычным текстом, при необходимости с нумерацией пунктов.
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </Layout>
)