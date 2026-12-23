import React from 'react';
import { Outlet } from 'react-router-dom';
import { Box, Container, Typography, Link, Stack } from '@mui/material';
import Footer from './Footer';
import Header from './Header';

interface MainLayoutProps {
  children?: React.ReactNode;
}

// const Header: React.FC = () => (
//   <Box
//     component="header"
//     sx={{
//       bgcolor: '#1b4332',
//       color: 'common.white',
//       py: 2,
//       boxShadow: '0 2px 10px rgba(0, 0, 0, 0.08)',
//     }}
//   >
//     <Container maxWidth="lg">
//       <Stack direction="row" justifyContent="space-between" alignItems="center">
//         <Typography variant="h6" fontWeight={700}>
//           Окружная библиотека
//         </Typography>
//         <Stack direction="row" spacing={3}>
//           <Link href="/" color="inherit" underline="hover">
//             Главная
//           </Link>
//           <Link href="/catalog" color="inherit" underline="hover">
//             Каталог
//           </Link>
//         </Stack>
//       </Stack>
//     </Container>
//   </Box>
// );

// const Footer: React.FC = () => (
//   <Box
//     component="footer"
//     sx={{
//       bgcolor: '#1b4332',
//       color: '#d8f3dc',
//       py: 3,
//       mt: 'auto',
//     }}
//   >
//     <Container maxWidth="lg">
//       <Typography variant="body2" align="center">
//         © {new Date().getFullYear()} Окружная библиотека. Все права защищены.
//       </Typography>
//     </Container>
//   </Box>
// );

export const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        bgcolor: '#f5f8f5',
      }}
    >
      <Header />
      <Box component="main" sx={{ flexGrow: 1 }}>
        {children ?? <Outlet />}
      </Box>
      <Footer />
    </Box>
  );
};