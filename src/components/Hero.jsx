import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, FileText, ArrowRight, Award } from 'lucide-react';
import { resumeData } from '../data/resumeData';
import '../styles/Hero.css';

const roles = [
  "Machine Learning Models",
  "NLP & Intent Recognition Systems",
  "Data Analysis Workflows",
  "AI-Driven Solutions"
];

const Hero = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(150);

  const { fullName, summary, email } = resumeData.personalInfo;

  useEffect(() => {
    const handleTyping = () => {
      const fullRole = roles[roleIndex];
      if (!isDeleting) {
        // Typing
        setCurrentText(fullRole.substring(0, currentText.length + 1));
        setTypingSpeed(100);

        if (currentText === fullRole) {
          // Finished typing, wait before deleting
          setTypingSpeed(2000);
          setIsDeleting(true);
        }
      } else {
        // Deleting
        setCurrentText(fullRole.substring(0, currentText.length - 1));
        setTypingSpeed(50);

        if (currentText === "") {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % roles.length);
        }
      }
    };

    const timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, roleIndex, typingSpeed]);

  const handleScrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Entry animations variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
  };

  return (
    <section id="home" className="hero-section">
      <div className="container hero-container">
        
        {/* Left text column */}
        <motion.div 
          className="hero-content"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div className="hero-badge" variants={itemVariants}>
            <span className="badge-dot" />
            Open for Internships & Projects
          </motion.div>
          
          <motion.h1 className="hero-greeting" variants={itemVariants}>
            Hi, I am <span className="highlight-text">{fullName}</span>
          </motion.h1>

          <motion.div className="hero-role-container" variants={itemVariants}>
            <span className="role-prefix">I build</span>{' '}
            <span className="role-text">{currentText}</span>
            <span className="cursor-blink">|</span>
          </motion.div>

          <motion.p className="hero-summary" variants={itemVariants}>
            {summary}
          </motion.p>

          {/* Action buttons */}
          <motion.div className="hero-actions" variants={itemVariants}>
            <button 
              className="btn btn-primary hero-btn-contact"
              onClick={() => handleScrollTo('contact')}
            >
              Contact Me
              <ArrowRight size={16} />
            </button>
            <button 
              className="btn btn-secondary hero-btn-resume"
              onClick={() => handleScrollTo('resume')}
            >
              View Resume
              <FileText size={16} />
            </button>
          </motion.div>

          {/* Social connections */}
          <motion.div className="hero-socials" variants={itemVariants}>
            <span className="socials-label">Find me on:</span>
            <div className="socials-list">
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="social-icon-btn" aria-label="GitHub">
                <Github size={18} />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-icon-btn" aria-label="LinkedIn">
                <Linkedin size={18} />
              </a>
              <a href="https://hackerrank.com" target="_blank" rel="noopener noreferrer" className="social-icon-btn" aria-label="HackerRank">
                <Award size={18} />
              </a>
              <a href={`mailto:${email}`} className="social-icon-btn" aria-label="Email">
                <Mail size={18} />
              </a>
            </div>
          </motion.div>
        </motion.div>

        {/* Right graphic column representing Data Science / Machine Learning */}
        <motion.div 
          className="hero-graphic"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
        >
          <div className="graphic-glow-under" />
          <svg className="ai-network-svg" viewBox="0 0 500 500" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Draw network lines */}
            <line x1="100" y1="150" x2="250" y2="100" stroke="rgba(108, 99, 255, 0.2)" strokeWidth="2" />
            <line x1="100" y1="150" x2="200" y2="250" stroke="rgba(108, 99, 255, 0.2)" strokeWidth="2" />
            <line x1="250" y1="100" x2="350" y2="150" stroke="rgba(108, 99, 255, 0.2)" strokeWidth="2" />
            <line x1="250" y1="100" x2="200" y2="250" stroke="rgba(108, 99, 255, 0.2)" strokeWidth="2" />
            <line x1="200" y1="250" x2="300" y2="350" stroke="rgba(108, 99, 255, 0.2)" strokeWidth="2" />
            <line x1="200" y1="250" x2="350" y2="150" stroke="rgba(108, 99, 255, 0.2)" strokeWidth="2" />
            <line x1="350" y1="150" x2="400" y2="300" stroke="rgba(108, 99, 255, 0.2)" strokeWidth="2" />
            <line x1="300" y1="350" x2="400" y2="300" stroke="rgba(108, 99, 255, 0.2)" strokeWidth="2" />
            <line x1="300" y1="350" x2="150" y2="380" stroke="rgba(108, 99, 255, 0.2)" strokeWidth="2" />

            {/* Neural Net Layer Node Connections */}
            <motion.circle 
              cx="100" cy="150" r="8" 
              fill="var(--accent-primary)" 
              animate={{ r: [8, 12, 8] }}
              transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
            />
            <motion.circle 
              cx="250" cy="100" r="14" 
              fill="url(#node-gradient-1)" 
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            />
            <motion.circle 
              cx="350" cy="150" r="10" 
              fill="var(--accent-secondary)" 
              animate={{ r: [10, 14, 10] }}
              transition={{ repeat: Infinity, duration: 3.5, ease: "easeInOut", delay: 0.5 }}
            />
            <motion.circle 
              cx="200" cy="250" r="12" 
              fill="url(#node-gradient-2)" 
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
            />
            <motion.circle 
              cx="400" cy="300" r="9" 
              fill="var(--accent-primary)" 
            />
            <motion.circle 
              cx="300" cy="350" r="15" 
              fill="url(#node-gradient-1)" 
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut", delay: 1 }}
            />
            <motion.circle 
              cx="150" cy="380" r="6" 
              fill="var(--accent-secondary)" 
            />

            {/* Floating CSS elements on Node centers */}
            <path d="M 235 90 L 265 110 M 235 110 L 265 90" stroke="rgba(255, 255, 255, 0.4)" strokeWidth="2" />
            <circle cx="200" cy="250" r="4" fill="#fff" />
            <circle cx="300" cy="350" r="5" fill="#fff" />

            {/* Gradients */}
            <defs>
              <linearGradient id="node-gradient-1" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="var(--accent-primary)" />
                <stop offset="100%" stopColor="var(--accent-secondary)" />
              </linearGradient>
              <linearGradient id="node-gradient-2" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="var(--accent-secondary)" />
                <stop offset="100%" stopColor="#fff" />
              </linearGradient>
            </defs>
          </svg>

          {/* Orbiting data items */}
          <div className="floating-metric-card absolute-1 glass-card">
            <span className="metric-tag">Accuracy</span>
            <span className="metric-val">91%</span>
          </div>
          <div className="floating-metric-card absolute-2 glass-card">
            <span className="metric-tag">Latency</span>
            <span className="metric-val">40ms</span>
          </div>
          <div className="floating-metric-card absolute-3 glass-card">
            <span className="metric-tag">DSA</span>
            <span className="metric-val">200+</span>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <div className="scroll-indicator-container" onClick={() => handleScrollTo('about')}>
        <span className="scroll-label">Scroll to Explore</span>
        <motion.div 
          className="scroll-mouse"
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
        >
          <div className="scroll-wheel" />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
