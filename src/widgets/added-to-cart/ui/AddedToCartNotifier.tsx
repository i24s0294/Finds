import { Link } from 'react-router-dom'
import { useStore } from '@/shared/store'

export const AddedToCartNotifier = () => {
  const { lastAdded, clearLastAdded } = useStore()
  if (!lastAdded) return null

  return (
    <div className="added-overlay" onClick={clearLastAdded}>
      <div className="added-modal" onClick={(e) => e.stopPropagation()}>
        <div className="added-modal__header">
          <h3 className="added-modal__title">Добавлено в корзину</h3>
          <button className="added-modal__close" onClick={clearLastAdded} aria-label="Закрыть">×</button>
        </div>

        <div className="added-modal__body">
          <div className="added-modal__img"><img src={lastAdded.image} alt={lastAdded.name} /></div>
          <div className="added-modal__info">
            <div className="added-modal__brand">{lastAdded.brand}</div>
            <div className="added-modal__name">{lastAdded.name}</div>
            <div className="added-modal__meta">Размер {lastAdded.size} · {lastAdded.price.toLocaleString('ru-RU')} ₽</div>
          </div>
        </div>

        <div className="added-modal__actions">
          <Link to="/cart" className="btn btn-primary btn-md" onClick={clearLastAdded}>Перейти в корзину</Link>
          <button className="btn btn-secondary btn-md" onClick={clearLastAdded}>Продолжить покупки</button>
        </div>
      </div>
    </div>
  )
}