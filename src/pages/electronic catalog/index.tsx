import { useEffect, useMemo, useState } from 'react'
import {
  Alert, Box, Button, Card, CardActionArea, CardContent, CardMedia,
  Chip, CircularProgress, Container, Dialog, DialogContent, DialogTitle,
  InputAdornment, Pagination, Stack, TextField, Typography,
} from '@mui/material'
import SearchIcon from '@mui/icons-material/Search'
import MenuBookOutlinedIcon from '@mui/icons-material/MenuBookOutlined'
import AutoStoriesOutlinedIcon from '@mui/icons-material/AutoStoriesOutlined'
import { useAppDispatch, useAppSelector } from '../../store'
import {
  catalogCategories, fetchCatalogBooks, setCatalogCategory,
  setCatalogPage, setCatalogSearch, type CatalogBook,
} from '../../features/catalog/catalogSlice'

const GREEN = '#2e7d32'
const DARK_GREEN = '#1b4332'
const PALE_GREEN = '#e8f5e9'
const PAGE_SIZE = 20

function coverUrl(book: CatalogBook) {
  return book.cover_i
    ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
    : ''
}

function BookCover({ book }: { book: CatalogBook }) {
  const [failed, setFailed] = useState(false)
  const src = coverUrl(book)
  if (!src || failed) {
    return (
      <Box sx={{ height: 228, bgcolor: '#edf4ee', display: 'grid', placeItems: 'center', color: GREEN }}>
        <MenuBookOutlinedIcon sx={{ fontSize: 64 }} />
      </Box>
    )
  }
  return (
    <CardMedia
      component="img"
      image={src}
      alt={`Обложка книги «${book.title}»`}
      onError={() => setFailed(true)}
      sx={{ height: 228, objectFit: 'contain', bgcolor: '#f3f7f3', p: 1, boxSizing: 'border-box' }}
    />
  )
}

