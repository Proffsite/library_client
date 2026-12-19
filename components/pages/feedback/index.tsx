import { useState } from 'react'
import { Box, Typography, Card, CardContent, TextField, Button, Stack, Alert } from '@mui/material'
import SendIcon from '@mui/icons-material/Send'

export default function Feedback() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name || !email || !message) {
      setError('Заполните все поля')
      return
    }
    if (!email.includes('@')) {
      setError('Введите корректный email')
      return
    }
    setError('')
    setSent(true)
    setName('')
    setEmail('')
    setMessage('')
  }

  return (
    <Box sx={{ p: 4, maxWidth: 700, mx: 'auto' }}>
      <Typography
        variant="h5"
        sx={{ fontWeight: 700, color: '#1b4332', mb: 3, textAlign: 'center' }}
      >
        Обратная связь
      </Typography>

      <Card sx={{ borderRadius: 3, boxShadow: 2 }}>
        <CardContent sx={{ p: 4 }}>
          {sent && (
            <Alert severity="success" sx={{ mb: 2 }}>
              Спасибо! Ваше сообщение отправлено. Мы свяжемся с вами в ближайшее время.
            </Alert>
          )}

          {error && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {error}
            </Alert>
          )}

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
                label="Сообщение"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                fullWidth
                multiline
                rows={5}
                size="small"
              />
              <Button
                type="submit"
                variant="contained"
                startIcon={<SendIcon />}
                sx={{
                  backgroundColor: '#2e7d32',
                  '&:hover': { backgroundColor: '#1b5e20' },
                  textTransform: 'none',
                  borderRadius: '8px',
                  alignSelf: 'flex-start',
                }}
              >
                Отправить
              </Button>
            </Stack>
          </Box>
        </CardContent>
      </Card>
    </Box>
  )
}