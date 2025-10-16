import React from 'react';
import './About.css';

const About = () => {
  return (
    <section className="about" id="about">
      <div className="parchment">
        <div className="content-container">
          <h2 className="section-title">The Fellowship Begins</h2>
          <div className="about-content">
            <div className="about-text">
              <p className="quote">
                "All we have to decide is what to do with the time that is given us."
              </p>
              <p className="description">
                Like Frodo embarking on his journey from the Shire, I began my quest in the realm of 
                web development with curiosity and determination. Through mountains of code and valleys 
                of debugging, I've honed my craft in creating digital experiences that bring magic to the web.
              </p>
              <p className="description">
                My fellowship consists of modern technologies and timeless principles of clean code. 
                Together, we venture forth to build applications that stand the test of time, much like 
                the tales of Middle-earth.
              </p>
            </div>
            <div className="journey-map">
              <div className="map-point">
                <div className="point"></div>
                <span>The Shire - Beginnings</span>
              </div>
              <div className="map-line"></div>
              <div className="map-point">
                <div className="point"></div>
                <span>Rivendell - Learning</span>
              </div>
              <div className="map-line"></div>
              <div className="map-point">
                <div className="point"></div>
                <span>Mordor - Challenges</span>
              </div>
              <div className="map-line"></div>
              <div className="map-point">
                <div className="point active"></div>
                <span>Master of Code</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
