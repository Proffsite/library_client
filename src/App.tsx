import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home/index'
import Catalog from './pages/electronic catalog/index'
import Booking from './pages/booking/index'
import Feedback from './pages/feedback/index'
import Info from './pages/info/index'
import Auth from './pages/auth/index'
import Profile from './pages/profile/index'
import { MainLayout } from './layout/MainLayout'

function App() {
  return (
    <BrowserRouter
      future={{
        v7_startTransition: true,
        v7_relativeSplatPath: true,
      }}
    >
      <div className="app-wrapper">
        <div className="app-container">
          <Routes>
            <Route element={<MainLayout />}>
              <Route path="/" element={<Home />} />
              <Route path="/catalog" element={<Catalog />} />
              <Route path="/booking/:slug" element={<Booking />} />
              <Route path="/feedback" element={<Feedback />} />
              <Route path="/info/:page" element={<Info />} />
              <Route path="/auth" element={<Auth />} />
              <Route path="/profile" element={<Profile />} />
            </Route>
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  )
}

export default App