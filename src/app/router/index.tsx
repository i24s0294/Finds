import { Suspense } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { routes } from './routes'
import { StoreProvider } from '@/shared/store'

export const App = () => (
  <StoreProvider>
    <BrowserRouter>
      <Suspense fallback={<div style={{ padding: 40, textAlign: 'center' }}>Загрузка...</div>}>
        <Routes>
          {routes.map((r) => <Route key={r.path} path={r.path} element={r.element} />)}
        </Routes>
      </Suspense>
    </BrowserRouter>
  </StoreProvider>
)