import React from "react";
import room1 from "../assets/room1.jpg.jpg";
import room2 from "../assets/room2.jpg.jpg";
import room3 from "../assets/room3.jpg";

const Rooms = () => {
  return (
    <section className="rooms" id="rooms" aria-label="Rooms">
      <div className="rooms-intro">
        <h3>Our Rooms</h3>
        <p>Standard Room - Comfortable room with free Wi-Fi and city view</p>
        <p>Deluxe Room - Spacious room with balcony and a king-size bed</p>
        <p>
          Executive Suite - Luxury suite with living area and premium services
        </p>
      </div>

      <div className="cards-grid">
        <div className="card">
          <img src={room1} alt="Standard Room" />
          <div className="card-body">
            <span className="tag">Category</span>
            <h2>Standard Room</h2>
            <p>Comfortable room with free Wi-Fi and city view</p>
            <a href="#" className="card_button">
              Book Now
            </a>
          </div>
        </div>

        <div className="card">
          <img src={room2} alt="Deluxe Room" />
          <div className="card-body">
            <span className="tag">Category</span>
            <h2>Deluxe Room</h2>
            <p>Spacious room with balcony and a king-size bed</p>
            <a href="#" className="card_button">
              Book Now
            </a>
          </div>
        </div>

        <div className="card">
          <img src={room3} alt="Executive Suite" />
          <div className="card-body">
            <span className="tag">Category</span>
            <h2>Executive Suite</h2>
            <p>Luxury suite with living area and premium services</p>
            <a href="#" className="card_button">
              Book Now
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Rooms;
