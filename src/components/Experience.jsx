import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Briefcase, Award, CheckCircle2 } from 'lucide-react';
import { resumeData } from '../data/resumeData';
import '../styles/Experience.css';

const Experience = () => {
  const experiences = resumeData.experience;

  if (!experiences || experiences.length === 0) return null;

  return (
    <section id="experience" className="section experience-section">
      <div className="container">
        <h2 className="section-title">Work Experience</h2>

        <div className="experience-timeline">
          {/* Vertical line indicator */}
          <div className="timeline-line" />

          {experiences.map((exp, index) => (
            <div key={index} className="timeline-item">
              
              {/* Timeline bubble node */}
              <div className="timeline-node-container">
                <motion.div 
                  className="timeline-node"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.5, type: 'spring' }}
                >
                  <Briefcase size={16} />
                </motion.div>
              </div>

              {/* Experience Card content */}
              <motion.div 
                className="timeline-content glass-card"
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, ease: 'easeOut', delay: index * 0.1 }}
              >
                <div className="experience-header">
                  <div className="exp-meta-left">
                    <h3 className="exp-role">{exp.role}</h3>
                    <h4 className="exp-company">{exp.company}</h4>
                    {exp.type && (
                      <span className="exp-type-badge">
                        <Award size={12} />
                        {exp.type}
                      </span>
                    )}
                  </div>
                  <div className="exp-meta-right">
                    <div className="exp-duration">
                      <Calendar size={14} />
                      {exp.duration}
                    </div>
                  </div>
                </div>

                {/* Point details */}
                <ul className="exp-points">
                  {exp.points.map((point, idx) => (
                    <li key={idx}>
                      <CheckCircle2 size={16} className="point-bullet-icon" />
                      <p className="point-text">{point}</p>
                    </li>
                  ))}
                </ul>

                {/* Technologies used in internship */}
                {exp.techStack && (
                  <div className="exp-tech-stack">
                    <span className="tech-stack-label">Key Skills:</span>
                    <div className="exp-tech-tags">
                      {exp.techStack.map((tech) => (
                        <span key={tech} className="exp-tech-tag">{tech}</span>
                      ))}
                    </div>
                  </div>
                )}
              </motion.div>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
