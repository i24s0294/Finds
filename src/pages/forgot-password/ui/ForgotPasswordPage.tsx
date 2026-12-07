import { Link } from 'react-router-dom'
import { Layout } from '@/widgets/layout'
import { AuthPanel } from '@/shared/ui/AuthPanel'

export const ForgotPasswordPage = () => (
  <Layout hideFooter>
    <div className="auth-page">
      <AuthPanel />

      <div className="auth-page__form-side">
        <div className="auth-card">
          <h1 className="auth-card__title">Восстановление пароля</h1>
          <p className="auth-card__subtitle">Укажите E-mail, который вы использовали при регистрации. Мы отправим на него ссылку для создания нового пароля.</p>

          <form className="auth-card__form" onSubmit={(e) => e.preventDefault()}>
            <div className="auth-card__field"><label className="auth-card__label">E-mail</label><input className="auth-card__input" type="email" placeholder="введите E-mail" /></div>
            <button type="submit" className="auth-card__submit">Отправить ссылку</button>
          </form>

          <Link to="/login" className="auth-card__footer-link">← Вернуться ко входу</Link>
        </div>
      </div>
    </div>
  </Layout>
)