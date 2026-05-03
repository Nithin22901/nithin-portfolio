import React from 'react';
import '../styles/Projects.css';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const Projects = () => {
  const [titleRef, titleVisible] = useScrollAnimation();
  const [project1Ref, project1Visible] = useScrollAnimation();
  const [project2Ref, project2Visible] = useScrollAnimation();
  const [project3Ref, project3Visible] = useScrollAnimation();

  const projects = [
    {
      title: "TVS Certified Enterprise Application",
      description: "Developed and integrated responsive frontend modules and backend APIs with secure authentication and database connectivity following enterprise development standards.",
      technologies: ["React.js", "Node.js", "REST API", "Authentication", "Database"]
    },
    {
      title: "Retail Shop Management System (Odoo ERP)",
      description: "Built and customized an ERP-based retail management module with inventory tracking, billing, customer management, and role-based access control.",
      technologies: ["Odoo", "Python", "XML", "PostgreSQL", "ERP"]
    },
    {
      title: "E-Commerce Web Application",
      description: "Developed a full-stack e-commerce platform with product management, cart functionality, REST API integration, and secure JWT-based authentication.",
      technologies: ["React.js", "Node.js", "Express", "MongoDB", "JWT", "REST API"]
    }
  ];

  const refs = [project1Ref, project2Ref, project3Ref];
  const visibles = [project1Visible, project2Visible, project3Visible];

  return (
    <section id="projects" className="projects">
      <div className="container">
        <h2 ref={titleRef} className={`section-title ${titleVisible ? 'animate-fade-in' : ''}`}>
          Featured Projects
        </h2>
        <div className="projects-grid">
          {projects.map((project, index) => (
            <div 
              key={index} 
              ref={refs[index]}
              className={`project-card ${visibles[index] ? 'animate-scale-in' : ''}`}
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <div className="project-number">0{index + 1}</div>
              <h3 className="project-title">{project.title}</h3>
              <p className="project-description">{project.description}</p>
              <div className="project-tech">
                {project.technologies.map((tech, idx) => (
                  <span key={idx} className="tech-tag">{tech}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
