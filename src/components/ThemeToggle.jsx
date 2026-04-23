import React from 'react';
import { motion } from 'framer-motion';
import { FaSun, FaMoon } from 'react-icons/fa';
import { useTheme } from '../hooks/useTheme';

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      aria-label="Toggle theme"
      className="relative w-14 h-8 rounded-full bg-brand-stone/20 dark:bg-brand-mid/40 backdrop-blur-md border border-brand-dark/10 dark:border-brand-gold/20 flex items-center p-1 transition-colors duration-500 hover:shadow-[0_0_15px_rgba(201,168,76,0.3)]"
    >
      <motion.div
        animate={{ x: theme === 'dark' ? 24 : 0 }}
        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
        className="w-6 h-6 rounded-full bg-white dark:bg-brand-gold shadow-lg flex items-center justify-center relative z-10"
      >
        <motion.div
          initial={false}
          animate={{ rotate: theme === 'dark' ? 180 : 0 }}
          transition={{ duration: 0.5 }}
        >
          {theme === 'dark' ? (
            <FaMoon className="w-3.5 h-3.5 text-brand-dark" />
          ) : (
            <FaSun className="w-3.5 h-3.5 text-brand-gold" />
          )}
        </motion.div>
      </motion.div>

      {/* Background Icons */}
      <div className="absolute inset-0 flex justify-between items-center px-2 pointer-events-none opacity-40">
        <FaSun className="w-3.5 h-3.5 text-brand-gold" />
        <FaMoon className="w-3.5 h-3.5 text-brand-stone" />
      </div>
    </button>
  );
};

export default ThemeToggle;
