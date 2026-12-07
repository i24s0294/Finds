import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { Layout } from '@/widgets/layout'
import { CatalogGrid } from '@/widgets/catalog-grid'
import { MOCK_PRODUCTS } from '@/shared/data'

const POPULAR_QUERIES = ['худи', 'джинсы', 'кроссовки', 'куртки', 'Acne Studios', 'Y-3', 'Rick Owens']
const CHIP_CATEGORIES = ['Все', 'Одежда', 'Обувь', 'Аксессуары']

const pluralize = (n: number, one: string, few: string, many: string) => {
  const mod10 = n % 10
  const mod100 = n % 100
  if (mod10 === 1 && mod100 !== 11) return one
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few
  return many
}

export const SearchPage = () => {
  const [searchParams] = useSearchParams()
  const initialQuery = searchParams.get('q') ?? ''
  const [query, setQuery] = useState(initialQuery)
  const [activeChip, setActiveChip] = useState('Все')
  const [limit, setLimit] = useState(12)

  const products = useMemo(() => {
    if (!query.trim()) return []
    const q = query.trim().toLowerCase()
    let list = MOCK_PRODUCTS.filter((p) =>
      p.name.toLowerCase().includes(q) ||
      p.brand.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q)
    )
    if (activeChip !== 'Все') {
      // чипы макета шире категорий; для простоты фильтруем по группе
      const group = { Одежда: ['hoodies', 'tshirts', 'shirts', 'pants', 'outerwear'], Аксессуары: ['accessories'] }[activeChip]
      if (group) list = list.filter((p) => group.includes(p.category))
    }
    return list
  }, [query, activeChip])

  const shown = products.slice(0, limit)
  const isEmpty = query.trim().length > 0 && products.length === 0

  return (
    <Layout>
      <div className="search-page section">
        <nav className="breadcrumbs" aria-label="Хлебные крошки">
          <Link to="/" className="breadcrumbs__link">Главная</Link>
          <span className="breadcrumbs__sep">/</span>
          <span className="breadcrumbs__current">Поиск</span>
        </nav>

        <div className="search-page__bar">
          <input
            className="search-page__input"
            placeholder="Поиск по каталогу..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        {isEmpty ? (
          <div className="search-page__empty">
            <h1 className="section__title">Ничего не найдено</h1>
            <p className="search-page__empty-text">
              По запросу «{query}» ничего нет. Проверьте написание или попробуйте изменить запрос.
            </p>

            <div className="search-page__block">
              <div className="search-page__subtitle">Популярные запросы</div>
              <div className="search-page__chips">
                {POPULAR_QUERIES.map((q) => (
                  <button key={q} className="search-page__chip search-page__chip--query" onClick={() => setQuery(q)}>
                    {q}
                  </button>
                ))}
              </div>
            </div>

            <div className="search-page__block">
              <div className="section__header">
                <div className="search-page__subtitle">Возможно, вам понравится</div>
                <Link to="/catalog" className="section__link">Смотреть все →</Link>
              </div>
              <CatalogGrid products={MOCK_PRODUCTS} />
            </div>
          </div>
        ) : (
          <>
            <div className="section__header">
              <h1 className="section__title">
                {query.trim()
                  ? `Результаты по запросу «${query.trim()}»`
                  : 'Результаты поиска'}
              </h1>
              {!query.trim() && <span className="search-page__hint">Введите запрос выше</span>}
              {query.trim() && <span className="search-page__count">{products.length} {pluralize(products.length, 'товар', 'товара', 'товаров')}</span>}
            </div>

            {query.trim() && (
              <>
                <div className="search-page__chips">
                  {CHIP_CATEGORIES.map((c) => (
                    <button
                      key={c}
                      className={`search-page__chip ${activeChip === c ? 'active' : ''}`}
                      onClick={() => setActiveChip(c)}
                    >
                      {c}
                    </button>
                  ))}
                </div>

                {products.length > 0 ? (
                  <>
                    <CatalogGrid products={shown} />
                    {products.length > limit && (
                      <div className="search-page__more">
                        <button className="btn btn-secondary" onClick={() => setLimit((l) => l + 12)}>
                          Показать ещё
                        </button>
                      </div>
                    )}
                  </>
                ) : (
                  <div className="catalog-page__empty">Товары не найдены</div>
                )}
              </>
            )}
          </>
        )}
      </div>
    </Layout>
  )
}