import React from 'react';
import './Hero.css';

function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1 className="hero-title">
          <span className="title-line">The Fellowship of</span>
          <span className="title-name">Your Name</span>
        </h1>
        <p className="hero-subtitle">
          Full Stack Developer | Code Wizard | Digital Craftsman
        </p>
        <p className="hero-quote">
          "Not all those who wander are lost"
        </p>
        <div className="hero-buttons">
          <a href="#quests" className="btn btn-primary">View Quests</a>
          <a href="#contact" className="btn btn-secondary">Send Raven</a>
        </div>
      </div>
      <div className="hero-overlay"></div>
    </section>
  );
}

export default Hero;
