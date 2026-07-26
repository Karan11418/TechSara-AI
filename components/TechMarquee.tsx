import React from 'react';
import { motion } from 'framer-motion';
import { TECH_STACK } from '../constants';

const TechMarquee: React.FC = () => {
  return (
    <div className="py-12 bg-black border-y border-white/10 overflow-hidden relative perspective-1000">
      <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-black to-transparent z-10" />
      <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-black to-transparent z-10" />
      
      <motion.div 
        className="flex gap-16 w-max cursor-grab active:cursor-grabbing"
        drag="x"
        dragConstraints={{ left: -1000, right: 0 }}
      >
        {/* Repeating the stack 3 times to ensure smooth infinite loop illusion */}
        {[...TECH_STACK, ...TECH_STACK, ...TECH_STACK].map((tech, index) => (
          <motion.div
            key={index}
            animate={{ x: "-100%" }}
            transition={{ 
              repeat: Infinity, 
              ease: "linear", 
              duration: 20,
              repeatType: "loop" 
            }}
            whileHover={{ 
              scale: 1.2, 
              rotateY: 180, // 3D Flip effect
              color: "#D500FF",
              zIndex: 10
            }}
            className="flex items-center gap-3 text-2xl font-bold text-gray-500 hover:text-white transition-colors select-none"
            style={{ transformStyle: 'preserve-3d' }}
          >
            <span className="text-3xl filter drop-shadow-[0_0_5px_rgba(255,0,122,0.5)]">{tech.icon}</span>
            <span className="font-cyber backface-visible">{tech.name}</span>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

export default TechMarquee;