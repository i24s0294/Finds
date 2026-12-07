import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Layout } from '@/widgets/layout'
import { MOCK_BRANDS } from '@/shared/data'

const LETTERS = ['Все', 'A', 'C', 'D', 'E', 'M', 'N', 'R', 'V', 'Y']

const firstLetter = (name: string) => name[0].toUpperCase()

const groupByLetter = (brands: { name: string; slug: string }[]) => {
  const map: Record<string, { name: string; slug: string }[]> = {}
  for (const b of brands) {
    const L = firstLetter(b.name)
    ;(map[L] ||= []).push(b)
  }
  return Object.entries(map).sort(([a], [b]) => a.localeCompare(b))
}

export const BrandsPage = () => {
  const [letter, setLetter] = useState('Все')
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    let list = MOCK_BRANDS
    if (letter !== 'Все') list = list.filter((b) => firstLetter(b.name) === letter)
    if (query.trim()) list = list.filter((b) => b.name.toLowerCase().includes(query.toLowerCase()))
    return list
  }, [letter, query])

  const popular = MOCK_BRANDS.filter((b) => b.popular)
  const groups = groupByLetter(filtered)

  return (
    <Layout>
      <div className="brands-page">
        <nav className="breadcrumbs" aria-label="Хлебные крошки">
          <Link to="/" className="breadcrumbs__link">Главная</Link>
          <span className="breadcrumbs__sep">/</span>
          <span className="breadcrumbs__current">Бренды</span>
        </nav>

        <div className="brands-page__head">
          <h1 className="section__title">Бренды</h1>
          <span className="brands-page__count">{MOCK_BRANDS.length} брендов</span>
        </div>

        <div className="brands-page__search">
          <input
            className="search-page__input"
            placeholder="Найти бренд"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        <div className="search-page__chips">
          {LETTERS.map((l) => (
            <button
              key={l}
              className={`search-page__chip ${letter === l ? 'active' : ''}`}
              onClick={() => setLetter(l)}
            >
              {l}
            </button>
          ))}
        </div>

        <section className="brands-page__section">
          <h2 className="section__title brands-page__section-title">Популярные</h2>
          <div className="brands-page__grid">
            {popular.map((b) => (
              <Link key={b.slug} to={`/brand/${b.slug}`} className="brand-card">
                <div className="brand-card__logo">{b.name}</div>
                <div className="brand-card__count">{b.productCount} товаров</div>
              </Link>
            ))}
          </div>
        </section>

        <section className="brands-page__section">
          <h2 className="section__title brands-page__section-title">Все бренды</h2>
          {groups.length === 0 ? (
            <div className="catalog-page__empty">Бренды не найдены</div>
          ) : (
            <div className="brands-list">
              {groups.map(([L, items]) => (
                <div key={L} className="brands-list__group">
                  <div className="brands-list__letter">{L}</div>
                  <div className="brands-list__items">
                    {items.map((b) => (
                      <Link key={b.slug} to={`/brand/${b.slug}`} className="brands-list__item">{b.name}</Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </Layout>
  )
}