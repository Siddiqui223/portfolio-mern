import React from 'react';
import './Contact.css';
import { EMAIL_LINK } from '../utils/contact';

const Contact = () => {
  return (
    <section className="section contact" id="contact" aria-labelledby="contact-heading">
      <div className="container">
        <p className="section-label">Contact</p>

        <div className="contact-inner">
          <h2 className="section-heading contact-heading" id="contact-heading">
            Have something interesting in mind? Let&rsquo;s talk.
          </h2>
          <p className="section-intro contact-intro">
            Whether it&rsquo;s a project, a collaboration, or just a hello
            &mdash; my inbox is open.
          </p>

          <a
            className="contact-email"
            href={EMAIL_LINK}
            target="_blank"
            rel="noopener noreferrer"
          >
            saima.sidd223@gmail.com
          </a>

          <div className="contact-socials" aria-label="Social links">
            <a
              className="text-link"
              href="https://github.com/Siddiqui223"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
            <a
              className="text-link"
              href="https://www.linkedin.com/in/saima223/"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
            <a
              className="text-link"
              href="https://x.com/_saima223"
              target="_blank"
              rel="noopener noreferrer"
            >
              X / Twitter
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
