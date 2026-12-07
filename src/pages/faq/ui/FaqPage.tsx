import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Layout } from '@/widgets/layout'

const NAV = [
  { label: 'Доставка и оплата', to: '/delivery' },
  { label: 'Возврат и обмен', to: '/returns' },
  { label: 'Размерная сетка', to: '/sizes' },
  { label: 'Вопросы и ответы', to: '/faq', active: true },
  { label: 'О нас', to: '/about' },
  { label: 'Контакты', to: '/contacts' }
]

const QA = [
  {
    q: 'Как узнать, что товар оригинальный?',
    a: 'Мы работаем с проверенными поставщиками и проверяем каждую вещь перед отправкой.'
  },
  {
    q: 'Как выбрать размер?',
    a: 'Воспользуйтесь размерной сеткой на странице товара. Если вы между двумя размерами, выбирайте больший.'
  },
  {
    q: 'Сколько стоит доставка?',
    a: 'Стоимость доставки зависит от региона и способа получения. Точная сумма показывается при оформлении заказа.'
  },
  {
    q: 'Как отследить заказ?',
    a: 'После отправки заказа вы получите трек-номер. Статус можно отслеживать в личном кабинете в разделе «Мои заказы».'
  },
  {
    q: 'Можно ли вернуть товар?',
    a: 'Да. Оформить возврат можно в течение срока, указанного в оферте, если товар не был в употреблении и сохранены бирки и упаковка.'
  },
  {
    q: 'Как стать продавцом?',
    a: 'Заполните форму «Стать продавцом» в личном кабинете. Мы рассмотрим вашу заявку и свяжемся с вами.'
  }
]

export const FaqPage = () => {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <Layout>
      <div className="profile-page">
        <nav className="breadcrumbs" aria-label="Хлебные крошки">
          <Link to="/" className="breadcrumbs__link">Главная</Link>
          <span className="breadcrumbs__sep">/</span>
          <span className="breadcrumbs__current">Вопросы и ответы</span>
        </nav>

        <h1 className="leaf-title">Вопросы и ответы</h1>

        <div className="leaf-layout">
          <aside className="profile-sidebar">
            <div className="profile-sidebar__nav">
              {NAV.map((n) => (
                <Link key={n.to} to={n.to} className={`profile-sidebar__link ${n.active ? 'active' : ''}`}>{n.label}</Link>
              ))}
            </div>
          </aside>

          <div className="profile-content">
            <div className="faq-list">
              {QA.map((item, i) => {
                const isOpen = open === i
                return (
                  <div key={i} className={`faq-item ${isOpen ? 'open' : ''}`}>
                    <button className="faq-item__header" onClick={() => setOpen(isOpen ? null : i)} aria-expanded={isOpen}>
                      <span className="faq-item__q">{item.q}</span>
                      <span className="faq-item__icon">{isOpen ? '−' : '+'}</span>
                    </button>
                    {isOpen && (
                      <div className="faq-item__body">
                        <p>{item.a}</p>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  )
}