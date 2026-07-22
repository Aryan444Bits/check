import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Briefcase, Award, Code2, Calendar } from 'lucide-react';
import { resumeData } from '../data/resumeData';
import '../styles/About.css';

const About = () => {
  const { summary, location } = resumeData.personalInfo;
  
  // Calculate facts based on actual resume data
  const facts = [
    {
      icon: <BookOpen size={22} className="fact-icon-inner" />,
      title: "B.Tech Student",
      desc: "Specializing in AI & Data Science (2023 - 2027)"
    },
    {
      icon: <Briefcase size={22} className="fact-icon-inner" />,
      title: "Data Science Intern",
      desc: "Codec Technologies Pvt. Ltd."
    },
    {
      icon: <Award size={22} className="fact-icon-inner" />,
      title: "Hackathon Competitor",
      desc: "Collaborated in 3 hackathons under tight deadlines"
    },
    {
      icon: <Code2 size={22} className="fact-icon-inner" />,
      title: "DSA Solver",
      desc: "Solved 200+ problems on coding platforms"
    }
  ];

  return (
    <section id="about" className="section about-section">
      <div className="container">
        <h2 className="section-title">About Me</h2>

        <div className="about-grid">
          {/* Left Column: Premium SVG Placeholder & Stats */}
          <motion.div 
            className="about-visual"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <div className="avatar-container glass-card">
              {/* Abstract avatar mockup using stylized vectors */}
              <svg viewBox="0 0 100 100" fill="none" className="abstract-avatar-svg">
                <defs>
                  <linearGradient id="avatar-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="var(--accent-primary)" />
                    <stop offset="100%" stopColor="var(--accent-secondary)" />
                  </linearGradient>
                </defs>
                <circle cx="50" cy="50" r="46" stroke="url(#avatar-grad)" strokeWidth="1.5" strokeDasharray="5,3" />
                <circle cx="50" cy="40" r="16" fill="rgba(255, 255, 255, 0.05)" stroke="var(--accent-secondary)" strokeWidth="1" />
                <path d="M22,78 C22,63 32,58 50,58 C68,58 78,63 78,78" fill="rgba(255, 255, 255, 0.05)" stroke="var(--accent-primary)" strokeWidth="1" />
                
                {/* Floating nodes representing neural architecture in background */}
                <circle cx="20" cy="30" r="2" fill="var(--accent-secondary)" />
                <circle cx="80" cy="35" r="2.5" fill="var(--accent-primary)" />
                <line x1="20" y1="30" x2="34" y2="40" stroke="rgba(255,255,255,0.1)" strokeWidth="0.5" />
                <line x1="80" y1="35" x2="66" y2="40" stroke="rgba(255,255,255,0.1)" strokeWidth="0.5" />
              </svg>
              
              {/* Highlight Overlay Text */}
              <div className="avatar-tag">
                <span className="avatar-tag-text">AI / ML Engineer</span>
              </div>
            </div>
            
            <div className="brief-location">
              <Calendar size={16} />
              <span>Based in: {location}</span>
            </div>
          </motion.div>

          {/* Right Column: Bio Summary & Quick Facts Cards */}
          <motion.div 
            className="about-details"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.2 }}
          >
            <div className="bio-block">
              <h3>Empowering Intelligence Through Data</h3>
              <p className="bio-text">
                I am a focused Artificial Intelligence & Data Science student at Jaypee University of Engineering and Technology. With a solid foundation in Machine Learning, Natural Language Processing, and Data Structures, I specialize in analyzing large datasets, engineering feature sets, and designing intelligent prediction systems.
              </p>
              <p className="bio-text">
                During my internship at Codec Technologies, I automated data preprocessing workflows and trained accurate models on 10,000+ records. I love building practical AI applications and solving complex algorithmic challenges.
              </p>
            </div>

            {/* Quick Facts Grid */}
            <div className="facts-grid">
              {facts.map((fact, index) => (
                <motion.div 
                  key={index}
                  className="fact-card glass-card"
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.2 }}
                >
                  <div className="fact-icon">{fact.icon}</div>
                  <div className="fact-info">
                    <h4>{fact.title}</h4>
                    <p>{fact.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
