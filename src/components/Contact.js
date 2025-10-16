import React from 'react';
import './Contact.css';

const Contact = () => {
  return (
    <section className="contact" id="contact">
      <div className="contact-container">
        <h2 className="section-title">The Council of Elrond</h2>
        <p className="contact-intro">
          Summon me for your next quest. Together, we shall forge great digital realms.
        </p>
        <div className="contact-content">
          <div className="map-section">
            <div className="middle-earth-map">
              <div className="location shire">
                <div className="marker"></div>
                <span>Home Base</span>
              </div>
              <div className="location rivendell">
                <div className="marker"></div>
                <span>Remote Work</span>
              </div>
              <div className="location mordor">
                <div className="marker"></div>
                <span>Available Anywhere</span>
              </div>
            </div>
          </div>
          <div className="contact-form-section">
            <form className="contact-form">
              <div className="form-group">
                <label>Your Name</label>
                <input type="text" placeholder="Frodo Baggins" required />
              </div>
              <div className="form-group">
                <label>Your Email</label>
                <input type="email" placeholder="frodo@shire.me" required />
              </div>
              <div className="form-group">
                <label>Quest Description</label>
                <textarea rows="5" placeholder="Describe your project or quest..." required></textarea>
              </div>
              <button type="submit" className="send-message">
                Send Raven 🦅
              </button>
            </form>
            <div className="contact-links">
              <a href="mailto:your.email@example.com" className="contact-link">
                📧 your.email@example.com
              </a>
              <a href="https://github.com" className="contact-link">
                🔱 GitHub
              </a>
              <a href="https://linkedin.com" className="contact-link">
                💼 LinkedIn
              </a>
            </div>
          </div>
        </div>
        <footer className="footer">
          <p>© 2023 | Forged in the fires of Mount Doom | One Portfolio to Rule Them All</p>
        </footer>
      </div>
    </section>
  );
};

export default Contact;
