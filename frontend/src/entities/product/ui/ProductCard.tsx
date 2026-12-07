import { Link } from 'react-router-dom'
import { useStore } from '@/shared/store'
import type { Product } from '@/shared/types'

export const ProductCard = ({ product }: { product: Product }) => {
  const { addToCart, isFavorite, toggleFavorite } = useStore()
  const fav = isFavorite(product.id)

  const onAddToCart = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    addToCart(product)
  }

  const onToggleFav = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    toggleFavorite(product.id)
  }

  return (
    <div className="product-card-wrap">
      <Link to={`/product/${product.id}`} className="product-card">
        <div className="product-card__image">
          <img src={product.image} alt={product.name} />
          {product.oldPrice && <span className="product-card__badge">-{Math.round((1 - product.price / product.oldPrice) * 100)}%</span>}
        </div>
        <div className="product-card__info">
          <div className="product-card__brand">{product.brand}</div>
          <div className="product-card__name">{product.name}</div>
          <div className="product-card__rating">
            <span>★ {product.rating}</span>
            <span>({product.reviews})</span>
          </div>
          <div className="product-card__prices">
            <span className="product-card__price">{product.price.toLocaleString('ru-RU')} ₽</span>
            {product.oldPrice && <span className="product-card__old-price">{product.oldPrice.toLocaleString('ru-RU')} ₽</span>}
          </div>
        </div>
      </Link>
      <button className={`product-card__fav ${fav ? 'active' : ''}`} onClick={onToggleFav} aria-label="В избранное">
        <svg viewBox="0 0 24 24" fill={fav ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2">
          <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />
        </svg>
      </button>
      <button className="product-card__add" onClick={onAddToCart}>В корзину</button>
    </div>
  )
}