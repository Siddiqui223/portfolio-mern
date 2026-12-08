import React, { useState } from 'react';
import './Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  return (
    <header className="site-header">
      <div className="container nav-bar">
        <a href="#home" className="nav-wordmark" onClick={closeMenu}>
          Saima Siddiqui
        </a>

        <button
          className="nav-toggle"
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isOpen}
          aria-controls="nav-menu"
          onClick={() => setIsOpen(!isOpen)}
        >
          <span className={`nav-toggle-line ${isOpen ? 'open' : ''}`} />
          <span className={`nav-toggle-line ${isOpen ? 'open' : ''}`} />
        </button>

        <nav
          id="nav-menu"
          className={`nav-menu ${isOpen ? 'open' : ''}`}
          aria-label="Primary"
        >
          <a href="#projects" className="nav-link" onClick={closeMenu}>Projects</a>
          <a href="#about" className="nav-link" onClick={closeMenu}>About</a>
          <a href="#contact" className="nav-link nav-link-contact" onClick={closeMenu}>Contact</a>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
