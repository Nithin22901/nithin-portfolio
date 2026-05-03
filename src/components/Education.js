import React from 'react';
import '../styles/Education.css';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const Education = () => {
  const [titleRef, titleVisible] = useScrollAnimation();
  const [cardRef, cardVisible] = useScrollAnimation();

  return (
    <section id="education" className="education">
      <div className="container">
        <h2 ref={titleRef} className={`section-title ${titleVisible ? 'animate-fade-in' : ''}`}>
          Education
        </h2>
        <div ref={cardRef} className={`education-card ${cardVisible ? 'animate-scale-in' : ''}`}>
          <div className="education-icon">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 10v6M2 10l10-5 10 5-10 5z"></path>
              <path d="M6 12v5c3 3 9 3 12 0v-5"></path>
            </svg>
          </div>
          <div className="education-content">
            <h3>Saranathan College Of Engineering</h3>
            <p className="degree">Bachelor of Engineering - Computer Science</p>
            <p className="cgpa">CGPA: 8.23</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
