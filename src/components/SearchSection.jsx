
import { useState } from 'react'
import './SearchSection.css'

function SearchSection({ onSearch }) {
  const today = new Date().toLocaleDateString('en-CA')

  const [destination, setDestination] = useState('')
  const [checkIn, setCheckIn] = useState('')
  const [checkOut, setCheckOut] = useState('')
  const [guests, setGuests] = useState('1')

  const handleSearch = (e) => {
    e.preventDefault()

    if (!destination || !checkIn || !checkOut) {
      alert('Please fill in all search details.')
      return
    }

    if (checkOut <= checkIn) {
      alert('Check-out date must be after check-in date.')
      return
    }

    const searchDetails = {
      destination,
      checkIn,
      checkOut,
      guests: Number(guests)
    }

    if (onSearch) {
      onSearch(searchDetails)
    }
  }

  return (
    <section className="search-section">
      <div className="search-heading">
        <p className="search-label">FIND YOUR PERFECT STAY</p>
        <h1>Where would you like to stay?</h1>
        <p>
          Discover comfortable stays and make your next trip special.
        </p>
      </div>

      <form className="search-form" onSubmit={handleSearch}>

        <div className="search-field">
          <label htmlFor="destination">Destination</label>
          <input
            type="text"
            id="destination"
            placeholder="Enter city or hotel name"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
          />
        </div>

        <div className="search-field">
          <label htmlFor="checkIn">Check-in</label>
          <input
            type="date"
            id="checkIn"
            min={today}
            value={checkIn}
            onChange={(e) => setCheckIn(e.target.value)}
          />
        </div>

        <div className="search-field">
          <label htmlFor="checkOut">Check-out</label>
          <input
            type="date"
            id="checkOut"
            min={checkIn || today}
            value={checkOut}
            onChange={(e) => setCheckOut(e.target.value)}
          />
        </div>

        <div className="search-field">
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
