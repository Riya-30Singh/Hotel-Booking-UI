
import React from "react";
import { Link, useParams } from "react-router-dom";
import { getBookingById } from "../data/bookingHistory";
import "../styles/PreviousBookings.css";
function PreviousBookings() {
  const { bookingId } = useParams();

  const booking = getBookingById(bookingId);

  if (!booking) {
    return (
      <main className="previous-booking-page">
        <div className="previous-not-found">
          <h2>Booking Not Found</h2>
          <p>
            We couldn't find this booking. It may have been deleted
            or the booking ID may be incorrect.
          </p>
          <Link to="/history" className="previous-back-btn">
            Back to Booking History
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="previous-booking-page">
      <div className="previous-booking-container">
        <Link to="/history" className="previous-back-link">
          ← Back to Booking History
        </Link>

        <div className="previous-booking-header">
          <span>GRIHA HOTEL BOOKING</span>
          <h1>Booking Details</h1>
          <p>Your reservation information</p>
        </div>

        <section className="previous-booking-card">
          <div className="previous-hotel-image">
            {booking.hotelImage && (
              <img
                src={booking.hotelImage}
                alt={booking.hotelName || "Hotel"}
              />
            )}
          </div>

          <div className="previous-hotel-info">
            <span className="previous-confirmed">Confirmed</span>
            <h2>{booking.hotelName || "Hotel"}</h2>
            <p>{booking.hotelLocation || "Location not available"}</p>
            <div className="previous-booking-id">
              Booking ID: <strong>{booking.bookingId}</strong>
            </div>
          </div>
        </section>

        <section className="previous-details-section">
          <h2>Guest Information</h2>

          <div className="previous-details-grid">
            <div>
              <span>Full Name</span>
              <strong>{booking.fullName || "Not available"}</strong>
            </div>

            <div>
              <span>Email Address</span>
              <strong>{booking.email || "Not available"}</strong>
            </div>

            <div>
              <span>Phone Number</span>
              <strong>{booking.phone || "Not available"}</strong>
            </div>

            <div>
              <span>Number of Guests</span>
              <strong>{booking.guests ?? "Not available"}</strong>
            </div>

            <div>
              <span>Number of Rooms</span>
              <strong>{booking.rooms ?? "Not available"}</strong>
            </div>
          </div>
        </section>

        <section className="previous-details-section">
          <h2>Stay Information</h2>

          <div className="previous-details-grid">
            <div>
              <span>Check-in Date</span>
              <strong>{booking.checkIn || "Not available"}</strong>
            </div>

            <div>
              <span>Check-out Date</span>
              <strong>{booking.checkOut || "Not available"}</strong>
            </div>

            <div>
              <span>Total Nights</span>
              <strong>{booking.nights ?? "Not available"}</strong>
            </div>

            <div>
              <span>Booking Date</span>
              <strong>
                {booking.bookedAt
                  ? new Date(booking.bookedAt).toLocaleDateString("en-IN")
                  : "Not available"}
              </strong>
            </div>
          </div>
        </section>

        <section className="previous-price-section">
          <h2>Price Summary</h2>

          <div className="previous-price-row">
            <span>Room Charges</span>
            <strong>
              ₹{Number(booking.subtotal || 0).toLocaleString("en-IN")}
            </strong>
          </div>

          <div className="previous-price-row">
            <span>Tax</span>
            <strong>
              ₹{Number(booking.tax || 0).toLocaleString("en-IN")}
            </strong>
          </div>

          <div className="previous-price-total">
            <span>Total Amount</span>
            <strong>
              ₹{Number(booking.total || 0).toLocaleString("en-IN")}
            </strong>
          </div>
        </section>
      </div>
    </main>
  );
}

export default PreviousBookings;
