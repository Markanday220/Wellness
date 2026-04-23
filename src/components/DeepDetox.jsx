import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { fadeUp, staggerContainer } from './motion-variants';

const DeepDetox = () => {
  const benefits = [
    "Detox Liver", "Improves Appetite", "Improves Bile Production", 
    "Restore Jatharagni", "Improves Gut Health", "Eliminate Heavy Metals", 
    "Eliminates SIBO", "Restore Pancreas Function", "Restarts Enzyme Secretion", 
    "Restores pH Imbalance", "Restores Fatty Liver", "Eliminate Constipation", 
    "Restore Immunity", "Reversal of Diabetes"
  ];

  return (
    <section className="bg-brand-cream dark:bg-brand-dark py-16 md:py-20 lg:py-28 overflow-hidden relative">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          {/* Text Content */}
          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center lg:text-left"
          >
            <motion.span variants={fadeUp} className="text-brand-gold font-bold uppercase tracking-[0.3em] text-xs sm:text-sm mb-4 sm:mb-6 block">
               Premium Formulation
            </motion.span>
            <motion.h2 variants={fadeUp} className="text-4xl sm:text-5xl md:text-7xl font-display font-medium text-brand-dark dark:text-brand-cream mb-6 md:mb-8 leading-tight">
              Digestive Rejuvenation — <br />
              <span className="italic">Deep Detox Cell Activator</span>
            </motion.h2>
            <motion.p variants={fadeUp} className="text-lg sm:text-xl text-brand-text/70 dark:text-brand-stone/70 mb-8 md:mb-12 leading-relaxed font-light max-w-2xl mx-auto lg:mx-0">
              Herbal formulation combining Ayurveda with medical research. 
              Tested in 100,000+ cases for hyperacidity, reflux, bloating, IBS, fatty liver, and liver cirrhosis.
            </motion.p>

            <motion.div variants={staggerContainer} className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
              {benefits.map((benefit, idx) => (
                <motion.div 
                  key={idx} 
                  variants={fadeUp}
                  className="flex items-center space-x-3 group"
                >
                  <CheckCircle2 className="w-5 h-5 text-brand-gold group-hover:scale-125 transition-transform" />
                  <span className="text-brand-dark dark:text-brand-cream font-medium tracking-wide">{benefit}</span>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Visual Content */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative"
          >
            <div className="absolute -inset-10 bg-brand-gold/5 blur-[100px] rounded-full" />
            <div className="relative z-10 rounded-[4rem] overflow-hidden shadow-2xl aspect-square bg-brand-dark flex items-center justify-center p-12 group">
               <img 
                 src="https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&q=80&w=1200" 
                 alt="Deep Detox Herbal Formulation" 
                 className="absolute inset-0 w-full h-full object-cover opacity-50 mix-blend-luminosity group-hover:scale-110 group-hover:opacity-60 transition-all duration-1000"
               />
               <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/40 to-transparent pointer-events-none" />
               <div className="absolute inset-0 bg-brand-gold/10 mix-blend-overlay pointer-events-none" />
               
               <div className="relative z-10 text-center pt-10">
                  <div className="w-32 h-32 mx-auto mb-8 bg-brand-gold/10 backdrop-blur-lg rounded-full flex items-center justify-center border border-brand-gold/30 shadow-[0_0_50px_rgba(201,168,76,0.2)] group-hover:shadow-[0_0_80px_rgba(201,168,76,0.4)] transition-shadow duration-700">
                     <div className="w-16 h-16 bg-brand-gold/30 rounded-full animate-pulse flex items-center justify-center backdrop-blur-md">
                        <div className="w-8 h-8 bg-brand-gold rounded-full shadow-[0_0_20px_rgba(201,168,76,1)]" />
                     </div>
                  </div>
                  <h3 className="text-4xl sm:text-5xl font-display text-brand-gold italic mb-4 drop-shadow-xl">Deep Detox</h3>
                  <p className="text-white max-w-xs mx-auto font-medium drop-shadow-md leading-relaxed text-sm sm:text-base">Cellular Activation Protocol through Ayurvedic Science</p>
               </div>
               
               {/* Floating elements */}
               <motion.div 
                 animate={{ y: [0, -20, 0] }}
                 transition={{ duration: 4, repeat: Infinity }}
                 className="absolute top-1/4 right-8 p-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl shadow-xl"
               >
                 <span className="text-brand-gold font-bold">100%</span>
                 <span className="text-white/60 text-xs ml-2">Natural</span>
               </motion.div>
            </div>
            
            {/* Image mask decorative */}
            <div className="absolute -bottom-10 -left-10 w-48 h-48 border-[20px] border-brand-stone rounded-full opacity-50 z-0" />
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default DeepDetox;
