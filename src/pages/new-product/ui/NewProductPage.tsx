import { Link } from 'react-router-dom'
import { Layout } from '@/widgets/layout'

const SIDEBAR = ['Обзор', 'Товары', 'Заказы', 'Выплаты', 'Профиль магазина']
const SIZES = ['XS', 'S', 'M', 'L', 'XL']

export const NewProductPage = () => (
  <Layout>
    <div className="profile-page">
      <nav className="breadcrumbs" aria-label="Хлебные крошки">
        <Link to="/" className="breadcrumbs__link">Главная</Link>
        <span className="breadcrumbs__sep">/</span>
        <Link to="/seller" className="breadcrumbs__link">Кабинет продавца</Link>
        <span className="breadcrumbs__sep">/</span>
        <Link to="/seller" className="breadcrumbs__link">Товары</Link>
        <span className="breadcrumbs__sep">/</span>
        <span className="breadcrumbs__current">Новый товар</span>
      </nav>

      <h1 className="profile-content__title">Новый товар</h1>

      <div className="profile-page__layout">
        <aside className="profile-sidebar">
          <div className="profile-sidebar__nav">
            {SIDEBAR.map((label) => (
              <button key={label} className={`profile-sidebar__link ${label === 'Товары' ? 'active' : ''}`}>{label}</button>
            ))}
          </div>
        </aside>

        <div className="profile-content">
          <div className="new-product">
            <div className="new-product__photos">
              <div className="profile-section__title">Фотографии</div>
              <div className="new-product__drop">
                <div className="new-product__drop-text">Перетащите фото сюда<br />или выберите файлы на компьютере</div>
                <button className="btn btn-secondary btn-md">Загрузить фото</button>
              </div>
              <div className="new-product__thumbs">
                {[0, 1, 2, 3].map((i) => (
                  <div key={i} className="new-product__thumb">
                    {i === 0 ? <img src="/images/acne-hoodie-print.jpg" alt="товар" /> : null}
                  </div>
                ))}
              </div>
            </div>

            <div className="new-product__info">
              <div className="profile-section__title">Информация о товаре</div>
              <div className="new-product__grid">
                <div className="profile-form__field new-product__full">
                  <label className="profile-form__label">Название*</label>
                  <input className="profile-form__input" placeholder="например, Hooded Sweatshirt" />
                </div>
                <div className="profile-form__field">
                  <label className="profile-form__label">Бренд*</label>
                  <select className="profile-form__input"><option>выберите бренд</option><option>Acne Studios</option></select>
                </div>
                <div className="profile-form__field">
                  <label className="profile-form__label">Категория*</label>
                  <select className="profile-form__input"><option>выберите категорию</option><option>Одежда</option></select>
                </div>
                <div className="profile-form__field new-product__full">
                  <label className="profile-form__label">Описание</label>
                  <textarea className="profile-form__input new-product__textarea" placeholder="расскажите о товаре" />
                </div>
                <div className="profile-form__field">
                  <label className="profile-form__label">Размеры*</label>
                  <div className="new-product__sizes">
                    {SIZES.map((s) => (
                      <button key={s} className={`new-product__size ${s === 'S' ? 'active' : ''}`}>{s}</button>
                    ))}
                  </div>
                </div>
                <div className="profile-form__field">
                  <label className="profile-form__label">Цена, ₽*</label>
                  <input className="profile-form__input" placeholder="0" type="number" />
                </div>
                <div className="profile-form__field">
                  <label className="profile-form__label">Количество*</label>
                  <input className="profile-form__input" placeholder="0" type="number" />
                </div>
              </div>
              <div className="new-product__actions">
                <button className="btn btn-primary btn-md">Опубликовать</button>
                <button className="btn btn-secondary btn-md">Сохранить черновик</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </Layout>
)