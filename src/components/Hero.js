import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <div className="ring-container">
          <div className="ring">
            <div className="ring-inner"></div>
          </div>
        </div>
        <h1 className="hero-title">
          <span className="elvish">One Portfolio to Rule Them All</span>
        </h1>
        <h2 className="hero-name">Your Name</h2>
        <p className="hero-subtitle">
          Web Developer | Code Wizard | Digital Ranger
        </p>
        <div className="scroll-indicator">
          <span>↓</span>
          <p>Begin Your Journey</p>
        </div>
      </div>
      <div className="stars"></div>
    </section>
  );
};

export default Hero;
