import React, { useState } from "react";
import "./BookingPricing.css";

function BookingPricing() {
  const roomPrice = 3500;
  const taxRate = 0.12;

  const getToday = () => {
    const today = new Date();
    return `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
  };

  const getTomorrow = () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return `${tomorrow.getFullYear()}-${String(tomorrow.getMonth() + 1).padStart(2, "0")}-${String(tomorrow.getDate()).padStart(2, "0")}`;
  };

  const [checkIn, setCheckIn] = useState(getToday());
  const [checkOut, setCheckOut] = useState(getTomorrow());
  const [guests, setGuests] = useState(1);
  const [rooms, setRooms] = useState(1);

  const [guestName, setGuestName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  const [bookingMessage, setBookingMessage] = useState("");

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

  const handleBooking = (e) => {
    e.preventDefault();

    if (nights <= 0) {
      setBookingMessage("Please select a valid check-out date.");
      return;
    }

    setBookingMessage(
      `Booking request submitted successfully! Thank you, ${guestName}.`
    );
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

            <h3>Grand Palace Hotel</h3>
            <p>📍 Bengaluru, Karnataka</p>
            <p>⭐ 4.5 Rating</p>
            <p>Comfortable rooms with excellent facilities.</p>
          </div>

          <form onSubmit={handleBooking}>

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
                      setBookingMessage("");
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
                      setBookingMessage("");
                    }}
                    required
                  />
                </div>

                <div className="bp-field">
                  <label>Guests</label>
                  <select
                    value={guests}
                    onChange={(e) => setGuests(Number(e.target.value))}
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
                    onChange={(e) => setRooms(Number(e.target.value))}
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
                  onChange={(e) => setGuestName(e.target.value)}
                  required
                />
              </div>

              <div className="bp-field">
                <label>Email Address</label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="bp-field">
                <label>Phone Number</label>
                <input
                  type="tel"
                  placeholder="Enter your phone number"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  pattern="[0-9]{10}"
                  title="Enter a 10-digit phone number"
                  required
                />
              </div>
            </div>

            <button type="submit" className="bp-book-button">
              Confirm Booking
            </button>

            {bookingMessage && (
              <p className="bp-message">{bookingMessage}</p>
            )}

          </form>
        </div>

        {/* Pricing Summary */}

        <div className="bp-right">
          <div className="bp-card bp-summary">

            <h2>Booking Summary</h2>

            <div className="bp-hotel-info">
              <h3>Grand Palace Hotel</h3>
              <p>Bengaluru, Karnataka</p>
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
              <strong>₹{roomPrice.toLocaleString("en-IN")}</strong>
            </div>

            <div className="bp-summary-row">
              <span>Room Charges</span>
              <strong>₹{roomTotal.toLocaleString("en-IN")}</strong>
            </div>

            <div className="bp-summary-row">
              <span>Tax (12%)</span>
              <strong>₹{tax.toLocaleString("en-IN", {
                maximumFractionDigits: 2
              })}</strong>
            </div>

            <hr />

            <div className="bp-total">
              <span>Total Amount</span>
              <strong>
                ₹{totalPrice.toLocaleString("en-IN", {
                  maximumFractionDigits: 2
                })}
              </strong>
            </div>

            <p className="bp-note">
              * Price is calculated according to the selected rooms and nights.
            </p>

          </div>
        </div>

      </div>
    </div>
  );
}

export default BookingPricing;