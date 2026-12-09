import React from 'react';
import './Footer.css';
import VisitorCount from './VisitorCount';
import MusicToggle from './MusicToggle';
import { EMAIL_LINK } from '../utils/contact';

const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-left">
          <p className="footer-name">Saima Siddiqui</p>
          <p className="footer-meta">Mumbai, India</p>
          <div className="footer-extras">
            <VisitorCount />
            <MusicToggle />
          </div>
        </div>

        <div className="footer-right">
          <div className="footer-links" aria-label="Social links">
            <a
              href="https://github.com/Siddiqui223"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-link"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/saima223/"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-link"
            >
              LinkedIn
            </a>
            <a
              href="https://x.com/_saima223"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-link"
            >
              X
            </a>
            <a
              href={EMAIL_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-link"
            >
              Email
            </a>
          </div>
          <p className="footer-copy">&copy; {new Date().getFullYear()} Saima Siddiqui</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
