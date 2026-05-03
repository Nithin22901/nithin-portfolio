import React from 'react';
import '../styles/About.css';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const About = () => {
  const [titleRef, titleVisible] = useScrollAnimation();
  const [textRef, textVisible] = useScrollAnimation();
  const [statsRef, statsVisible] = useScrollAnimation();

  return (
    <section id="about" className="about">
      <div className="container">
        <h2 ref={titleRef} className={`section-title ${titleVisible ? 'animate-fade-in' : ''}`}>
          About Me
        </h2>
        <div className="about-content">
          <div ref={textRef} className={`about-text ${textVisible ? 'animate-slide-up' : ''}`}>
            <p className="about-intro">
              Computer Science graduate with 1 year of professional experience in web development and ERP systems.
            </p>
            <p>
              I specialize in building responsive frontend applications using modern frameworks like React.js and Vue.js, 
              coupled with backend technologies including Node.js, SQL, and Java. My experience spans across developing 
              customized Odoo ERP modules and creating full-stack web applications.
            </p>
            <p>
              I actively leverage AI tools to enhance development productivity, debugging efficiency, and solution optimization. 
              Passionate about learning modern technologies and continuously improving my skills to build scalable, 
              high-performance applications.
            </p>
            
            <div ref={statsRef} className={`about-stats ${statsVisible ? 'animate-stats' : ''}`}>
              <div className="stat-item" style={{ animationDelay: '0.1s' }}>
                <h3>1+</h3>
                <p>Years Experience</p>
              </div>
              <div className="stat-item" style={{ animationDelay: '0.2s' }}>
                <h3>10+</h3>
                <p>Projects Completed</p>
              </div>
              <div className="stat-item" style={{ animationDelay: '0.3s' }}>
                <h3>4+</h3>
                <p>Certifications</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
