import React from 'react'

const Hero = () => {
  return (
    <section className="hero" role="region" aria-label="Hotel hero">
      <div className="hero-overlay">
        <h1>Welcome to OneBites Hotel</h1>
        <h2>Experience premium hospitality, delicious dining, and unforgettable stays.</h2>
        <p>Book Your Stay Today!</p>
        <a href="#rooms" className="hero-btn" aria-label="Book a room">Book Now</a>
      </div>
    </section>
  )
}

export default Hero
