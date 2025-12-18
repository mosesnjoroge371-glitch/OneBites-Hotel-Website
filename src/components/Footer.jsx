import React from "react";

const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="footer-container">
        <h3 className="footer-title">OneBites Hotel</h3>
        <p className="footer-location">Nairobi, Kenya</p>
        <p className="footer-contact">
          Phone: <a href="tel:+254700000000">+254 700 000 000</a> · Email:{" "}
          <a href="mailto:info@onebiteshotel.com">info@onebiteshotel.com</a>
        </p>
        <p className="footer-copy">
          © 2025 OneBites Hotel. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
