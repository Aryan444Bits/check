import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FileText, Download, ExternalLink, Mail, Phone, MapPin } from 'lucide-react';
import { resumeData } from '../data/resumeData';
import '../styles/ResumeSection.css';

const ResumeSection = () => {
  const { fullName, email, phone, location, summary } = resumeData.personalInfo;

  const downloadTextResume = () => {
    // Generate a beautiful plain-text copy of the resume for direct download
    const textContent = `
SAURABH DWIVEDI
Guna, Madhya Pradesh, India
Phone: ${phone} | Email: ${email}

SUMMARY
${summary}

TECHNICAL SKILLS
${resumeData.skills.map(cat => `${cat.category}: ${cat.items.map(i => i.name).join(', ')}`).join('\n')}

EXPERIENCE
${resumeData.experience.map(exp => `
${exp.role} — ${exp.company}
${exp.duration} | ${exp.type}
${exp.points.map(p => `• ${p}`).join('\n')}
`).join('\n')}

PROJECTS
${resumeData.projects.map(proj => `
${proj.name}
Technologies: ${proj.techStack.join(', ')}
${proj.points.map(p => `• ${p}`).join('\n')}
`).join('\n')}

EDUCATION
${resumeData.education.map(edu => `
${edu.degree}
${edu.institution}, ${edu.location} | ${edu.duration}
${edu.details}
`).join('\n')}

CERTIFICATIONS
${resumeData.certifications.map(cert => `• ${cert.name} - ${cert.organization} (${cert.date})`).join('\n')}

ACHIEVEMENTS
${resumeData.achievements.map(ach => `• ${ach.description}`).join('\n')}
    `;

    const blob = new Blob([textContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Saurabh_Dwivedi_Resume.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section id="resume" className="section resume-section">
      <div className="container">
        <h2 className="section-title">Resume</h2>

        <div className="resume-layout-grid">
          {/* Left Block: Actions & Summary */}
          <motion.div 
            className="resume-actions-block"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="resume-heading-block">
              <h3>Looking for my full credentials?</h3>
              <p>
                Explore my fully interactive, print-ready digital resume containing complete project lists, academic accomplishments, and skills. You can download the text-format resume directly or view the interactive PDF print setup.
              </p>
            </div>

            <div className="resume-buttons-group">
              <Link to="/resume" className="btn btn-primary resume-action-btn">
                <ExternalLink size={18} />
                Open Interactive CV
              </Link>
              <button onClick={downloadTextResume} className="btn btn-secondary resume-action-btn">
                <Download size={18} />
                Download CV (.TXT)
              </button>
            </div>
          </motion.div>

          {/* Right Block: Skeomorphic Resume Document Mockup */}
          <motion.div 
            className="resume-document-mockup-wrapper"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div className="resume-doc-card glass-card">
              {/* Header */}
              <div className="mock-doc-header">
                <h4>{fullName}</h4>
                <div className="mock-doc-meta">
                  <span><MapPin size={10} /> {location}</span>
                  <span><Mail size={10} /> {email}</span>
                  <span><Phone size={10} /> {phone}</span>
                </div>
              </div>

              <div className="mock-doc-divider" />

              {/* Summary */}
              <div className="mock-doc-section">
                <h5 className="mock-section-title">Professional Summary</h5>
                <p className="mock-section-text">{summary.substring(0, 160)}...</p>
              </div>

              {/* Education snippet */}
              <div className="mock-doc-section">
                <h5 className="mock-section-title">Education</h5>
                <div className="mock-item-row">
                  <span className="mock-item-title">{resumeData.education[0].degree}</span>
                  <span className="mock-item-date">{resumeData.education[0].duration}</span>
                </div>
                <span className="mock-item-subtitle">{resumeData.education[0].institution}</span>
              </div>

              {/* Skills snippet */}
              <div className="mock-doc-section">
                <h5 className="mock-section-title">Skills Highlights</h5>
                <div className="mock-skills-tags">
                  <span className="mock-skill-tag">Python</span>
                  <span className="mock-skill-tag">SQL</span>
                  <span className="mock-skill-tag">Machine Learning</span>
                  <span className="mock-skill-tag">NLP</span>
                  <span className="mock-skill-tag">Pandas</span>
                </div>
              </div>
              
              {/* Bottom Glow Overlay */}
              <div className="mock-glow-fade" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ResumeSection;
