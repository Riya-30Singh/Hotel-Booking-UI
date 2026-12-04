
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/navbar";

import Home from "./pages/Home";
import HotelListing from "./pages/HotelListing";
import HotelDetails from "./pages/HotelDetails";
import UserHistory from "./pages/UserHistory";
import PreviousBookings from "./pages/PreviousBookings";
import BookingPricing from "./pages/BookingPricing";
import LoginRegister from "./pages/LoginRegister";
import About from "./pages/About";
import Contact from "./pages/Contact";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/hotels" element={<HotelListing />} />
        <Route path="/hotel/:id" element={<HotelDetails />} />
        <Route path="/booking/:id" element={<BookingPricing />} />
        <Route path="/history" element={<UserHistory />} />
        <Route
          path="/booking-history/:bookingId"
          element={<PreviousBookings />}
        />
        <Route path="/login" element={<LoginRegister />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />

        <Route
          path="*"
          element={
            <div style={{ textAlign: "center", padding: "60px 20px" }}>
              <h1>404 - Page Not Found</h1>
              <p>The page you are looking for does not exist.</p>
            </div>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
