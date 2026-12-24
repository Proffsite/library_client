import * as React from 'react'
import AppBar from '@mui/material/AppBar'
import Box from '@mui/material/Box'
import Toolbar from '@mui/material/Toolbar'
import IconButton from '@mui/material/IconButton'
import Typography from '@mui/material/Typography'
import Menu from '@mui/material/Menu'
import MenuIcon from '@mui/icons-material/Menu'
import Container from '@mui/material/Container'
import type { SxProps, Theme } from '@mui/material/styles'
import Button from '@mui/material/Button'
import MenuItem from '@mui/material/MenuItem'
import Avatar from '@mui/material/Avatar'
import PersonIcon from '@mui/icons-material/Person'
import { useSelector } from 'react-redux'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import AuthModal from '../components/ui/AuthModal'
import type { RootState } from '../store'

import logo from '../img/logo.png'

const pages = [
  { label: 'Электронный каталог', path: '/catalog' },
  { label: 'Услуги', hash: '#services' },
  { label: 'Мероприятия', hash: '#events' },
  { label: 'Контакты', hash: '#contacts' },
]

function LogoImage({ sx }: { sx?: SxProps<Theme> }) {
  return (
    <Box component="img" src={logo} alt="Логотип" sx={{ height: 40, width: 'auto', ...sx }} />
  )
}

function Header() {
  const location = useLocation()
  const navigate = useNavigate()
  const user = useSelector((state: RootState) => state.user.user)
  const isHome = location.pathname === '/'
  const [anchorElNav, setAnchorElNav] = React.useState<null | HTMLElement>(null)
  const [authOpen, setAuthOpen] = React.useState(false)

  const navItems = isHome ? pages : [{ label: 'Главная', path: '/' }, ...pages]

  const handleOpenNavMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorElNav(event.currentTarget)
  }
  const handleCloseNavMenu = () => setAnchorElNav(null)

  const handleAccountClick = () => {
    if (user) {
      navigate('/profile')
    } else {
      setAuthOpen(true)
    }
  }

  return (
    <AppBar position="sticky" elevation={0} sx={{ backgroundColor: '#ffffff', color: '#1a1a1a' }}>
      <Container maxWidth="xl">
        <Toolbar disableGutters>
          <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', gap: 1, mr: 2 }}>
            <LogoImage />
            <Box sx={{ display: 'flex', flexDirection: 'column', lineHeight: 1.1 }}>
              <Typography variant="caption" sx={{ fontWeight: 700, color: '#2e7d32', letterSpacing: '0.5px' }}>
                ЗЕЛЁНАЯ
              </Typography>
              <Typography variant="caption" sx={{ fontWeight: 700, color: '#2e7d32', letterSpacing: '0.5px' }}>
                БИБЛИОТЕКА
              </Typography>
            </Box>
          </Box>

          <Box sx={{ flexGrow: 1, display: { xs: 'flex', md: 'none' } }}>
            <IconButton
              size="large"
              aria-label="menu of pages"
              aria-controls="menu-appbar"
              aria-haspopup="true"
              onClick={handleOpenNavMenu}
              sx={{ color: '#1a1a1a' }}
            >
              <MenuIcon />
            </IconButton>
            <Menu
              id="menu-appbar"
              anchorEl={anchorElNav}
              anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
              keepMounted
              transformOrigin={{ vertical: 'top', horizontal: 'left' }}
              open={Boolean(anchorElNav)}
              onClose={handleCloseNavMenu}
              sx={{ display: { xs: 'block', md: 'none' } }}
            >
              {navItems.map((page) =>
                page.path ? (
                  <MenuItem
                    key={page.label}
                    onClick={handleCloseNavMenu}
                    component={Link}
                    to={page.path}
                  >
                    <Typography sx={{ textAlign: 'center' }}>{page.label}</Typography>
                  </MenuItem>
                ) : (
                  <MenuItem
                    key={page.label}
                    onClick={handleCloseNavMenu}
                    component="a"
                    href={page.hash}
                  >
                    <Typography sx={{ textAlign: 'center' }}>{page.label}</Typography>
                  </MenuItem>
                )
              )}
            </Menu>
          </Box>

          <Box sx={{ display: { xs: 'flex', md: 'none' }, alignItems: 'center', gap: 1, flexGrow: 1, justifyContent: 'center' }}>
            <LogoImage sx={{ height: 30 }} />
            <Typography variant="caption" sx={{ fontWeight: 700, color: '#2e7d32' }}>
              БИБЛИОТЕКА
            </Typography>
          </Box>

          <Box sx={{ flexGrow: 1, display: { xs: 'none', md: 'flex' }, justifyContent: 'center', gap: 1.5 }}>
            {navItems.map((page) =>
              page.path ? (
                <Button
                  key={page.label}
                  component={Link}
                  to={page.path}
                  sx={{
                    my: 2,
                    color: '#555',
                    display: 'block',
                    fontWeight: 500,
                    textTransform: 'none',
                    fontSize: '14px',
                    whiteSpace: 'nowrap',
                    px: 1,
                    '&:hover': { color: '#2e7d32', backgroundColor: 'transparent' },
                  }}
                >
                  {page.label}
                </Button>
              ) : (
                <Button
                  key={page.label}
                  component="a"
                  href={page.hash}
                  sx={{
                    my: 2,
                    color: '#555',
                    display: 'block',
                    fontWeight: 500,
                    textTransform: 'none',
                    fontSize: '14px',
                    whiteSpace: 'nowrap',
                    px: 1,
                    '&:hover': { color: '#2e7d32', backgroundColor: 'transparent' },
                  }}
                >
                  {page.label}
                </Button>
              )
            )}
          </Box>

          <Box sx={{ flexGrow: 0 }}>
            <Button
              variant="contained"
              startIcon={
                user ? (
                  <Avatar src={user.avatar} sx={{ width: 24, height: 24, fontSize: 12, bgcolor: '#1b4332' }}>
                    {user.name?.[0]?.toUpperCase()}
                  </Avatar>
                ) : (
                  <PersonIcon sx={{ fontSize: 16 }} />
                )
              }
              onClick={handleAccountClick}
              sx={{
                backgroundColor: '#2e7d32',
                '&:hover': { backgroundColor: '#1b5e20' },
                textTransform: 'none',
                borderRadius: '8px',
                padding: '5px 10px',
                fontWeight: 500,
                fontSize: '12px',
                whiteSpace: 'nowrap',
                lineHeight: 1,
                flexShrink: 0,
                minWidth: 'auto',
              }}
            >
              Личный кабинет
            </Button>
          </Box>
        </Toolbar>
      </Container>

      <AuthModal open={authOpen} onClose={() => setAuthOpen(false)} />
    </AppBar>
  )
}

export default Header