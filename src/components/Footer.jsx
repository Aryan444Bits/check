import React from 'react';
import { ArrowUp, Github, Linkedin, Mail, Phone, Award } from 'lucide-react';
import '../styles/Footer.css';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const handleNavClick = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="footer">
      <div className="container footer-container">
        
        {/* Top section */}
        <div className="footer-top">
          {/* Logo & Brief info */}
          <div className="footer-info">
            <div className="footer-logo" onClick={scrollToTop}>
              <span className="logo-brackets">&lt;</span>
              <span className="logo-text">SD</span>
              <span className="logo-brackets">/&gt;</span>
            </div>
            <p className="footer-description">
              AI & Data Science undergraduate engineering premium intelligence-driven solutions.
            </p>
          </div>

          {/* Quick Links */}
          <div className="footer-links-group">
            <h4 className="footer-title">Navigation</h4>
            <ul className="footer-links">
              <li><button onClick={() => handleNavClick('home')}>Home</button></li>
              <li><button onClick={() => handleNavClick('about')}>About</button></li>
              <li><button onClick={() => handleNavClick('skills')}>Skills</button></li>
              <li><button onClick={() => handleNavClick('projects')}>Projects</button></li>
              <li><button onClick={() => handleNavClick('experience')}>Experience</button></li>
            </ul>
          </div>
          
          <div className="footer-links-group">
            <h4 className="footer-title">Academic & Awards</h4>
            <ul className="footer-links">
              <li><button onClick={() => handleNavClick('education')}>Education</button></li>
              <li><button onClick={() => handleNavClick('certifications')}>Certifications</button></li>
              <li><button onClick={() => handleNavClick('achievements')}>Achievements</button></li>
              <li><button onClick={() => handleNavClick('resume')}>Resume Preview</button></li>
              <li><button onClick={() => handleNavClick('contact')}>Contact</button></li>
            </ul>
          </div>

          {/* Social Links */}
          <div className="footer-socials-group">
            <h4 className="footer-title">Connect</h4>
            <div className="footer-socials">
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <Github size={20} />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                <Linkedin size={20} />
              </a>
              <a href="https://hackerrank.com" target="_blank" rel="noopener noreferrer" aria-label="HackerRank">
                <Award size={20} />
              </a>
              <a href="mailto:Saurabhdwivedi6486@gmail.com" aria-label="Email">
                <Mail size={20} />
              </a>
              <a href="tel:+917887262513" aria-label="Phone">
                <Phone size={20} />
              </a>
            </div>
            <p className="footer-contact-info">Guna, Madhya Pradesh, India</p>
          </div>
        </div>

        <div className="footer-divider" />

        {/* Bottom section */}
        <div className="footer-bottom">
          <p className="copyright">
            &copy; {new Date().getFullYear()} Saurabh Dwivedi. All rights reserved.
          </p>
          <button 
            className="back-to-top-btn" 
            onClick={scrollToTop}
            aria-label="Back to Top"
          >
            Back to Top
            <ArrowUp size={16} className="arrow-icon" />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
