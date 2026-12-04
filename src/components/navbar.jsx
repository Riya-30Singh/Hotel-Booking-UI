
import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header className="navbar">
      {/* CENTRED HOTEL BRAND */}
      <div className="navbar-brand">
        <Link to="/" className="brand-link" onClick={closeMenu}>
          <img
            src="/images/hotelLogo.jpeg"
            alt="GRIHA Hotel Logo"
            className="hotel-logo"
          />

          <div className="brand-text">
            <h1>GRIHA</h1>
            <p>Your Home Away From Home</p>
          </div>
        </Link>
      </div>

      {/* MENU BUTTON */}
      <div className="navbar-menu-wrapper">
        <button
          className={`menu-toggle ${menuOpen ? "active" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          aria-controls="navbar-dropdown"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        {/* DROPDOWN MENU */}
        <nav
          id="navbar-dropdown"
          className={`navbar-dropdown ${menuOpen ? "show" : ""}`}
        >
          <Link to="/" onClick={closeMenu}>
            Home
          </Link>

          <Link to="/hotels" onClick={closeMenu}>
            Hotels
          </Link>

          <Link to="/about" onClick={closeMenu}>
            About Us
          </Link>

          <Link to="/contact" onClick={closeMenu}>
            Contact
          </Link>

          <Link to="/history" onClick={closeMenu}>
            Booking History
          </Link>

          <Link to="/login" onClick={closeMenu}>
            Login
          </Link>
        </nav>
      </div>

      {/* LOGIN BUTTON */}
      <div className="navbar-login">
        <Link to="/login" className="login-btn">
          Login
        </Link>
      </div>
    </header>
  );
}

export default Navbar;
