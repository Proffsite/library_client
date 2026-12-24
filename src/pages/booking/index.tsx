import { useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Container,
  MenuItem,
  Stack,
  TextField,
  Typography,
} from '@mui/material'

const GREEN = '#2e7d32'
const DARK_GREEN = '#1b4332'

const eventsData: Record<string, { title: string; description: string }> = {
  'book-clubs': {
    title: 'Книжные клубы',
    description: 'Обсуждение прочитанного в кругу единомышленников.',
  },
  'creative-meetings': {
    title: 'Творческие встречи',
    description: 'Знакомство с авторами и презентации новинок.',
  },
  lectures: {
    title: 'Лекции и мастер-классы',
    description: 'Образовательные мероприятия для детей и взрослых.',
  },
  exhibitions: {
    title: 'Выставки',
    description: 'Тематические экспозиции книг и иллюстраций.',
  },
}

export default function Booking() {
  const { slug = '' } = useParams()
  const navigate = useNavigate()
  const event = eventsData[slug]

  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [date, setDate] = useState('')
  const [guests, setGuests] = useState('1')
  const [sent, setSent] = useState(false)

  const title = useMemo(() => event?.title ?? 'Бронирование мероприятия', [event])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSent(true)
  }

  if (!event) {
    return (
      <Container maxWidth="md" sx={{ py: 6 }}>
        <Alert severity="warning" sx={{ mb: 2 }}>
          Мероприятие не найдено.
        </Alert>
        <Button
          variant="contained"
          onClick={() => navigate('/')}
          sx={{ bgcolor: GREEN, '&:hover': { bgcolor: '#1b5e20' }, textTransform: 'none' }}
        >
          Вернуться на главную
        </Button>
      </Container>
    )
  }

  return (
    <Box sx={{ bgcolor: '#f5f8f5', py: { xs: 4, md: 6 }, minHeight: '70vh' }}>
      <Container maxWidth="md">
        <Typography variant="h4" sx={{ color: DARK_GREEN, fontWeight: 800, mb: 1, textAlign: 'left' }}>
          {title}
        </Typography>
        <Typography sx={{ color: '#66736a', mb: 3, textAlign: 'left' }}>
          {event.description}
        </Typography>

        <Card elevation={0} sx={{ p: { xs: 2, md: 3 }, border: '1px solid #e1ebe2', borderRadius: 3 }}>
          <CardContent sx={{ p: 0 }}>
            {sent ? (
              <Stack spacing={2}>
                <Alert severity="success">Заявка отправлена! Мы свяжемся с вами для подтверждения.</Alert>
                <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                  <Button
                    variant="contained"
                    onClick={() => navigate('/')}
                    sx={{ bgcolor: GREEN, '&:hover': { bgcolor: '#1b5e20' }, textTransform: 'none' }}
                  >
                    На главную
                  </Button>
                  <Button
                    variant="outlined"
                    onClick={() => setSent(false)}
                    sx={{ textTransform: 'none', borderColor: GREEN, color: GREEN }}
                  >
                    Отправить ещё одну
                  </Button>
                </Stack>
              </Stack>
            ) : (
              <Box component="form" onSubmit={handleSubmit}>
                <Stack spacing={2}>
                  <TextField
                    label="ФИО"
                    required
                    fullWidth
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                  <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                    <TextField
                      label="Телефон"
                      required
                      fullWidth
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                    <TextField
                      label="Email"
                      type="email"
                      fullWidth
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </Stack>
                  <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                    <TextField
                      label="Дата"
                      type="date"
                      fullWidth
                      slotProps={{ inputLabel: { shrink: true } }}
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                    />
                    <TextField
                      select
                      label="Количество человек"
                      fullWidth
                      value={guests}
                      onChange={(e) => setGuests(e.target.value)}
                    >
                      {['1', '2', '3', '4', '5'].map((v) => (
                        <MenuItem key={v} value={v}>{v}</MenuItem>
                      ))}
                    </TextField>
                  </Stack>
                  <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                    <Button
                      type="submit"
                      variant="contained"
                      sx={{ bgcolor: GREEN, '&:hover': { bgcolor: '#1b5e20' }, textTransform: 'none' }}
                    >
                      Забронировать
                    </Button>
                    <Button
                      variant="outlined"
                      onClick={() => navigate(-1)}
                      sx={{ textTransform: 'none', borderColor: GREEN, color: GREEN }}
                    >
                      Назад
                    </Button>
                  </Stack>
                </Stack>
              </Box>
            )}
          </CardContent>
        </Card>
      </Container>
    </Box>
  )
}