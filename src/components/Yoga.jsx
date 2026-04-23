import React from 'react';
import { motion } from 'framer-motion';
import { fadeUp, staggerContainer } from './motion-variants';

const Yoga = () => {
  return (
    <section className="py-16 md:py-20 lg:py-28 bg-brand-cream dark:bg-brand-dark text-brand-dark dark:text-brand-cream overflow-hidden relative">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          {/* Text Content */}
          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="order-2 lg:order-1 text-center lg:text-left"
          >
            <motion.span variants={fadeUp} className="text-brand-gold font-bold uppercase tracking-[0.3em] text-xs sm:text-sm mb-4 sm:mb-6 block">Breath of Life</motion.span>
            <motion.h2 variants={fadeUp} className="text-4xl sm:text-5xl md:text-7xl font-display font-medium mb-6 md:mb-8 leading-tight">
              Cellular Relaxation & <br /><span className="italic">Respiration</span>
            </motion.h2>
            <motion.div variants={fadeUp} className="space-y-6 text-lg sm:text-xl text-brand-text/70 dark:text-brand-stone/70 leading-relaxed font-light max-w-2xl mx-auto lg:mx-0">
              <p>
                Shakti Pranayam & Divyanubhuti Yoga are scientifically designed protocols that significantly increase nitric oxide production.
              </p>
              <ul className="space-y-4 pt-4 border-l border-brand-gold/30 pl-8">
                <li className="flex items-center space-x-3">
                   <div className="w-2 h-2 rounded-full bg-brand-gold" />
                   <span className="text-brand-dark dark:text-brand-cream">Opens sinuses & Bronchodilation</span>
                </li>
                <li className="flex items-center space-x-3">
                   <div className="w-2 h-2 rounded-full bg-brand-gold" />
                   <span className="text-brand-dark dark:text-brand-cream">Increases O2 absorption & Cell Charge</span>
                </li>
                <li className="flex items-center space-x-3">
                   <div className="w-2 h-2 rounded-full bg-brand-gold" />
                   <span className="text-brand-dark dark:text-brand-cream">Reverses erectile dysfunction</span>
                </li>
              </ul>
            </motion.div>
          </motion.div>

          {/* Animated Visual */}
          <motion.div 
             initial={{ opacity: 0 }}
             whileInView={{ opacity: 1 }}
             viewport={{ once: true }}
             transition={{ duration: 1 }}
             className="order-1 lg:order-2 flex flex-col items-center justify-center relative"
          >
            <div className="relative w-72 h-72 md:w-96 md:h-96">
               {/* Breathing Circles */}
               <motion.div 
                 animate={{ scale: [1, 1.5, 1], opacity: [0.3, 0.1, 0.3] }}
                 transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                 className="absolute inset-0 bg-brand-gold rounded-full blur-[60px]"
               />
               <motion.div 
                 animate={{ scale: [1, 1.3, 1], opacity: [0.6, 0.4, 0.6] }}
                 transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                 className="absolute inset-4 bg-brand-stone dark:bg-brand-mid rounded-full border border-brand-gold/20"
               />
               <motion.div 
                 className="absolute inset-12 bg-brand-dark/90 rounded-full border-2 border-brand-gold shadow-[0_0_50px_rgba(201,168,76,0.3)] flex items-center justify-center p-8 text-center overflow-hidden group"
               >
                  <img 
                    src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=600"
                    alt="Yoga Meditation"
                    className="absolute inset-0 w-full h-full object-cover opacity-40 mix-blend-luminosity group-hover:scale-110 transition-transform duration-1000"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/80 via-brand-dark/20 to-brand-dark/80 pointer-events-none" />

                  <motion.div
                    animate={{ scale: [0.9, 1.1, 0.9] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    className="relative z-10"
                  >
                    <span className="font-display text-2xl text-brand-gold block italic mb-2 drop-shadow-md">Nitric Oxide</span>
                    <span className="text-xs uppercase tracking-widest text-white/80 drop-shadow-md">Production Cycle</span>
                  </motion.div>
               </motion.div>
            </div>
            
            <div className="mt-16 text-center">
               <span className="text-brand-gold font-display italic text-2xl block mb-2">"Breathe In, Charge Up."</span>
               <div className="flex gap-4 items-center justify-center">
                  <div className="w-12 h-[1px] bg-brand-gold/30" />
                  <div className="w-2 h-2 rounded-full bg-brand-gold" />
                  <div className="w-12 h-[1px] bg-brand-gold/30" />
               </div>
            </div>
          </motion.div>

        </div>
      </div>
      
      {/* Texture */}
      <div className="absolute inset-0 pointer-events-none opacity-10 grain" />
    </section>
  );
};

export default Yoga;
