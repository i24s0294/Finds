import { Link } from 'react-router-dom'
import { Layout } from '@/widgets/layout'

export const NotFoundPage = () => (
  <Layout>
    <div className="not-found">
      <div className="not-found__code">404</div>
      <h1 className="not-found__title">Страница не найдена</h1>
      <p className="not-found__text">
        Возможно, она была удалена или вы ошиблись в адресе. Вернитесь на главную или поищите нужное в каталоге.
      </p>
      <div className="not-found__actions">
        <Link to="/" className="btn btn-primary btn-md">На главную</Link>
        <Link to="/catalog" className="btn btn-secondary btn-md">В каталог</Link>
      </div>
    </div>
  </Layout>
)