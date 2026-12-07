import React from 'react'
import ReactDOM from 'react-dom/client'
import { App } from '@/app/router'
import '@/style.scss'

ReactDOM.createRoot(document.getElementById('app')!).render(
  <React.StrictMode><App /></React.StrictMode>
)