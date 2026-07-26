import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

const LegalModal = ({ title, content, onClose }: { title: string, content: React.ReactNode, onClose: () => void }) => {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/90 backdrop-blur-lg"
            onClick={onClose}
        >
            <motion.div
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 20 }}
                className="bg-dark-bg border border-white/10 p-6 md:p-8 rounded-2xl max-w-2xl w-full relative shadow-[0_0_30px_rgba(0,239,255,0.1)] overflow-y-auto max-h-[80vh]"
                onClick={(e) => e.stopPropagation()}
            >
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-gray-400 hover:text-neon-pink transition-colors"
                >
                    <X />
                </button>
                <h3 className="text-2xl font-cyber text-neon-blue mb-6 border-b border-white/10 pb-4">{title}</h3>
                <div className="text-gray-300 space-y-4 text-left leading-relaxed text-sm md:text-base">
                    {content}
                </div>
            </motion.div>
        </motion.div>
    );
};

const Footer: React.FC = () => {
  const [activeModal, setActiveModal] = useState<'privacy' | 'terms' | null>(null);

  const privacyContent = (
    <>
      <p>At TechSara, we value your privacy and are committed to protecting your personal information.</p>
      
      <h4 className="text-white font-bold mt-4 text-lg">1. Data Collection</h4>
      <p>We do not automatically collect personal data from visitors. We only collect information that you voluntarily provide to us when you contact us via WhatsApp or Email (e.g., your name, email address, and project details).</p>
      
      <h4 className="text-white font-bold mt-4 text-lg">2. Use of Information</h4>
      <p>Any information you provide is used solely for the purpose of communicating with you regarding your inquiries, project proposals, or ongoing collaborations. We do not sell, trade, or rent your personal information to third parties.</p>
      
      <h4 className="text-white font-bold mt-4 text-lg">3. Cookies & Tracking</h4>
      <p>This website does not use invasive tracking cookies or analytics software that monitors your personal browsing habits. We may use local storage to remember your preference settings (such as animation states) to enhance your user experience.</p>
      
      <h4 className="text-white font-bold mt-4 text-lg">4. Third-Party Links</h4>
      <p>Our website contains links to third-party platforms (like WhatsApp). We are not responsible for the privacy practices or content of these external sites.</p>
    </>
  );

  const termsContent = (
    <>
      <p>Welcome to TechSara. By accessing and using this website, you agree to comply with and be bound by the following terms and conditions.</p>
      
      <h4 className="text-white font-bold mt-4 text-lg">1. Intellectual Property</h4>
      <p>All content displayed on this portfolio, including but not limited to text, graphics, logos, images, code snippets, and case studies, is the intellectual property of Karan Dhanraj unless otherwise stated. Unauthorized reproduction, redistribution, or use of this content for commercial purposes without explicit permission is prohibited.</p>
      
      <h4 className="text-white font-bold mt-4 text-lg">2. Portfolio Usage</h4>
      <p>The projects showcased here are for demonstration and portfolio purposes. Some projects may be conceptual or based on past client work with sensitive information redacted.</p>
      
      <h4 className="text-white font-bold mt-4 text-lg">3. Disclaimer</h4>
      <p>This website is provided on an "as is" basis. While we strive to ensure the accuracy of the information presented, TechSara makes no warranties, expressed or implied, regarding the operation of the site or the information, content, or materials included.</p>
      
      <h4 className="text-white font-bold mt-4 text-lg">4. Limitation of Liability</h4>
      <p>TechSara shall not be liable for any damages arising out of or in connection with the use or inability to use this website.</p>

      <h4 className="text-white font-bold mt-4 text-lg">5. Payment & Project Commencement</h4>
      <p>To foster a committed and professional partnership, we require an <strong>advance deposit (typically 30-50%)</strong> prior to the start of any project. This policy ensures that we can dedicate exclusive time, resources, and priority to your vision immediately.</p>
      <p>By securing your development slot with an advance, you help us maintain a high standard of quality and focus. The remaining balance is structured via transparent milestones or upon final delivery, ensuring you are completely satisfied with the progress at every step of the journey.</p>
    </>
  );

  return (
    <>
        <footer className="py-8 bg-black border-t border-white/5 text-center text-gray-500 text-sm">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4">
            <div>
            <span className="text-neon-blue font-cyber">TechSara</span>
            </div>
            <div className="flex gap-6">
            <button onClick={() => setActiveModal('privacy')} className="hover:text-neon-pink transition-colors focus:outline-none">Privacy Policy</button>
            <button onClick={() => setActiveModal('terms')} className="hover:text-neon-pink transition-colors focus:outline-none">Terms of Service</button>
            </div>
            <div>
            Developed by Karan Dhanraj
            </div>
        </div>
        </footer>

        <AnimatePresence>
            {activeModal === 'privacy' && (
                <LegalModal 
                    title="Privacy Policy" 
                    content={privacyContent} 
                    onClose={() => setActiveModal(null)} 
                />
            )}
            {activeModal === 'terms' && (
                <LegalModal 
                    title="Terms of Service" 
                    content={termsContent} 
                    onClose={() => setActiveModal(null)} 
                />
            )}
        </AnimatePresence>
    </>
  );
};

export default Footer;