import React from 'react';
import { motion } from 'framer-motion';
import { Facebook, Twitter, Instagram, Linkedin, ArrowUp } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer id="footer" className="bg-brand-cream dark:bg-brand-dark pt-16 md:pt-20 lg:pt-28 pb-12 relative overflow-hidden">
      {/* Top Border Gradient */}
      <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-brand-gold/30 to-transparent" />

      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16 mb-16 md:mb-20 text-center sm:text-left">
          
          {/* Logo & Tagline */}
          <div className="lg:col-span-1">
            <img 
              src="/images/logo-wellness.png" 
              alt="Wellpro One Logo" 
              className="h-12 md:h-14 mb-8 transition-all duration-500 mx-auto sm:mx-0 transform hover:scale-105"
            />
            <p className="text-brand-muted dark:text-brand-stone/50 leading-relaxed mb-8 max-w-xs mx-auto sm:mx-0 text-sm sm:text-base">
              India's first integrated health ecosystem focused on reversing lifestyle disorders through bioscience and ancient wisdom.
            </p>
            <div className="flex justify-center sm:justify-start gap-4">
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, idx) => (
                <a 
                  key={idx} 
                  href="#" 
                  className="w-10 h-10 rounded-full border border-brand-dark/10 dark:border-brand-stone/10 flex items-center justify-center text-brand-dark/50 dark:text-brand-stone/50 hover:text-brand-gold hover:border-brand-gold transition-all duration-300"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Nav Links Group 1 */}
          <div>
            <h4 className="text-brand-dark dark:text-brand-cream font-display text-2xl mb-8">Navigation</h4>
            <ul className="space-y-4">
              {['Home', 'Lifestyle Disorders', 'Programs', 'Doctors Assist'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-brand-muted dark:text-brand-stone/50 hover:text-brand-gold transition-colors block text-sm tracking-widest uppercase">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Nav Links Group 2 */}
          <div>
            <h4 className="text-brand-dark dark:text-brand-cream font-display text-2xl mb-8">Company</h4>
            <ul className="space-y-4">
              {['About Us', 'Contact Us', 'Market Store', 'Refund Policy'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-brand-muted dark:text-brand-stone/50 hover:text-brand-gold transition-colors block text-sm tracking-widest uppercase">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter / Contact */}
          <div>
            <h4 className="text-brand-dark dark:text-brand-cream font-display text-2xl mb-8">Newsletter</h4>
            <p className="text-brand-muted dark:text-brand-stone/50 text-sm mb-6">Join our wellness community for monthly insights and protocol updates.</p>
            <div className="relative">
              <input 
                type="email" 
                placeholder="Email Address" 
                className="w-full bg-brand-stone/20 dark:bg-brand-mid/20 border border-brand-dark/10 dark:border-brand-stone/10 rounded-full py-4 px-6 text-brand-dark dark:text-brand-cream text-sm focus:outline-none focus:border-brand-gold/50 transition-all"
              />
              <button className="absolute right-2 top-2 bottom-2 bg-brand-gold text-brand-dark px-6 rounded-full font-bold text-xs uppercase tracking-widest hover:bg-brand-goldLight transition-all">
                Join
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-12 border-t border-brand-stone/10 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-brand-stone/30 text-xs tracking-widest uppercase font-medium">
            © {currentYear} Wellpro Wellness. All Rights Reserved.
          </p>
          
          <button 
            onClick={scrollToTop}
            className="group flex items-center gap-3 text-brand-stone/30 hover:text-brand-gold transition-colors"
          >
            <span className="text-[10px] uppercase tracking-[0.4em] font-bold">Back to Top</span>
            <div className="w-10 h-10 rounded-full border border-brand-stone/10 flex items-center justify-center group-hover:border-brand-gold transition-all">
               <ArrowUp size={16} />
            </div>
          </button>
        </div>
      </div>

       {/* Grain */}
       <div className="absolute inset-0 pointer-events-none opacity-20 grain" />
    </footer>
  );
};

export default Footer;
