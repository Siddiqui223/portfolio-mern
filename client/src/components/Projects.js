import React from 'react';
import './Projects.css';

const projects = [
  {
    name: 'DevSync',
    label: 'Open source contribution',
    description:
      'Improved client-side navigation for DevSync, an open-source developer collaboration platform. My merged pull request replaced full page reloads with Next.js routing and prefetching, and kept the shared header persistent across page transitions.',
    tech: ['Next.js', 'React'],
    repo: 'https://github.com/Hussain-hamim/DevSync',
    pr: 'https://github.com/Hussain-hamim/DevSync/pull/26',
    live: 'https://devsyncdotdev.vercel.app',
  },
  {
    name: 'Quiz Web App',
    label: 'Project',
    description:
      'A quiz web application with user registration/login, category-based quizzes, random and difficulty-based question selection, and score results. Built using a Java Servlet + JSP MVC structure with a MySQL database.',
    tech: ['Java', 'JSP', 'Servlets', 'MySQL', 'Maven'],
    repo: 'https://github.com/Siddiqui223/Quiz-webapp',
    pr: null,
    live: null,
  },
  {
    name: 'Newsletter Signup',
    label: 'Project',
    description:
      'A signup page that collects subscriber details and adds them to a Mailchimp audience through the Mailchimp API. Handles success and failure responses on the server.',
    tech: ['Node.js', 'Express', 'Mailchimp API'],
    repo: 'https://github.com/Siddiqui223/Newsletter-Signup',
    pr: null,
    live: 'https://newsletter-signup-mcnt.onrender.com/',
  },
  {
    name: 'Vibe Coding',
    label: 'Project',
    description:
      'A small React app that generates excuses by category (office, college, family, friends), shows a believability rating, and lets you copy the result.',
    tech: ['React', 'Vite', 'JavaScript'],
    repo: 'https://github.com/Siddiqui223/vibe-coding',
    pr: null,
    live: 'https://vibe-codingg.vercel.app/',
  },
  {
    name: 'Mini-Projects',
    label: 'Collection',
    description:
      'A collection of small front-end projects built to practice HTML, CSS, and JavaScript — including a Simon game, drum kit, QR code generator, to-do app, countdown timer, and more. Each project has its own live demo.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    repo: 'https://github.com/Siddiqui223/Mini-Projects',
    pr: null,
    live: null,
  },
];

const Projects = () => {
  return (
    <section className="section projects" id="projects" aria-labelledby="projects-heading">
      <div className="container">
        <p className="section-label">Selected work</p>
        <div className="projects-header">
          <h2 className="section-heading" id="projects-heading">
            Things I&rsquo;ve built &amp; contributed to.
          </h2>
          <p className="section-intro">
            A small selection of projects and contributions that reflect what I
            like working on. Each one taught me something different.
          </p>
        </div>

        <div className="projects-list">
          {projects.map((project) => (
            <article className="project-item" key={project.name}>
              <div className="project-meta">
                <span className="project-index-label">{project.label}</span>
                <p className="project-tech">{project.tech.join(' · ')}</p>
              </div>

              <div className="project-body">
                <h3 className="project-name">{project.name}</h3>
                <p className="project-description">{project.description}</p>
                <div className="project-links">
                  {project.pr && (
                    <a
                      className="text-link project-link"
                      href={project.pr}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Merged PR <span aria-hidden="true">&#8599;</span>
                    </a>
                  )}
                  {project.repo && (
                    <a
                      className="text-link project-link"
                      href={project.repo}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Source <span aria-hidden="true">&#8599;</span>
                    </a>
                  )}
                  {project.live && (
                    <a
                      className="text-link project-link"
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Live <span aria-hidden="true">&#8599;</span>
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
