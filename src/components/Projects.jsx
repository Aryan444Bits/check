import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Github, ExternalLink, ShieldCheck, AlertCircle, Cpu, MessageSquare } from 'lucide-react';
import { resumeData } from '../data/resumeData';
import '../styles/Projects.css';

// Project Card Component that handles Tilt Animation
const ProjectCard = ({ project }) => {
  const cardRef = useRef(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [glowX, setGlowX] = useState(0);
  const [glowY, setGlowY] = useState(0);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const card = cardRef.current;
    const box = card.getBoundingClientRect();
    const x = e.clientX - box.left;
    const y = e.clientY - box.top;
    
    // Percentages of cursor from center
    const xPct = (x / box.width) - 0.5;
    const yPct = (y / box.height) - 0.5;

    // Set rotation limits (max 10 degrees)
    setRotateX(-yPct * 12);
    setRotateY(xPct * 12);

    // Glow position
    setGlowX(x);
    setGlowY(y);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
  };

  // Render visual SVG mockup based on project name
  const renderProjectGraphic = (name) => {
    if (name.includes("Chatbot")) {
      return (
        <div className="project-graphic-placeholder chatbot-theme">
          <svg viewBox="0 0 100 100" fill="none" className="graphic-svg">
            <rect x="10" y="20" width="80" height="50" rx="6" stroke="var(--accent-primary)" strokeWidth="1.5" />
            <path d="M15,30 H85 M15,40 H60 M15,50 H45" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5" strokeLinecap="round" />
            <rect x="50" y="55" width="30" height="10" rx="3" fill="var(--accent-secondary)" opacity="0.3" stroke="var(--accent-secondary)" strokeWidth="0.5" />
            <circle cx="25" cy="60" r="4" fill="var(--accent-primary)" />
            <circle cx="35" cy="60" r="2" fill="var(--text-muted)" />
            <circle cx="75" cy="60" r="1.5" fill="#fff" />
            {/* Sparkles */}
            <path d="M75,25 L77,29 L81,30 L77,31 L75,35 L73,31 L69,30 L73,29 Z" fill="var(--accent-secondary)" />
          </svg>
          <MessageSquare size={40} className="graphic-overlay-icon" />
        </div>
      );
    } else {
      return (
        <div className="project-graphic-placeholder face-theme">
          <svg viewBox="0 0 100 100" fill="none" className="graphic-svg">
            {/* Camera viewfinder layout */}
            <path d="M15,25 V15 H25 M75,15 H85 V25 M85,75 V85 H75 M25,85 H15 V75" stroke="var(--accent-secondary)" strokeWidth="2" strokeLinecap="round" />
            {/* Face outline wireframe */}
            <ellipse cx="50" cy="50" rx="20" ry="24" stroke="var(--accent-primary)" strokeWidth="1.5" strokeDasharray="3,3" />
            <path d="M38,45 H42 M58,45 H62 M45,62 C45,65 55,65 55,62" stroke="var(--accent-primary)" strokeWidth="1.5" />
            {/* Scanning line */}
            <motion.line 
              x1="10" y1="20" x2="90" y2="20" 
              stroke="var(--accent-secondary)" 
              strokeWidth="1.5"
              animate={{ y: [0, 60, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            />
          </svg>
          <Cpu size={40} className="graphic-overlay-icon" />
        </div>
      );
    }
  };

  return (
    <motion.div
      ref={cardRef}
      className="project-card glass-card"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
      }}
      transition={{ type: 'spring', damping: 25, stiffness: 200, mass: 0.5 }}
    >
      {/* Dynamic Hover Glow effect */}
      <div 
        className="card-glow" 
        style={{
          background: `radial-gradient(circle 120px at ${glowX}px ${glowY}px, rgba(108, 99, 255, 0.15), transparent 70%)`
        }}
      />

      {/* Card Header & SVG Thumbnail */}
      <div className="project-header">
        {renderProjectGraphic(project.name)}
        <div className="project-status-badge">
          <ShieldCheck size={12} />
          {project.status}
        </div>
      </div>

      {/* Title & Description */}
      <div className="project-body">
        <h3 className="project-name">{project.name}</h3>
        <p className="project-desc">{project.points[0]}</p>
        
        {/* Core Project Features */}
        <div className="project-features-list">
          <h4>Key Features:</h4>
          <ul>
            {project.features.map((feat, idx) => (
              <li key={idx}>{feat}</li>
            ))}
          </ul>
        </div>

        {/* Challenge & Solution details */}
        <div className="project-insights">
          <div className="insight-block">
            <span className="insight-title"><AlertCircle size={12} /> Challenge:</span>
            <p className="insight-text">{project.challenges}</p>
          </div>
          <div className="insight-block">
            <span className="insight-title"><ShieldCheck size={12} /> Solution:</span>
            <p className="insight-text">{project.solution}</p>
          </div>
        </div>

        {/* Tech Stack pills */}
        <div className="project-tech-tags">
          {project.techStack.map((tech) => (
            <span key={tech} className="tech-tag">{tech}</span>
          ))}
        </div>
      </div>

      {/* Card Actions */}
      <div className="project-actions">
        <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn btn-secondary card-action-btn">
          <Github size={16} />
          GitHub
        </a>
        <a href={project.liveDemo} target="_blank" rel="noopener noreferrer" className="btn btn-primary card-action-btn">
          <ExternalLink size={16} />
          Live Demo
        </a>
      </div>
    </motion.div>
  );
};

const Projects = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTech, setSelectedTech] = useState("All");

  // Get all unique technologies listed in projects to build filter list dynamically
  const uniqueTechs = ["All", ...new Set(resumeData.projects.flatMap(p => p.techStack))];

  // Filters logic
  const filteredProjects = resumeData.projects.filter((project) => {
    const matchesSearch = 
      project.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.techStack.some(t => t.toLowerCase().includes(searchQuery.toLowerCase())) ||
      project.points.some(p => p.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesTech = selectedTech === "All" || project.techStack.includes(selectedTech);

    return matchesSearch && matchesTech;
  });

  return (
    <section id="projects" className="section projects-section">
      <div className="container">
        <h2 className="section-title">Projects</h2>

        {/* Search & Filter Toolbar */}
        <div className="projects-toolbar glass-card">
          {/* Search bar */}
          <div className="search-bar-container">
            <Search size={18} className="search-icon" />
            <input
              type="text"
              className="search-input"
              placeholder="Search projects by name, technology..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          {/* Technology filters */}
          <div className="tech-filters no-scrollbar">
            {uniqueTechs.map((tech) => (
              <button
                key={tech}
                className={`filter-btn ${selectedTech === tech ? 'active' : ''}`}
                onClick={() => setSelectedTech(tech)}
              >
                {tech}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Cards Container */}
        <div className="projects-grid">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.name}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
              >
                <ProjectCard project={project} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {filteredProjects.length === 0 && (
          <div className="projects-empty-state glass-card">
            <AlertCircle size={40} className="empty-icon" />
            <h3>No Projects Found</h3>
            <p>Try resetting the search terms or filters selected.</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;
