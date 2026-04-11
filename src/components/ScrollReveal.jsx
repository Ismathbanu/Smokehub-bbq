import React from 'react';
import { motion } from 'framer-motion';

const ScrollReveal = ({ children, delay = 0, yOffset = 50, direction = 'up', style = {} }) => {
  const vars = {
    hidden: { 
      opacity: 0, 
      y: direction === 'up' ? yOffset : direction === 'down' ? -yOffset : 0,
      x: direction === 'left' ? yOffset : direction === 'right' ? -yOffset : 0,
      rotateX: 15,
      scale: 0.95
    },
    visible: { 
      opacity: 1, 
      y: 0, 
      x: 0,
      rotateX: 0,
      scale: 1,
      transition: { duration: 0.8, delay, ease: "easeOut" } 
    }
  };

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      variants={vars}
      style={{ perspective: 1000, ...style }}
    >
      {children}
    </motion.div>
  );
};

export default ScrollReveal;
