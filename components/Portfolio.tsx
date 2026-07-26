import React, { useState, useRef } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring, useMotionTemplate } from 'framer-motion';
import { X, ExternalLink, Code } from 'lucide-react';
import { PROJECTS } from '../constants';
import { Project } from '../types';

// 3D Tilt Project Card with Z-Index Pop
const ProjectCard = ({ project, onClick }: { project: Project, onClick: () => void }) => {
    const ref = useRef<HTMLDivElement>(null);
    const x = useMotionValue(0);
    const y = useMotionValue(0);
  
    const mouseX = useSpring(x, { stiffness: 500, damping: 100 });
    const mouseY = useSpring(y, { stiffness: 500, damping: 100 });
  
    const rotateX = useMotionTemplate`${mouseY}deg`;
    const rotateY = useMotionTemplate`${mouseX}deg`;
  
    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const width = rect.width;
      const height = rect.height;
      const mouseXPos = e.clientX - rect.left;
      const mouseYPos = e.clientY - rect.top;
  
      const xPct = (mouseXPos / width - 0.5) * 10; 
      const yPct = (mouseYPos / height - 0.5) * -10; 
  
      x.set(xPct);
      y.set(yPct);
    };
  
    const handleMouseLeave = () => {
      x.set(0);
      y.set(0);
    };

    return (
        <motion.div
            ref={ref}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{ transformStyle: "preserve-3d", transform: "perspective(1000px)" }}
            whileHover={{ scale: 1.05, zIndex: 50 }} // Z-Index Pop Animation
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ zIndex: { delay: 0 }, default: { duration: 0.2 } }}
            onClick={onClick}
            className="cursor-pointer h-full relative"
        >
            <motion.div
                style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
                className="group relative rounded-2xl overflow-hidden aspect-video border border-white/10 shadow-lg bg-dark-surface"
            >
                <motion.img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    style={{ transform: "translateZ(-20px)" }}
                />
                
                {/* Holographic Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-80" style={{ transform: "translateZ(10px)" }} />
                
                {/* Scanline Effect */}
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-0 group-hover:opacity-20 transition-opacity duration-300 mix-blend-overlay pointer-events-none" style={{ transform: "translateZ(15px)" }} />

                <motion.div 
                    className="absolute bottom-0 left-0 p-6 w-full"
                    style={{ transform: "translateZ(30px)" }}
                >
                    <span className="text-neon-blue text-sm font-cyber mb-2 block tracking-wider drop-shadow-[0_0_5px_rgba(0,239,255,0.8)]">
                        {project.category}
                    </span>
                    <h4 className="text-2xl font-bold text-white mb-2 group-hover:text-neon-pink transition-colors">
                        {project.title}
                    </h4>
                    <div className="flex flex-wrap gap-2">
                        {project.tech.map(t => (
                        <span key={t} className="text-xs bg-white/10 px-2 py-1 rounded text-gray-300 border border-white/5 backdrop-blur-sm">
                            {t}
                        </span>
                        ))}
                    </div>
                </motion.div>

                {/* Hover Border Glow */}
                <div className="absolute inset-0 border-2 border-transparent group-hover:border-neon-purple/50 rounded-2xl transition-all duration-300 pointer-events-none" style={{ transform: "translateZ(40px)" }} />
            </motion.div>
        </motion.div>
    );
}

const Portfolio: React.FC = () => {
  const [selectedId, setSelectedId] = useState<number | null>(null);

  const selectedProject = PROJECTS.find(p => p.id === selectedId);

  return (
    <section id="portfolio" className="py-24 bg-dark-surface relative overflow-hidden">
        {/* Background Ambient Glow */}
        <div className="absolute right-0 bottom-0 w-[600px] h-[600px] bg-neon-blue/5 rounded-full blur-[150px] pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-center mb-16"
        >
          <h2 className="text-neon-pink font-cyber text-lg tracking-widest mb-2">HOLOGRAPHIC WORKS</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-white">Interactive Portfolio</h3>
        </motion.div>

        {/* High Z-Index Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 perspective-2000 relative z-20">
          {PROJECTS.map((project) => (
            <ProjectCard key={project.id} project={project} onClick={() => setSelectedId(project.id)} />
          ))}
        </div>

        <AnimatePresence>
          {selectedId && selectedProject && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/90 backdrop-blur-lg"
              onClick={() => setSelectedId(null)}
            >
              <motion.div
                initial={{ scale: 0.1, y: 0, rotate: -20, opacity: 0 }} // Zoom In + Rotate
                animate={{ scale: 1, y: 0, rotate: 0, opacity: 1 }}
                exit={{ scale: 0.5, y: 50, opacity: 0, rotate: 10 }} // Zoom Out
                transition={{ type: "spring", damping: 20, stiffness: 200 }}
                className="w-full max-w-4xl bg-dark-bg border border-neon-purple/50 rounded-2xl overflow-hidden shadow-[0_0_50px_rgba(213,0,255,0.3)] max-h-[90vh] overflow-y-auto relative z-[101]"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="relative h-64 md:h-80 group">
                  <img 
                    src={selectedProject.image} 
                    alt={selectedProject.title} 
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-bg to-transparent opacity-60" />
                  <button 
                    onClick={() => setSelectedId(null)}
                    className="absolute top-4 right-4 bg-black/50 p-2 rounded-full text-white hover:bg-neon-pink transition-colors z-20 border border-white/20"
                  >
                    <X />
                  </button>
                </div>

                <div className="p-8 relative">
                    {/* Glowing Accent Line */}
                  <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-neon-pink to-transparent" />

                  <div className="flex flex-col md:flex-row justify-between items-start mb-6 gap-4">
                    <div>
                      <h2 className="text-3xl md:text-4xl font-cyber font-bold text-white mb-2">{selectedProject.title}</h2>
                      <span className="text-neon-blue font-bold tracking-wide">{selectedProject.category}</span>
                    </div>
                    <div className="flex gap-4">
                      {selectedProject.demoUrl && (
                        <a 
                          href={selectedProject.demoUrl} 
                          target="_blank" 
                          rel="noreferrer"
                          className="flex items-center gap-2 bg-neon-blue/10 border border-neon-blue text-neon-blue px-6 py-3 rounded-lg hover:bg-neon-blue hover:text-black transition-all font-bold shadow-[0_0_15px_rgba(0,239,255,0.2)] hover:shadow-[0_0_25px_rgba(0,239,255,0.5)]"
                        >
                          <ExternalLink size={18} /> Live Demo
                        </a>
                      )}
                    </div>
                  </div>

                  <p className="text-gray-300 text-lg leading-relaxed mb-8 border-l-2 border-neon-purple pl-4">
                    {selectedProject.fullDescription}
                  </p>

                  <div className="mb-8">
                    <h3 className="text-white font-bold mb-4 flex items-center gap-2 uppercase tracking-wider text-sm text-gray-400">
                      <Code size={16} className="text-neon-pink" /> Tech Stack
                    </h3>
                    <div className="flex flex-wrap gap-3">
                      {selectedProject.tech.map(t => (
                        <span key={t} className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-neon-purple font-medium hover:border-neon-purple/50 transition-colors">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Portfolio;