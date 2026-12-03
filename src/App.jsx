
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/navbar";
import Home from "./pages/Home";
import HotelListing from "./pages/HotelListing";
import HotelDetails from "./pages/HotelDetails";
import UserHistory from "./pages/UserHistory";
import PreviousBookings from "./pages/PreviousBookings";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/hotels" element={<HotelListing />} />
        <Route path="/hotel/:id" element={<HotelDetails />} />
        <Route path="/history" element={<UserHistory />} />
        <Route
          path="/booking-history/:bookingId"
          element={<PreviousBookings />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
