import React from 'react';
import { motion } from 'framer-motion';
import { AboutCanvas } from '../ui/ThreeElements';
import { TIMELINE } from '../constants';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-black relative overflow-hidden">
       {/* Background decorative elements */}
       <div className="absolute top-0 right-0 w-1/2 h-full bg-neon-purple/5 blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* Left Side: 3D Interaction */}
          <motion.div 
            initial={{ opacity: 0, x: -100, rotateY: -20 }}
            whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
            transition={{ duration: 0.8, type: "spring" }}
            viewport={{ once: true }}
            className="w-full lg:w-1/2 h-[400px] relative perspective-1000"
          >
            <div className="absolute top-0 left-0 z-10 bg-black/60 backdrop-blur-sm p-4 rounded-lg border border-white/10">
              <h3 className="text-neon-blue font-cyber text-xl mb-1">Interactive</h3>
              <p className="text-gray-400 text-sm">Drag to rotate the cube</p>
            </div>
            <AboutCanvas />
          </motion.div>

          {/* Right Side: Timeline */}
          <div className="w-full lg:w-1/2">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-10"
            >
              <h2 className="text-neon-pink font-cyber tracking-widest text-sm mb-2">MY JOURNEY</h2>
              <h3 className="text-4xl font-bold text-white">Evolution of a Dev</h3>
            </motion.div>

            <div className="relative border-l-2 border-white/10 ml-3 space-y-12">
              {TIMELINE.map((item, index) => (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, x: 100 }} // Slide from Right
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ 
                    delay: index * 0.1, 
                    type: "spring", 
                    stiffness: 50 
                  }}
                  className="relative pl-8"
                >
                  <motion.span 
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    transition={{ delay: index * 0.1 + 0.2, type: "spring" }}
                    className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-black border-2 border-neon-blue shadow-[0_0_10px_#00EFFF]" 
                  />
                  <span className="text-neon-purple font-cyber text-lg font-bold block mb-1">{item.year}</span>
                  <h4 className="text-xl text-white font-bold mb-2">{item.title}</h4>
                  <p className="text-gray-400 leading-relaxed">
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;