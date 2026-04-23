import React from 'react';
import { motion } from 'framer-motion';
import { Stethoscope, ArrowUpRight } from 'lucide-react';
import { fadeUp } from './motion-variants';

const DoctorsAssist = ({ onOpenBooking }) => {
  return (
    <section id="doctors" className="py-16 md:py-20 lg:py-28 bg-brand-cream dark:bg-brand-dark overflow-hidden relative">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div 
           initial="hidden"
           whileInView="visible"
           viewport={{ once: true }}
           className="max-w-6xl mx-auto"
        >
          <div className="bg-white dark:bg-gradient-to-br dark:from-brand-mid dark:to-brand-dark p-8 sm:p-12 md:p-24 rounded-[3rem] border border-brand-stone dark:border-brand-gold/10 relative overflow-hidden flex flex-col lg:flex-row items-center gap-12 lg:gap-16 shadow-2xl">
            
            {/* Left Content */}
            <motion.div variants={fadeUp} className="flex-1 text-center lg:text-left">
               <div className="w-12 h-12 sm:w-16 sm:h-16 bg-brand-gold/10 dark:bg-brand-gold/20 rounded-2xl flex items-center justify-center text-brand-gold mb-6 sm:mb-8 mx-auto lg:mx-0">
                  <Stethoscope className="w-6 h-6 sm:w-8 sm:h-8" />
               </div>
               <h2 className="text-4xl sm:text-5xl md:text-7xl font-display font-medium text-brand-dark dark:text-brand-cream mb-6 md:mb-8 leading-tight">
                  Doctors <br className="hidden sm:block" /><span className="text-brand-gold italic"> Assist</span> Program
               </h2>
               <p className="text-lg sm:text-xl text-brand-text/70 dark:text-brand-stone/70 leading-relaxed mb-8 md:mb-12 max-w-xl mx-auto lg:mx-0">
                 For medical practitioners — integrate Wellpro's evidence-based wellness protocols into your practice. Enhance patient outcomes with botanical science.
               </p>
               
               <div className="flex flex-col sm:flex-row gap-6 items-start">
                  <button 
                    onClick={onOpenBooking}
                    className="bg-brand-gold text-brand-dark px-10 py-4 rounded-full font-bold text-lg hover:bg-brand-goldLight transition-all transform hover:scale-105 shadow-xl"
                  >
                    Join the Program
                  </button>
                  <a href="#" className="flex items-center text-brand-gold font-medium px-4 py-4 group">
                    World of Wellness (WOW) for Doctors <ArrowUpRight className="ml-2 w-5 h-5 transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </a>
               </div>
            </motion.div>

            {/* Right Visual Card */}
            <motion.div 
              variants={fadeUp}
              className="flex-1 relative w-full"
            >
               <div className="aspect-video rounded-3xl overflow-hidden shadow-2xl relative group">
                  <img 
                    src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=1200" 
                    alt="Doctor Integration" 
                    className="w-full h-full object-cover grayscale brightness-50 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-1000"
                  />
                  <div className="absolute inset-0 bg-brand-gold/10 mix-blend-overlay" />
                  <div className="absolute inset-x-8 bottom-8 p-6 bg-brand-dark/80 backdrop-blur-md rounded-2xl border border-white/10">
                     <span className="text-brand-gold text-xs uppercase tracking-widest block mb-1">Collaboration</span>
                     <p className="text-brand-cream/80 text-sm italic">"Integrating ancient wisdom with modern clinical practice."</p>
                  </div>
               </div>
               
               {/* Decorative floating lines */}
               <div className="absolute -top-6 -right-6 w-32 h-32 border-t-2 border-r-2 border-brand-gold/30 rounded-tr-3xl pointer-events-none" />
               <div className="absolute -bottom-6 -left-6 w-32 h-32 border-b-2 border-l-2 border-brand-gold/30 rounded-bl-3xl pointer-events-none" />
            </motion.div>

          </div>
        </motion.div>
      </div>

       {/* Grain */}
       <div className="absolute inset-0 pointer-events-none opacity-10 grain" />
    </section>
  );
};

export default DoctorsAssist;
