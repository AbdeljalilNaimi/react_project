import React from 'react';
import './Projects.css';

const Projects = () => {
  const projects = [
    {
      title: 'The Quest for Data',
      description: 'A full-stack application that journeys through vast databases to retrieve sacred information. Built with React and Node.js, it serves data faster than an eagle to Mordor.',
      tech: ['React', 'Node.js', 'MongoDB'],
      status: 'Completed'
    },
    {
      title: 'The Responsive Realm',
      description: 'A mobile-first website that adapts like Gandalf\'s wisdom to any device size. Features smooth animations and enchanting user experiences.',
      tech: ['React', 'CSS3', 'JavaScript'],
      status: 'Completed'
    },
    {
      title: 'The API of Power',
      description: 'A RESTful API that connects different realms of the application. Secure, scalable, and powerful enough to unite the free peoples of Middle-earth.',
      tech: ['Express', 'PostgreSQL', 'JWT'],
      status: 'In Progress'
    }
  ];

  return (
    <section className="projects" id="projects">
      <div className="projects-container">
        <h2 className="section-title">The Chronicles of Code</h2>
        <p className="projects-intro">
          Great quests I have undertaken in the realm of web development
        </p>
        <div className="projects-grid">
          {projects.map((project, index) => (
            <div key={index} className="project-card">
              <div className="card-header">
                <h3>{project.title}</h3>
                <span className={`status ${project.status.toLowerCase().replace(' ', '-')}`}>
                  {project.status}
                </span>
              </div>
              <p className="project-description">{project.description}</p>
              <div className="tech-stack">
                {project.tech.map((tech, i) => (
                  <span key={i} className="tech-badge">{tech}</span>
                ))}
              </div>
              <div className="project-footer">
                <button className="view-project">View Quest</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
