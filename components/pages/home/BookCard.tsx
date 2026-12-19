import { Card, CardContent, CardMedia, Chip, Stack, Typography, Box } from '@mui/material'
import type { Book } from '../../../src/store/api'

export default function BookCard({ book }: { book: Book }) {
  return (
    <Card
      sx={{
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        borderRadius: 3,
        boxShadow: 2,
        transition: 'transform 0.2s, box-shadow 0.2s',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: 6,
        },
      }}
    >
      <CardMedia
        component="img"
        image={book.cover}
        alt={book.title}
        sx={{ height: 260, objectFit: 'cover', bgcolor: '#e8f5e9' }}
      />
      <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', gap: 1 }}>
        <Typography variant="subtitle1" sx={{ fontWeight: 700 }} noWrap title={book.title}>
          {book.title}
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }} noWrap>
          {book.author}
        </Typography>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mt: 'auto' }}>
          <Chip label={book.genre} size="small" sx={{ bgcolor: '#e8f5e9', color: '#2e7d32' }} />
          <Typography variant="caption" sx={{ color: 'text.secondary' }}>
            {book.year || '—'}
          </Typography>
        </Box>
        <Stack direction="row" sx={{ justifyContent: 'flex-end' }}>
          <Chip
            label={book.available ? 'В наличии' : 'Выдана'}
            size="small"
            color={book.available ? 'success' : 'default'}
            variant={book.available ? 'filled' : 'outlined'}
          />
        </Stack>
      </CardContent>
    </Card>
  )
}