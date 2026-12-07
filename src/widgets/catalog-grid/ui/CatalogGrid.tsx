import { ProductCard } from '@/entities/product'
import type { Product } from '@/shared/types'

export const CatalogGrid = ({ products }: { products: Product[] }) => (
  <div className="catalog-grid">
    {products.map((p) => <ProductCard key={p.id} product={p} />)}
  </div>
)