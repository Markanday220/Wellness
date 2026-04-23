import React from 'react';
import { motion } from 'framer-motion';
import { fadeUp } from './motion-variants';

const AlkalineWater = () => {
  const ingredients = [
    { name: "1 jug of water", detail: "Fresh source" },
    { name: "4 slices cucumber", detail: "With peel" },
    { name: "2–3 slices lemon", detail: "With peel" },
    { name: "1 small crushed ginger", detail: "Active enzymes" },
    { name: "Few leaves of pudina/tulsi", detail: "Antioxidants" },
  ];

  return (
    <section className="py-16 md:py-20 lg:py-28 bg-brand-cream dark:bg-brand-dark relative">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16"
          >
            {/* Title Side */}
            <motion.div variants={fadeUp} className="flex-1 text-center lg:text-left">
              <span className="text-brand-gold font-bold uppercase tracking-[0.3em] text-xs sm:text-sm mb-4 sm:mb-6 block">The pH Protocol</span>
              <h2 className="text-4xl sm:text-5xl md:text-7xl font-display font-medium text-brand-dark dark:text-brand-cream mb-6 md:mb-8 leading-tight">
                Restore <br /><span className="italic">Alkalinity</span>
              </h2>
              <p className="text-lg sm:text-xl text-brand-text/70 dark:text-brand-stone/70 leading-relaxed mb-10 md:mb-12 max-w-2xl mx-auto lg:mx-0">
                Restoring alkalinity helps reverse diabetes and metabolic dysfunction by creating the optimal environment for cellular charge transport.
              </p>
              
              <div className="p-8 bg-brand-dark dark:bg-brand-mid rounded-3xl text-brand-cream flex items-center justify-between border border-brand-gold/20 shadow-xl">
                 <div>
                    <h4 className="font-display text-2xl text-brand-gold mb-1">Nutrilizer Mag</h4>
                    <p className="text-sm opacity-60">Enhanced results protocol</p>
                 </div>
                 <button className="bg-brand-gold text-brand-dark px-6 py-2 rounded-full font-bold text-sm">Learn More</button>
              </div>
            </motion.div>

            {/* Content Card Side */}
            <motion.div variants={fadeUp} className="flex-1 w-full lg:w-auto">
               <div className="bg-white dark:bg-brand-mid/40 p-8 sm:p-12 rounded-[3rem] shadow-2xl relative overflow-hidden group border border-brand-stone dark:border-white/10">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-brand-gold/5 rounded-bl-[100%] transition-all duration-700 group-hover:w-40 group-hover:h-40" />
                  
                  <h3 className="text-2xl sm:text-3xl font-display font-medium text-brand-dark dark:text-brand-cream mb-8 md:mb-10 pb-6 border-b border-brand-stone dark:border-white/10">
                    Alkaline Infusion Recipe
                  </h3>

                  <div className="space-y-8">
                    {ingredients.map((item, idx) => (
                      <div key={idx} className="flex items-center justify-between group/item">
                         <div className="flex items-center space-x-4">
                            <div className="w-10 h-10 rounded-full bg-brand-cream dark:bg-brand-dark flex items-center justify-center text-brand-gold font-bold text-sm border border-brand-stone dark:border-brand-gold/20">
                               0{idx + 1}
                            </div>
                            <span className="text-lg font-medium text-brand-dark dark:text-brand-cream group-hover/item:text-brand-gold transition-colors">{item.name}</span>
                         </div>
                         <span className="text-xs uppercase tracking-widest text-brand-muted dark:text-brand-stone/60 italic">{item.detail}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-12 pt-8 border-t border-brand-stone dark:border-white/10 flex items-start space-x-4">
                     <div className="w-6 h-6 rounded-full bg-brand-gold/20 flex-shrink-0 flex items-center justify-center mt-1">
                        <div className="w-2 h-2 bg-brand-gold rounded-full" />
                     </div>
                     <p className="text-sm text-brand-text/60 dark:text-brand-stone/60 leading-relaxed italic">
                        <span className="font-bold text-brand-dark dark:text-brand-cream not-italic">Note:</span> Take with Nutrilizer Mag for enhanced results. Drink entire jug every morning.
                     </p>
                  </div>
               </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AlkalineWater;
