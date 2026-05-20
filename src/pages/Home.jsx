import { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import './Home.css';

import CssGlobe from '../components/ui/CssGlobe';

export default function Home() {
  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: { duration: 0.8, ease: "easeOut" }
    }
  };

  return (
    <div className="home-container">
      <section className="hero-section container">
        <motion.div 
          className="hero-content"
          initial="hidden"
          animate="visible"
        >
          <div className="hero-grid">
            <div className="hero-text-col">
              <motion.h1 variants={itemVariants} className="hero-title">
                Hi, I'm <span className="text-gradient-accent">Mukul</span>.<br/>
                <span className="text-gradient">Welcome</span>
              </motion.h1>
            </div>
            <div className="hero-visual-col">
              <CssGlobe />
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
