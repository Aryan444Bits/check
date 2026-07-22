import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Users, Zap, ShieldAlert } from 'lucide-react';
import { resumeData } from '../data/resumeData';
import '../styles/Achievements.css';

const Achievements = () => {
  const achievements = resumeData.achievements;

  if (!achievements || achievements.length === 0) return null;

  return (
    <section id="achievements" className="section achievements-section">
      <div className="container">
        <h2 className="section-title">Achievements</h2>

        <div className="achievements-content-layout">
          {achievements.map((ach, index) => (
            <div key={index} className="achievements-block">
              {/* Highlight cards showing stat overlays */}
              <div className="achievements-stats-grid">
                <motion.div 
                  className="stat-card glass-card"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, type: 'spring', delay: 0.1 }}
                >
                  <Trophy className="stat-icon trophy-color" size={32} />
                  <span className="stat-number">3+</span>
                  <span className="stat-label">Hackathons Competed</span>
                </motion.div>

                <motion.div 
                  className="stat-card glass-card"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, type: 'spring', delay: 0.2 }}
                >
                  <Users className="stat-icon users-color" size={32} />
                  <span className="stat-number">100%</span>
                  <span className="stat-label">Collaborative Teamwork</span>
                </motion.div>

                <motion.div 
                  className="stat-card glass-card"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, type: 'spring', delay: 0.3 }}
                >
                  <Zap className="stat-icon zap-color" size={32} />
                  <span className="stat-number">Tight</span>
                  <span className="stat-label">Deadlines Met</span>
                </motion.div>
              </div>

              {/* Text Description Box */}
              <motion.div 
                className="achievement-desc-card glass-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease: 'easeOut', delay: 0.4 }}
              >
                <div className="achievement-desc-header">
                  <div className="badge-glowing">AI Hackathons</div>
                </div>
                <h3>Innovative Prototyping</h3>
                <p className="achievement-desc-text">{ach.description}</p>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
