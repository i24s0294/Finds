import { Link } from 'react-router-dom'

export const Footer = () => (
  <footer className="footer">
    <div className="footer__inner">
      <div className="footer__col">
        <div className="logo">
          <span className="logo__icon">F</span>
          <span className="logo__text">FINDS</span>
        </div>
        <p className="footer__about">Мультибрендовый магазин</p>
      </div>

      <div className="footer__col">
        <div className="footer__title">Покупателям</div>
        <Link to="/delivery" className="footer__link">Доставка и оплата</Link>
        <Link to="/returns" className="footer__link">Возврат и обмен</Link>
        <Link to="/sizes" className="footer__link">Размерная сетка</Link>
        <Link to="/faq" className="footer__link">Вопросы и ответы</Link>
      </div>

      <div className="footer__col">
        <div className="footer__title">Магазин</div>
        <Link to="/catalog" className="footer__link">Каталог</Link>
        <Link to="/brands" className="footer__link">Бренды</Link>
        <Link to="/catalog" className="footer__link">Новинки</Link>
        <Link to="/sales" className="footer__link">Sales</Link>
      </div>

      <div className="footer__col">
        <div className="footer__title">Контакты</div>
        <span className="footer__link">Telegram</span>
        <span className="footer__link">Почта</span>
        <span className="footer__link">+7 (900) 000-00-00</span>
        <span className="footer__link">По вопросам сотрудничества</span>
      </div>
    </div>
    <div className="footer__bottom">
      <span>© 2026 FINDS</span>
      <span className="footer__bottom-links">
        <a href="#">Политика конфиденциальности</a>
        <Link to="/offer" className="footer__link">Публичная оферта</Link>
      </span>
    </div>
  </footer>
)