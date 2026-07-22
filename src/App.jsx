import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';
import MouseGlow from './components/MouseGlow';
import BackgroundGrid from './components/BackgroundGrid';
import Home from './pages/Home';
import ResumePage from './pages/ResumePage';
import './styles/App.css';

// Initial preloader component
const LoadingScreen = () => (
  <motion.div 
    className="loading-screen-container"
    exit={{ opacity: 0 }}
    transition={{ duration: 0.6, ease: 'easeInOut' }}
  >
    <div className="loading-logo-wrapper">
      <motion.div 
        className="loading-logo"
        animate={{ 
          scale: [0.9, 1.1, 0.9],
          rotate: [0, 5, -5, 0]
        }}
        transition={{ 
          repeat: Infinity,
          duration: 2, 
          ease: "easeInOut" 
        }}
      >
        <span className="logo-brackets">&lt;</span>
        <span className="logo-text">SD</span>
        <span className="logo-brackets">/&gt;</span>
      </motion.div>
      <motion.p 
        className="loading-subtext"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 1, 0] }}
        transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
      >
        Training Intelligence...
      </motion.p>
    </div>
  </motion.div>
);

function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate initial loading sequence
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <Router>
      <AnimatePresence mode="wait">
        {isLoading ? (
          <LoadingScreen key="loader" />
        ) : (
          <div key="content" className="app-layout">
            {/* Custom high-end interactive elements */}
            <CustomCursor />
            <MouseGlow />
            <BackgroundGrid />

            {/* Sticky Navigation */}
            <Navbar />

            {/* Router Routes */}
            <main className="main-content-layout">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/resume" element={<ResumePage />} />
              </Routes>
            </main>

            {/* Footer */}
            <Footer />
          </div>
        )}
      </AnimatePresence>
    </Router>
  );
}

export default App;
