import React from 'react';
import { motion } from 'framer-motion';
import Hero from '../components/Hero';
import About from '../components/About';
import Skills from '../components/Skills';
import Projects from '../components/Projects';
import Experience from '../components/Experience';
import Education from '../components/Education';
import Certifications from '../components/Certifications';
import Achievements from '../components/Achievements';
import ResumeSection from '../components/ResumeSection';
import Contact from '../components/Contact';
import '../styles/Home.css';

// Reusable scroll reveal animate wrapper
const SectionReveal = ({ children }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-120px" }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
};

const Home = () => {
  return (
    <div className="home-page-wrapper">
      {/* 1. Hero (Has internal entry stagger, so no wrap) */}
      <Hero />

      {/* 2. About section */}
      <SectionReveal>
        <About />
      </SectionReveal>

      {/* 3. Skills section */}
      <SectionReveal>
        <Skills />
      </SectionReveal>

      {/* 4. Projects section */}
      <SectionReveal>
        <Projects />
      </SectionReveal>

      {/* 5. Experience section */}
      <SectionReveal>
        <Experience />
      </SectionReveal>

      {/* 6. Education section */}
      <SectionReveal>
        <Education />
      </SectionReveal>

      {/* 7. Certifications section */}
      <SectionReveal>
        <Certifications />
      </SectionReveal>

      {/* 8. Achievements section */}
      <SectionReveal>
        <Achievements />
      </SectionReveal>

      {/* 9. Resume Section (Doc Preview) */}
      <SectionReveal>
        <ResumeSection />
      </SectionReveal>

      {/* 10. Contact section */}
      <SectionReveal>
        <Contact />
      </SectionReveal>
    </div>
  );
};

export default Home;
