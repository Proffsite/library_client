import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Tabs,
  Tab,
  Box,
  Typography,
} from '@mui/material'
import type { AppDispatch } from '../../store'
import { login, register } from '../../features/user/userSlice'

interface AuthModalProps {
  open: boolean
  onClose: () => void
}

export default function AuthModal({ open, onClose }: AuthModalProps) {
  const dispatch = useDispatch<AppDispatch>()
  const navigate = useNavigate()
  const [tab, setTab] = useState(0)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = () => {
    if (!email || !password || (tab === 1 && !name)) {
      setError('Заполните все поля')
      return
    }
    if (!email.includes('@')) {
      setError('Введите корректный email')
      return
    }
    if (password.length < 4) {
      setError('Пароль должен быть не менее 4 символов')
      return
    }

    if (tab === 1) {
      dispatch(register({ name, email, phone: phone || undefined }))
    } else {
      dispatch(login({ name: name || 'Читатель', email, phone: phone || undefined }))
    }

    setError('')
    setName('')
    setEmail('')
    setPhone('')
    setPassword('')
    onClose()
    navigate('/profile')
  }

  return (
    <Dialog open={open} onClose={onClose} maxWidth="xs" fullWidth>
      <DialogTitle sx={{ textAlign: 'center', fontWeight: 700 }}>
        {tab === 0 ? 'Вход в личный кабинет' : 'Регистрация'}
      </DialogTitle>

      <DialogContent>
        <Tabs value={tab} onChange={(_, v) => setTab(v)} centered sx={{ mb: 2 }}>
          <Tab label="Вход" sx={{ textTransform: 'none' }} />
          <Tab label="Регистрация" sx={{ textTransform: 'none' }} />
        </Tabs>

        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {tab === 1 && (
            <TextField
              label="ФИО"
              value={name}
              onChange={(e) => setName(e.target.value)}
              fullWidth
              size="small"
            />
          )}
          <TextField
            label="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            fullWidth
            size="small"
          />
          <TextField
            label="Телефон"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            fullWidth
            size="small"
          />
          <TextField
            label="Пароль"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            fullWidth
            size="small"
          />
          {error && (
            <Typography color="error" variant="body2">
              {error}
            </Typography>
          )}
        </Box>
      </DialogContent>

      <DialogActions sx={{ p: 2, justifyContent: 'center', gap: 1 }}>
        <Button onClick={onClose} sx={{ textTransform: 'none' }}>
          Отмена
        </Button>
        <Button
          variant="contained"
          onClick={handleSubmit}
          sx={{
            backgroundColor: '#2e7d32',
            '&:hover': { backgroundColor: '#1b5e20' },
            textTransform: 'none',
          }}
        >
          {tab === 0 ? 'Войти' : 'Зарегистрироваться'}
        </Button>
      </DialogActions>
    </Dialog>
  )
}