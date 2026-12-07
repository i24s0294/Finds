import { Link } from 'react-router-dom'

export const Hero = () => (
  <section className="hero">
    <div className="hero__bg">
      <img src="/images/hero-home.jpg" alt="ОДЕЖДА КУЛЬТУРЫ" />
      <div className="hero__overlay" />
    </div>
    <div className="hero__content">
      <div className="hero__text">
        <span className="hero__label">Мультибрендовый магазин</span>
        <h1 className="hero__title">ОДЕЖДА <span>КУЛЬТУРЫ</span></h1>
        <p className="hero__desc">Лучшие мировые бренды, от уличной классики до авангардного дизайна.</p>
        <div className="hero__actions">
          <Link to="/catalog" className="btn btn-light btn-lg">Перейти к каталогу</Link>
          <Link to="/catalog" className="btn btn-ghost btn-lg">Новинки</Link>
        </div>
      </div>
    </div>
  </section>
)