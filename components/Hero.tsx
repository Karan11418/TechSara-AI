import React, { useEffect, useState, useRef } from 'react';
import { motion, useMotionValue, useSpring, useMotionTemplate } from 'framer-motion';
import { ArrowRight, MessageCircle, ChevronDown } from 'lucide-react';
import { HeroCanvas } from '../ui/ThreeElements';

interface TiltButtonProps {
    children: React.ReactNode;
    href: string;
    primary?: boolean;
    onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
    target?: string;
    rel?: string;
}

const TiltButton = ({ children, href, primary = false, onClick, target, rel }: TiltButtonProps) => {
    const ref = useRef<HTMLAnchorElement>(null);
    const x = useMotionValue(0);
    const y = useMotionValue(0);
    
    const mouseX = useSpring(x, { stiffness: 500, damping: 100 });
    const mouseY = useSpring(y, { stiffness: 500, damping: 100 });
    
    const rotateX = useMotionTemplate`${mouseY}deg`;
    const rotateY = useMotionTemplate`${mouseX}deg`;

    const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
        if (!ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        const width = rect.width;
        const height = rect.height;
        const mouseXPos = e.clientX - rect.left;
        const mouseYPos = e.clientY - rect.top;
        const xPct = (mouseXPos / width - 0.5) * 25; // Strong tilt
        const yPct = (mouseYPos / height - 0.5) * -25;
        x.set(xPct);
        y.set(yPct);
    }

    return (
        <motion.a 
            ref={ref}
            href={href}
            onClick={onClick}
            target={target}
            rel={rel}
            onMouseMove={handleMouseMove}
            onMouseLeave={() => { x.set(0); y.set(0); }}
            style={{ transformStyle: "preserve-3d", transform: "perspective(1000px)" }}
            className="inline-block relative z-50" // High Z-Index for interaction
        >
             <motion.button 
              style={{ rotateX, rotateY }}
              className={`px-10 py-4 font-bold rounded-lg flex items-center gap-2 group relative overflow-hidden text-lg transition-all duration-300 ${
                  primary 
                  ? 'bg-neon-pink text-white shadow-[0_0_20px_rgba(255,0,122,0.4)] hover:shadow-[0_0_40px_rgba(255,0,122,0.6)]' 
                  : 'bg-white/5 backdrop-blur-sm text-gray-300 border border-white/20 hover:border-neon-blue hover:text-white'
              }`}
            >
              {/* Button Shine Effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-[200%] group-hover:animate-shimmer" />
              <span className="relative z-10 flex items-center gap-2">{children}</span>
            </motion.button>
        </motion.a>
    );
};

// Depth Particle Component
const FloatingElement = ({ 
  children, 
  x, 
  y, 
  z, 
  delay, 
  blur = 0 
}: { 
  children: React.ReactNode, 
  x: string, 
  y: string, 
  z: number, 
  delay: number,
  blur?: number 
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 100 }}
      animate={{ 
        opacity: 1, 
        y: [0, -20, 0],
        rotate: [0, 10, -10, 0]
      }}
      transition={{ 
        opacity: { duration: 1, delay },
        y: { duration: 5, repeat: Infinity, ease: "easeInOut", delay },
        rotate: { duration: 8, repeat: Infinity, ease: "easeInOut", delay }
      }}
      className={`absolute text-neon-blue/20 font-cyber font-bold pointer-events-none select-none`}
      style={{ 
        left: x, 
        top: y, 
        zIndex: z,
        fontSize: Math.max(20, z * 2), // Larger elements closer to camera
        filter: `blur(${blur}px)`,
        textShadow: '0 0 10px rgba(0,239,255,0.5)'
      }}
    >
      {children}
    </motion.div>
  );
};

const Hero: React.FC = () => {
    const [text, setText] = useState('');
    const fullText = "Hi, I'm TechSara – Full-Stack Developer & AI Specialist";
    
    useEffect(() => {
        let currentIndex = 0;
        const interval = setInterval(() => {
            if (currentIndex <= fullText.length) {
                setText(fullText.slice(0, currentIndex));
                currentIndex++;
            } else {
                clearInterval(interval);
            }
        }, 50); 
        return () => clearInterval(interval);
    }, []);

    const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
        e.preventDefault();
        const element = document.getElementById(id);
        if (element) {
            const offset = 80; // Match navbar height
            const elementPosition = element.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.scrollY - offset;

            window.scrollTo({
                top: offsetPosition,
                behavior: "smooth"
            });
        }
    };

    return (
        <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
            {/* Layer -1: 3D Background Canvas */}
            <div className="absolute inset-0 z-0">
                 <HeroCanvas />
            </div>

            {/* Layer 1: Background Floating Code Elements (Behind Text) */}
            <FloatingElement x="10%" y="20%" z={1} delay={0} blur={2}>{'<React />'}</FloatingElement>
            <FloatingElement x="80%" y="15%" z={2} delay={1} blur={1}>{'npm install'}</FloatingElement>
            <FloatingElement x="15%" y="70%" z={1} delay={2} blur={2}>{'{ }'}</FloatingElement>

            {/* Layer 10: Main Content */}
            <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
                <motion.div 
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="inline-block mb-6 px-4 py-1.5 rounded-full border border-neon-blue/30 bg-neon-blue/10 backdrop-blur-md relative overflow-hidden group"
                >
                    <span className="absolute inset-0 bg-neon-blue/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></span>
                    <span className="text-neon-blue font-cyber text-sm tracking-widest relative z-10">NEXT-GEN WEB SOLUTIONS</span>
                </motion.div>

                <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-8 min-h-[3.6em] md:min-h-[2.4em] leading-tight drop-shadow-2xl">
                    <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-gray-200 to-gray-400">
                        {text}
                    </span>
                    <span className="animate-pulse text-neon-pink">|</span>
                </h1>

                <motion.p 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 3, duration: 1 }}
                    className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-12 relative z-20"
                >
                    Crafting immersive digital experiences with React, Three.js, and Agentic AI. 
                    Building the future of the web, one pixel at a time.
                </motion.p>

                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 3.5 }}
                    className="flex flex-col md:flex-row gap-6 justify-center items-center relative z-30"
                >
                    {/* View Projects Link */}
                    <TiltButton href="#portfolio" primary onClick={(e) => handleScroll(e, 'portfolio')}>
                        View Projects <ArrowRight size={20} />
                    </TiltButton>
                    
                    {/* WhatsApp Link - Connected to 9457948130 */}
                    <TiltButton 
                        href="https://wa.me/919457948130?text=Hello%20TechSara%2C%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20project." 
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <MessageCircle size={20} /> WhatsApp
                    </TiltButton>
                </motion.div>
            </div>

            {/* Layer 50: Foreground Floating Elements (In Front of Text, Blurred) */}
            <FloatingElement x="85%" y="60%" z={50} delay={1.5} blur={4}>{'</>'}</FloatingElement>
            <FloatingElement x="5%" y="40%" z={40} delay={2.5} blur={3}>{'0101'}</FloatingElement>
            
            {/* Scroll Indicator */}
            <motion.a
                href="#services"
                onClick={(e) => handleScroll(e, 'services')}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 4, duration: 1 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-500 z-20 cursor-pointer hover:text-white transition-colors"
            >
                <span className="text-xs uppercase tracking-widest">Scroll to Explore</span>
                <ChevronDown className="animate-bounce" />
            </motion.a>
        </section>
    );
};

export default Hero;