import React from 'react';
import '../styles/Experience.css';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const Experience = () => {
  const [titleRef, titleVisible] = useScrollAnimation();
  const [timeline1Ref, timeline1Visible] = useScrollAnimation();
  const [timeline2Ref, timeline2Visible] = useScrollAnimation();

  const experiences = [
    {
      company: "BONBLOC TECHNOLOGIES",
      role: "Odoo and Web Developer",
      period: "June 2024 - November 2024 (6 Months)",
      responsibilities: [
        "Customized and developed Odoo ERP modules based on business requirements",
        "Developed UI components using HTML, CSS, XML, and JavaScript",
        "Participated in real-time client project development and testing"
      ]
    },
    {
      company: "TIBURA SOLUTIONS",
      role: "Frontend Developer",
      period: "September 2025 - February 2026 (6 Months)",
      responsibilities: [
        "Developed responsive web applications using React.js and Vue.js",
        "Integrated REST APIs and handled frontend-backend communication",
        "Improved performance and resolved production-level issues",
        "Utilized AI tools for code optimization, debugging, documentation, and rapid development"
      ]
    }
  ];

  const refs = [timeline1Ref, timeline2Ref];
  const visibles = [timeline1Visible, timeline2Visible];

  return (
    <section id="experience" className="experience">
      <div className="container">
        <h2 ref={titleRef} className={`section-title ${titleVisible ? 'animate-fade-in' : ''}`}>
          Professional Experience
        </h2>
        <div className="timeline">
          {experiences.map((exp, index) => (
            <div 
              key={index} 
              ref={refs[index]}
              className={`timeline-item ${visibles[index] ? 'animate-slide-left' : ''}`}
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="timeline-marker"></div>
              <div className="timeline-content">
                <h3 className="company-name">{exp.company}</h3>
                <h4 className="role-title">{exp.role}</h4>
                <p className="period">{exp.period}</p>
                <ul className="responsibilities">
                  {exp.responsibilities.map((resp, idx) => (
                    <li key={idx}>{resp}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
