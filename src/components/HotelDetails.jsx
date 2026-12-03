
import { useState } from 'react'
import './HotelDetails.css'

function HotelDetails({ hotel, onClose }) {
  const [showMore, setShowMore] = useState(false)

  const defaultHotel = {
    name: 'The Grand Heritage',
    location: 'Hyderabad, Telangana',
    rating: 4.8,
    reviews: 245,
    price: 3499,
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1000',
    description:
      'Enjoy a comfortable and relaxing stay with excellent hospitality, beautiful interiors and modern facilities. Experience a memorable stay with family and friends.',
    amenities: [
      'Free Wi-Fi',
      'Swimming Pool',
      'Restaurant',
      'Parking',
      'Room Service',
      'Air Conditioning'
    ]
  }

  const selectedHotel = hotel || defaultHotel

  return (
    <section className="hotel-details-section">

      <div className="hotel-details-card">

        <div className="hotel-image-container">
          <img
            src={selectedHotel.image || defaultHotel.image}
            alt={selectedHotel.name}
            className="hotel-detail-image"
          />
        </div>

        <div className="hotel-info">

          <p className="hotel-label">HOTEL DETAILS</p>

          <h2>{selectedHotel.name}</h2>

          <p className="hotel-location">
            {selectedHotel.location}
          </p>

          <div className="hotel-rating">
            <span>★ {selectedHotel.rating}</span>
            <span>{selectedHotel.reviews} Reviews</span>
          </div>

          <p className="hotel-description">
            {selectedHotel.description || defaultHotel.description}
          </p>

          <div className="hotel-amenities">
            <h3>Amenities</h3>

            <div className="amenities-list">
              {(selectedHotel.amenities || defaultHotel.amenities)
                .map((amenity, index) => (
                  <span key={index} className="amenity-item">
                    ✓ {amenity}
                  </span>
                ))}
            </div>
          </div>

          {showMore && (
            <p className="extra-hotel-info">
              Enjoy a pleasant stay with comfortable rooms,
              convenient facilities and friendly hospitality.
              Contact the hotel for additional information.
            </p>
          )}

          <div className="hotel-bottom">

            <div className="hotel-price">
              <h3>₹{Number(selectedHotel.price).toLocaleString('en-IN')}</h3>
              <span>per night</span>
            </div>

            <button
              className="details-button"
              onClick={() => setShowMore(!showMore)}
            >
              {showMore ? 'Show Less' : 'View Details'}
            </button>

          </div>

          {onClose && (
            <button className="close-details" onClick={onClose}>
              Close
            </button>
          )}

        </div>
      </div>
    </section>
  )
}

export default HotelDetails
