
import React, { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import "../styles/hotelListing.css";
import { hotels } from "../data/hotels";

function HotelListing() {
  const [searchParams, setSearchParams] = useSearchParams();

  const [search, setSearch] = useState(
    searchParams.get("destination") || ""
  );

  const [maxPrice, setMaxPrice] = useState("10000");
  const [minRating, setMinRating] = useState("0");
  const [propertyType, setPropertyType] = useState("All");
  const [sortBy, setSortBy] = useState("recommended");

  const checkin = searchParams.get("checkin") || "";
  const checkout = searchParams.get("checkout") || "";
  const guests = searchParams.get("guests") || "2";

  // FORMAT PRICE
  const formatPrice = (price) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(Number(price));

  // FILTER AND SORT HOTELS
  const filteredHotels = useMemo(() => {
    const searchText = search.trim().toLowerCase();

    let result = hotels.filter((hotel) => {
      const hotelName = (hotel.name || "").toLowerCase();
      const hotelLocation = (hotel.location || "").toLowerCase();
      const hotelType = (hotel.type || "").toLowerCase();

      const matchesSearch =
        !searchText ||
        hotelName.includes(searchText) ||
        hotelLocation.includes(searchText) ||
        hotelType.includes(searchText);

      const matchesPrice =
        Number(hotel.price) <= Number(maxPrice);

      const matchesRating =
        Number(hotel.rating) >= Number(minRating);

      const matchesType =
        propertyType === "All" ||
        hotel.type === propertyType;

      return (
        matchesSearch &&
        matchesPrice &&
        matchesRating &&
        matchesType
      );
    });

    if (sortBy === "low") {
      result.sort((a, b) => Number(a.price) - Number(b.price));
    } else if (sortBy === "high") {
      result.sort((a, b) => Number(b.price) - Number(a.price));
    } else if (sortBy === "rating") {
      result.sort((a, b) => Number(b.rating) - Number(a.rating));
    }

    return result;
  }, [search, maxPrice, minRating, propertyType, sortBy]);

  // RESET FILTERS
  const resetFilters = () => {
    setSearch("");
    setMaxPrice("10000");
    setMinRating("0");
    setPropertyType("All");
    setSortBy("recommended");

    setSearchParams({});
  };

  // PRESERVE BOOKING DETAILS WHEN OPENING HOTEL DETAILS
  const getHotelDetailsLink = (hotelId) => {
    const params = new URLSearchParams();

    if (checkin) params.set("checkin", checkin);
    if (checkout) params.set("checkout", checkout);
    if (guests) params.set("guests", guests);

    const query = params.toString();

    return `/hotel/${hotelId}${query ? `?${query}` : ""}`;
  };

  return (
    <main className="listing-page">

      {/* LISTING HERO */}
      <section className="listing-hero">
        <span>THE GRIHA COLLECTION</span>

        <h1>Find Your Perfect Stay</h1>

        <p>
          Discover beautiful places, thoughtful hospitality
          and stays worth remembering.
        </p>
      </section>

      {/* LISTING CONTAINER */}
      <section className="listing-container">

        {/* TOP SECTION */}
        <div className="listing-top">
          <div>
            <span className="listing-eyebrow">
              EXPLORE OUR COLLECTION
            </span>

            <h2>Discover Your Stay</h2>

            <p>{filteredHotels.length} properties found</p>

            {(checkin || checkout) && (
              <p className="search-summary">
                {checkin && `Check-in: ${checkin}`}
                {checkout && ` | Check-out: ${checkout}`}
                {` | ${guests} Guests`}
              </p>
            )}
          </div>

          {/* SORTING */}
          <div className="sort-wrapper">
            <label htmlFor="sort">Sort by</label>

            <select
              id="sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="recommended">Recommended</option>
              <option value="low">Price: Low to High</option>
              <option value="high">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>

        <div className="listing-layout">

          {/* FILTER SIDEBAR */}
          <aside className="filter-sidebar">

            <div className="filter-heading">
              <h3>Filters</h3>

              <button type="button" onClick={resetFilters}>
                Reset
              </button>
            </div>

            {/* SEARCH */}
            <div className="filter-group">
              <h4>Search destination</h4>

              <input
                type="text"
                placeholder="Hotel or city name"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            {/* PRICE FILTER */}
            <div className="filter-group">
              <h4>Maximum price per night</h4>

              <select
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
              >
                <option value="3000">Up to ₹3,000</option>
                <option value="5000">Up to ₹5,000</option>
                <option value="7000">Up to ₹7,000</option>
                <option value="10000">Up to ₹10,000</option>
              </select>
            </div>

            {/* RATING FILTER */}
            <div className="filter-group">
              <h4>Guest rating</h4>

              <select
                value={minRating}
                onChange={(e) => setMinRating(e.target.value)}
              >
                <option value="0">All ratings</option>
                <option value="4">4+ Excellent</option>
                <option value="4.5">4.5+ Exceptional</option>
                <option value="4.8">4.8+ Outstanding</option>
              </select>
            </div>

            {/* PROPERTY TYPE */}
            <div className="filter-group">
              <h4>Property type</h4>

              {["All", "Luxury", "Resort", "Business"].map((type) => (
                <label className="type-option" key={type}>
                  <input
                    type="radio"
                    name="propertyType"
                    value={type}
                    checked={propertyType === type}
                    onChange={(e) =>
                      setPropertyType(e.target.value)
                    }
                  />

                  {type === "All" ? "All properties" : type}
                </label>
              ))}
            </div>

          </aside>

          {/* HOTEL RESULTS */}
          <div className="hotel-results">

            {filteredHotels.length > 0 ? (

              filteredHotels.map((hotel) => (

                <article
                  className="listing-hotel-card"
                  key={hotel.id}
                >

                  {/* HOTEL IMAGE */}
                  <div className="listing-hotel-image">
                    <img
                      src={hotel.image}
                      alt={hotel.name}
                      loading="lazy"
                    />

                    <span className="property-tag">
                      {hotel.type}
                    </span>
                  </div>

                  {/* HOTEL INFORMATION */}
                  <div className="listing-hotel-info">

                    <div className="hotel-card-heading">
                      <div>
                        <span className="listing-location">
                          {hotel.location}
                        </span>

                        <h3>{hotel.name}</h3>
                      </div>

                      <span className="listing-rating">
                        ★ {hotel.rating}
                      </span>
                    </div>

                    {/* AMENITIES */}
                    <div className="hotel-amenities">
                      {(hotel.amenities || []).map((amenity) => (
                        <span key={amenity}>
                          {amenity}
                        </span>
                      ))}
                    </div>

                    {/* PRICE AND DETAILS */}
                    <div className="listing-card-bottom">

                      <div>
                        <span className="price-label">
                          Starting from
                        </span>

                        <p className="listing-price">
                          {formatPrice(hotel.price)}
                          <span> / night</span>
                        </p>
                      </div>

                      <Link
                        to={getHotelDetailsLink(hotel.id)}
                        className="details-btn"
                      >
                        View Details →
                      </Link>

                    </div>
                  </div>

                </article>

              ))

            ) : (

              <div className="no-hotels">
                <h3>No stays found</h3>

                <p>
                  Try changing your search or filters.
                </p>

                <button
                  type="button"
                  onClick={resetFilters}
                >
                  Clear Filters
                </button>
              </div>

            )}

          </div>
        </div>
      </section>
    </main>
  );
}

export default HotelListing;
