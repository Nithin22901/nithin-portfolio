import React from 'react';
import '../styles/Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <p>&copy; {new Date().getFullYear()} Nithin T. All rights reserved.</p>
        <p className="footer-tagline">Built with React.js</p>
      </div>
    </footer>
  );
};

export default Footer;
