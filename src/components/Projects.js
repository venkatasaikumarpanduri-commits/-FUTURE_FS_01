import React from 'react';

const projects = [
  {
    title: 'Personal Portfolio Website',
    description: 'A professional portfolio website built with React.js to showcase skills, projects and experience.',
    tech: ['React', 'CSS', 'JavaScript'],
    link: '#'
  }
];

function Projects() {
  return (
    <section className="projects" id="projects">
      <h2 className="section-title">My Projects</h2>
      <div className="projects-grid">
        {projects.map((project, i) => (
          <div className="project-card" key={i}>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <div className="tech-tags">
              {project.tech.map((t, j) => (
                <span key={j} className="tag">{t}</span>
              ))}
            </div>
            <a href={project.link} className="btn">View Project</a>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;