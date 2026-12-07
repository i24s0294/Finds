import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Layout } from '@/widgets/layout'
import { ProductCard } from '@/entities/product'
import { MOCK_BRANDS, MOCK_PRODUCTS } from '@/shared/data'
import { useStore } from '@/shared/store'

const TABS = [
  { id: 'data', label: 'Мои данные' },
  { id: 'orders', label: 'Мои заказы' },
  { id: 'notifications', label: 'Уведомления' },
  { id: 'favorites', label: 'Избранное' },
  { id: 'seller', label: 'Стать продавцом' }
]

export const ProfilePage = () => {
  const [searchParams] = useSearchParams()
  const initialTab = searchParams.get('tab')
  const [tab, setTab] = useState(initialTab && TABS.some((t) => t.id === initialTab) ? initialTab : 'data')
  const { favorites, user, logout } = useStore()
  const favProducts = MOCK_PRODUCTS.filter((p) => favorites.includes(p.id))
  const favBrands = MOCK_BRANDS.slice(0, 6)

  return (
    <Layout bg="white">
      <div className="profile-page">
        <nav className="breadcrumbs" aria-label="Хлебные крошки">
          <Link to="/" className="breadcrumbs__link">Главная</Link>
          <span className="breadcrumbs__sep">/</span>
          <Link to="/profile" className="breadcrumbs__link">Личный кабинет</Link>
          <span className="breadcrumbs__sep">/</span>
          <span className="breadcrumbs__current">{TABS.find((t) => t.id === tab)?.label}</span>
        </nav>

        <h1 className="profile-page__title">Личный кабинет</h1>

        <div className="profile-page__layout">
          <aside className="profile-sidebar">
            <div className="profile-sidebar__user">
              <div className="profile-sidebar__avatar">{(user?.name || 'Г').charAt(0).toUpperCase()}</div>
              <div className="profile-sidebar__user-info">
                {user ? (
                  <>
                    <div className="profile-sidebar__name">{user.name}</div>
                    <div className="profile-sidebar__email">{user.email}</div>
                    <button className="profile-sidebar__logout" onClick={logout}>Выйти</button>
                  </>
                ) : (
                  <>
                    <div className="profile-sidebar__name">Гость</div>
                    <Link to="/login" className="profile-sidebar__login">Войти или зарегистрироваться</Link>
                  </>
                )}
              </div>
            </div>
            <nav className="profile-sidebar__nav">
              {TABS.map((t) => (
                <button key={t.id} className={`profile-sidebar__link ${tab === t.id ? 'active' : ''}`} onClick={() => setTab(t.id)}>
                  {t.label}
                </button>
              ))}
            </nav>
          </aside>

          <div className="profile-content">
            {tab === 'data' && (
              <>
                <h2 className="profile-content__title">Мои данные</h2>

                <div className="profile-section">
                  <div className="profile-section__title">Личная информация</div>
                  <div className="profile-grid">
                    <div className="profile-form__field"><label className="profile-form__label">Имя</label><input className="profile-form__input" placeholder="Имя" /></div>
                    <div className="profile-form__field"><label className="profile-form__label">Фамилия</label><input className="profile-form__input" placeholder="Фамилия" /></div>
                    <div className="profile-form__field"><label className="profile-form__label">Дата рождения</label><input className="profile-form__input" placeholder="дд.мм.гггг" /></div>
                    <div className="profile-form__field"><label className="profile-form__label">Пол</label><select className="profile-form__input"><option>Мужской</option><option>Женский</option></select></div>
                  </div>
                </div>

                <div className="profile-section">
                  <div className="profile-section__title">Адрес</div>
                  <div className="profile-form__field"><label className="profile-form__label">Город</label><input className="profile-form__input" placeholder="Город" /></div>
                  <div className="profile-form__field"><label className="profile-form__label">Улица</label><input className="profile-form__input" placeholder="Улица" /></div>
                  <div className="profile-grid">
                    <div className="profile-form__field"><label className="profile-form__label">Дом</label><input className="profile-form__input" placeholder="Дом" /></div>
                    <div className="profile-form__field"><label className="profile-form__label">Квартира</label><input className="profile-form__input" placeholder="Квартира" /></div>
                  </div>
                </div>

                <div className="profile-section">
                  <div className="profile-section__title">Контакты</div>
                  <div className="profile-contact">
                    <div>
                      <div className="profile-contact__label">Телефон</div>
                      <div className="profile-contact__value">+7 (•••) •••-••-••</div>
                    </div>
                    <button className="btn btn-secondary btn-sm">Изменить</button>
                  </div>
                  <div className="profile-contact">
                    <div>
                      <div className="profile-contact__label">E-mail</div>
                      <div className="profile-contact__value">****@***.***</div>
                    </div>
                    <button className="btn btn-secondary btn-sm">Изменить</button>
                  </div>
                </div>

                <button className="btn btn-primary btn-md">Сохранить изменения</button>
              </>
            )}

            {tab === 'orders' && (
              <>
                <h2 className="profile-content__title">Мои заказы</h2>
                <div className="orders-empty">
                  <div className="orders-empty__count">0</div>
                  <div className="orders-empty__title">Заказов пока нет</div>
                  <p className="orders-empty__text">Здесь появятся ваши заказы. Загляните в каталог и выберите что-нибудь по душе.</p>
                  <Link to="/catalog" className="btn btn-primary btn-md">Перейти в каталог</Link>
                </div>
              </>
            )}

            {tab === 'notifications' && (
              <>
                <h2 className="profile-content__title">Уведомления</h2>
                <div className="orders-empty">
                  <div className="orders-empty__count">0</div>
                  <div className="orders-empty__title">Уведомлений нет</div>
                  <p className="orders-empty__text">Сообщения о заказах, поступлениях и акциях будут появляться здесь.</p>
                  <Link to="/" className="btn btn-primary btn-md">На главную</Link>
                </div>
              </>
            )}

            {tab === 'favorites' && (
              <>
                <h2 className="profile-content__title">Избранное</h2>
                {favProducts.length > 0 ? (
                  <>
                    <div className="profile-section__title">Бренды</div>
                    <div className="fav-brands">
                      {favBrands.map((b) => (
                        <div key={b.slug} className="fav-brand">{b.name}</div>
                      ))}
                    </div>
                    <div className="profile-section__heading">
                      <div className="profile-section__title">Товары</div>
                      <Link to="/catalog" className="section__link">Смотреть все →</Link>
                    </div>
                    <div className="favorites-grid">
                      {favProducts.map((p) => <ProductCard key={p.id} product={p} />)}
                    </div>
                  </>
                ) : (
                  <div className="orders-empty">
                    <div className="orders-empty__count">0</div>
                    <div className="orders-empty__title">В избранном пусто</div>
                    <p className="orders-empty__text">Нажмите на сердечко у товара или бренда, и они появятся здесь.</p>
                    <Link to="/catalog" className="btn btn-primary btn-md">Перейти в каталог</Link>
                  </div>
                )}
              </>
            )}

            {tab === 'seller' && (
              <>
                <h2 className="profile-content__title">Стать продавцом</h2>
                <div className="profile-section seller-form">
                  <div className="seller-form__title">Регистрация продавца</div>
                  <form className="profile-grid">
                    <div className="profile-form__field">
                      <label className="profile-form__label">Телефон*</label>
                      <input className="profile-form__input" placeholder="+7 ___ ___ - __ - __" />
                    </div>
                    <div className="profile-form__field">
                      <label className="profile-form__label">E-mail*</label>
                      <input className="profile-form__input" placeholder="Укажите E-mail" />
                    </div>
                    <div className="profile-form__field">
                      <label className="profile-form__label">Имя*</label>
                      <input className="profile-form__input" placeholder="Укажите имя" />
                    </div>
                    <div className="profile-form__field">
                      <label className="profile-form__label">Фамилия*</label>
                      <input className="profile-form__input" placeholder="Укажите фамилию" />
                    </div>
                    <div className="profile-form__field seller-form__full">
                      <label className="profile-form__label">Название магазина для сайта Finds*</label>
                      <input className="profile-form__input" placeholder="Укажите название магазина" />
                    </div>
                    <div className="profile-form__field">
                      <label className="profile-form__label">Пароль*</label>
                      <input className="profile-form__input" type="password" placeholder="Придумайте пароль" />
                    </div>
                    <div className="profile-form__field">
                      <label className="profile-form__label">Подтверждение пароля*</label>
                      <input className="profile-form__input" type="password" placeholder="Подтвердите пароль" />
                    </div>
                    <div className="seller-form__full">
                      <button type="submit" className="btn btn-primary btn-md">Отправить заявку</button>
                    </div>
                  </form>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </Layout>
  )
}