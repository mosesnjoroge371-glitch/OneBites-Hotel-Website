import React from "react";

const Header = () => {
  return (
    <header className="site-header">
      <div className="header-container container">
        <div>
          <h1 className="brand">OneBites Hotel</h1>
          <p className="tagline">Comfort, Taste & Luxury in one Place</p>
        </div>
        <nav className="main-nav" aria-label="Main navigation">
          <a className="nav-link" href="#home">
            Home
          </a>
          <a className="nav-link" href="#rooms">
            Rooms
          </a>
          <a className="nav-link" href="#dining">
            Dining
          </a>
          <a className="nav-link" href="#amenities">
            Amenities
          </a>
          <a className="nav-link" href="#contact">
            Contact
          </a>
        </nav>
      </div>
    </header>
  );
};

export default Header;
