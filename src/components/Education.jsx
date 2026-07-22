import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Calendar, MapPin, BookOpen } from 'lucide-react';
import { resumeData } from '../data/resumeData';
import '../styles/Education.css';

const Education = () => {
  const educations = resumeData.education;

  return (
    <section id="education" className="section education-section">
      <div className="container">
        <h2 className="section-title">Education</h2>

        <div className="education-timeline">
          <div className="edu-line" />

          {educations.map((edu, index) => (
            <div key={index} className="edu-timeline-item">
              
              {/* Timeline Cap node */}
              <div className="edu-node-container">
                <motion.div 
                  className="edu-node"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.5, type: 'spring' }}
                >
                  <GraduationCap size={18} />
                </motion.div>
              </div>

              {/* Education Content Card */}
              <motion.div 
                className="edu-content glass-card"
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, ease: 'easeOut', delay: index * 0.1 }}
              >
                <div className="edu-header">
                  <div className="edu-meta-left">
                    <h3 className="edu-degree">{edu.degree}</h3>
                    <h4 className="edu-institution">{edu.institution}</h4>
                  </div>
                  <div className="edu-meta-right">
                    <div className="edu-duration">
                      <Calendar size={14} />
                      {edu.duration}
                    </div>
                    <div className="edu-location">
                      <MapPin size={14} />
                      {edu.location}
                    </div>
                  </div>
                </div>

                {/* Coursework details */}
                {edu.details && (
                  <div className="edu-details-block">
                    <h5 className="coursework-title">
                      <BookOpen size={14} />
                      Key Curriculum Focus:
                    </h5>
                    <p className="coursework-text">{edu.details}</p>
                    
                    {/* Visual course pills representation */}
                    <div className="course-tags-container">
                      {edu.details.replace('Relevant Coursework: ', '').split(', ').map((course) => (
                        <span key={course} className="course-tag">{course}</span>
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

export default Education;
