import { useParams } from 'react-router-dom'
import { Layout } from '@/widgets/layout'
import { ProductCard } from '@/entities/product'
import { MOCK_BRANDS, MOCK_PRODUCTS } from '@/shared/data'

export const BrandPage = () => {
  const { slug } = useParams()
  const brand = MOCK_BRANDS.find((b) => b.slug === slug)
  const products = MOCK_PRODUCTS.filter((p) => p.brandSlug === slug)

  return (
    <Layout>
      <div className="brand-page">
        <div className="brand-page__hero">
          <div className="brand-page__hero-bg" />
          <div className="brand-page__hero-content">
            <div>
              <h1 className="brand-page__hero-name">{brand?.name ?? 'БРЕНД'}</h1>
              <p className="brand-page__hero-desc">Официальный магазин бренда · {brand?.productCount ?? products.length} товаров</p>
            </div>
          </div>
        </div>
        <div className="brand-page__products">
          <div className="brand-page__grid">
            {products.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      </div>
    </Layout>
  )
}