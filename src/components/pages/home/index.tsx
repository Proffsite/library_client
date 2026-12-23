// import { useEffect } from 'react'
// import { useDispatch, useSelector } from 'react-redux'
// import { ImageCarousel } from '../../components/image_carusel'
// import {
//   Box,
//   Typography,
//   CircularProgress,
//   TextField,
//   FormControl,
//   InputLabel,
//   Select,
//   MenuItem,
//   FormControlLabel,
//   Checkbox,
//   Stack,
//   Card,
//   CardContent,
//   Grid,
//   Button,
// } from '@mui/material'
// import {
//   loadBooks,
//   setSearch,
//   setGenre,
//   setOnlyAvailable,
//   selectFilteredBooks,
//   selectGenres,
//   selectNewBooks,
// } from '../../../src/store/booksSlice'
// import type { RootState, AppDispatch } from '../../../src/store'
// import BookCard from './BookCard'

// import LocalLibraryIcon from '@mui/icons-material/LocalLibrary'
// import MenuBookIcon from '@mui/icons-material/MenuBook'
// import PrintIcon from '@mui/icons-material/Print'
// import ComputerIcon from '@mui/icons-material/Computer'
// import SupportAgentIcon from '@mui/icons-material/SupportAgent'
// import EventIcon from '@mui/icons-material/Event'
// import GroupsIcon from '@mui/icons-material/Groups'
// import MicIcon from '@mui/icons-material/Mic'
// import PaletteIcon from '@mui/icons-material/Palette'
// import LocationOnIcon from '@mui/icons-material/LocationOn'
// import PhoneIcon from '@mui/icons-material/Phone'
// import EmailIcon from '@mui/icons-material/Email'
// import { useNavigate } from 'react-router-dom'

// const slides = [
//   {
//     id: 1,
//     imageUrl: 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=1200&q=80',
//     title: 'Добро пожаловать в библиотеку!',
//     description: 'Твой путь в мир книг и знаний.',
//   },
//   {
//     id: 2,
//     imageUrl: 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=1200&q=80',
//     title: 'Новые поступления',
//     description: 'Свежие книги и бестселлеры ждут вас.',
//   },
//   {
//     id: 3,
//     imageUrl: 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=1200&q=80',
//     title: 'Присоединяйтесь к книжным клубам',
//     description: 'Встречи с авторами и обсуждения книг.',
//   },
// ]

// const services = [
//   {
//     title: 'Абонемент',
//     description: 'Выдача книг на дом на срок до 30 дней.',
//     icon: <LocalLibraryIcon sx={{ fontSize: 40, color: '#2e7d32' }} />,
//   },
//   {
//     title: 'Читальный зал',
//     description: 'Тихая зона для работы с редкими изданиями.',
//     icon: <MenuBookIcon sx={{ fontSize: 40, color: '#2e7d32' }} />,
//   },
//   {
//     title: 'Копирование документов',
//     description: 'Сканирование и печать материалов из фонда.',
//     icon: <PrintIcon sx={{ fontSize: 40, color: '#2e7d32' }} />,
//   },
//   {
//     title: 'Электронные ресурсы',
//     description: 'Доступ к базам данных и онлайн-библиотекам.',
//     icon: <ComputerIcon sx={{ fontSize: 40, color: '#2e7d32' }} />,
//   },
//   {
//     title: 'Консультации',
//     description: 'Помощь библиотекаря в подборе литературы.',
//     icon: <SupportAgentIcon sx={{ fontSize: 40, color: '#2e7d32' }} />,
//   },
// ]

// const events = [
//   {
//     slug: 'book-clubs',
//     title: 'Книжные клубы',
//     description: 'Обсуждение прочитанного в кругу единомышленников.',
//     icon: <GroupsIcon sx={{ fontSize: 40, color: '#2e7d32' }} />,
//   },
//   {
//     slug: 'creative-meetings',
//     title: 'Творческие встречи',
//     description: 'Знакомство с авторами и презентации новинок.',
//     icon: <MicIcon sx={{ fontSize: 40, color: '#2e7d32' }} />,
//   },
//   {
//     slug: 'lectures',
//     title: 'Лекции и мастер-классы',
//     description: 'Образовательные мероприятия для детей и взрослых.',
//     icon: <EventIcon sx={{ fontSize: 40, color: '#2e7d32' }} />,
//   },
//   {
//     slug: 'exhibitions',
//     title: 'Выставки',
//     description: 'Тематические экспозиции книг и иллюстраций.',
//     icon: <PaletteIcon sx={{ fontSize: 40, color: '#2e7d32' }} />,
//   },
// ]

