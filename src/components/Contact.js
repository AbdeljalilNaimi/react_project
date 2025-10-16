import React, { useState } from 'react';
import './Contact.css';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Message sent:', formData);
    alert('Your raven has been dispatched! (Form submission not implemented in demo)');
  };

  return (
    <section id="contact" className="contact">
      <div className="container">
        <h2 className="section-title">Send a Raven</h2>
        <p className="section-subtitle">
          Let your message take flight across the digital realm
        </p>
        <div className="contact-content">
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Your Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Aragorn, son of Arathorn"
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="email">Your Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="ranger@rivendell.me"
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="message">Your Message</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Share your quest or fellowship proposal..."
                rows="6"
                required
              ></textarea>
            </div>
            <button type="submit" className="submit-btn">
              <span>Send Message</span>
              <span className="btn-icon">🦅</span>
            </button>
          </form>
          <div className="contact-info">
            <div className="info-card">
              <div className="info-icon">📍</div>
              <h3>Location</h3>
              <p>The Shire, Middle-earth<br />(Remote Available)</p>
            </div>
            <div className="info-card">
              <div className="info-icon">✉️</div>
              <h3>Email</h3>
              <p>your.email@middleearth.com</p>
            </div>
            <div className="info-card">
              <div className="info-icon">🔗</div>
              <h3>Connect</h3>
              <div className="social-links">
                <a href="#" className="social-link">GitHub</a>
                <a href="#" className="social-link">LinkedIn</a>
                <a href="#" className="social-link">Twitter</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
