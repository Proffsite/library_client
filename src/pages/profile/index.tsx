import { useRef, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Container,
  Stack,
  TextField,
  Typography,
} from '@mui/material'
import type { RootState, AppDispatch } from '../../store'
import { logout, updateAvatar, updateProfile } from '../../features/user/userSlice'

const GREEN = '#2e7d32'
const DARK_GREEN = '#1b4332'

export default function Profile() {
  const dispatch = useDispatch<AppDispatch>()
  const navigate = useNavigate()
  const user = useSelector((state: RootState) => state.user.user)
  const fileInputRef = useRef<HTMLInputElement | null>(null)

  const [editing, setEditing] = useState(false)
  const [name, setName] = useState(user?.name ?? '')
  const [email, setEmail] = useState(user?.email ?? '')
  const [phone, setPhone] = useState(user?.phone ?? '')
  const [birthDate, setBirthDate] = useState(user?.birthDate ?? '')

  if (!user) {
    return (
      <Container maxWidth="sm" sx={{ py: 6, textAlign: 'center' }}>
        <Typography variant="h6" sx={{ color: DARK_GREEN, mb: 2 }}>
          Вы не авторизованы
        </Typography>
        <Button
          variant="contained"
          onClick={() => navigate('/auth')}
          sx={{ bgcolor: GREEN, '&:hover': { bgcolor: '#1b5e20' }, textTransform: 'none' }}
        >
          Войти или зарегистрироваться
        </Button>
      </Container>
    )
  }

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        dispatch(updateAvatar(reader.result))
      }
    }
    reader.readAsDataURL(file)
  }

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault()
    dispatch(updateProfile({ name, email, phone, birthDate }))
    setEditing(false)
  }

  const handleLogout = () => {
    dispatch(logout())
    navigate('/')
  }

  return (
    <Box sx={{ bgcolor: '#f5f8f5', py: { xs: 4, md: 6 }, minHeight: '70vh' }}>
      <Container maxWidth="md">
        <Card elevation={0} sx={{ borderRadius: 3, border: '1px solid #e1ebe2', p: { xs: 2, md: 3 } }}>
          <CardContent>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={3} sx={{ alignItems: 'flex-start' }}>
              <Box sx={{ position: 'relative', flexShrink: 0, textAlign: 'center' }}>
                <Avatar
                  src={user.avatar}
                  sx={{ width: 96, height: 96, bgcolor: GREEN, fontSize: 36, mx: 'auto' }}
                >
                  {user.name?.[0]?.toUpperCase() || 'Ч'}
                </Avatar>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  hidden
                  onChange={handleAvatarChange}
                />
                <Button
                  size="small"
                  onClick={() => fileInputRef.current?.click()}
                  sx={{ mt: 1, textTransform: 'none', color: GREEN }}
                >
                  Загрузить фото
                </Button>
              </Box>

              <Box sx={{ flexGrow: 1, width: '100%', textAlign: 'left' }}>
                {editing ? (
                  <Box component="form" onSubmit={handleSave}>
                    <Stack spacing={2}>
                      <TextField label="ФИО" size="small" fullWidth value={name} onChange={(e) => setName(e.target.value)} />
                      <TextField label="Email" size="small" fullWidth value={email} onChange={(e) => setEmail(e.target.value)} />
                      <TextField label="Телефон" size="small" fullWidth value={phone} onChange={(e) => setPhone(e.target.value)} />
                      <TextField
                        label="Дата рождения"
                        type="date"
                        size="small"
                        fullWidth
                        slotProps={{ inputLabel: { shrink: true } }}
                        value={birthDate}
                        onChange={(e) => setBirthDate(e.target.value)}
                      />
                      <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center', justifyContent: 'flex-start' }}>
                        <Button
                          type="submit"
                          variant="contained"
                          sx={{
                            bgcolor: GREEN,
                            '&:hover': { bgcolor: '#1b5e20' },
                            textTransform: 'none',
                            height: 40,
                            px: 3,
                            boxShadow: 'none',
                          }}
                        >
                          Сохранить
                        </Button>
                        <Button
                          variant="outlined"
                          onClick={() => setEditing(false)}
                          sx={{
                            textTransform: 'none',
                            borderColor: GREEN,
                            color: GREEN,
                            height: 40,
                            px: 3,
                            borderWidth: '1px',
                            '&:hover': { borderColor: '#1b5e20', borderWidth: '1px' },
                          }}
                        >
                          Отмена
                        </Button>
                      </Stack>
                    </Stack>
                  </Box>
                ) : (
                  <>
                    <Typography variant="h5" sx={{ color: DARK_GREEN, fontWeight: 800, mb: 1 }}>
                      {user.name}
                    </Typography>
                    <Typography sx={{ color: '#66736a' }}>Email: {user.email}</Typography>
                    <Typography sx={{ color: '#66736a' }}>Телефон: {user.phone || 'не указан'}</Typography>
                    <Typography sx={{ color: '#66736a', mb: 2 }}>
                      Дата рождения: {user.birthDate || 'не указана'}
                    </Typography>
                    <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center', justifyContent: 'flex-start' }}>
                      <Button
                        variant="contained"
                        onClick={() => setEditing(true)}
                        sx={{
                          bgcolor: GREEN,
                          '&:hover': { bgcolor: '#1b5e20' },
                          textTransform: 'none',
                          height: 40,
                          px: 3,
                          boxShadow: 'none',
                        }}
                      >
                        Редактировать профиль
                      </Button>
                      <Button
                        variant="outlined"
                        onClick={handleLogout}
                        sx={{
                          textTransform: 'none',
                          borderColor: '#b71c1c',
                          color: '#b71c1c',
                          height: 40,
                          px: 3,
                          borderWidth: '1px',
                          '&:hover': { borderColor: '#8e0000', color: '#8e0000', borderWidth: '1px' },
                        }}
                      >
                        Выйти
                      </Button>
                    </Stack>
                  </>
                )}
              </Box>
            </Stack>
          </CardContent>
        </Card>
      </Container>
    </Box>
  )
}