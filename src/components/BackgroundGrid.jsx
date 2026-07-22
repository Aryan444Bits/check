import React from 'react';
import { motion } from 'framer-motion';
import '../styles/BackgroundGrid.css';

const BackgroundGrid = () => {
  // Generate random positions for floating particles/shapes representing data nodes
  const particles = [
    { size: 120, x: '10%', y: '20%', duration: 25, delay: 0, color: 'rgba(108, 99, 255, 0.15)' },
    { size: 180, x: '80%', y: '15%', duration: 30, delay: 2, color: 'rgba(0, 212, 255, 0.12)' },
    { size: 150, x: '45%', y: '65%', duration: 28, delay: 5, color: 'rgba(108, 99, 255, 0.1)' },
    { size: 100, x: '20%', y: '80%', duration: 22, delay: 1, color: 'rgba(0, 212, 255, 0.08)' }
  ];

  return (
    <div className="background-grid-container">
      {/* Premium Linear Tech Grid Background */}
      <div className="grid-overlay" />
      
      {/* Radial fade to hide outer grid and highlight content */}
      <div className="radial-vignette" />

      {/* Floating abstract data spheres */}
      {particles.map((particle, index) => (
        <motion.div
          key={index}
          className="floating-blob"
          style={{
            width: particle.size,
            height: particle.size,
            left: particle.x,
            top: particle.y,
            background: particle.color,
          }}
          animate={{
            y: [0, -40, 20, -20, 0],
            x: [0, 20, -30, 10, 0],
            scale: [1, 1.15, 0.9, 1.05, 1],
          }}
          transition={{
            duration: particle.duration,
            repeat: Infinity,
            repeatType: 'reverse',
            delay: particle.delay,
            ease: "easeInOut"
          }}
        />
      ))}
    </div>
  );
};

export default BackgroundGrid;
