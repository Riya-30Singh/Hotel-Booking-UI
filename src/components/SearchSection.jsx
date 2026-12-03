
import { useState } from 'react'
import './SearchSection.css'

function SearchSection({ onSearch }) {
  const [destination, setDestination] = useState('')
  const [checkIn, setCheckIn] = useState('')
  const [checkOut, setCheckOut] = useState('')
  const [guests, setGuests] = useState('2')

  const handleSearch = (e) => {
    e.preventDefault()

    if (!destination || !checkIn || !checkOut) {
      alert('Please fill in destination and travel dates.')
      return
    }

    if (checkOut <= checkIn) {
      alert('Check-out date must be after check-in date.')
      return
    }

    onSearch?.({
      destination,
      checkIn,
      checkOut,
      guests: Number(guests),
    })
  }

  return (
    <section className="search-section">
      <div className="search-heading">
        <p className="search-eyebrow">FIND YOUR PERFECT STAY</p>
        <h1>Where would you like to stay?</h1>
        <p>Discover comfortable stays for your next journey.</p>
      </div>

      <form className="search-form" onSubmit={handleSearch}>
        <div className="search-field destination-field">
          <label htmlFor="destination">Destination</label>
          <input
            id="destination"
            type="text"
            placeholder="Enter city or hotel name"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
          />
        </div>

        <div className="search-field">
          <label htmlFor="checkin">Check-in</label>
          <input
            id="checkin"
            type="date"
            value={checkIn}
            min={new Date().toISOString().split('T')[0]}
            onChange={(e) => setCheckIn(e.target.value)}
          />
        </div>

        <div className="search-field">
          <label htmlFor="checkout">Check-out</label>
          <input
            id="checkout"
            type="date"
            value={checkOut}
            min={checkIn || new Date().toISOString().split('T')[0]}
            onChange={(e) => setCheckOut(e.target.value)}
          />
        </div>

        <div className="search-field guests-field">
          <label htmlFor="guests">Guests</label>
          <select
            id="guests"
            value={guests}
            onChange={(e) => setGuests(e.target.value)}
          >
            <option value="1">1 Guest</option>
            <option value="2">2 Guests</option>
            <option value="3">3 Guests</option>
            <option value="4">4 Guests</option>
            <option value="5">5 Guests</option>
            <option value="6">6+ Guests</option>
          </select>
        </div>

        <button type="submit" className="search-button">
          Search Hotels
        </button>
      </form>
    </section>
  )
}

export default SearchSection
