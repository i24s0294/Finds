import { Link } from 'react-router-dom'
import { Layout } from '@/widgets/layout'

const NAV = [
  { label: 'Доставка и оплата', to: '/delivery' },
  { label: 'Возврат и обмен', to: '/returns' },
  { label: 'Размерная сетка', to: '/sizes' },
  { label: 'Вопросы и ответы', to: '/faq' },
  { label: 'О нас', to: '/about' },
  { label: 'Контакты', to: '/contacts', active: true }
]

const CONTACTS = [
  { label: 'Telegram', value: '@finds_store' },
  { label: 'Почта', value: 'hello@finds.ru' },
  { label: 'Телефон', value: '+7 (000) 000-00-00' },
  { label: 'Часы работы', value: 'Ежедневно, 10:00–20:00' }
]

export const ContactsPage = () => (
  <Layout>
    <div className="profile-page">
      <nav className="breadcrumbs" aria-label="Хлебные крошки">
        <Link to="/" className="breadcrumbs__link">Главная</Link>
        <span className="breadcrumbs__sep">/</span>
        <span className="breadcrumbs__current">Контакты</span>
      </nav>

      <h1 className="leaf-title">Контакты</h1>

      <div className="leaf-layout">
        <aside className="profile-sidebar">
          <div className="profile-sidebar__nav">
            {NAV.map((n) => (
              <Link key={n.to} to={n.to} className={`profile-sidebar__link ${n.active ? 'active' : ''}`}>{n.label}</Link>
            ))}
          </div>
        </aside>

        <div className="profile-content">
          <div className="contacts-layout">
            <div className="contacts-info">
              {CONTACTS.map((c) => (
                <div key={c.label} className="contacts-info__item">
                  <div className="contacts-info__label">{c.label}</div>
                  <div className="contacts-info__value">{c.value}</div>
                </div>
              ))}
            </div>

            <div className="contacts-ask">
              <div className="profile-section__title">Написать нам</div>
              <form className="contacts-form" onSubmit={(e) => e.preventDefault()}>
                <div className="profile-form__field"><label className="profile-form__label">Имя</label><input className="profile-form__input" placeholder="введите имя" /></div>
                <div className="profile-form__field"><label className="profile-form__label">E-mail</label><input className="profile-form__input" type="email" placeholder="введите E-mail" /></div>
                <div className="profile-form__field"><label className="profile-form__label">Сообщение</label><textarea className="contacts-form__textarea" placeholder="ваш вопрос" rows={5} /></div>
                <div className="seller-form__actions"><button type="submit" className="btn btn-primary btn-md">Отправить</button></div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  </Layout>
)