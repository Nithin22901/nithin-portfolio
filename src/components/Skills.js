import React from 'react';
import '../styles/Skills.css';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const Skills = () => {
  const [titleRef, titleVisible] = useScrollAnimation();
  const [skillsRef, skillsVisible] = useScrollAnimation();
  const [certsRef, certsVisible] = useScrollAnimation();

  const skillCategories = [
    {
      title: "Frontend",
      skills: ["React.js", "Vue.js", "HTML5", "CSS3", "JavaScript"]
    },
    {
      title: "Backend",
      skills: ["Node.js", "Odoo", "MySQL", "SQL"]
    },
    {
      title: "Tools",
      skills: ["VS Code", "Kiro AI Assistant", "Postman/API Testing", "MySQL Workbench"]
    },
    {
      title: "AI Tools",
      skills: ["ChatGPT (Code assistance)", "Claude AI (Code explanation)", "Perplexity AI (Technical research)", "Amazon Q (AI-assisted development)"]
    },
    {
      title: "Languages",
      skills: ["English", "Tamil"]
    }
  ];

  const certifications = [
    "Oracle Java - ISQL Global",
    "SQL & PL/SQL - ISQL Global",
    "Cybersecurity & Ethical Hacking Workshop - NIIT",
    "JavaScript Course - INLUSTRO Pvt Ltd"
  ];

  return (
    <section id="skills" className="skills">
      <div className="container">
        <h2 ref={titleRef} className={`section-title ${titleVisible ? 'animate-fade-in' : ''}`}>
          Skills & Expertise
        </h2>
        
        <div ref={skillsRef} className={`skills-grid ${skillsVisible ? 'animate-grid' : ''}`}>
          {skillCategories.map((category, index) => (
            <div 
              key={index} 
              className="skill-category"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <h3 className="category-title">{category.title}</h3>
              <div className="skills-list">
                {category.skills.map((skill, idx) => (
                  <div key={idx} className="skill-item">
                    <span className="skill-name">{skill}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div ref={certsRef} className={`certifications ${certsVisible ? 'animate-slide-up' : ''}`}>
          <h3 className="subsection-title">Professional Certificates</h3>
          <div className="cert-grid">
            {certifications.map((cert, index) => (
              <div 
                key={index} 
                className="cert-item"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                  <polyline points="22 4 12 14.01 9 11.01"></polyline>
                </svg>
                <span>{cert}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
