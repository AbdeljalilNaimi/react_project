import React from 'react';
import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <p className="footer-quote">
            "Even the smallest person can change the course of the future"
          </p>
          <p className="footer-copy">
            © {new Date().getFullYear()} Your Name. Crafted in the halls of Middle-earth.
          </p>
          <div className="footer-ring">💍</div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
