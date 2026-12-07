import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Layout } from '@/widgets/layout'
import { AuthPanel } from '@/shared/ui/AuthPanel'
import { useStore } from '@/shared/store'

export const RegisterPage = () => {
  const navigate = useNavigate()
  const { register } = useStore()
  const [form, setForm] = useState({ name: '', lastname: '', phone: '', email: '', password: '', confirm: '' })
  const [error, setError] = useState('')

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }))

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.name.trim() || !form.phone.trim() || !form.email.trim() || !form.password) {
      setError('Заполните обязательные поля')
      return
    }
    if (form.password !== form.confirm) {
      setError('Пароли не совпадают')
      return
    }
    const res = register({ name: form.name.trim(), email: form.email, phone: form.phone.trim(), password: form.password })
    if (res.ok) navigate('/profile')
    else setError(res.error ?? 'Не удалось зарегистрироваться')
  }

  return (
    <Layout hideFooter>
      <div className="auth-page">
        <AuthPanel />
        <div className="auth-page__form-side">
          <div className="auth-card">
            <h1 className="auth-card__title">Регистрация</h1>
            <p className="auth-card__subtitle">Уже есть аккаунт? <Link to="/login" style={{ color: 'var(--teal)', fontWeight: 600 }}>Войти</Link></p>

            <form className="auth-card__form" onSubmit={submit}>
              <div className="auth-card__row">
                <div className="auth-card__field"><label className="auth-card__label">Имя*</label><input className="auth-card__input" value={form.name} onChange={set('name')} placeholder="введите имя" /></div>
                <div className="auth-card__field"><label className="auth-card__label">Фамилия</label><input className="auth-card__input" value={form.lastname} onChange={set('lastname')} placeholder="введите фамилию" /></div>
              </div>
              <div className="auth-card__row">
                <div className="auth-card__field"><label className="auth-card__label">Телефон*</label><input className="auth-card__input" value={form.phone} onChange={set('phone')} placeholder="+7 ___ ___ __ __" /></div>
                <div className="auth-card__field"><label className="auth-card__label">E-mail*</label><input className="auth-card__input" type="email" value={form.email} onChange={set('email')} placeholder="введите E-mail" /></div>
              </div>
              <div className="auth-card__row">
                <div className="auth-card__field"><label className="auth-card__label">Пароль*</label><input className="auth-card__input" type="password" value={form.password} onChange={set('password')} placeholder="придумайте пароль" /></div>
                <div className="auth-card__field"><label className="auth-card__label">Подтверждение*</label><input className="auth-card__input" type="password" value={form.confirm} onChange={set('confirm')} placeholder="повторите пароль" /></div>
              </div>
              {error && <div className="auth-card__error">{error}</div>}
              <label className="auth-card__checkbox"><input type="checkbox" required /> Я принимаю условия публичной оферты и политику конфиденциальности</label>
              <button type="submit" className="auth-card__submit">Создать аккаунт</button>
            </form>
          </div>
        </div>
      </div>
    </Layout>
  )
}