import React from "react";
import amenitiesImg from "../assets/amenities.jpg";

const Amenities = () => {
  return (
    <div>
      <section className="Hotel-Amenities">
        <div className="amenities-wrapper">
          <div className="amenities-image">
            <img src={amenitiesImg} alt="comfort zone" />
          </div>
          <div className="amenities-content">
            <h2 className="amenities-title">Dining at OneBites</h2>
            <p className="amenities-desc">
              Enjoy a wide variety of local and international cuisines prepared
              by top chefs.
            </p>
            <ul className="amenities-list">
              <li>Free high-speed Wi-Fi</li>
              <li>Swimming pool</li>
              <li>Fitness gym</li>
              <li>Conference halls</li>
              <li>24/7 room service</li>
              <li>Secure parking</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Amenities;
