import React from 'react';
import './About.css';

const skills = [
  'JavaScript',
  'React',
  'Node.js',
  'Express',
  'MongoDB',
  'Java',
  'Python',
  'Selenium',
  'HTML & CSS',
  'Tailwind CSS',
  'Git & GitHub',
];

const About = () => {
  return (
    <section className="section about" id="about" aria-labelledby="about-heading">
      <div className="container">
        <p className="section-label">About</p>

        <div className="about-layout">
          <div className="about-main">
            <h2 className="section-heading" id="about-heading">
              A little about me.
            </h2>
            <div className="about-text">
              <p>
                I&rsquo;m Saima Siddiqui, a full-stack developer and technical
                trainer based in Mumbai, India. I enjoy the process of taking an
                idea and shaping it into something people can actually use in
                the browser.
              </p>
              <p>
                On the development side, I work across the stack &mdash; from
                building interfaces with React to writing backend logic with
                Node.js, Express, and Java. I like understanding how things work
                end to end, not just the surface.
              </p>
              <p>
                I also work as a technical trainer, which has become one of the
                most rewarding parts of what I do. Teaching pushes me to explain
                clearly, think deeply, and keep learning alongside the people I
                work with.
              </p>
            </div>
          </div>

          <div className="about-side">
            <div className="about-block">
              <h3 className="about-block-title">Technologies I work with</h3>
              <ul className="skills-list">
                {skills.map((skill) => (
                  <li className="skill-item" key={skill}>{skill}</li>
                ))}
              </ul>
            </div>

            <div className="about-block">
              <h3 className="about-block-title">Currently exploring</h3>
              <p className="about-block-text">
                Web3 concepts and building small projects to keep sharpening my
                full-stack skills.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
