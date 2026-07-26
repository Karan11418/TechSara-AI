import React, { useRef } from 'react';
import { motion, useMotionTemplate, useMotionValue, useSpring, Variants } from 'framer-motion';
import { SERVICES } from '../constants';
import { LucideIcon } from 'lucide-react';

const container: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15
    }
  }
};

const item: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 50, damping: 20 } }
};

// 3D Tilt Card Component with Z-Index Pop
const TiltCard = ({ title, description, Icon }: { title: string, description: string, Icon: LucideIcon }) => {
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

    const xPct = (mouseXPos / width - 0.5) * 20; // range -10 to 10 deg
    const yPct = (mouseYPos / height - 0.5) * -20; // range -10 to 10 deg

    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      variants={item}
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileHover={{ scale: 1.05, zIndex: 50 }} // Z-Index Pop
      initial={{ zIndex: 1 }}
      style={{
        transformStyle: "preserve-3d",
        transform: "perspective(1000px)",
      }}
      className="relative h-full"
    >
      <motion.div
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className="group h-full p-8 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md relative overflow-hidden shadow-xl"
      >
        {/* Holographic Reflection Gradient */}
        <div 
          className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-500 bg-gradient-to-br from-transparent via-white to-transparent pointer-events-none"
          style={{ transform: 'translateZ(1px)' }}
        />
        
        {/* Neon Glow Hover */}
        <div className="absolute inset-0 bg-gradient-to-br from-neon-pink/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" style={{ transform: 'translateZ(0px)' }} />
        
        <div className="relative z-10" style={{ transform: "translateZ(20px)" }}>
          <div className="w-14 h-14 rounded-lg bg-black/50 flex items-center justify-center mb-6 text-neon-blue group-hover:text-neon-pink group-hover:scale-110 transition-all duration-300 border border-white/10 shadow-[0_0_15px_rgba(0,239,255,0.2)] group-hover:shadow-[0_0_25px_rgba(255,0,122,0.4)]">
            <Icon size={32} />
          </div>
          
          <h4 className="text-xl font-bold text-white mb-3 font-cyber group-hover:text-neon-blue transition-colors">
            {title}
          </h4>
          
          <p className="text-gray-400 group-hover:text-gray-200 transition-colors">
            {description}
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
};

const Services: React.FC = () => {
  return (
    <section id="services" className="py-24 bg-dark-bg relative overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute top-1/4 left-0 w-[500px] h-[500px] bg-neon-purple/5 rounded-full blur-[120px] pointer-events-none z-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-neon-blue font-cyber text-lg tracking-widest mb-2">MY EXPERTISE</h2>
          <h3 className="text-4xl md:text-5xl font-bold text-white"> Digital Services</h3>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 perspective-1000 relative z-20"
        >
          {SERVICES.map((service) => (
            <TiltCard 
                key={service.id} 
                title={service.title} 
                description={service.description} 
                Icon={service.icon} 
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Services;