// const contacts = [
//   {
//     title: 'Адрес',
//     value: 'ул. Просвещения, д. 12, г. Москва',
//     icon: <LocationOnIcon sx={{ fontSize: 28, color: '#2e7d32' }} />,
//   },
//   {
//     title: 'Телефон',
//     value: '+7 (495) 123-45-67',
//     icon: <PhoneIcon sx={{ fontSize: 28, color: '#2e7d32' }} />,
//   },
//   {
//     title: 'Email',
//     value: 'info@library-green.ru',
//     icon: <EmailIcon sx={{ fontSize: 28, color: '#2e7d32' }} />,
//   },
// ]

// export default function Home() {
//   const dispatch = useDispatch<AppDispatch>()
//   const navigate = useNavigate()
//   const { status, search, genre, onlyAvailable } = useSelector((state: RootState) => state.books)
//   const filteredBooks = useSelector(selectFilteredBooks)
//   const genres = useSelector(selectGenres)
//   const newBooks = useSelector(selectNewBooks)

//   useEffect(() => {
//     if (status === 'idle') {
//       dispatch(loadBooks())
//     }
//   }, [status, dispatch])

//   const gridStyle = {
//     display: 'grid',
//     gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(4, 1fr)' },
//     gap: 3,
//   }

//   const cardStyle = {
//     height: '100%',
//     borderRadius: 3,
//     border: '1px solid #e0e0e0',
//     boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
//     transition: 'transform 0.2s, box-shadow 0.2s',
//     '&:hover': {
//       transform: 'translateY(-4px)',
//       boxShadow: '0 8px 24px rgba(0,0,0,0.1)',
//     },
//     display: 'flex',
//     flexDirection: 'column',
//   }

//   const handleBookEvent = (slug: string) => {
//     navigate(`/booking/${slug}`)
//   }

//   return (
//     <div style={{ padding: '40px' }}>
//       <ImageCarousel slides={slides} />

//       <Box id="new" sx={{ maxWidth: 1200, mx: 'auto', mt: 8, pt: 4 }}>
//         <Typography variant="h5" sx={{ fontWeight: 700, color: '#1b4332', mb: 3, textAlign: 'left' }}>
//           Новинки книг
//         </Typography>

//         {status === 'loading' && (
//           <Box sx={{ display: 'flex', justifyContent: 'center', py: 6 }}>
//             <CircularProgress sx={{ color: '#2e7d32' }} />
//           </Box>
//         )}

//         {status === 'succeeded' && (
//           <Box sx={gridStyle}>
//             {newBooks.map((book) => (
//               <BookCard key={book.id} book={book} />
//             ))}
//           </Box>
//         )}
//       </Box>

//       <Box id="catalog" sx={{ maxWidth: 1200, mx: 'auto', mt: 10, pt: 4 }}>
//         <Typography variant="h5" sx={{ fontWeight: 700, color: '#1b4332', mb: 3, textAlign: 'left' }}>
//           Электронный каталог
//         </Typography>

//         <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ mb: 3, alignItems: 'center' }}>
//           <TextField
//             label="Поиск по названию или автору"
//             size="small"
//             value={search}
//             onChange={(e) => dispatch(setSearch(e.target.value))}
//             sx={{ flexGrow: 1, minWidth: 240 }}
//           />
//           <FormControl size="small" sx={{ minWidth: 180 }}>
//             <InputLabel>Жанр</InputLabel>
//             <Select value={genre} label="Жанр" onChange={(e) => dispatch(setGenre(e.target.value))}>
//               {genres.map((g) => (
//                 <MenuItem key={g} value={g}>
//                   {g === 'all' ? 'Все жанры' : g}
//                 </MenuItem>
//               ))}
//             </Select>
//           </FormControl>
//           <FormControlLabel
//             control={
//               <Checkbox
//                 checked={onlyAvailable}
//                 onChange={(e) => dispatch(setOnlyAvailable(e.target.checked))}
//               />
//             }
//             label="Только в наличии"
//           />
//         </Stack>

//         {status === 'loading' && (
//           <Box sx={{ display: 'flex', justifyContent: 'center', py: 6 }}>
//             <CircularProgress sx={{ color: '#2e7d32' }} />
//           </Box>
//         )}

