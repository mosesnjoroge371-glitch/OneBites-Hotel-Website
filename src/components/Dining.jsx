import React from "react";
import diningImg from "../assets/dining.jpg";

const Dining = () => {
  return (
    <section className="dining-section">
      <div className="dining-wrapper">
        <div className="dining-image">
          <img src={diningImg} alt="Dining at OneBites" />
        </div>
        <div className="dining-content">
          <h2 className="dining-title">Dining at OneBites</h2>
          <p className="dining-desc">
            Enjoy a wide variety of local and international cuisines prepared by
            top chefs.
          </p>
          <ul className="dining-list">
            <li>Breakfast Buffet</li>
            <li>À la carte lunch &amp; dinner</li>
            <li>Rooftop evening meals</li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Dining;
