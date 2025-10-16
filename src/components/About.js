import React from 'react';
import './About.css';

function About() {
  return (
    <section id="about" className="about">
      <div className="container">
        <h2 className="section-title">The Chronicle</h2>
        <div className="about-content">
          <div className="about-text">
            <p className="lead-text">
              In the ancient halls of code, where logic meets creativity, I forge digital realms 
              with the precision of elven craftsmanship and the determination of dwarven smiths.
            </p>
            <p>
              My journey began in the misty mountains of curiosity, where I discovered the power 
              of turning ideas into reality through the art of programming. Like the fellowship 
              that ventured forth to accomplish great deeds, I collaborate with teams to build 
              extraordinary digital experiences.
            </p>
            <p>
              With each project, I seek not just to write code, but to craft solutions that stand 
              the test of time—much like the great works of Middle-earth's master craftsmen.
            </p>
          </div>
          <div className="about-stats">
            <div className="stat-item">
              <div className="stat-number">∞</div>
              <div className="stat-label">Lines of Code Written</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">⚔️</div>
              <div className="stat-label">Bugs Vanquished</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">🏆</div>
              <div className="stat-label">Projects Completed</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
