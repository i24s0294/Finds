import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Layout } from '@/widgets/layout'
import { CatalogGrid } from '@/widgets/catalog-grid'
import { MOCK_SALES } from '@/shared/data'

const CATEGORIES = ['Все', 'Одежда', 'Обувь', 'Аксессуары']

export const SalesPage = () => {
  const [category, setCategory] = useState('Все')
  const [sort, setSort] = useState('Новинки')
  const [limit, setLimit] = useState(12)

  const list = useMemo(() => {
    let res = MOCK_SALES
    if (category === 'Одежда') res = res.filter((p) => p.category === 'clothing')
    if (category === 'Обувь') res = res.filter((p) => p.category === 'shoes')
    if (category === 'Аксессуары') res = res.filter((p) => p.category === 'accessories')
    if (sort === 'Дешевле') res = [...res].sort((a, b) => a.price - b.price)
    if (sort === 'Дороже') res = [...res].sort((a, b) => b.price - a.price)
    return res
  }, [category, sort])

  const shown = list.slice(0, limit)

  return (
    <Layout>
      <div className="catalog-page">
        <nav className="breadcrumbs" aria-label="Хлебные крошки">
          <Link to="/" className="breadcrumbs__link">Главная</Link>
          <span className="breadcrumbs__sep">/</span>
          <span className="breadcrumbs__current">Sales</span>
        </nav>

        <div className="sales-hero">
          <img src="/images/hero-home.jpg" alt="" className="sales-hero__bg" />
          <div className="sales-hero__overlay" />
          <div className="sales-hero__content">
            <span className="sales-hero__kicker">СПЕЦИАЛЬНЫЕ ЦЕНЫ</span>
            <h1 className="sales-hero__title">Sales</h1>
            <p className="sales-hero__desc">Вещи из прошлых коллекций по сниженным ценам. Количество ограничено.</p>
          </div>
        </div>

        <div className="catalog-toolbar">
          <div className="catalog-toolbar__chips">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                className={`search-page__chip ${category === c ? 'active' : ''}`}
                onClick={() => setCategory(c)}
              >
                {c}
              </button>
            ))}
          </div>
          <div className="catalog-toolbar__sort">
            <label htmlFor="sales-sort">Сортировка:</label>
            <select id="sales-sort" value={sort} onChange={(e) => setSort(e.target.value)}>
              <option>Новинки</option>
              <option>Дешевле</option>
              <option>Дороже</option>
            </select>
          </div>
        </div>

        <CatalogGrid products={shown} />

        {list.length > limit && (
          <div className="catalog-page__more">
            <span className="catalog-page__shown">Показано {shown.length} из {list.length}</span>
            <button className="btn btn-secondary" onClick={() => setLimit((l) => l + 12)}>Показать ещё</button>
          </div>
        )}
      </div>
    </Layout>
  )
}