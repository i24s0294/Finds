import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Layout } from '@/widgets/layout'
import { useStore } from '@/shared/store'

const DELIVERIES = [
  { id: 'courier', label: 'Курьером', price: 700 },
  { id: 'pickup', label: 'В пункт выдачи', price: 300 }
]
const PAYMENTS = ['Банковской картой онлайн', 'СБП', 'При получении']

export const CheckoutPage = () => {
  const navigate = useNavigate()
  const { cart, cartCount, clearCart } = useStore()
  const [delivery, setDelivery] = useState('courier')
  const [payment, setPayment] = useState(PAYMENTS[0])
  const [form, setForm] = useState({ name: 'Иван', phone: '+7 999 123-45-67', email: '', city: '', street: '', house: '', comment: '' })
  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0)
  const deliveryPrice = DELIVERIES.find((d) => d.id === delivery)?.price ?? 0
  const total = subtotal + deliveryPrice

  if (cart.length === 0) {
    return (
      <Layout>
        <div className="cart-page">
          <div className="cart-empty">
            <div className="cart-empty__zero">0</div>
            <h2 className="cart-empty__title">В корзине пока пусто</h2>
            <p className="cart-empty__text">Загляните в каталог, чтобы оформить заказ.</p>
            <div className="cart-empty__actions">
              <Link to="/catalog" className="btn btn-primary btn-md">Перейти в каталог</Link>
              <Link to="/profile" className="btn btn-secondary btn-md">Избранное</Link>
            </div>
          </div>
        </div>
      </Layout>
    )
  }

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }))

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    clearCart()
    navigate('/order-success', { state: { orderId: `1234${Date.now().toString().slice(-3)}`, total, items: cartCount, delivery: deliveryPrice, payment } })
  }

  return (
    <Layout>
      <div className="checkout-page">
        <form className="checkout-form" onSubmit={submit}>
          <h1 className="page-title">Оформление заказа</h1>

          <div className="checkout-block">
            <h2 className="checkout-block__title">Контакты</h2>
            <div className="checkout-grid">
              <div className="field"><label className="field__label">Имя*</label><input className="field__input" value={form.name} onChange={set('name')} /></div>
              <div className="field"><label className="field__label">Телефон*</label><input className="field__input" value={form.phone} onChange={set('phone')} /></div>
              <div className="field"><label className="field__label">E-mail*</label><input className="field__input" type="email" value={form.email} onChange={set('email')} placeholder="you@example.com" /></div>
            </div>
          </div>

          <div className="checkout-block">
            <h2 className="checkout-block__title">Доставка</h2>
            <div className="checkout-options">
              {DELIVERIES.map((d) => (
                <label key={d.id} className={`checkout-radio ${delivery === d.id ? 'active' : ''}`}>
                  <input type="radio" name="delivery" checked={delivery === d.id} onChange={() => setDelivery(d.id)} />
                  <span>{d.label}</span>
                  <span className="checkout-radio__price">{d.price} ₽</span>
                </label>
              ))}
            </div>
            <div className="checkout-grid">
              <div className="field"><label className="field__label">Город*</label><input className="field__input" value={form.city} onChange={set('city')} /></div>
              <div className="field"><label className="field__label">Улица*</label><input className="field__input" value={form.street} onChange={set('street')} /></div>
              <div className="field"><label className="field__label">Дом*</label><input className="field__input" value={form.house} onChange={set('house')} /></div>
            </div>
          </div>

          <div className="checkout-block">
            <h2 className="checkout-block__title">Оплата</h2>
            <div className="checkout-options checkout-options--stack">
              {PAYMENTS.map((p) => (
                <label key={p} className={`checkout-radio ${payment === p ? 'active' : ''}`}>
                  <input type="radio" name="payment" checked={payment === p} onChange={() => setPayment(p)} />
                  <span>{p}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="checkout-block">
            <h2 className="checkout-block__title">Комментарий к заказу</h2>
            <textarea className="field__input checkout-address" value={form.comment} onChange={set('comment')} />
          </div>

          <button type="submit" className="btn btn-primary btn-lg checkout-submit">Подтвердить заказ</button>
        </form>

        <aside className="cart-summary">
          <h3 className="cart-summary__title">Ваш заказ</h3>
          <div className="checkout-items">
            {cart.map((i) => (
              <div key={`${i.id}-${i.size}`} className="checkout-item">
                <span className="checkout-item__name">{i.name} × {i.qty}</span>
                <span>{(i.price * i.qty).toLocaleString('ru-RU')} ₽</span>
              </div>
            ))}
          </div>
          <div className="cart-summary__row"><span>Товары ({cartCount})</span><span>{subtotal.toLocaleString('ru-RU')} ₽</span></div>
          <div className="cart-summary__row"><span>Доставка</span><span>{deliveryPrice.toLocaleString('ru-RU')} ₽</span></div>
          <div className="cart-summary__row cart-summary__row--total"><span>Итого</span><span className="cart-summary__total-value">{total.toLocaleString('ru-RU')} ₽</span></div>
        </aside>
      </div>
    </Layout>
  )
}