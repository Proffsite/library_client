import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Container,
  Stack,
  Tab,
  Tabs,
  TextField,
  Typography,
} from '@mui/material'
import type { AppDispatch } from '../../store'
import { login, register } from '../../features/user/userSlice'

const GREEN = '#2e7d32'
const DARK_GREEN = '#1b4332'

export default function Auth() {
  const dispatch = useDispatch<AppDispatch>()
  const navigate = useNavigate()
  const [tab, setTab] = useState(0)

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email || !password || (tab === 1 && !name)) {
      setError('Заполните обязательные поля')
      return
    }
    if (!email.includes('@')) {
      setError('Введите корректный email')
      return
    }
    setError('')
    if (tab === 1) {
      dispatch(register({ name, email, phone: phone || undefined }))
    } else {
      dispatch(login({ name: name || 'Читатель', email, phone: phone || undefined }))
    }
    navigate('/profile')
  }

  return (
    <Box sx={{ bgcolor: '#f5f8f5', py: { xs: 4, md: 6 }, minHeight: '70vh' }}>
      <Container maxWidth="sm">
        <Card elevation={0} sx={{ borderRadius: 3, border: '1px solid #e1ebe2' }}>
          <CardContent sx={{ p: { xs: 3, md: 4 } }}>
            <Typography variant="h5" sx={{ color: DARK_GREEN, fontWeight: 800, mb: 2, textAlign: 'center' }}>
              Личный кабинет
            </Typography>
            <Tabs
              value={tab}
              onChange={(_, v) => setTab(v)}
              centered
              sx={{
                mb: 3,
                '& .Mui-selected': { color: `${GREEN} !important` },
                '& .MuiTabs-indicator': { backgroundColor: GREEN },
              }}
            >
              <Tab label="Вход" sx={{ textTransform: 'none' }} />
              <Tab label="Регистрация" sx={{ textTransform: 'none' }} />
            </Tabs>

            {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

            <Box component="form" onSubmit={handleSubmit}>
              <Stack spacing={2}>
                {tab === 1 && (
                  <TextField
                    label="ФИО"
                    required
                    fullWidth
                    size="small"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                )}
                <TextField
                  label="Email"
                  type="email"
                  required
                  fullWidth
                  size="small"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <TextField
                  label="Телефон"
                  fullWidth
                  size="small"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
                <TextField
                  label="Пароль"
                  type="password"
                  required
                  fullWidth
                  size="small"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <Button
                  type="submit"
                  variant="contained"
                  sx={{ bgcolor: GREEN, '&:hover': { bgcolor: '#1b5e20' }, textTransform: 'none', borderRadius: 2 }}
                >
                  {tab === 1 ? 'Зарегистрироваться' : 'Войти'}
                </Button>
              </Stack>
            </Box>
          </CardContent>
        </Card>
      </Container>
    </Box>
  )
}