import React from 'react';
import './Projects.css';

function Projects() {
  const projects = [
    {
      title: 'The Quest for Data',
      description: 'A full-stack application that traverses the realms of big data, bringing order to chaos with elegant algorithms and powerful visualizations.',
      tech: ['React', 'Node.js', 'MongoDB'],
      status: 'Completed'
    },
    {
      title: 'Fortress of Authentication',
      description: 'A secure authentication system forged in the fires of cybersecurity, protecting user data with the strength of mithril.',
      tech: ['JWT', 'bcrypt', 'Express'],
      status: 'Completed'
    },
    {
      title: 'The Fellowship App',
      description: 'A collaborative platform where teams unite to accomplish great feats, featuring real-time communication and task management.',
      tech: ['React', 'Socket.io', 'Redux'],
      status: 'In Progress'
    },
    {
      title: 'Chronicles of E-commerce',
      description: 'An online marketplace that brings the bazaars of distant lands to your doorstep, complete with payment integration and inventory management.',
      tech: ['Next.js', 'Stripe', 'PostgreSQL'],
      status: 'Completed'
    }
  ];

  return (
    <section id="quests" className="projects">
      <div className="container">
        <h2 className="section-title">Epic Quests</h2>
        <p className="section-subtitle">
          Legendary projects forged in the fires of dedication
        </p>
        <div className="projects-grid">
          {projects.map((project, index) => (
            <div key={index} className="project-card">
              <div className="project-header">
                <h3 className="project-title">{project.title}</h3>
                <span className={`project-status ${project.status.toLowerCase().replace(' ', '-')}`}>
                  {project.status}
                </span>
              </div>
              <p className="project-description">{project.description}</p>
              <div className="project-tech">
                {project.tech.map((tech, techIndex) => (
                  <span key={techIndex} className="tech-tag">{tech}</span>
                ))}
              </div>
              <div className="project-overlay"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
