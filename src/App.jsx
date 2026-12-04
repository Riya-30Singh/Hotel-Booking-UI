
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Components
import Navbar from "./components/navbar";



// Pages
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
        {/* Member 1: Home and Hotel Listing */}
        <Route path="/" element={<Home />} />
        <Route path="/hotels" element={<HotelListing />} />

        {/* Member 2: Hotel Details */}
        <Route path="/hotel/:id" element={<HotelDetails />} />

        {/* Member 5: Booking Pricing */}
        <Route path="/booking/:id" element={<BookingPricing />} />
        

        {/* Member 6: User History and Previous Bookings */}
        <Route path="/history" element={<UserHistory />} />
        <Route
          path="/booking-history/:bookingId"
          element={<PreviousBookings />}
        />

        {/* Member 3: Login and Registration */}
      <Route path="/login" element={<LoginRegister />} />

        {/* Member 4: About Us and Contact */}
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />

        {/* Invalid URL */}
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
