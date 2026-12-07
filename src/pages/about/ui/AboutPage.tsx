import { Link } from 'react-router-dom'
import { Layout } from '@/widgets/layout'

const NAV = [
  { label: 'Доставка и оплата', to: '/delivery' },
  { label: 'Возврат и обмен', to: '/returns' },
  { label: 'Размерная сетка', to: '/sizes' },
  { label: 'Вопросы и ответы', to: '/faq' },
  { label: 'О нас', to: '/about', active: true },
  { label: 'Контакты', to: '/contacts' }
]

const VALUES = [
  { title: 'Оригинальность', text: 'Работаем с проверенными поставщиками и проверяем каждую вещь перед отправкой' },
  { title: 'Отбор', text: 'Подбираем бренды и вещи, в которых есть стиль и смысл' },
  { title: 'Сервис', text: 'Помогаем с размером, доставкой и возвратом на каждом этапе' }
]

export const AboutPage = () => (
  <Layout>
    <div className="profile-page">
      <nav className="breadcrumbs" aria-label="Хлебные крошки">
        <Link to="/" className="breadcrumbs__link">Главная</Link>
        <span className="breadcrumbs__sep">/</span>
        <span className="breadcrumbs__current">О нас</span>
      </nav>

      <h1 className="leaf-title">О нас</h1>

      <div className="leaf-layout">
        <aside className="profile-sidebar">
          <div className="profile-sidebar__nav">
            {NAV.map((n) => (
              <Link key={n.to} to={n.to} className={`profile-sidebar__link ${n.active ? 'active' : ''}`}>{n.label}</Link>
            ))}
          </div>
        </aside>

        <div className="profile-content">
          <div className="about-intro">
            FINDS — мультибрендовый магазин одежды культуры: от уличной классики до авангардного дизайна.
          </div>

          <div className="about-image">
            <img src="/images/auth-rack-wall.jpg" alt="Стойка с одеждой FINDS" />
          </div>

          <div className="about-values">
            {VALUES.map((v) => (
              <div key={v.title} className="about-value">
                <div className="about-value__title">{v.title}</div>
                <div className="about-value__text">{v.text}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </Layout>
)