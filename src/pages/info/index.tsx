import { useParams, useNavigate } from 'react-router-dom'
import {
  Box,
  Typography,
  Card,
  CardContent,
  Button,
  Link,
} from '@mui/material'
import MenuBookIcon from '@mui/icons-material/MenuBook'
import LanguageIcon from '@mui/icons-material/Language'
import ArticleIcon from '@mui/icons-material/Article'
import SchoolIcon from '@mui/icons-material/School'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'

interface InfoPage {
  title: string
  content?: string
  resources?: {
    title: string
    description: string
    url: string
    external?: boolean
    icon: React.ReactNode
  }[]
}

const PAGES: Record<string, InfoPage> = {
  about: {
    title: 'О нас',
    content:
      'Зелёная библиотека — современное культурное пространство, где каждый найдёт книгу по душе, место для работы и общения. Мы проводим лекции, мастер-классы, книжные клубы и выставки.',
  },
  rules: {
    title: 'Правила пользования',
    content:
      'Запись в библиотеку осуществляется по паспорту. Книги выдаются на срок до 30 дней. Бережно относитесь к изданиям: не делайте пометок, не вырывайте страницы, возвращайте книги вовремя.',
  },
  privacy: {
    title: 'Политика конфиденциальности',
    content:
      'Мы уважаем вашу приватность. Персональные данные используются только для оформления читательского билета и информирования о мероприятиях. Мы не передаём данные третьим лицам.',
  },
  resources: {
    title: 'Ресурсы',
    resources: [
      {
        title: 'Электронные библиотеки',
        description: 'Доступ к цифровым фондам и редким оцифрованным изданиям онлайн.',
        url: 'https://www.runivers.ru',
        external: true,
        icon: <MenuBookIcon sx={{ fontSize: 36, color: '#2e7d32' }} />,
      },
      {
        title: 'Онлайн-библиотеки',
        description: 'Доступ к электронным книгам и периодике через партнёрские платформы.',
        url: 'https://www.litres.ru',
        external: true,
        icon: <LanguageIcon sx={{ fontSize: 36, color: '#2e7d32' }} />,
      },
      {
        title: 'Базы данных периодики',
        description: 'Научные статьи, журналы и газеты в электронном виде.',
        url: 'https://cyberleninka.ru',
        external: true,
        icon: <ArticleIcon sx={{ fontSize: 36, color: '#2e7d32' }} />,
      },
      {
        title: 'Полезные ссылки для учёбы',
        description: 'Образовательные платформы, курсы и открытые лекции.',
        url: 'https://openedu.ru',
        external: true,
        icon: <SchoolIcon sx={{ fontSize: 36, color: '#2e7d32' }} />,
      },
    ],
  },
}

export default function Info() {
  const { page } = useParams()
  const navigate = useNavigate()

  const data = page ? PAGES[page] : undefined

  if (!data) {
    return (
      <Box sx={{ p: 4, textAlign: 'center' }}>
        <Typography variant="h6">Страница не найдена</Typography>
        <Button
          variant="outlined"
          startIcon={<ArrowBackIcon />}
          onClick={() => navigate('/')}
          sx={{
            mt: 2,
            textTransform: 'none',
            borderColor: '#2e7d32',
            color: '#2e7d32',
            '&:hover': { borderColor: '#1b5e20', backgroundColor: 'rgba(46,125,50,0.05)' },
          }}
        >
          На главную
        </Button>
      </Box>
    )
  }

  const handleResourceClick = (url: string, external?: boolean) => {
    if (external) {
      window.open(url, '_blank', 'noopener,noreferrer')
    } else {
      navigate(url)
    }
  }

  return (
    <Box sx={{ p: { xs: 2, md: 4 }, maxWidth: 1100, mx: 'auto' }}>
      <Typography
        variant="h4"
        sx={{
          fontWeight: 800,
          color: '#1b4332',
          mb: 4,
          textAlign: 'center',
        }}
      >
        {data.title}
      </Typography>

      {data.content && (
        <Card
          elevation={0}
          sx={{
            borderRadius: 3,
            border: '1px solid #e1ebe2',
            boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
            maxWidth: 800,
            mx: 'auto',
          }}
        >
          <CardContent sx={{ p: { xs: 3, md: 4 } }}>
            <Typography variant="body1" sx={{ color: '#333', lineHeight: 1.7 }}>
              {data.content}
            </Typography>
            <Box sx={{ mt: 3, display: 'flex', justifyContent: 'flex-end' }}>
              <Button
                variant="outlined"
                startIcon={<ArrowBackIcon />}
                onClick={() => navigate(-1)}
                sx={{
                  textTransform: 'none',
                  borderColor: '#2e7d32',
                  color: '#2e7d32',
                  borderRadius: '8px',
                  fontWeight: 500,
                  '&:hover': { borderColor: '#1b5e20', backgroundColor: 'rgba(46,125,50,0.05)' },
                }}
              >
                Назад
              </Button>
            </Box>
          </CardContent>
        </Card>
      )}

      {data.resources && (
        <>
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, minmax(0, 1fr))' },
              gap: 3,
              justifyContent: 'center',
            }}
          >
            {data.resources.map((res) => (
              <Card
                key={res.title}
                elevation={0}
                sx={{
                  height: '100%',
                  borderRadius: 3,
                  border: '1px solid #e1ebe2',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
                  transition: 'transform 0.2s, box-shadow 0.2s',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                    boxShadow: '0 8px 24px rgba(0,0,0,0.1)',
                  },
                }}
              >
                <CardContent
                  sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 1.5,
                    p: 3,
                    textAlign: 'center',
                    alignItems: 'center',
                  }}
                >
                  <Box>{res.icon}</Box>
                  <Typography variant="subtitle1" sx={{ fontWeight: 700, color: '#1a1a1a' }}>
                    {res.title}
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#6b6375', lineHeight: 1.5, flexGrow: 1 }}>
                    {res.description}
                  </Typography>

                  <Link
                    component="button"
                    onClick={() => handleResourceClick(res.url, res.external)}
                    underline="hover"
                    sx={{
                      color: '#2e7d32',
                      fontWeight: 600,
                      fontSize: '14px',
                      mt: 1,
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer',
                      p: 0,
                    }}
                  >
                    Перейти →
                  </Link>
                </CardContent>
              </Card>
            ))}
          </Box>

          <Box sx={{ mt: 4, display: 'flex', justifyContent: 'center' }}>
            <Button
              variant="outlined"
              startIcon={<ArrowBackIcon />}
              onClick={() => navigate(-1)}
              sx={{
                textTransform: 'none',
                borderColor: '#2e7d32',
                color: '#2e7d32',
                borderRadius: '8px',
                fontWeight: 500,
                '&:hover': { borderColor: '#1b5e20', backgroundColor: 'rgba(46,125,50,0.05)' },
              }}
            >
              Назад
            </Button>
          </Box>
        </>
      )}
    </Box>
  )
}