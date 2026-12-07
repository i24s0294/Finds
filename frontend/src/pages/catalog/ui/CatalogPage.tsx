import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Layout } from '@/widgets/layout'
import { CatalogGrid } from '@/widgets/catalog-grid'
import { MOCK_BRANDS, MOCK_PRODUCTS } from '@/shared/data'

const CatalogSkeleton = () => (
  <div className="catalog-page__layout catalog-skeleton">
    <aside className="catalog-page__sidebar">
      <div className="skeleton-block" />
      <div className="skeleton-lines skeleton-lines--5">
        <span /><span /><span /><span /><span />
      </div>
      <div className="skeleton-lines skeleton-lines--4">
        <span /><span /><span /><span />
      </div>
      <div className="skeleton-lines skeleton-lines--6">
        <span /><span /><span /><span /><span /><span />
      </div>
    </aside>
    <div className="catalog-page__main">
      <div className="skeleton-grid">
        {Array.from({ length: 10 }).map((_, i) => (
          <div key={i} className="skeleton-card">
            <div className="skeleton-card__img" />
            <div className="skeleton-card__line" />
            <div className="skeleton-card__line skeleton-card__line--short" />
          </div>
        ))}
      </div>
    </div>
  </div>
)

const CATEGORIES = ['Одежда', 'Обувь', 'Аксессуары']
const SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL']

const PERKS = [
  { title: 'Оригинальные вещи', desc: 'Работаем с проверенными поставщиками' },
  { title: 'Доставка', desc: 'Отправляем заказы по всему миру' },
  { title: 'Возврат и обмен', desc: 'Простые и понятные условия возврата' },
  { title: 'Поддержка', desc: 'Поможем с размером и выбором' }
]

export const CatalogPage = () => {
  const [loading, setLoading] = useState(true)
  const [activeCats, setActiveCats] = useState<string[]>(['Одежда'])
  const [activeBrands, setActiveBrands] = useState<string[]>([])
  const [activeSize, setActiveSize] = useState('M')
  const [priceFrom, setPriceFrom] = useState('5000')
  const [priceTo, setPriceTo] = useState('150000')
  const [limit, setLimit] = useState(15)

  const toggle = (arr: string[], v: string) => arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]
  const toggleCat = (c: string) => setActiveCats((prev) => toggle(prev, c))
  const toggleBrand = (b: string) => setActiveBrands((prev) => toggle(prev, b))

  const filtered = useMemo(() => {
    let list = MOCK_PRODUCTS
    if (activeCats.length) {
      const catMap: Record<string, string> = { Одежда: 'clothing', Обувь: 'shoes', Аксессуары: 'accessories' }
      list = list.filter((p) => activeCats.some((c) => p.category === catMap[c]))
    }
    if (activeBrands.length) list = list.filter((p) => activeBrands.includes(p.brand))
    if (activeSize) list = list.filter((p) => p.sizes.includes(activeSize))
    const from = parseFloat(priceFrom.replace(/\s/g, ''))
    const to = parseFloat(priceTo.replace(/\s/g, ''))
    if (!isNaN(from)) list = list.filter((p) => p.price >= from)
    if (!isNaN(to)) list = list.filter((p) => p.price <= to)
    return list
  }, [activeCats, activeBrands, activeSize, priceFrom, priceTo])

  const shown = filtered.slice(0, limit)

  const reset = () => {
    setActiveCats([])
    setActiveBrands([])
    setActiveSize('')
    setPriceFrom('')
    setPriceTo('')
  }

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1200)
    return () => clearTimeout(t)
  }, [])

  return (
    <Layout>
      <div className="catalog-page">
        <nav className="breadcrumbs" aria-label="Хлебные крошки">
          <Link to="/" className="breadcrumbs__link">Главная</Link>
          <span className="breadcrumbs__sep">/</span>
          <span className="breadcrumbs__current">Каталог</span>
        </nav>

        <div className="section__header">
          <h1 className="section__title">Каталог</h1>
          <span className="catalog-page__results-count">{loading ? 'Загрузка…' : `${filtered.length} товаров`}</span>
        </div>

        {loading ? (
          <CatalogSkeleton />
        ) : (
        <div className="catalog-page__layout">
          <aside className="catalog-page__sidebar">
            <div className="catalog-page__filters-head">
              <span className="catalog-page__filters-title">Форматы</span>
              <button className="catalog-page__reset" onClick={reset}>Сбросить</button>
            </div>

            <div className="catalog-filters">
              <div className="catalog-filters__title">Категория</div>
              {CATEGORIES.map((c) => (
                <label key={c} className="catalog-check">
                  <input type="checkbox" checked={activeCats.includes(c)} onChange={() => toggleCat(c)} />
                  <span>{c}</span>
                </label>
              ))}
            </div>

            <div className="catalog-filters">
              <div className="catalog-filters__title">Бренд</div>
              {MOCK_BRANDS.slice(0, 5).map((b) => (
                <label key={b.slug} className="catalog-check">
                  <input type="checkbox" checked={activeBrands.includes(b.name)} onChange={() => toggleBrand(b.name)} />
                  <span>{b.name}</span>
                </label>
              ))}
              <button className="catalog-page__more-brands">Показать все бренды</button>
            </div>

            <div className="catalog-filters">
              <div className="catalog-filters__title">Размер</div>
              <div className="catalog-sizes">
                {SIZES.map((s) => (
                  <button key={s} className={`catalog-size ${activeSize === s ? 'active' : ''}`} onClick={() => setActiveSize(s === activeSize ? '' : s)}>{s}</button>
                ))}
              </div>
            </div>

            <div className="catalog-filters">
              <div className="catalog-filters__title">Цена, ₽</div>
              <div className="catalog-price">
                <input placeholder="от" value={priceFrom} onChange={(e) => setPriceFrom(e.target.value)} />
                <input placeholder="до" value={priceTo} onChange={(e) => setPriceTo(e.target.value)} />
              </div>
            </div>
          </aside>

          <div className="catalog-page__main">
            {shown.length > 0 ? (
              <>
                <CatalogGrid products={shown} />
                <div className="catalog-page__more">
                  <span className="catalog-page__shown">Показано {shown.length} из {filtered.length}</span>
                  <button className="btn btn-secondary" onClick={() => setLimit((l) => l + 15)}>Показать ещё</button>
                </div>
              </>
            ) : (
              <div className="catalog-page__empty">Товары не найдены</div>
            )}
          </div>
        </div>
        )}

        <div className="perks-grid catalog-page__perks">
          {PERKS.map((p) => (
            <div key={p.title} className="perk-card">
              <div className="perk-card__title">{p.title}</div>
              <div className="perk-card__desc">{p.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  )
}