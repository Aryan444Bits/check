import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Printer, Mail, Phone, MapPin, Github, Linkedin, Award } from 'lucide-react';
import { resumeData } from '../data/resumeData';
import '../styles/ResumePage.css';

const ResumePage = () => {
  const navigate = useNavigate();
  const { fullName, title, location, phone, email, github, linkedin, hackerrank, summary } = resumeData.personalInfo;

  // Scroll to top when page mounts
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="resume-page-container">
      {/* Utility Action Header bar */}
      <div className="resume-utility-bar">
        <button onClick={() => navigate('/')} className="btn btn-secondary utility-btn">
          <ArrowLeft size={16} />
          Back to Portfolio
        </button>
        <button onClick={handlePrint} className="btn btn-primary utility-btn">
          <Printer size={16} />
          Print / Save as PDF
        </button>
      </div>

      {/* Main Skeomorphic Paper Sheet */}
      <div className="resume-paper-sheet">
        {/* CV Header */}
        <header className="cv-header">
          <h1 className="cv-name">{fullName}</h1>
          <p className="cv-title">{title}</p>
          
          <div className="cv-contacts-grid">
            <span className="cv-contact-item"><MapPin size={12} /> {location}</span>
            <span className="cv-contact-item"><Phone size={12} /> {phone}</span>
            <span className="cv-contact-item">
              <Mail size={12} /> 
              <a href={`mailto:${email}`}>{email}</a>
            </span>
            <span className="cv-contact-item">
              <Github size={12} /> 
              <a href={github} target="_blank" rel="noopener noreferrer">GitHub</a>
            </span>
            <span className="cv-contact-item">
              <Linkedin size={12} /> 
              <a href={linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            </span>
            <span className="cv-contact-item">
              <Award size={12} /> 
              <a href={hackerrank} target="_blank" rel="noopener noreferrer">HackerRank</a>
            </span>
          </div>
        </header>

        <div className="cv-section-divider" />

        {/* 1. Summary */}
        <section className="cv-section">
          <h2 className="cv-section-title">Summary</h2>
          <p className="cv-section-body">{summary}</p>
        </section>

        <div className="cv-section-divider" />

        {/* 2. Skills */}
        <section className="cv-section">
          <h2 className="cv-section-title">Technical Skills</h2>
          <div className="cv-skills-grid">
            {resumeData.skills.map((category) => (
              <div key={category.category} className="cv-skill-category-block">
                <span className="cv-category-name">{category.category}:</span>
                <span className="cv-category-items">
                  {category.items.map(i => i.name).join(', ')}
                </span>
              </div>
            ))}
          </div>
        </section>

        <div className="cv-section-divider" />

        {/* 3. Experience */}
        <section className="cv-section">
          <h2 className="cv-section-title">Experience</h2>
          {resumeData.experience.map((exp, index) => (
            <div key={index} className="cv-timeline-block">
              <div className="cv-row-header">
                <div>
                  <h3 className="cv-item-title">{exp.role}</h3>
                  <h4 className="cv-item-subtitle">{exp.company} — <span className="cv-badge">{exp.type}</span></h4>
                </div>
                <span className="cv-item-date">{exp.duration}</span>
              </div>
              <ul className="cv-bullet-list">
                {exp.points.map((pt, idx) => (
                  <li key={idx}>{pt}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <div className="cv-section-divider" />

        {/* 4. Projects */}
        <section className="cv-section">
          <h2 className="cv-section-title">Projects</h2>
          {resumeData.projects.map((proj, index) => (
            <div key={index} className="cv-timeline-block">
              <div className="cv-row-header">
                <h3 className="cv-item-title">{proj.name}</h3>
                <span className="cv-item-tech">{proj.techStack.join(', ')}</span>
              </div>
              <ul className="cv-bullet-list">
                {proj.points.map((pt, idx) => (
                  <li key={idx}>{pt}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <div className="cv-section-divider" />

        {/* 5. Education */}
        <section className="cv-section">
          <h2 className="cv-section-title">Education</h2>
          {resumeData.education.map((edu, index) => (
            <div key={index} className="cv-timeline-block">
              <div className="cv-row-header">
                <div>
                  <h3 className="cv-item-title">{edu.degree}</h3>
                  <h4 className="cv-item-subtitle">{edu.institution}</h4>
                </div>
                <span className="cv-item-date">{edu.duration}</span>
              </div>
              <p className="cv-item-details">{edu.details}</p>
            </div>
          ))}
        </section>

        <div className="cv-section-divider" />

        {/* 6. Certifications */}
        <section className="cv-section">
          <h2 className="cv-section-title">Certifications</h2>
          <ul className="cv-bullet-list">
            {resumeData.certifications.map((cert, index) => (
              <li key={index}>
                <strong>{cert.name}</strong> – {cert.organization} ({cert.date})
              </li>
            ))}
          </ul>
        </section>

        <div className="cv-section-divider" />

        {/* 7. Achievements */}
        <section className="cv-section">
          <h2 className="cv-section-title">Achievements & Activities</h2>
          <ul className="cv-bullet-list">
            {resumeData.achievements.map((ach, index) => (
              <li key={index}>{ach.description}</li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
};

export default ResumePage;
