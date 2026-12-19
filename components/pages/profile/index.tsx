import { useRef, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {
  Box,
  Typography,
  Card,
  CardContent,
  Avatar,
  Button,
  Stack,
  Divider,
  TextField,
  IconButton,
} from '@mui/material'
import PhotoCameraIcon from '@mui/icons-material/PhotoCamera'
import EditIcon from '@mui/icons-material/Edit'
import SaveIcon from '@mui/icons-material/Save'
import { updateProfile, updateAvatar } from '../../../src/store/userSlice'
import type { RootState } from '../../../src/store'

export default function Profile() {
  const user = useSelector((state: RootState) => state.user.user)
  const dispatch = useDispatch()
  const fileInputRef = useRef<HTMLInputElement>(null)

  const [editMode, setEditMode] = useState(false)
  const [phone, setPhone] = useState(user?.phone ?? '')
  const [birthDate, setBirthDate] = useState(user?.birthDate ?? '')
  const [name, setName] = useState(user?.name ?? '')

  if (!user) {
    return (
      <Box sx={{ p: 4, textAlign: 'center' }}>
        <Typography variant="h6">Вы не авторизованы</Typography>
        <Typography sx={{ color: '#555' }}>
          Войдите через кнопку «Личный кабинет» в шапке.
        </Typography>
      </Box>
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

  const handleSave = () => {
    dispatch(updateProfile({ name, phone, birthDate }))
    setEditMode(false)
  }

  return (
    <Box sx={{ p: 4, maxWidth: 700, mx: 'auto' }}>
      <Typography variant="h5" sx={{ fontWeight: 700, color: '#1b4332', mb: 3, textAlign: 'center' }}>
        Личный профиль
      </Typography>

      <Card sx={{ borderRadius: 3, boxShadow: 2 }}>
        <CardContent sx={{ p: 4 }}>
          <Stack direction="column" spacing={2} sx={{ alignItems: 'center' }}>
            <Box sx={{ position: 'relative' }}>
              <Avatar
                src={user.avatar}
                sx={{ width: 110, height: 110, bgcolor: '#2e7d32', fontSize: 44 }}
              >
                {user.name.charAt(0).toUpperCase()}
              </Avatar>
              <IconButton
                onClick={() => fileInputRef.current?.click()}
                sx={{
                  position: 'absolute',
                  bottom: 0,
                  right: 0,
                  backgroundColor: '#ffffff',
                  border: '1px solid #ddd',
                  '&:hover': { backgroundColor: '#f5f5f5' },
                }}
                size="small"
              >
                <PhotoCameraIcon fontSize="small" sx={{ color: '#2e7d32' }} />
              </IconButton>
              <input
                type="file"
                accept="image/*"
                ref={fileInputRef}
                onChange={handleAvatarChange}
                style={{ display: 'none' }}
              />
            </Box>

            <Typography variant="h6" sx={{ fontWeight: 700 }}>
              {user.name}
            </Typography>
            <Typography variant="body2" sx={{ color: '#555' }}>
              {user.email}
            </Typography>

            <Divider sx={{ width: '100%', my: 2 }} />

            {editMode ? (
              <Stack spacing={2} sx={{ width: '100%' }}>
                <TextField
                  label="Имя"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  size="small"
                  fullWidth
                />
                <TextField
                  label="Телефон"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  size="small"
                  fullWidth
                />
                <TextField
                  label="Дата рождения"
                  type="date"
                  value={birthDate}
                  onChange={(e) => setBirthDate(e.target.value)}
                  size="small"
                  fullWidth
                  slotProps={{ inputLabel: { shrink: true } }}
                />
                <Stack direction="row" spacing={1} sx={{ justifyContent: 'flex-end' }}>
                  <Button onClick={() => setEditMode(false)} sx={{ textTransform: 'none' }}>
                    Отмена
                  </Button>
                  <Button
                    variant="contained"
                    startIcon={<SaveIcon />}
                    onClick={handleSave}
                    sx={{
                      backgroundColor: '#2e7d32',
                      '&:hover': { backgroundColor: '#1b5e20' },
                      textTransform: 'none',
                    }}
                  >
                    Сохранить
                  </Button>
                </Stack>
              </Stack>
            ) : (
              <Stack spacing={1.5} sx={{ width: '100%' }}>
                <InfoRow label="Имя" value={user.name} />
                <InfoRow label="Email" value={user.email} />
                <InfoRow label="Телефон" value={user.phone || '—'} />
                <InfoRow label="Дата рождения" value={user.birthDate || '—'} />
                <InfoRow label="Читательский билет" value={user.cardNumber || '—'} />

                <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 2 }}>
                  <Button
                    variant="outlined"
                    startIcon={<EditIcon />}
                    onClick={() => setEditMode(true)}
                    sx={{
                      textTransform: 'none',
                      borderColor: '#2e7d32',
                      color: '#2e7d32',
                      '&:hover': { borderColor: '#1b5e20', backgroundColor: 'rgba(46,125,50,0.05)' },
                    }}
                  >
                    Редактировать
                  </Button>
                </Box>
              </Stack>
            )}
          </Stack>
        </CardContent>
      </Card>
    </Box>
  )
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <Box sx={{ display: 'flex', justifyContent: 'space-between', width: '100%', px: 1 }}>
      <Typography variant="body2" sx={{ color: '#6b6375' }}>
        {label}:
      </Typography>
      <Typography variant="body2" sx={{ fontWeight: 600, color: '#1a1a1a' }}>
        {value}
      </Typography>
    </Box>
  )
}