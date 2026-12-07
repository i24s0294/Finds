import { useState } from 'react'

const COOKIE_KEY = 'finds_cookie_consent'

const readConsent = (): boolean => {
  try { return localStorage.getItem(COOKIE_KEY) === '1' } catch { return false }
}

export const CookieBanner = () => {
  const [accepted, setAccepted] = useState<boolean>(() => readConsent())

  const accept = () => {
    try { localStorage.setItem(COOKIE_KEY, '1') } catch { /* ignore */ }
    setAccepted(true)
  }

  const configure = () => {
    try { localStorage.setItem(COOKIE_KEY, '1') } catch { /* ignore */ }
    setAccepted(true)
  }

  if (accepted) return null

  return (
    <div className="cookie-banner" role="dialog" aria-label="Уведомление о cookie">
      <div className="cookie-banner__title">Мы используем cookie</div>
      <p className="cookie-banner__text">
        Они помогают сайту работать корректно и запоминать ваши настройки. Продолжая пользоваться сайтом, вы соглашаетесь с использованием cookie.
      </p>
      <div className="cookie-banner__actions">
        <button className="btn btn-primary btn-sm" onClick={accept}>Принять</button>
        <button className="btn btn-secondary btn-sm" onClick={configure}>Настроить</button>
      </div>
      <a href="#" className="cookie-banner__more">Подробнее</a>
    </div>
  )
}