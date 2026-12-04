
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getBookingHistory, deleteBooking } from "../data/bookingHistory";
import "../styles/UserHistory.css";

function UserHistory() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    setBookings(getBookingHistory());
  }, []);

  const handleDelete = (bookingId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this booking?"
    );

    if (confirmDelete) {
      const updatedBookings = deleteBooking(bookingId);
      setBookings(updatedBookings);
    }
  };

  return (
    <main className="user-history-page">
      <section className="history-container">
        <div className="history-header">
          <div>
            <span className="history-label">GRIHA HOTEL BOOKING</span>
            <h1>My Booking History</h1>
            <p>View and manage your previous hotel bookings.</p>
          </div>

          <Link to="/hotels" className="history-book-btn">
            + Book a Hotel
          </Link>
        </div>

        <div className="history-count">
          <h3>Total Bookings: {bookings.length}</h3>
        </div>

        {bookings.length === 0 ? (
          <div className="history-empty">
            <div className="history-empty-icon">🏨</div>
            <h2>No Bookings Yet</h2>
            <p>
              You haven't made any hotel bookings yet.
              Start exploring hotels and plan your next stay!
            </p>
            <Link to="/hotels" className="history-book-btn">
              Explore Hotels
            </Link>
          </div>
        ) : (
          <div className="history-bookings-list">
            {bookings.map((booking) => (
              <article
                className="history-booking-card"
                key={booking.bookingId}
              >
                <div className="history-hotel-image">
                  <img
                    src={booking.hotelImage}
                    alt={booking.hotelName || "Hotel"}
                  />
                </div>

                <div className="history-booking-info">
                  <div className="history-booking-top">
                    <div>
                      <h2>{booking.hotelName}</h2>
                      <p>{booking.hotelLocation}</p>
                    </div>

                    <span className="history-status">
                      Confirmed
                    </span>
                  </div>

                  <div className="history-booking-details">
                    <div>
                      <span>Booking ID</span>
                      <strong>{booking.bookingId}</strong>
                    </div>

                    <div>
                      <span>Check-in</span>
                      <strong>{booking.checkIn}</strong>
                    </div>

                    <div>
                      <span>Check-out</span>
                      <strong>{booking.checkOut}</strong>
                    </div>

                    <div>
                      <span>Guests</span>
                      <strong>{booking.guests}</strong>
                    </div>
                  </div>

                  <div className="history-booking-bottom">
                    <div className="history-total">
                      <span>Total Amount</span>
                      <strong>
                        ₹{Number(booking.total || 0).toLocaleString("en-IN")}
                      </strong>
                    </div>

                    <div className="history-actions">
                      <Link
                        to={`/booking-history/${booking.bookingId}`}
                        className="history-view-btn"
                      >
                        View Details
                      </Link>

                      <button
                        className="history-delete-btn"
                        onClick={() => handleDelete(booking.bookingId)}
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

export default UserHistory;
