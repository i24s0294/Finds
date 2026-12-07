import { Link, useLocation } from 'react-router-dom'
import { Layout } from '@/widgets/layout'

type OrderState = {
  orderId?: string
  total?: number
  items?: number
  delivery?: number
  payment?: string
}

export const OrderSuccessPage = () => {
  const location = useLocation()
  const state = (location.state ?? {}) as OrderState
  const id = state.orderId ? `Заказ №${state.orderId}` : 'Заказ оформлен'

  return (
    <Layout>
      <div className="order-success">
        <div className="order-success__icon">✓</div>
        <h1 className="order-success__title">Заказ оформлен</h1>
        <div className="order-success__id">{id}</div>
        <p className="order-success__text">
          Подтверждение отправлено на e-mail. Мы сообщим, когда заказ поступит в доставку.
        </p>

        {(typeof state.total === 'number' || state.payment) && (
          <div className="order-success__info">
            {state.orderId && (
              <div className="order-success__row"><span>Номер заказа</span><span>{id}</span></div>
            )}
            {typeof state.items === 'number' && (
              <div className="order-success__row"><span>Товары</span><span>{state.items}</span></div>
            )}
            {typeof state.delivery === 'number' && (
              <div className="order-success__row"><span>Доставка</span><span>{state.delivery.toLocaleString('ru-RU')} ₽</span></div>
            )}
            {state.payment && (
              <div className="order-success__row"><span>Оплата</span><span>{state.payment}</span></div>
            )}
            {typeof state.total === 'number' && (
              <div className="order-success__row order-success__row--total"><span>Итого</span><span>{state.total.toLocaleString('ru-RU')} ₽</span></div>
            )}
          </div>
        )}

        <div className="order-success__actions">
          <Link to="/profile" className="btn btn-primary btn-md">Перейти в личный кабинет</Link>
          <Link to="/catalog" className="btn btn-secondary btn-md">Продолжить покупки</Link>
        </div>
      </div>
    </Layout>
  )
}