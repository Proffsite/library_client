import './App.css'
import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom'
import Header from '../components/header'
import Home from '../components/pages/home/index.tsx'
import Catalog from '../components/pages/electronic catalog/index.tsx'
import Services from '../components/pages/services/index.tsx'
import Events from '../components/pages/events/index.tsx'
import Contacts from '../components/pages/contacts/index.tsx'
import Profile from '../components/pages/profile/index.tsx'
import Feedback from '../components/pages/feedback/index.tsx'
import Booking from '../components/pages/booking/index.tsx'
import Info from '../components/pages/info/index.tsx'

import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import Link from '@mui/material/Link'
import IconButton from '@mui/material/IconButton'
import Button from '@mui/material/Button'
import Stack from '@mui/material/Stack'
import TelegramIcon from '@mui/icons-material/Telegram'

import footerLogo from './img/logo_footer.png'

const FOOTER_LOGO_SRC = footerLogo

function App() {
  return (
    <BrowserRouter>
      <div className="app-wrapper">
        <div className="app-container">

          <Header />

          <main style={{ flexGrow: 1 }}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/catalog" element={<Catalog />} />
              <Route path="/services" element={<Services />} />
              <Route path="/events" element={<Events />} />
              <Route path="/contacts" element={<Contacts />} />
              <Route path="/feedback" element={<Feedback />} />
              <Route path="/booking/:eventSlug" element={<Booking />} />
              <Route path="/info/:page" element={<Info />} />

              <Route path="/events" element={<Events />} />

              
            </Routes>
          </main>

          <Footer />

        </div>
      </div>
    </BrowserRouter>
  )
}

export default App

function Footer() {
  const navigate = useNavigate()

  const linkStyle = {
    color: '#ffffff',
    display: 'block',
    mb: 1.5,
    fontSize: '14px',
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    p: 0,
    textAlign: 'left',
  }

  return (
    <footer style={{ backgroundColor: '#ffffff' }}>
      <Box
        sx={{
          backgroundColor: '#1b4332',
          color: '#ffffff',
          pt: 6,
          pb: 4,
          px: 4,
          borderRadius: '0 0 20px 20px'
        }}
      >
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(12, 1fr)' },
            gap: 4,
            maxWidth: 'lg',
            mx: 'auto',
            alignItems: 'flex-start',
          }}
        >
          <Box sx={{ gridColumn: { xs: 'span 1', sm: 'span 2', md: 'span 4' } }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
              <Box component="img" src={FOOTER_LOGO_SRC} alt="Логотип" sx={{ height: 40 }} />
              <Box sx={{ display: 'flex', flexDirection: 'column', lineHeight: 1.1 }}>
                <Typography variant="caption" sx={{ fontWeight: 700, letterSpacing: '0.5px' }}>
                  ЗЕЛЁНАЯ БИБЛИОТЕКА
                </Typography>
              </Box>
            </Box>
            <Typography variant="body2" sx={{ color: '#a0b8aa', mb: 0.5 }}>
              Зелёная библиотека © 2026.
            </Typography>
            <Typography variant="body2" sx={{ color: '#a0b8aa' }}>
              Все права защищены.
            </Typography>
          </Box>

          <Box sx={{ gridColumn: { xs: 'span 1', sm: 'span 1', md: 'span 2' } }}>
            <Link component="button" onClick={() => navigate('/info/about')} underline="hover" sx={linkStyle}>
              О нас
            </Link>
            <Link component="button" onClick={() => navigate('/info/rules')} underline="hover" sx={linkStyle}>
              Правила пользования
            </Link>
          </Box>

          <Box sx={{ gridColumn: { xs: 'span 1', sm: 'span 1', md: 'span 3' } }}>
            <Link component="button" onClick={() => navigate('/info/rules')} underline="hover" sx={linkStyle}>
              Правила пользования
            </Link>
            <Link component="button" onClick={() => navigate('/info/privacy')} underline="hover" sx={linkStyle}>
              Политика конфиденциальности
            </Link>
            <Link component="button" onClick={() => navigate('/info/resources')} underline="hover" sx={linkStyle}>
              Ресурсы
            </Link>
          </Box>

          <Box sx={{ gridColumn: { xs: 'span 1', sm: 'span 1', md: 'span 3' } }}>
            <Stack direction="row" spacing={1} sx={{ justifyContent: 'flex-end', mb: 2 }}>
              <IconButton
                component="a"
                href="https://t.me/your_channel"
                target="_blank"
                rel="noopener noreferrer"
                sx={{ border: '1px solid #a0b8aa', borderRadius: '8px', p: 0.5, color: '#ffffff' }}
              >
                <TelegramIcon fontSize="small" />
              </IconButton>
            </Stack>
            <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
              <Button
                variant="contained"
                onClick={() => navigate('/feedback')}
                sx={{
                  backgroundColor: '#2d6a4f',
                  color: '#ffffff',
                  textTransform: 'none',
                  borderRadius: '8px',
                  padding: '6px 16px',
                  fontSize: '13px',
                  '&:hover': { backgroundColor: '#40916c' },
                }}
              >
                Обратная связь
              </Button>
            </Box>
          </Box>

        </Box>
      </Box>
    </footer>
  )
}