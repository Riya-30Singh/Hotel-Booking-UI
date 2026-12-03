
import { useState } from 'react'
import './HotelDetails.css'

function HotelDetails({ hotel, onClose }) {
  const [showMore, setShowMore] = useState(false)

  const selectedHotel = hotel || {
    name: 'The Grand Heritage',
    location: 'Hyderabad, Telangana',
    rating: 4.8,
    reviews: 245,
    price: 3499,
    image:
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1000',
    description:
      'Enjoy a comfortable stay with elegant rooms, warm hospitality and modern facilities. The hotel offers a relaxing experience for both business and leisure travellers.',
    amenities: ['Free Wi-Fi', 'Swimming Pool', 'Restaurant', 'Parking'],
  }

  return (
    <section className="hotel-details-section">
      <div className="details-heading">
        <p className="details-eyebrow">EXPLORE YOUR STAY</p>
        <h2>Hotel Details</h2>
        <p>Find the comfort and facilities you are looking for.</p>
      </div>

      <article className="hotel-details-card">
        <div className="hotel-details-image">
          <img src={selectedHotel.image} alt={selectedHotel.name} />
        </div>

        <div className="hotel-details-content">
          <div className="hotel-details-top">
            <div>
              <span className="hotel-category">FEATURED HOTEL</span>
              <h3>{selectedHotel.name}</h3>
              <p className="hotel-location">
                {selectedHotel.location}
              </p>
            </div>

            <div className="hotel-rating">
              <span>★ {selectedHotel.rating}</span>
              <small>{selectedHotel.reviews} reviews</small>
            </div>
          </div>

          <p className="hotel-description">
            {selectedHotel.description}
          </p>

          <div className="hotel-amenities">
            <h4>Popular Amenities</h4>
            <div className="amenities-list">
              {selectedHotel.amenities.map((amenity) => (
                <span key={amenity}>{amenity}</span>
              ))}
            </div>
          </div>

          {showMore && (
            <div className="hotel-extra-info">
              <h4>About this hotel</h4>
              <p>
                A welcoming place to relax and enjoy your journey.
                Contact the hotel for room availability and additional
                services.
              </p>
            </div>
          )}

          <div className="hotel-details-bottom">
            <div className="hotel-price">
              <strong>₹{selectedHotel.price.toLocaleString('en-IN')}</strong>
              <span> / night</span>
            </div>

            <div className="hotel-detail-actions">
              <button
                className="view-details-button"
                onClick={() => setShowMore(!showMore)}
              >
                {showMore ? 'Show Less' : 'View Details'}
              </button>

              {onClose && (
                <button className="close-details-button" onClick={onClose}>
                  Close
                </button>
              )}
            </div>
          </div>
        </div>
      </article>
    </section>
  )
}

export default HotelDetails
