import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import { Menu, X, Cpu } from 'lucide-react';
import { NAV_LINKS } from '../constants';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll and handle touch actions when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      document.body.style.touchAction = 'none'; // Prevent scroll on mobile
    } else {
      document.body.style.overflow = 'unset';
      document.body.style.touchAction = 'auto';
    }
    return () => { 
        document.body.style.overflow = 'unset'; 
        document.body.style.touchAction = 'auto';
    };
  }, [isOpen]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false); // Close mobile menu

    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);

    if (element) {
        const offset = 80; // Height of the fixed navbar
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.scrollY - offset;

        window.scrollTo({
            top: offsetPosition,
            behavior: "smooth"
        });
    } else if (href === '#') {
        // Handle scroll to top if href is just '#'
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }
  };

  const menuVariants: Variants = {
    closed: { 
        opacity: 0, 
        scale: 0.95,
        transition: { duration: 0.2 } 
    },
    open: { 
        opacity: 1, 
        scale: 1,
        transition: { duration: 0.3 } 
    }
  };

  const linkVariants: Variants = {
    closed: { y: 20, opacity: 0 },
    open: { y: 0, opacity: 1 }
  };

  return (
    <>
        <motion.nav 
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
            scrolled 
                ? 'bg-dark-bg/80 backdrop-blur-lg border-b border-neon-blue/20' 
                : 'bg-transparent'
            }`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                
                {/* Logo */}
                <a 
                    href="#hero" 
                    onClick={(e) => handleNavClick(e, '#hero')}
                    className="flex items-center gap-2 group z-50 cursor-pointer"
                >
                    <Cpu className="w-8 h-8 text-neon-pink group-hover:rotate-180 transition-transform duration-700" />
                    <span className="font-cyber text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-neon-pink to-neon-blue">
                    TechSara
                    </span>
                </a>

                {/* Desktop Links */}
                <div className="hidden md:flex space-x-8">
                    {NAV_LINKS.map((link) => (
                    <a 
                        key={link.name} 
                        href={link.href}
                        onClick={(e) => handleNavClick(e, link.href)}
                        className="relative text-gray-300 hover:text-white transition-colors group py-2 cursor-pointer"
                    >
                        {link.name}
                        <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-neon-blue transition-all duration-300 group-hover:w-full box-shadow-neon" />
                    </a>
                    ))}
                </div>

                {/* Mobile Menu Button */}
                <div className="md:hidden z-50">
                    <button 
                        onClick={() => setIsOpen(true)}
                        className="text-gray-300 hover:text-neon-pink transition-colors p-2"
                        aria-label="Open Menu"
                    >
                        <Menu size={32} />
                    </button>
                </div>
                </div>
            </div>
        </motion.nav>

        {/* Mobile Menu Portal - Renders outside the nav transform context */}
        {mounted && createPortal(
            <AnimatePresence>
                {isOpen && (
                <motion.div
                    initial="closed"
                    animate="open"
                    exit="closed"
                    variants={menuVariants}
                    className="fixed inset-0 bg-black/98 backdrop-blur-xl z-[9999] flex flex-col items-center justify-center space-y-8 touch-none overscroll-none"
                    style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, height: '100dvh' }} // Ensure full viewport height on mobile
                >
                    <button 
                        onClick={() => setIsOpen(false)}
                        className="absolute top-6 right-6 text-neon-pink hover:rotate-90 transition-transform p-4 z-[10000]"
                        aria-label="Close Menu"
                    >
                        <X size={40} />
                    </button>

                    <div className="flex flex-col items-center gap-10">
                        {NAV_LINKS.map((link, index) => (
                        <motion.a
                            key={link.name}
                            href={link.href}
                            variants={linkVariants}
                            transition={{ delay: index * 0.1 }}
                            onClick={(e) => handleNavClick(e, link.href)}
                            className="font-cyber text-4xl text-white hover:text-neon-blue hover:scale-110 transition-transform tracking-wider cursor-pointer"
                        >
                            {link.name}
                        </motion.a>
                        ))}
                    </div>
                </motion.div>
                )}
            </AnimatePresence>,
            document.body
        )}
    </>
  );
};

export default Navbar;