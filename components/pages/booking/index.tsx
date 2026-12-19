import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import {
  Box,
  Typography,
  Card,
  CardContent,
  TextField,
  Button,
  Stack,
  Alert,
} from '@mui/material'
import { useSelector } from 'react-redux'
import type { RootState } from '../../../src/store'

const EVENT_TITLES: Record<string, string> = {
  'book-clubs': 'Книжные клубы',
  'creative-meetings': 'Творческие встречи',
  'lectures': 'Лекции и мастер-классы',
  'exhibitions': 'Выставки',
}

export default function Booking() {
  const { eventSlug } = useParams()
  const navigate = useNavigate()
  const user = useSelector((state: RootState) => state.user.user)

  const eventTitle = eventSlug ? EVENT_TITLES[eventSlug] ?? 'Мероприятие' : 'Мероприятие'

  const [name, setName] = useState(user?.name ?? '')
  const [email, setEmail] = useState(user?.email ?? '')
  const [date, setDate] = useState('')
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name || !email || !date) {
      setError('Заполните все поля')
      return
    }
    setError('')
    setSent(true)
  }

  return (
    <Box sx={{ p: 4, maxWidth: 600, mx: 'auto' }}>
      <Typography
        variant="h5"
        sx={{ fontWeight: 700, color: '#1b4332', mb: 3, textAlign: 'center' }}
      >
        Бронирование: {eventTitle}
      </Typography>

      <Card sx={{ borderRadius: 3, boxShadow: 2 }}>
        <CardContent sx={{ p: 4 }}>
          {sent ? (
            <Alert severity="success" sx={{ mb: 2 }}>
              Вы успешно записаны на «{eventTitle}». Ждём вас!
            </Alert>
          ) : (
            <Box component="form" onSubmit={handleSubmit}>
              <Stack spacing={2}>
                <TextField
                  label="Ваше имя"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  fullWidth
                  size="small"
                />
                <TextField
                  label="Email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  fullWidth
                  size="small"
                />
                <TextField
                  label="Дата посещения"
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  fullWidth
                  size="small"
                  slotProps={{ inputLabel: { shrink: true } }}
                />
                {error && (
                  <Typography color="error" variant="body2">
                    {error}
                  </Typography>
                )}
                <Stack direction="row" spacing={1} sx={{ justifyContent: 'flex-end' }}>
                  <Button onClick={() => navigate(-1)} sx={{ textTransform: 'none' }}>
                    Назад
                  </Button>
                  <Button
                    type="submit"
                    variant="contained"
                    sx={{
                      backgroundColor: '#2e7d32',
                      '&:hover': { backgroundColor: '#1b5e20' },
                      textTransform: 'none',
                    }}
                  >
                    Забронировать
                  </Button>
                </Stack>
              </Stack>
            </Box>
          )}
        </CardContent>
      </Card>
    </Box>
  )
}