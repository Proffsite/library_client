import "./App.css";
import { useEffect } from "react";


import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home/index.tsx";
// import Catalog from "./pages/electronic catalog/index.tsx";
// import Services from "./pages/services/index.tsx";
// import Events from "./pages/events/index.tsx";
// import Contacts from "./pages/contacts/index.tsx";
// import Feedback from "./pages/feedback/index.tsx";
// import Booking from "./pages/booking/index.tsx";
// import Info from "./pages/info/index.tsx";
import { MainLayout } from "./layout/MainLayout.tsx";
import { useAppDispatch } from "./store/index.ts";
import { fetchOpenLibraryPage } from "./store/booksSlice.ts";

function App() {

  const dispatch = useAppDispatch();
  // const { items: books, status, error } = useAppSelector((state) => state.books);

  useEffect(() => {
    // if (status === 'idle') {
      dispatch(fetchOpenLibraryPage({query: 'fantasy', page: 2, limit: 20}));
    
  }, [dispatch]);


  return (
    <BrowserRouter>
      <div className="app-wrapper">
        <div className="app-container">

          <main style={{ flexGrow: 1 }}>
            <Routes>
              <Route element={<MainLayout />}>
                <Route path="/" element={<Home />} />
                {/* <Route path="/profile" element={<Profile />} /> */}
                {/* <Route path="/catalog" element={<Catalog />} />
              <Route path="/services" element={<Services />} />
              <Route path="/events" element={<Events />} />
              <Route path="/contacts" element={<Contacts />} />
              <Route path="/feedback" element={<Feedback />} />
              <Route path="/booking/:eventSlug" element={<Booking />} />
              <Route path="/info/:page" element={<Info />} /> */}
              </Route>
            </Routes>
          </main>

          {/* <Footer /> */}
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
