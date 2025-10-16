import React, { useState } from 'react';
import './Navigation.css';

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsOpen(false);
    }
  };

  return (
    <nav className="navigation">
      <div className="nav-container">
        <div className="nav-brand" onClick={() => scrollToSection('home')}>
          <span className="ring-icon">💍</span>
          <span className="brand-text">One Portfolio</span>
        </div>
        <button className="nav-toggle" onClick={() => setIsOpen(!isOpen)}>
          <span></span>
          <span></span>
          <span></span>
        </button>
        <ul className={`nav-menu ${isOpen ? 'active' : ''}`}>
          <li onClick={() => scrollToSection('home')}>Home</li>
          <li onClick={() => scrollToSection('about')}>Journey</li>
          <li onClick={() => scrollToSection('skills')}>Powers</li>
          <li onClick={() => scrollToSection('projects')}>Chronicles</li>
          <li onClick={() => scrollToSection('contact')}>Council</li>
        </ul>
      </div>
    </nav>
  );
};

export default Navigation;
