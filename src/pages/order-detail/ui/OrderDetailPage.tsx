import { Link, useParams } from 'react-router-dom'
import { Layout } from '@/widgets/layout'

const ORDER = {
  number: '12346',
  status: 'В пути',
  orderDate: '28 ноября',
  orderTime: '12:30',
  items: [
    { id: 1, brand: 'Acne Studios', name: 'Hooded Sweatshirt', size: 'M', qty: 1, price: 49900, image: '/images/acne-hoodie-print.jpg' },
    { id: 2, brand: 'Acne Studios', name: 'Hooded Sweatshirt', size: 'L', qty: 1, price: 49900, image: '/images/acne-hoodie-print.jpg' },
    { id: 3, brand: 'Acne Studios', name: 'Hooded Sweatshirt', size: 'S', qty: 2, price: 49900, image: '/images/acne-hoodie-print.jpg' }
  ],
  delivery: { method: 'Курьером', address: 'Москва, ул. Примерная, д. 1, кв. 1', recipient: 'Имя Фамилия' },
  payment: { method: 'Банковской картой онлайн' },
  tracking: [
    { title: 'Оформлен', date: '28 ноября', active: true },
    { title: 'Собран', date: '28 ноября', active: true },
    { title: 'В пути', date: '29 ноября', active: true },
    { title: 'Доставлен', date: 'Ожидается 1 декабря', active: false }
  ]
}

export const OrderDetailPage = () => {
  const { id } = useParams()

  const goods = ORDER.items.reduce((s, i) => s + i.price * i.qty, 0)
  const deliveryPrice = 700
  const total = goods + deliveryPrice

  return (
    <Layout>
      <div className="profile-page">
        <nav className="breadcrumbs" aria-label="Хлебные крошки">
          <Link to="/" className="breadcrumbs__link">Главная</Link>
          <span className="breadcrumbs__sep">/</span>
          <Link to="/profile" className="breadcrumbs__link">Личный кабинет</Link>
          <span className="breadcrumbs__sep">/</span>
          <Link to="/profile" className="breadcrumbs__link">Мои заказы</Link>
          <span className="breadcrumbs__sep">/</span>
          <span className="breadcrumbs__current">Заказ №{(id ?? ORDER.number)}</span>
        </nav>

        <h1 className="profile-content__title">Заказ №{(id ?? ORDER.number)}</h1>
        <div className="order-detail__status">Статус: <b>{ORDER.status}</b> · оформлен {ORDER.orderDate}, {ORDER.orderTime}</div>

        <div className="profile-page__layout">
          <aside className="profile-sidebar">
            <div className="profile-sidebar__nav">
              <Link to="/profile" className="profile-sidebar__link">Мои данные</Link>
              <Link to="/profile" className="profile-sidebar__link active">Мои заказы</Link>
              <Link to="/profile" className="profile-sidebar__link">Уведомления</Link>
              <Link to="/profile" className="profile-sidebar__link">Избранное</Link>
              <Link to="/profile" className="profile-sidebar__link">Стать продавцом</Link>
            </div>
          </aside>

          <div className="profile-content">
            <div className="order-tracking">
              {ORDER.tracking.map((t, i) => (
                <div key={i} className={`order-tracking__step ${t.active ? 'active' : ''}`}>
                  <div className="order-tracking__dot" />
                  <div>
                    <div className="order-tracking__title">{t.title}</div>
                    <div className="order-tracking__date">{t.date}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="profile-section__title">Состав заказа</div>
            <div className="order-detail__items">
              {ORDER.items.map((it) => (
                <div key={it.id} className="order-detail__item">
                  <div className="order-detail__item-img"><img src={it.image} alt={it.name} /></div>
                  <div className="order-detail__item-info">
                    <div className="order-detail__item-brand">{it.brand}</div>
                    <div className="order-detail__item-name">{it.name}</div>
                    <div className="order-detail__item-meta">Размер {it.size}, {it.qty} шт.</div>
                  </div>
                  <div className="order-detail__item-price">{(it.price * it.qty).toLocaleString('ru-RU')} ₽</div>
                </div>
              ))}
            </div>

            <div className="order-detail-cols">
              <div>
                <div className="profile-section__title">Доставка</div>
                <div className="order-detail__block">
                  <div className="order-detail__row"><span>Способ</span><b>{ORDER.delivery.method}</b></div>
                  <div className="order-detail__row"><span>Адрес</span><b>{ORDER.delivery.address}</b></div>
                  <div className="order-detail__row"><span>Получатель</span><b>{ORDER.delivery.recipient}</b></div>
                </div>
              </div>
              <div>
                <div className="profile-section__title">Оплата</div>
                <div className="order-detail__block">
                  <div className="order-detail__row"><span>Способ</span><b>{ORDER.payment.method}</b></div>
                  <div className="order-detail__row"><span>Товары</span><b>{goods.toLocaleString('ru-RU')} ₽</b></div>
                  <div className="order-detail__row"><span>Доставка</span><b>{deliveryPrice.toLocaleString('ru-RU')} ₽</b></div>
                  <div className="order-detail__row order-detail__row--total"><span>Итого</span><b>{total.toLocaleString('ru-RU')} ₽</b></div>
                </div>
              </div>
            </div>

            <div className="order-detail__actions">
              <button className="btn btn-primary btn-md">Повторить заказ</button>
              <a href="#" className="order-detail__help">Нужна помощь с заказом?</a>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  )
}