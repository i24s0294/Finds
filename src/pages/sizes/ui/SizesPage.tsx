import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Layout } from '@/widgets/layout'

const NAV = [
  { label: 'Доставка и оплата', to: '/delivery' },
  { label: 'Возврат и обмен', to: '/returns' },
  { label: 'Размерная сетка', to: '/sizes', active: true },
  { label: 'Вопросы и ответы', to: '/faq' },
  { label: 'О нас', to: '/about' },
  { label: 'Контакты', to: '/contacts' }
]

const CLOTHING = [
  { size: 'XS', chest: '84–88', waist: '68–72', hips: '90–94', height: '165–170' },
  { size: 'S', chest: '88–92', waist: '72–76', hips: '94–98', height: '170–175' },
  { size: 'M', chest: '92–96', waist: '76–80', hips: '98–102', height: '175–180' },
  { size: 'L', chest: '96–100', waist: '80–84', hips: '102–106', height: '180–185' },
  { size: 'XL', chest: '100–104', waist: '84–88', hips: '106–110', height: '185–190' },
  { size: 'XXL', chest: '104–108', waist: '88–92', hips: '110–114', height: '185–195' }
] satisfies readonly { size: string; chest: string; waist: string; hips: string; height: string }[]

const SHOES = [
  { size: '36', eu: '36', ru: '35', cm: '22,5' },
  { size: '37', eu: '37', ru: '36', cm: '23' },
  { size: '38', eu: '38', ru: '37', cm: '23,5' },
  { size: '39', eu: '39', ru: '38', cm: '24' },
  { size: '40', eu: '40', ru: '39', cm: '25' },
  { size: '41', eu: '41', ru: '40', cm: '26' }
] satisfies readonly { size: string; eu: string; ru: string; cm: string }[]

export const SizesPage = () => {
  const [tab, setTab] = useState<'Одежда' | 'Обувь'>('Одежда')

  return (
    <Layout>
      <div className="profile-page">
        <nav className="breadcrumbs" aria-label="Хлебные крошки">
          <Link to="/" className="breadcrumbs__link">Главная</Link>
          <span className="breadcrumbs__sep">/</span>
          <span className="breadcrumbs__current">Размерная сетка</span>
        </nav>

        <h1 className="leaf-title">Размерная сетка</h1>

        <div className="leaf-layout">
          <aside className="profile-sidebar">
            <div className="profile-sidebar__nav">
              {NAV.map((n) => (
                <Link key={n.to} to={n.to} className={`profile-sidebar__link ${n.active ? 'active' : ''}`}>{n.label}</Link>
              ))}
            </div>
          </aside>

          <div className="profile-content">
            <div className="size-tabs">
              <button className={`size-tab ${tab === 'Одежда' ? 'active' : ''}`} onClick={() => setTab('Одежда')}>Одежда</button>
              <button className={`size-tab ${tab === 'Обувь' ? 'active' : ''}`} onClick={() => setTab('Обувь')}>Обувь</button>
            </div>

            <p className="leaf-intro">Размеры указаны в сантиметрах. Если вы между двумя размерами, выбирайте больший.</p>

            <table className="seller-table sizes-table">
              <thead>
                <tr>{tab === 'Одежда' ? (<><th>Размер</th><th>Грудь</th><th>Талия</th><th>Бёдра</th><th>Рост</th></>) : (<><th>Размер</th><th>EU</th><th>RU</th><th>Стопа, см</th></>)}</tr>
              </thead>
              <tbody>
                {tab === 'Одежда'
                  ? CLOTHING.map((r) => (
                      <tr key={r.size}>
                        <td><b>{r.size}</b></td><td>{r.chest}</td><td>{r.waist}</td><td>{r.hips}</td><td>{r.height}</td>
                      </tr>
                    ))
                  : SHOES.map((r) => (
                      <tr key={r.size}>
                        <td><b>{r.size}</b></td><td>{r.eu}</td><td>{r.ru}</td><td>{r.cm}</td>
                      </tr>
                    ))}
              </tbody>
            </table>

            <div className="profile-section__title">Как снять мерки</div>
            <div className="size-note">
              Грудь измеряется по самой выступающей части, талия по самой узкой, бёдра по самой широкой. Лента не должна быть слишком натянута.
            </div>
          </div>
        </div>
      </div>
    </Layout>
  )
}