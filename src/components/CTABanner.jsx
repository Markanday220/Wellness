import React from 'react';
import { motion } from 'framer-motion';
import { fadeUp } from './motion-variants';

const CTABanner = ({ onOpenBooking }) => {
  return (
    <section className="py-16 md:py-20 lg:py-28 bg-brand-cream dark:bg-brand-dark relative overflow-hidden">
      {/* Background Graphic */}
      <div className="absolute inset-0 z-0">
         <div className="absolute -left-20 -top-20 w-[500px] h-[500px] bg-brand-gold/10 rounded-full blur-[100px]" />
         <div className="absolute -right-20 -bottom-20 w-[600px] h-[600px] bg-brand-mid/20 dark:bg-brand-mid/20 rounded-full blur-[120px]" />
      </div>

      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <motion.div 
           initial="hidden"
           whileInView="visible"
           viewport={{ once: true }}
           className="max-w-4xl mx-auto"
        >
          <motion.h2 variants={fadeUp} className="text-4xl sm:text-5xl md:text-8xl font-display font-medium text-brand-dark dark:text-brand-cream mb-6 sm:mb-8 leading-tight">
            Are You Ready for <br /><span className="text-brand-gold italic">Transformation?</span>
          </motion.h2>
          <motion.p variants={fadeUp} className="text-lg sm:text-xl md:text-2xl text-brand-text/70 dark:text-brand-stone/70 mb-10 md:mb-12 max-w-2xl mx-auto">
            Join us and start your journey towards Rejuvenation, Vitality, and Longevity.
          </motion.p>
          
          <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4 sm:gap-6 items-center justify-center">
             <button 
               onClick={onOpenBooking}
               className="w-full sm:w-auto bg-brand-gold hover:bg-brand-goldLight text-brand-dark px-10 py-5 rounded-full font-bold text-base sm:text-lg transition-all duration-300 transform hover:scale-105 shadow-2xl"
             >
               Book Consultation
             </button>
             <button className="w-full sm:w-auto border border-brand-dark/20 dark:border-brand-cream/30 text-brand-dark dark:text-brand-cream px-10 py-5 rounded-full font-bold text-base sm:text-lg hover:border-brand-gold transition-all">
               Explore Programs
             </button>
          </motion.div>
        </motion.div>
      </div>

       {/* Grain */}
       <div className="absolute inset-0 pointer-events-none opacity-20 grain" />
    </section>
  );
};

export default CTABanner;
