import React from 'react';
import './Skills.css';

function Skills() {
  const skills = [
    { name: 'React', icon: '⚡', description: 'The Ring of Power' },
    { name: 'JavaScript', icon: '📜', description: 'Ancient Scrolls' },
    { name: 'Node.js', icon: '🌲', description: 'Forest of Fangorn' },
    { name: 'Python', icon: '🐍', description: 'Serpent Tongue' },
    { name: 'CSS/Sass', icon: '🎨', description: 'Art of the Elves' },
    { name: 'Git', icon: '⚔️', description: 'Blade of Version Control' },
    { name: 'MongoDB', icon: '📚', description: 'Library of Alexandria' },
    { name: 'Docker', icon: '🏰', description: 'Fortress of Containers' },
  ];

  return (
    <section id="powers" className="skills">
      <div className="container">
        <h2 className="section-title">Powers & Abilities</h2>
        <p className="section-subtitle">
          The tools and magics I wield in the realm of development
        </p>
        <div className="skills-grid">
          {skills.map((skill, index) => (
            <div key={index} className="skill-card">
              <div className="skill-icon">{skill.icon}</div>
              <h3 className="skill-name">{skill.name}</h3>
              <p className="skill-description">{skill.description}</p>
              <div className="skill-glow"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
