import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Layout } from '@/widgets/layout'
import { AuthPanel } from '@/shared/ui/AuthPanel'
import { useStore } from '@/shared/store'

export const LoginPage = () => {
  const navigate = useNavigate()
  const { login } = useStore()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const res = login(email, password)
    if (res.ok) navigate('/profile')
    else setError(res.error ?? 'Не удалось войти')
  }

  return (
    <Layout hideFooter>
      <div className="auth-page">
        <AuthPanel />
        <div className="auth-page__form-side">
          <div className="auth-card">
            <h1 className="auth-card__title">Вход</h1>
            <p className="auth-card__subtitle">Нет аккаунта? <Link to="/register" style={{ color: 'var(--teal)', fontWeight: 600 }}>Зарегистрироваться</Link></p>

            <form className="auth-card__form" onSubmit={submit}>
              <div className="auth-card__field"><label className="auth-card__label">E-mail или телефон</label><input className="auth-card__input" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="введите E-mail или телефон" /></div>
              <div className="auth-card__field">
                <label className="auth-card__label">Пароль <Link to="/forgot-password" className="auth-card__forgot">Забыли пароль?</Link></label>
                <input className="auth-card__input" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="введите пароль" />
              </div>
              {error && <div className="auth-card__error">{error}</div>}
              <label className="auth-card__checkbox"><input type="checkbox" /> Запомнить меня</label>
              <button type="submit" className="auth-card__submit">Войти</button>
            </form>

            <div className="auth-card__divider">или</div>
            <button className="auth-card__submit-outline">Войти по коду из SMS</button>
          </div>
        </div>
      </div>
    </Layout>
  )
}