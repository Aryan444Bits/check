import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Terminal, Brain, Layers, Wrench } from 'lucide-react';
import { resumeData } from '../data/resumeData';
import '../styles/Skills.css';

const categoryIcons = {
  "Programming Languages": <Terminal size={22} />,
  "ML & AI": <Brain size={22} />,
  "Concepts & Architecture": <Layers size={22} />,
  "Tools & Platforms": <Wrench size={22} />
};

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState(resumeData.skills[0].category);

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05
      }
    }
  };

  const skillCardVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5, ease: 'easeOut' }
    }
  };

  return (
    <section id="skills" className="section skills-section">
      <div className="container">
        <h2 className="section-title">Technical Skills</h2>

        {/* Categories Tab Selector */}
        <div className="skills-tabs-container">
          <div className="skills-tabs glass-card">
            {resumeData.skills.map((cat) => {
              const isActive = activeCategory === cat.category;
              return (
                <button
                  key={cat.category}
                  className={`skills-tab-btn ${isActive ? 'active' : ''}`}
                  onClick={() => setActiveCategory(cat.category)}
                >
                  <span className="tab-icon">{categoryIcons[cat.category]}</span>
                  <span className="tab-label">{cat.category}</span>
                  {isActive && (
                    <motion.div
                      layoutId="activeTabBg"
                      className="active-tab-glow"
                      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Skills Cards Grid */}
        <motion.div
          className="skills-grid"
          key={activeCategory} // Force re-animation on tab swap
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {resumeData.skills
            .find((cat) => cat.category === activeCategory)
            .items.map((skill) => (
              <motion.div
                key={skill.name}
                className="skill-card glass-card"
                variants={skillCardVariants}
                whileHover={{ scale: 1.02, y: -2 }}
                transition={{ duration: 0.2 }}
              >
                <div className="skill-info">
                  <span className="skill-name">{skill.name}</span>
                  <span className="skill-percentage">{skill.level}%</span>
                </div>
                {/* Progress bar container */}
                <div className="skill-progress-bg">
                  <motion.div
                    className="skill-progress-bar"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: "easeOut" }}
                  />
                </div>
              </motion.div>
            ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
