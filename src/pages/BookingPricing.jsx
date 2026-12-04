
import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { hotels } from "../data/hotels";
import { saveBooking } from "../data/bookingHistory";
import "../styles/BookingPricing.css";

function BookingPricing() {
  const { id } = useParams();

  // Find the hotel selected by the user
  const hotel = hotels.find(
    (item) => String(item.id) === String(id)
  );

  const taxRate = 0.12;

  const getToday = () => {
    const today = new Date();

    return `${today.getFullYear()}-${String(
      today.getMonth() + 1
    ).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
  };

  const getTomorrow = () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);

    return `${tomorrow.getFullYear()}-${String(
      tomorrow.getMonth() + 1
    ).padStart(2, "0")}-${String(tomorrow.getDate()).padStart(2, "0")}`;
  };

  const [checkIn, setCheckIn] = useState(getToday());
  const [checkOut, setCheckOut] = useState(getTomorrow());
  const [guests, setGuests] = useState(1);
  const [rooms, setRooms] = useState(1);
  const [guestName, setGuestName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [bookingMessage, setBookingMessage] = useState("");
  const [savedBooking, setSavedBooking] = useState(null);

  // If the selected hotel does not exist
  if (!hotel) {
    return (
      <div className="bp-container">
        <h2>Hotel Not Found</h2>
        <p>The selected hotel could not be found.</p>
        <Link to="/hotels">Explore Hotels</Link>
      </div>
    );
  }

  // Use the selected hotel's actual price
  const roomPrice = Number(hotel.price);

  const calculateNights = () => {
    const start = new Date(checkIn + "T00:00:00");
    const end = new Date(checkOut + "T00:00:00");
    const difference = end - start;

    return difference > 0
      ? Math.ceil(difference / (1000 * 60 * 60 * 24))
      : 0;
  };

  const nights = calculateNights();
  const roomTotal = roomPrice * rooms * nights;
  const tax = roomTotal * taxRate;
  const totalPrice = roomTotal + tax;

  // Save booking in localStorage
  const handleBooking = (e) => {
    e.preventDefault();

    if (nights <= 0) {
      setBookingMessage("Please select a valid check-out date.");
      return;
    }

    // Prevent duplicate submissions without changing the form
    if (savedBooking) {
      return;
    }

    const bookingData = {
      hotelName: hotel.name,
      hotelLocation: hotel.location,
      hotelImage: hotel.image,

      fullName: guestName.trim(),
      email,
      phone,

      checkIn,
      checkOut,
      guests,
      rooms,
      nights,

      roomPrice,
      subtotal: roomTotal,
      tax,
      total: totalPrice,
    };

    try {
      const newBooking = saveBooking(bookingData);

      setSavedBooking(newBooking);
      setBookingMessage(
        `Booking saved successfully! Your Booking ID is ${newBooking.bookingId}`
      );
    } catch (error) {
      console.error("Unable to save booking:", error);
      setBookingMessage(
        "Unable to save your booking. Please try again."
      );
    }
  };

  // Clear previous confirmation when form details change
  const resetConfirmation = () => {
    setSavedBooking(null);
    setBookingMessage("");
  };

  return (
    <div className="bp-container">
      <h1 className="bp-title">Hotel Booking</h1>

      <p className="bp-subtitle">
        Complete your details and review your booking summary.
      </p>

      <div className="bp-layout">
        {/* Booking Details */}
        <div className="bp-left">
          <div className="bp-card">
            <h2>Hotel Details</h2>

            <h3>{hotel.name}</h3>
            <p>≡ƒôì {hotel.location}</p>
            <p>Γ¡É {hotel.rating} Rating</p>
            <p>{hotel.type} Hotel</p>
            <p>Comfortable rooms with excellent facilities.</p>
          </div>

          <form onSubmit={handleBooking}>
            {/* Stay Details */}
            <div className="bp-card">
              <h2>Stay Details</h2>

              <div className="bp-form-grid">
                <div className="bp-field">
                  <label>Check-in Date</label>

                  <input
                    type="date"
                    value={checkIn}
                    min={getToday()}
                    onChange={(e) => {
                      setCheckIn(e.target.value);
                      resetConfirmation();
                    }}
                    required
                  />
                </div>

                <div className="bp-field">
                  <label>Check-out Date</label>

                  <input
                    type="date"
                    value={checkOut}
                    min={checkIn}
                    onChange={(e) => {
                      setCheckOut(e.target.value);
                      resetConfirmation();
                    }}
                    required
                  />
                </div>

                <div className="bp-field">
                  <label>Guests</label>

                  <select
                    value={guests}
                    onChange={(e) => {
                      setGuests(Number(e.target.value));
                      resetConfirmation();
                    }}
                  >
                    <option value="1">1 Guest</option>
                    <option value="2">2 Guests</option>
                    <option value="3">3 Guests</option>
                    <option value="4">4 Guests</option>
                  </select>
                </div>

                <div className="bp-field">
                  <label>Rooms</label>

                  <select
                    value={rooms}
                    onChange={(e) => {
                      setRooms(Number(e.target.value));
                      resetConfirmation();
                    }}
                  >
                    <option value="1">1 Room</option>
                    <option value="2">2 Rooms</option>
                    <option value="3">3 Rooms</option>
                    <option value="4">4 Rooms</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Guest Information */}
            <div className="bp-card">
              <h2>Guest Information</h2>

              <div className="bp-field">
                <label>Full Name</label>

                <input
                  type="text"
                  placeholder="Enter your full name"
                  value={guestName}
                  onChange={(e) => {
                    setGuestName(e.target.value);
                    resetConfirmation();
                  }}
                  required
                />
              </div>

              <div className="bp-field">
                <label>Email Address</label>

                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    resetConfirmation();
                  }}
                  required
                />
              </div>

              <div className="bp-field">
                <label>Phone Number</label>

                <input
                  type="tel"
                  placeholder="Enter your phone number"
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    resetConfirmation();
                  }}
                  pattern="[0-9]{10}"
                  title="Enter a 10-digit phone number"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              className="bp-book-button"
              disabled={Boolean(savedBooking)}
            >
              {savedBooking ? "Booking Confirmed" : "Confirm Booking"}
            </button>

            {bookingMessage && (
              <p className="bp-message">{bookingMessage}</p>
            )}

            {savedBooking && (
              <Link to="/history" className="history-view-btn">
                View My Booking History
              </Link>
            )}
          </form>
        </div>

        {/* Pricing Summary */}
        <div className="bp-right">
          <div className="bp-card bp-summary">
            <h2>Booking Summary</h2>

            <div className="bp-hotel-info">
              <h3>{hotel.name}</h3>
              <p>{hotel.location}</p>
            </div>

            <div className="bp-summary-row">
              <span>Check-in</span>
              <strong>{checkIn}</strong>
            </div>

            <div className="bp-summary-row">
              <span>Check-out</span>
              <strong>{checkOut}</strong>
            </div>

            <div className="bp-summary-row">
              <span>Guests</span>
              <strong>{guests}</strong>
            </div>

            <div className="bp-summary-row">
              <span>Rooms</span>
              <strong>{rooms}</strong>
            </div>

            <div className="bp-summary-row">
              <span>Number of Nights</span>
              <strong>{nights}</strong>
            </div>

            <hr />

            <div className="bp-summary-row">
              <span>Room Price</span>
              <strong>
                Γé╣{roomPrice.toLocaleString("en-IN")}
              </strong>
            </div>

            <div className="bp-summary-row">
              <span>Room Charges</span>
              <strong>
                Γé╣{roomTotal.toLocaleString("en-IN")}
              </strong>
            </div>

            <div className="bp-summary-row">
              <span>Tax (12%)</span>
              <strong>
                Γé╣{tax.toLocaleString("en-IN", {
                  maximumFractionDigits: 2,
                })}
              </strong>
            </div>

            <hr />

            <div className="bp-total">
              <span>Total Amount</span>

              <strong>
                Γé╣{totalPrice.toLocaleString("en-IN", {
                  maximumFractionDigits: 2,
                })}
              </strong>
            </div>

            <p className="bp-note">
              * Price is calculated according to the selected rooms
              and nights.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BookingPricing;
