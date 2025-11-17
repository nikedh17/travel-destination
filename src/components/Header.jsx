import React from 'react';
import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="header-overlay">
        <h1 className="header-title">My Dream Destinations</h1>
        <p className="tagline">Exploring the World, One Dream at a Time</p>
        <div className="scroll-indicator">
          <span>↓</span>
        </div>
      </div>
    </header>
  );
};

export default Header;