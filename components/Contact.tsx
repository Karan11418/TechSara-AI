import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, Mail, MapPin } from 'lucide-react';
import { EMAILJS_CONFIG } from '../constants';

const Contact: React.FC = () => {
  const sentence = "Let's Build The Future";
  const letters = sentence.split("");

  return (
    <section id="contact" className="py-24 bg-dark-bg relative overflow-hidden">
      {/* Background Particles/Glow */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10"></div>
      
      {/* 3D Rotating Background Element */}
      <motion.div 
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute bottom-[-100px] left-[-100px] w-[500px] h-[500px] border border-neon-purple/20 rounded-full border-dashed z-0"
      />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-neon-pink/10 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h2 className="text-neon-blue font-cyber tracking-widest mb-2">GET IN TOUCH</h2>
          
          {/* Typewriter Effect via Staggered Letters */}
          <h3 className="text-4xl md:text-5xl font-bold text-white mb-6">
            {letters.map((char, index) => (
              <motion.span
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.1, delay: index * 0.05 }}
              >
                {char}
              </motion.span>
            ))}
          </h3>
          
          <p className="text-gray-400 text-lg">Have a project in mind? Send me a signal.</p>
        </motion.div>

        <div className="flex justify-center">
            {/* Contact Info Card */}
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="flex flex-col gap-8 w-full max-w-2xl"
            >
                <div className="bg-white/5 backdrop-blur-md border border-white/10 p-8 rounded-2xl hover:border-neon-blue/50 transition-colors">
                    <h4 className="text-2xl font-cyber text-white mb-6">Direct Channels</h4>
                    
                    <div className="space-y-6">
                        <a href="https://wa.me/919457948130" target="_blank" rel="noreferrer" className="flex items-center gap-4 text-gray-300 hover:text-white group">
                            <div className="w-12 h-12 rounded-full bg-green-500/10 flex items-center justify-center text-green-400 group-hover:bg-green-500 group-hover:text-black transition-all">
                                <MessageCircle size={24} />
                            </div>
                            <div>
                                <p className="text-sm text-gray-500">WhatsApp</p>
                                <p className="text-lg font-bold group-hover:text-green-400 transition-colors">+91 9457948130</p>
                            </div>
                        </a>

                        <a href={`mailto:${EMAILJS_CONFIG.TO_EMAIL}`} className="flex items-center gap-4 text-gray-300 hover:text-white group">
                            <div className="w-12 h-12 rounded-full bg-neon-blue/10 flex items-center justify-center text-neon-blue group-hover:bg-neon-blue group-hover:text-black transition-all">
                                <Mail size={24} />
                            </div>
                            <div>
                                <p className="text-sm text-gray-500">Email</p>
                                <p className="text-lg font-bold group-hover:text-neon-blue transition-colors">{EMAILJS_CONFIG.TO_EMAIL}</p>
                            </div>
                        </a>

                         <div className="flex items-center gap-4 text-gray-300">
                            <div className="w-12 h-12 rounded-full bg-neon-purple/10 flex items-center justify-center text-neon-purple">
                                <MapPin size={24} />
                            </div>
                            <div>
                                <p className="text-sm text-gray-500">Location</p>
                                <p className="text-lg font-bold">Available Worldwide (Remote)</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="bg-gradient-to-r from-neon-pink/10 to-neon-purple/10 border border-white/5 p-8 rounded-2xl text-center">
                    <p className="text-gray-300 italic">
                        "Ready to turn your vision into a digital reality? I'm just one message away from starting our collaboration."
                    </p>
                </div>
            </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;