export default function Catalog() {
  const dispatch = useAppDispatch()
  const { books, total, page, search, category, status, error } = useAppSelector((state) => state.catalog)
  const [selectedBook, setSelectedBook] = useState<CatalogBook | null>(null)

  useEffect(() => {
    const timer = window.setTimeout(() => {
      dispatch(fetchCatalogBooks({ search, category, page }))
    }, search ? 350 : 0)
    return () => window.clearTimeout(timer)
  }, [dispatch, search, category, page])

  const pageCount = Math.max(1, Math.ceil(total / PAGE_SIZE))
  const selectedCategoryLabel = useMemo(
    () => catalogCategories.find((item) => item.id === category)?.label ?? 'Все книги',
    [category],
  )

  return (
    <Box sx={{ bgcolor: '#f5f8f5', py: { xs: 4, md: 6 }, minHeight: '70vh' }}>
      <Container maxWidth="xl">
        <Box sx={{ mb: 4 }}>
          <Stack direction="row" spacing={1} sx={{ alignItems: 'center', color: GREEN, mb: 1 }}>
            <AutoStoriesOutlinedIcon />
            <Typography variant="overline" sx={{ fontWeight: 700, letterSpacing: 1.4 }}>
              БИБЛИОТЕКА • ОНЛАЙН-КАТАЛОГ
            </Typography>
          </Stack>
          <Typography variant="h3" component="h1" sx={{
            color: DARK_GREEN, fontWeight: 800, fontSize: { xs: 30, md: 40 },
            lineHeight: 1.15, mb: 1, textAlign: 'left',
          }}>
            Электронный каталог
          </Typography>
          <Typography sx={{
            color: '#66736a',
            maxWidth: 680,
            fontSize: '16px',
            lineHeight: 1.5,
            textAlign: 'left',
          }}>
            Ищите книги, открывайте новые темы и знакомьтесь с коллекцией Open Library.
          </Typography>
        </Box>

        <Card elevation={0} sx={{ p: { xs: 2, md: 3 }, mb: 3, border: '1px solid #e1ebe2', borderRadius: 3 }}>
          <TextField
            fullWidth
            value={search}
            onChange={(event) => dispatch(setCatalogSearch(event.target.value))}
            placeholder="Название книги или автор..."
            aria-label="Поиск по названию книги или автору"
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon sx={{ color: GREEN }} />
                  </InputAdornment>
                ),
              },
            }}
            sx={{
              mb: 2.5,
              '& .MuiOutlinedInput-root': { borderRadius: 2, bgcolor: '#fbfdfb' },
              '& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline': { borderColor: GREEN },
            }}
          />
          <Typography sx={{ fontWeight: 700, color: DARK_GREEN, mb: 1.5 }}>Подборки по категориям</Typography>
          <Stack direction="row" useFlexGap sx={{ flexWrap: 'wrap', gap: 1 }}>
            {catalogCategories.map((item) => (
              <Chip
                key={item.id}
                label={item.label}
                clickable
                onClick={() => dispatch(setCatalogCategory(item.id))}
                color={category === item.id ? 'success' : 'default'}
                variant={category === item.id ? 'filled' : 'outlined'}
                sx={{
                  borderRadius: 2, fontWeight: 600, py: 2.1,
                  ...(category === item.id
                    ? { bgcolor: GREEN, color: '#fff', '&:hover': { bgcolor: '#1b5e20' } }
                    : { borderColor: '#cbd9cd', color: '#536357', bgcolor: '#fff' }),
                }}
              />
            ))}
          </Stack>
        </Card>

        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          sx={{
            justifyContent: 'space-between',
            alignItems: { xs: 'flex-start', sm: 'center' },
            mb: 2,
          }}
        >
          <Box>
            <Typography variant="h5" sx={{ color: DARK_GREEN, fontWeight: 750 }}>
              {selectedCategoryLabel}
            </Typography>
            <Typography variant="body2" sx={{ color: '#718075' }}>
              {total.toLocaleString('ru-RU')} книг найдено
            </Typography>
          </Box>
          <Chip label="Данные Open Library" size="small" sx={{ mt: { xs: 1, sm: 0 }, bgcolor: PALE_GREEN, color: GREEN, fontWeight: 600 }} />
        </Stack>

        {status === 'loading' && (
          <Box sx={{ display: 'grid', placeItems: 'center', py: 8 }}>
            <CircularProgress sx={{ color: GREEN }} />
            <Typography sx={{ color: '#718075', mt: 2 }}>Загружаем книги...</Typography>
          </Box>
        )}

        {status === 'failed' && (
          <Alert severity="error" sx={{ borderRadius: 2, mb: 3 }}>
            {error || 'Не удалось загрузить книги. Попробуйте ещё раз.'}
            <Button size="small" onClick={() => dispatch(fetchCatalogBooks({ search, category, page }))} sx={{ ml: 1, color: GREEN }}>
              Повторить
            </Button>
          </Alert>
        )}

        {status === 'succeeded' && books.length === 0 && (
          <Card elevation={0} sx={{ p: 5, textAlign: 'center', borderRadius: 3, border: '1px solid #e1ebe2' }}>
            <MenuBookOutlinedIcon sx={{ fontSize: 48, color: '#91a895', mb: 1 }} />
            <Typography variant="h6" sx={{ color: DARK_GREEN, fontWeight: 700 }}>Книги не найдены</Typography>
            <Typography color="text.secondary">Измените поисковый запрос или выберите другую категорию.</Typography>
          </Card>
        )}

        {status === 'succeeded' && books.length > 0 && (
          <Box sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: '1fr',
              sm: 'repeat(2,minmax(0,1fr))',
              md: 'repeat(3,minmax(0,1fr))',
              lg: 'repeat(4,minmax(0,1fr))',
            },
            gap: { xs: 2, md: 2.5 },
          }}>
            {books.map((book) => (
              <Card key={book.key} elevation={0} sx={{
                height: '100%', display: 'flex', flexDirection: 'column', overflow: 'hidden',
                border: '1px solid #e3ebe4', borderRadius: 3, bgcolor: '#fff',
                transition: 'transform .2s, box-shadow .2s, border-color .2s',
                '&:hover': { transform: 'translateY(-4px)', boxShadow: '0 10px 24px rgba(27,67,50,.12)', borderColor: '#b7d2bb' },
              }}>
                <CardActionArea onClick={() => setSelectedBook(book)} sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', alignItems: 'stretch' }}>
                  <BookCover book={book} />
                  <CardContent sx={{ p: 2, display: 'flex', flexDirection: 'column', gap: .75, flexGrow: 1, width: '100%', boxSizing: 'border-box' }}>
                    <Typography sx={{ fontWeight: 750, color: '#24352a', lineHeight: 1.3, minHeight: 42, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                      {book.title || 'Без названия'}
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#718075', minHeight: 20, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {book.author_name?.join(', ') || 'Автор не указан'}
                    </Typography>
                    <Box sx={{ mt: 'auto', pt: 1 }}>
                      <Chip size="small" label={book.first_publish_year ?? 'Год неизвестен'} sx={{ bgcolor: PALE_GREEN, color: GREEN, fontWeight: 600, borderRadius: 1.5 }} />
                    </Box>
                  </CardContent>
                </CardActionArea>
              </Card>
            ))}
          </Box>
        )}

        {status === 'succeeded' && total > PAGE_SIZE && (
          <Stack sx={{ alignItems: 'center', mt: 4 }}>
            <Pagination
              count={pageCount}
              page={page}
              onChange={(_, value) => { dispatch(setCatalogPage(value)); window.scrollTo({ top: 0, behavior: 'smooth' }) }}
              color="primary"
              shape="rounded"
              siblingCount={1}
              boundaryCount={1}
              sx={{
                '& .MuiPaginationItem-root.Mui-selected': {
                  bgcolor: GREEN,
                  color: '#fff',
                  '&:hover': { bgcolor: '#1b5e20' },
                },
              }}
            />
          </Stack>
        )}
      </Container>

      <Dialog open={Boolean(selectedBook)} onClose={() => setSelectedBook(null)} maxWidth="sm" fullWidth>
        {selectedBook && (
          <>
            <DialogTitle sx={{ color: DARK_GREEN, fontWeight: 800, pr: 6 }}>{selectedBook.title}</DialogTitle>
            <DialogContent>
              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={3}>
                <Box sx={{ width: { xs: '100%', sm: 150 }, flexShrink: 0 }}>
                  <BookCover book={selectedBook} />
                </Box>
                <Box>
                  <Typography sx={{ color: '#647268', mb: 1 }}>
                    <strong>Автор:</strong> {selectedBook.author_name?.join(', ') || 'Не указан'}
                  </Typography>
                  <Typography sx={{ color: '#647268', mb: 1 }}>
                    <strong>Год публикации:</strong> {selectedBook.first_publish_year ?? 'Не указан'}
                  </Typography>
                  <Typography sx={{ color: '#647268', mb: 2 }}>
                    <strong>Изданий:</strong> {selectedBook.edition_count ?? 'Нет данных'}
                  </Typography>
                  <Button
                    component="a"
                    href={`https://openlibrary.org${selectedBook.key}`}
                    target="_blank"
                    rel="noreferrer"
                    variant="contained"
                    sx={{ bgcolor: GREEN, '&:hover': { bgcolor: '#1b5e20' }, textTransform: 'none' }}
                  >
                    Открыть в Open Library
                  </Button>
                </Box>
              </Stack>
            </DialogContent>
          </>
        )}
      </Dialog>
    </Box>
  )
}