import React from 'react';
import { motion } from 'framer-motion';
import { Award, Calendar, ExternalLink, ShieldCheck } from 'lucide-react';
import { resumeData } from '../data/resumeData';
import '../styles/Certifications.css';

const Certifications = () => {
  const certs = resumeData.certifications;

  if (!certs || certs.length === 0) return null;

  return (
    <section id="certifications" className="section certifications-section">
      <div className="container">
        <h2 className="section-title">Certifications</h2>

        <div className="certifications-grid">
          {certs.map((cert, index) => (
            <motion.div 
              key={index}
              className="cert-card glass-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, ease: 'easeOut', delay: index * 0.1 }}
              whileHover={{ y: -5 }}
            >
              {/* Certificate badge visual representation */}
              <div className="cert-badge-wrapper">
                <svg viewBox="0 0 100 100" fill="none" className="cert-svg">
                  <defs>
                    <linearGradient id="cert-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="var(--accent-secondary)" />
                      <stop offset="100%" stopColor="var(--accent-primary)" />
                    </linearGradient>
                  </defs>
                  <circle cx="50" cy="50" r="40" stroke="url(#cert-grad)" strokeWidth="2" strokeDasharray="3,3" />
                  <path d="M50,22 L58,35 L72,32 L66,45 L78,54 L63,58 L60,72 L50,62 L40,72 L37,58 L22,54 L34,45 L28,32 L42,35 Z" fill="rgba(0, 212, 255, 0.1)" stroke="url(#cert-grad)" strokeWidth="1.5" />
                  <circle cx="50" cy="46" r="10" fill="var(--bg-secondary)" stroke="var(--accent-secondary)" strokeWidth="1" />
                  <path d="M47,46 L49,48 L53,43" stroke="var(--accent-secondary)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <Award size={36} className="cert-icon-overlay" />
              </div>

              {/* Title & Info */}
              <div className="cert-info-block">
                <div className="cert-org-row">
                  <span className="cert-org">{cert.organization}</span>
                  <span className="cert-verification">
                    <ShieldCheck size={12} />
                    Verified
                  </span>
                </div>
                <h3 className="cert-name">{cert.name}</h3>

                <div className="cert-footer">
                  <div className="cert-date">
                    <Calendar size={14} />
                    {cert.date}
                  </div>
                  <a 
                    href={cert.credentialUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="cert-link-btn"
                  >
                    View Credential
                    <ExternalLink size={12} />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
