import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';


function cn(...inputs) {
  return twMerge(clsx(inputs));
}

const Navbar = ({ onOpenBooking }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Wellness Protocol', href: '#protocol' },
    { name: 'Programs', href: '#programs' },
    { name: 'Disorders', href: '#disorders' },
    { name: 'Doctors Assist', href: '#doctors' },
    { name: 'Advisory', href: '#advisory' },
  ];

  return (
    <nav 
      className={cn(
        'fixed top-0 left-0 w-full z-50 transition-all duration-300 h-16 md:h-20 flex items-center',
        'bg-gray-200/90 dark:bg-neutral-800/90 backdrop-blur-md border-b border-black/10 dark:border-white/10',
        isScrolled && 'shadow-md h-16'
      )}
    >
      <div className="max-w-7xl mx-auto w-full px-4 md:px-8 flex items-center justify-between">
        
        {/* Left Section: Logo + Nav Links */}
        <div className="flex items-center gap-10">
          <a href="#" className="flex items-center group">
            <img 
              src="/images/logo-wellness.png" 
              alt="Wellpro One Logo" 
              className="h-10 md:h-12 w-auto transition-all duration-300 transform hover:scale-105" 
            />
          </a>

          {/* Nav Links (Desktop) */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                className="text-sm font-medium uppercase tracking-wide text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>

        {/* Right Section: Action Buttons */}
        <div className="hidden md:flex items-center gap-4">
          <button className="border border-gray-400 dark:border-white/20 text-gray-700 dark:text-gray-200 px-5 py-2 rounded-full text-sm font-semibold hover:bg-black/5 dark:hover:bg-white/10 transition-all active:scale-95">
            Wellness Protocol
          </button>
          
          <button 
            onClick={onOpenBooking}
            className="bg-orange-400 text-white px-5 py-2 rounded-full text-sm font-semibold hover:bg-orange-500 transition-all shadow-sm active:scale-95"
          >
            Book Consultation
          </button>

          <div className="h-6 w-px bg-gray-400/30 dark:bg-white/10 mx-2" />
          

        </div>

        {/* Mobile Hamburger Menu Toggle */}
        <div className="flex md:hidden items-center gap-4">
          <button 
            className="text-gray-800 dark:text-gray-200 p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-16 md:top-20 left-0 w-full bg-gray-200 dark:bg-neutral-800 border-b border-black/10 dark:border-white/10 z-40 p-6 flex flex-col gap-4 md:hidden shadow-2xl"
          >
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-lg font-medium text-gray-800 dark:text-gray-200 border-b border-black/5 dark:border-white/5 pb-2"
              >
                {link.name}
              </a>
            ))}
            <div className="flex flex-col gap-3 mt-4">
              <button className="w-full border border-gray-400 dark:border-white/20 text-gray-700 dark:text-gray-200 py-3 rounded-full font-semibold">
                Wellness Protocol
              </button>
              <button 
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onOpenBooking();
                }}
                className="w-full bg-orange-400 text-white py-3 rounded-full font-semibold"
              >
                Book Consultation
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
