
import React from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { hotels } from "../data/hotels";
import "../styles/HotelDetails.css";

function HotelDetails() {
  const { id } = useParams();
  const [searchParams] = useSearchParams();

  const hotel = hotels.find(
    (item) => String(item.id) === String(id)
  );

  // Preserve search dates and guest count for the booking page
  const bookingQuery = searchParams.toString();

  const bookingLink = bookingQuery
    ? `/booking/${hotel?.id}?${bookingQuery}`
    : `/booking/${hotel?.id}`;

  if (!hotel) {
    return (
      <main className="hotel-details-page">
        <div className="hotel-details-not-found">
          <h2>Hotel Not Found</h2>
          <p>We couldn't find the hotel you're looking for.</p>
          <Link to="/hotels">Back to Hotels</Link>
        </div>
      </main>
    );
  }

  return (
    <main className="hotel-details-page">
      <div className="hotel-details-container">
        <Link to="/hotels" className="hotel-details-back">
          ← Back to Hotels
        </Link>

        <div className="hotel-details-card">
          <div className="hotel-details-image">
            <img src={hotel.image} alt={hotel.name} />
          </div>

          <div className="hotel-details-content">
            <span className="hotel-details-label">
              THE GRIHA COLLECTION
            </span>

            <h1>{hotel.name}</h1>

            <p className="hotel-details-location">
              {hotel.location}
            </p>

            <div className="hotel-details-rating">
              ★ {hotel.rating} / 5
            </div>

            <p className="hotel-details-type">
              Property Type: {hotel.type}
            </p>

            <h3>About This Stay</h3>

            <p>
              Experience a comfortable and memorable stay at{" "}
              {hotel.name} in {hotel.location}.
              Enjoy thoughtful hospitality and excellent amenities.
            </p>

            <h3>Hotel Amenities</h3>

            <div className="hotel-details-amenities">
              {(hotel.amenities || []).map((amenity) => (
                <span key={amenity}>{amenity}</span>
              ))}
            </div>

            <div className="hotel-details-price">
              <div>
                <strong>
                  ₹{Number(hotel.price || 0).toLocaleString("en-IN")}
                </strong>
                <span> / night</span>
              </div>

              <Link
                to={bookingLink}
                className="hotel-details-book-btn"
              >
                Book This Hotel →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

export default HotelDetails;
