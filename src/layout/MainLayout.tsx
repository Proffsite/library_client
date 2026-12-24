import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { Avatar, Button } from '@mui/material'
import type { RootState } from '../store'

export const MainLayout = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const user = useSelector((state: RootState) => state.user.user)
  const isHome = location.pathname === '/'

  const handleAccountClick = () => {
    if (user) {
      navigate('/profile')
    } else {
      navigate('/auth')
    }
  }

  return (
    <>
      <header className="main-header">
        <Link to="/" className="logo">
          <img src="/img/logo.png" alt="Зелёная библиотека" className="logo-img" />
          <span className="logo-text">Зелёная библиотека</span>
        </Link>
        <nav className="main-nav">
          <ul>
            {!isHome && (
              <li>
                <Link to="/">Главная</Link>
              </li>
            )}
            <li>
              <Link to="/catalog" className={location.pathname === '/catalog' ? 'active' : ''}>
                Электронный каталог
              </Link>
            </li>
            <li>
              <a href="#services">Услуги</a>
            </li>
            <li>
              <a href="#events">Мероприятия</a>
            </li>
            <li>
              <a href="#contacts">Контакты</a>
            </li>
          </ul>
        </nav>

        <Button
          className="btn-login"
          onClick={handleAccountClick}
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 1,
            bgcolor: '#2e7d32',
            color: '#fff',
            textTransform: 'none',
            borderRadius: '8px',
            px: 2,
            py: 1,
            '&:hover': { bgcolor: '#1b5e20' },
          }}
        >
          {user && (
            <Avatar src={user.avatar} sx={{ width: 26, height: 26, fontSize: 14, bgcolor: '#1b4332' }}>
              {user.name?.[0]?.toUpperCase()}
            </Avatar>
          )}
          Личный кабинет
        </Button>
      </header>
      <main className="main-content">
        <Outlet />
      </main>
      <footer className="main-footer">
        <div className="footer-content">
          <div className="footer-col footer-brand">
            <div className="footer-logo">
              <img src="/img/logo_footer.png" alt="Зелёная библиотека" className="footer-logo-img" />
              <div className="footer-logo-text">
                <span>ЗЕЛЁНАЯ</span>
                <span>БИБЛИОТЕКА</span>
              </div>
            </div>
            <p className="footer-copy">
              Зелёная библиотека © {new Date().getFullYear()}.<br />
              Все права защищены.
            </p>
          </div>

          <div className="footer-col footer-links-col">
            <ul className="footer-links">
              <li><Link to="/info/about">О нас</Link></li>
              <li><Link to="/info/rules">Правила пользования</Link></li>
            </ul>
          </div>

          <div className="footer-col footer-links-col">
            <ul className="footer-links">
              <li><Link to="/info/rules">Правила пользования</Link></li>
              <li><Link to="/info/privacy">Политика конфиденциальности</Link></li>
              <li><Link to="/info/resources">Ресурсы</Link></li>
            </ul>
          </div>

          <div className="footer-col footer-actions">
            <div className="footer-socials">
              <a href="https://t.me" target="_blank" rel="noopener noreferrer" aria-label="Telegram">
                <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor">
                  <path d="M9.78 18.65l.28-4.23 7.68-6.92c.34-.31-.07-.46-.52-.19L7.74 13.3 3.64 12c-.88-.25-.89-.86.2-1.3l15.97-6.16c.73-.33 1.43.18 1.15 1.3l-2.72 12.81c-.19.91-.74 1.13-1.5.71L12.6 16.3l-1.99 1.93c-.23.23-.42.42-.83.42z" />
                </svg>
              </a>
            </div>
            <Link to="/feedback" className="footer-feedback">Обратная связь</Link>
          </div>
        </div>
      </footer>
    </>
  )
}