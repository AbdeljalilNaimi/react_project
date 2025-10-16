import React from 'react';
import './Skills.css';

const Skills = () => {
  const skills = [
    { name: 'React', power: 95, icon: '⚛️' },
    { name: 'JavaScript', power: 90, icon: '📜' },
    { name: 'CSS/SASS', power: 85, icon: '🎨' },
    { name: 'Node.js', power: 80, icon: '🌲' },
    { name: 'TypeScript', power: 75, icon: '📘' },
    { name: 'Git', power: 85, icon: '🔱' },
  ];

  return (
    <section className="skills" id="skills">
      <div className="skills-container">
        <h2 className="section-title">Powers of the Ring Bearer</h2>
        <p className="skills-intro">
          Like the One Ring bestowed power upon its bearer, these technologies empower me to forge digital realms
        </p>
        <div className="skills-grid">
          {skills.map((skill, index) => (
            <div key={index} className="skill-card">
              <div className="skill-icon">{skill.icon}</div>
              <h3>{skill.name}</h3>
              <div className="power-bar">
                <div 
                  className="power-level" 
                  style={{ width: `${skill.power}%` }}
                >
                  <span className="power-text">{skill.power}%</span>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="ring-inscription">
          <p className="inscription-text">
            One Dev to code them all, One Dev to style them,<br/>
            One Dev to debug them all, and in the browser bind them
          </p>
        </div>
      </div>
    </section>
  );
};

export default Skills;
