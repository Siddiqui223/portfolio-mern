import React from 'react';
import './Hero.css';
import { EMAIL_LINK } from '../utils/contact';

const Hero = () => {
  return (
    <section className="hero" id="home" aria-label="Introduction">
      <div className="container hero-inner">
        <p className="hero-eyebrow">Mumbai, India</p>

        <h1 className="hero-title">
          Hey, I&rsquo;m Saima.
        </h1>

        <p className="hero-lead">
          I&rsquo;m a full-stack developer and technical trainer. I like building
          web applications that are useful, understandable, and well put
          together &mdash; and I enjoy helping others learn to build them too.
        </p>

        <div className="hero-links" aria-label="Social and contact links">
          <a
            className="hero-link"
            href="https://github.com/Siddiqui223"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
            <span className="hero-link-arrow" aria-hidden="true"> &#8599;</span>
          </a>
          <a
            className="hero-link"
            href="https://www.linkedin.com/in/saima223/"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
            <span className="hero-link-arrow" aria-hidden="true"> &#8599;</span>
          </a>
          <a
            className="hero-link"
            href="https://x.com/_saima223"
            target="_blank"
            rel="noopener noreferrer"
          >
            X / Twitter
            <span className="hero-link-arrow" aria-hidden="true"> &#8599;</span>
          </a>
          <a
            className="hero-link"
            href={EMAIL_LINK}
            target="_blank"
            rel="noopener noreferrer"
          >
            Email
            <span className="hero-link-arrow" aria-hidden="true"> &#8599;</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
