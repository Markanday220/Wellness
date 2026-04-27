import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ShoppingCart, ChevronDown } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { Link, useLocation } from 'react-router-dom';

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

const navLinks = [
  { name: 'HOME', href: '/' },
  {
    name: 'LIFESTYLE DISORDERS',
    href: '/lifestyle-disorders',
    dropdown: [
      { name: 'JOINT PAIN', href: '/joint-pain' },
      { name: 'THYROID', href: '/lifestyle-disorders#thyroid' },
      { name: 'DIABETES', href: '/lifestyle-disorders#diabetes' },
      { name: 'CHOLESTEROL', href: '/lifestyle-disorders#cholesterol' },
      { name: 'DEPRESSION', href: '/lifestyle-disorders#depression' },
      { name: 'ERECTILE DYSFUNCTION', href: '/lifestyle-disorders#erectile-dysfunction' },
      { name: 'IMMUNE SYSTEM', href: '/lifestyle-disorders#immune-system' },
      { name: 'VEGAN OMEGA OIL', href: '/lifestyle-disorders#vegan-omega-oil' },
    ],
  },
  {
    name: 'PROGRAMS',
    href: '/programs',
    dropdown: [
      { name: 'DIABETES REVERSAL PROGRAM', href: '/programs#diabetes-reversal' },
      { name: 'CHOLESTEROL REVERSAL PROGRAM', href: '/programs#cholesterol-reversal' },
      { name: 'PCOD PROGRAM', href: '/programs#pcod-program' },
    ],
  },
  {
    name: 'DOCTORS ASSIST',
    href: '/doctors-assist',
    dropdown: [
      { name: 'DOCTORS ASSIST', href: '/doctors-assist' },
      { name: 'WORLD OF WELLNESS (WOW)', href: '/doctors-assist#world-of-wellness' },
    ],
  },
  {
    name: 'SOLEUS ACTIVATION',
    href: '/soleus-activation',
    dropdown: [
      { name: 'SOLEUS ACTIVATION', href: '/soleus-activation' },
      { name: 'BUY SOLEUS ACTIVATION', href: '/soleus-activation#buy-soleus' },
    ],
  },
];


// Dropdown for desktop — state controlled, closes on outside click
const DesktopDropdown = ({ link }) => {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const handleOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  return (
    <div ref={ref} className="relative h-full flex items-center">
      <button
        onClick={() => setOpen((o) => !o)}
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => setOpen(false)}
        className={cn(
          'text-[11px] xl:text-xs font-bold uppercase tracking-wider transition-colors h-full flex items-center gap-1 border-b-2 px-1',
          open
            ? 'text-orange-500 border-orange-500'
            : 'text-gray-800 dark:text-gray-200 border-transparent hover:text-orange-500 hover:border-orange-500'
        )}
      >
        {link.name}
        <ChevronDown size={12} className={cn('transition-transform', open && 'rotate-180')} />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.15 }}
            onMouseEnter={() => setOpen(true)}
            onMouseLeave={() => setOpen(false)}
            className="absolute top-full left-0 w-72 bg-white dark:bg-neutral-900 shadow-2xl border-t-2 border-orange-500 z-[100]"
          >
            <ul className="py-2">
              {link.dropdown.map((sublink) => (
                <li key={sublink.name}>
                  <Link
                    to={sublink.href}
                    onClick={() => setOpen(false)}
                    className="block px-5 py-3 text-xs xl:text-sm font-semibold text-gray-700 dark:text-gray-300 hover:text-orange-500 dark:hover:text-orange-400 hover:bg-gray-50 dark:hover:bg-white/5 transition-colors"
                  >
                    {sublink.name}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const Navbar = ({ onOpenBooking }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 w-full z-50 transition-all duration-300 flex items-center',
        'bg-gray-200/95 dark:bg-neutral-900/95 backdrop-blur-md border-b border-black/10 dark:border-white/10',
        isScrolled ? 'h-16 shadow-md' : 'h-20'
      )}
    >
      <div className="max-w-7xl mx-auto w-full px-4 md:px-8 flex items-center justify-between h-full">
        {/* Left: Logo */}
        <Link to="/" className="flex-shrink-0">
          <img
            src="/images/logo-wellness.png"
            alt="Wellpro One Logo"
            className="h-10 md:h-12 w-auto transition-transform hover:scale-105"
          />
        </Link>

        {/* Center: Desktop Nav */}
        <div className="hidden lg:flex items-center gap-4 xl:gap-8 h-full">
          {navLinks.map((link) =>
            link.dropdown ? (
              <DesktopDropdown key={link.name} link={link} />
            ) : (
              <Link
                key={link.name}
                to={link.href}
                className={cn(
                  "text-[11px] xl:text-xs font-bold uppercase tracking-wider transition-colors h-full flex items-center border-b-2 px-1",
                  location.pathname === link.href
                    ? "text-orange-500 border-orange-500"
                    : "text-gray-800 dark:text-gray-200 border-transparent hover:text-orange-500 hover:border-orange-500"
                )}
              >
                {link.name}
              </Link>
            )
          )}
        </div>

        {/* Right: Button */}
        <div className="hidden lg:flex items-center flex-shrink-0">
          <button
            onClick={onOpenBooking}
            className="bg-orange-500 text-white px-5 xl:px-6 py-2.5 rounded-full text-xs xl:text-sm font-bold hover:bg-orange-600 transition-all shadow-lg shadow-orange-500/20 active:scale-95"
          >
            Book Consultation
          </button>
        </div>

        {/* Mobile Toggle */}
        <div className="flex lg:hidden items-center">
          <button
            className="text-gray-800 dark:text-gray-200 p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-16 md:top-20 left-0 w-full h-[calc(100vh-4rem)] overflow-y-auto bg-gray-100 dark:bg-neutral-900 border-t border-black/10 dark:border-white/10 z-40 p-6 flex flex-col gap-2 lg:hidden shadow-2xl"
          >
            {navLinks.map((link) => (
              <div key={link.name} className="border-b border-black/5 dark:border-white/5 pb-3">
                {link.dropdown ? (
                  <>
                    <button
                      onClick={() => setMobileExpanded(mobileExpanded === link.name ? null : link.name)}
                      className="w-full flex items-center justify-between text-lg font-bold text-gray-800 dark:text-gray-200 py-2"
                    >
                      {link.name}
                      <ChevronDown
                        size={18}
                        className={cn('transition-transform', mobileExpanded === link.name && 'rotate-180')}
                      />
                    </button>
                    <AnimatePresence>
                      {mobileExpanded === link.name && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden"
                        >
                          <div className="flex flex-col gap-2 pl-4 py-2">
                            {link.dropdown.map((sublink) => (
                              <Link
                                key={sublink.name}
                                to={sublink.href}
                                onClick={() => setIsMobileMenuOpen(false)}
                                className="text-sm font-semibold text-gray-600 dark:text-gray-400 hover:text-orange-500 dark:hover:text-orange-400 py-1"
                              >
                                {sublink.name}
                              </Link>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </>
                ) : (
                  <Link
                    to={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block text-lg font-bold text-gray-800 dark:text-gray-200 py-2"
                  >
                    {link.name}
                  </Link>
                )}
              </div>
            ))}

            <div className="flex flex-col gap-3 mt-4">
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onOpenBooking();
                }}
                className="w-full bg-orange-500 text-white text-center py-4 rounded-xl font-bold hover:bg-orange-600 transition-all"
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