//         {status === 'failed' && (
//           <Typography color="error" sx={{ textAlign: 'center' }}>
//             Не удалось загрузить книги.
//           </Typography>
//         )}

//         {status === 'succeeded' && (
//           <Box sx={gridStyle}>
//             {filteredBooks.map((book) => (
//               <BookCard key={book.id} book={book} />
//             ))}
//           </Box>
//         )}
//       </Box>

//       <Box id="services" sx={{ maxWidth: 1200, mx: 'auto', mt: 10, pt: 4 }}>
//         <Typography variant="h5" sx={{ fontWeight: 700, color: '#1b4332', mb: 3, textAlign: 'left' }}>
//           Услуги
//         </Typography>
//         <Grid container spacing={3}>
//           {services.map((item) => (
//             <Grid size={{ xs: 12, sm: 6, md: 4 }} key={item.title}>
//               <Card sx={cardStyle}>
//                 <CardContent sx={{ textAlign: 'center', p: 3, flexGrow: 1 }}>
//                   <Box sx={{ mb: 2 }}>{item.icon}</Box>
//                   <Typography variant="subtitle1" sx={{ fontWeight: 700, color: '#1a1a1a', mb: 1 }}>
//                     {item.title}
//                   </Typography>
//                   <Typography variant="body2" sx={{ color: '#6b6375', lineHeight: 1.4 }}>
//                     {item.description}
//                   </Typography>
//                 </CardContent>
//               </Card>
//             </Grid>
//           ))}
//         </Grid>
//       </Box>

//       <Box id="events" sx={{ maxWidth: 1200, mx: 'auto', mt: 10, pt: 4 }}>
//         <Typography variant="h5" sx={{ fontWeight: 700, color: '#1b4332', mb: 3, textAlign: 'left' }}>
//           Мероприятия
//         </Typography>
//         <Grid container spacing={3}>
//           {events.map((item) => (
//             <Grid size={{ xs: 12, sm: 6, md: 3 }} key={item.title}>
//               <Card sx={cardStyle}>
//                 <CardContent sx={{ textAlign: 'center', p: 3, flexGrow: 1 }}>
//                   <Box sx={{ mb: 2 }}>{item.icon}</Box>
//                   <Typography variant="subtitle1" sx={{ fontWeight: 700, color: '#1a1a1a', mb: 1 }}>
//                     {item.title}
//                   </Typography>
//                   <Typography variant="body2" sx={{ color: '#6b6375', lineHeight: 1.4, mb: 2 }}>
//                     {item.description}
//                   </Typography>
//                   <Button
//                     variant="contained"
//                     size="small"
//                     onClick={() => handleBookEvent(item.slug)}
//                     sx={{
//                       backgroundColor: '#2e7d32',
//                       '&:hover': { backgroundColor: '#1b5e20' },
//                       textTransform: 'none',
//                       borderRadius: '8px',
//                       fontWeight: 500,
//                       mt: 'auto',
//                     }}
//                   >
//                     Забронировать
//                   </Button>
//                 </CardContent>
//               </Card>
//             </Grid>
//           ))}
//         </Grid>
//       </Box>

//       <Box id="contacts" sx={{ maxWidth: 1200, mx: 'auto', mt: 10, pt: 4 }}>
//         <Typography variant="h5" sx={{ fontWeight: 700, color: '#1b4332', mb: 3, textAlign: 'left' }}>
//           Контакты
//         </Typography>
//         <Grid container spacing={3}>
//           {contacts.map((item) => (
//             <Grid size={{ xs: 12, sm: 6, md: 4 }} key={item.title}>
//               <Card sx={cardStyle}>
//                 <CardContent sx={{ display: 'flex', alignItems: 'center', gap: 2, p: 3 }}>
//                   {item.icon}
//                   <Box sx={{ textAlign: 'left' }}>
//                     <Typography variant="subtitle2" sx={{ fontWeight: 700, color: '#1a1a1a' }}>
//                       {item.title}
//                     </Typography>
//                     <Typography variant="body2" sx={{ color: '#6b6375' }}>
//                       {item.value}
//                     </Typography>
//                   </Box>
//                 </CardContent>
//               </Card>
//             </Grid>
//           ))}
//         </Grid>
//       </Box>
//     </div>
//   )
// }