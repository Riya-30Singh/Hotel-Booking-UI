
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { hotels } from "../data/hotels";
import "../styles/home.css";

const destinations = [
  {
    name: "Kerala",
    description: "God's Own Country",
    image: "/images/kerala.png",
  },
  {
    name: "Udaipur",
    description: "The City of Lakes",
    image: "/images/udaipur.png",
  },
  {
    name: "Manali",
    description: "Escape to the mountains",
    image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=800",
  },
];

function Home() {
  const navigate = useNavigate();

  const today = new Date().toLocaleDateString("en-CA");

  const [search, setSearch] = useState({
    destination: "",
    checkin: "",
    checkout: "",
    guests: "2",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setSearch((previous) => ({
      ...previous,
      [name]: value,
      ...(name === "checkin" &&
      previous.checkout &&
      value >= previous.checkout
        ? { checkout: "" }
        : {}),
    }));

    setError("");
  };

  const handleSearch = (e) => {
    e.preventDefault();

    if (!search.destination.trim()) {
      setError("Please enter your destination.");
      return;
    }

    if (!search.checkin || !search.checkout) {
      setError("Please select both check-in and check-out dates.");
      return;
    }

    if (search.checkin < today) {
      setError("Check-in date cannot be in the past.");
      return;
    }

    if (search.checkout <= search.checkin) {
      setError("Check-out date must be after check-in date.");
      return;
    }

    const params = new URLSearchParams(search);

    navigate(`/hotels?${params.toString()}`);
  };

  const formatPrice = (price) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(Number(price));

  return (
    <main className="home-page">

      {/* HERO SECTION */}
      <section className="home-hero" id="home">
        <div className="hero-overlay"></div>

        <div className="hero-content">
          <span className="hero-eyebrow">
            WELCOME TO GRIHA
          </span>

          <h1>
            Find Your Place.
            <br />
            Feel at Home.
          </h1>

          <p>
            Discover thoughtfully selected stays and create
            beautiful memories wherever you go.
          </p>

          <Link to="/hotels" className="explore-btn">
            EXPLORE OUR STAYS <span>→</span>
          </Link>
        </div>
      </section>

      {/* BOOKING SEARCH */}
      <section className="booking-section" id="booking">
        <div className="booking-heading">
          <span className="home-eyebrow">
            PLAN YOUR NEXT ESCAPE
          </span>

          <h2>Find Your Perfect Stay</h2>
        </div>

        <form className="booking-search" onSubmit={handleSearch}>
          <div className="booking-field">
            <label htmlFor="destination">Destination</label>

            <input
              id="destination"
              type="text"
              name="destination"
              placeholder="Where are you going?"
              value={search.destination}
              onChange={handleChange}
              required
            />
          </div>

          <div className="booking-field">
            <label htmlFor="checkin">Check-in</label>

            <input
              id="checkin"
              type="date"
              name="checkin"
              min={today}
              value={search.checkin}
              onChange={handleChange}
              required
            />
          </div>

          <div className="booking-field">
            <label htmlFor="checkout">Check-out</label>

            <input
              id="checkout"
              type="date"
              name="checkout"
              min={search.checkin || today}
              value={search.checkout}
              onChange={handleChange}
              required
            />
          </div>

          <div className="booking-field">
            <label htmlFor="guests">Guests</label>

            <select
              id="guests"
              name="guests"
              value={search.guests}
              onChange={handleChange}
            >
              <option value="1">1 Guest</option>
              <option value="2">2 Guests</option>
              <option value="3">3 Guests</option>
              <option value="4">4 Guests</option>
              <option value="5">5 Guests</option>
              <option value="6">6 Guests</option>
            </select>
          </div>

          <button type="submit" className="search-stays-btn">
            SEARCH STAYS
          </button>
        </form>

        {error && (
          <p role="alert" className="search-error">
            {error}
          </p>
        )}
      </section>

      {/* FEATURED HOTELS */}
      <section className="featured-section" id="stays">
        <div className="section-heading">
          <div>
            <span className="home-eyebrow">
              HANDPICKED FOR YOU
            </span>

            <h2>Explore Our Stays</h2>

            <p>
              Beautiful spaces for every kind of journey.
            </p>
          </div>

          <Link to="/hotels" className="view-all-btn">
            VIEW ALL STAYS →
          </Link>
        </div>

        <div className="featured-grid">
          {hotels.slice(0, 3).map((hotel) => (
            <article className="featured-card" key={hotel.id}>
              <div className="featured-image">
                <img
                  src={hotel.image}
                  alt={hotel.name}
                  loading="lazy"
                />

                <span className="featured-category">
                  {hotel.type || "FEATURED STAY"}
                </span>
              </div>

              <div className="featured-info">
                <div className="featured-location">
                  {hotel.location}
                </div>

                <div className="featured-title-row">
                  <h3>{hotel.name}</h3>

                  <span className="featured-rating">
                    ★ {hotel.rating}
                  </span>
                </div>

                <div className="featured-bottom">
                  <p>
                    {formatPrice(hotel.price)}
                    <span> / night</span>
                  </p>

                  <Link to={`/hotel/${hotel.id}`}>
                    View Details →
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* POPULAR DESTINATIONS */}
      <section className="destinations-section" id="destinations">
        <div className="section-heading centered-heading">
          <div>
            <span className="home-eyebrow">
              INSPIRATION FOR YOUR NEXT TRIP
            </span>

            <h2>Popular Destinations</h2>

            <p>
              Explore places that make every journey special.
            </p>
          </div>
        </div>

        <div className="destination-grid">
          {destinations.map((place) => (
            <Link
              to={`/hotels?destination=${encodeURIComponent(place.name)}`}
              className="destination-card"
              key={place.name}
            >
              <img
                src={place.image}
                alt={place.name}
                loading="lazy"
              />

              <div className="destination-overlay">
                <h3>{place.name}</h3>

                <p>{place.description}</p>

                <span>EXPLORE STAYS →</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ABOUT GRIHA */}
      <section className="about-section" id="about">
        <div className="about-image">
          <img
            src="https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=1000"
            alt="Beautiful hotel interior"
            loading="lazy"
          />
        </div>

        <div className="about-content">
          <span className="home-eyebrow">
            THE GRIHA EXPERIENCE
          </span>

          <h2>
            More Than a Stay, It's a Feeling of Home.
          </h2>

          <p>
            At GRIHA, we believe every journey deserves a place
            that feels welcoming. Discover carefully selected
            stays where comfort, thoughtful details and
            hospitality come together.
          </p>

          <Link to="/hotels" className="about-btn">
            DISCOVER GRIHA <span>→</span>
          </Link>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="benefits-section">
        <div className="benefit-item">
          <span>✧</span>
          <h3>Handpicked Stays</h3>
          <p>
            Thoughtfully selected places for memorable journeys.
          </p>
        </div>

        <div className="benefit-item">
          <span>♡</span>
          <h3>Comfort First</h3>
          <p>
            Spaces designed to make you feel at home.
          </p>
        </div>

        <div className="benefit-item">
          <span>✦</span>
          <h3>Easy Booking</h3>
          <p>
            A simple way to discover and plan your next stay.
          </p>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="home-cta" id="contact">
        <span>YOUR NEXT CHAPTER STARTS HERE</span>

        <h2>Ready to Find Your Place?</h2>

        <p>
          Let GRIHA make your next journey feel like home.
        </p>

        <Link to="/hotels" className="cta-btn">
          EXPLORE OUR COLLECTION →
        </Link>
      </section>

    </main>
  );
}

export default Home;
