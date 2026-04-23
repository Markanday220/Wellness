import React from 'react';
import { motion } from 'framer-motion';
import { fadeUp, staggerContainer } from './motion-variants';

const HealthBar = ({ label, percentage, isDark }) => (
  <div className="mb-8">
    <div className="flex justify-between items-baseline mb-2">
      <span className={`text-lg font-medium tracking-wide ${isDark ? 'text-brand-cream' : 'text-brand-dark'}`}>
        {label}
      </span>
      <span className={`text-xs uppercase tracking-widest ${isDark ? 'text-brand-gold' : 'text-brand-gold'}`}>
        Active Factor
      </span>
    </div>
    <div className={`h-1.5 w-full rounded-full overflow-hidden ${isDark ? 'bg-white/10' : 'bg-brand-dark/10'}`}>
      <motion.div 
        initial={{ width: 0 }}
        whileInView={{ width: `${percentage}%` }}
        viewport={{ once: true }}
        transition={{ duration: 1.5, ease: "easeOut", delay: 0.2 }}
        className="h-full bg-brand-gold"
      />
    </div>
  </div>
);

const CellularHealth = () => {
  const imbalances = [
    { label: "Glucose Imbalance", percentage: 85 },
    { label: "Hormonal Imbalance", percentage: 70 },
    { label: "Microbial Imbalance", percentage: 65 },
    { label: "pH Imbalance", percentage: 90 },
    { label: "Nutritional Imbalance", percentage: 75 },
  ];

  const inhibitors = [
    { label: "Toxins", percentage: 80 },
    { label: "Lack of Digestion", percentage: 75 },
    { label: "Stress", percentage: 95 },
    { label: "Lack of Sleep", percentage: 85 },
    { label: "Free Radical Attack", percentage: 90 },
  ];

  return (
    <section className="bg-brand-cream dark:bg-brand-dark overflow-hidden">
      <div className="flex flex-col lg:grid lg:grid-cols-2">
        {/* Left Column: Dark */}
        <div className="bg-brand-dark py-16 md:py-20 lg:py-28 px-6 sm:px-10 lg:px-16 relative">
          <div className="max-w-xl lg:ml-auto">
            <motion.div 
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <motion.h2 variants={fadeUp} className="text-3xl sm:text-4xl md:text-6xl font-display text-brand-cream mb-6 leading-tight">
                Factors Affecting <br /><span className="text-brand-gold italic">Cellular Charge</span>
              </motion.h2>
              <motion.p variants={fadeUp} className="text-brand-stone/50 mb-10 md:mb-16 max-w-md text-base sm:text-lg">
                Disruption in cellular equilibrium leads to systemic dysfunction.
              </motion.p>
              
              <div className="space-y-6 md:space-y-8">
                <h3 className="text-brand-gold uppercase tracking-[0.3em] font-bold text-xs sm:text-sm mb-4 md:mb-8">Cellular Imbalance</h3>
                {imbalances.map((item, idx) => (
                  <HealthBar key={idx} {...item} isDark={true} />
                ))}
              </div>
            </motion.div>
          </div>
          
          {/* Subtle noise/texture */}
          <div className="absolute inset-0 pointer-events-none opacity-10 grain" />
        </div>

        {/* Right Column: Light/Mid */}
        <div className="bg-brand-cream dark:bg-brand-mid py-16 md:py-20 lg:py-28 px-6 sm:px-10 lg:px-16 border-y lg:border-y-0 lg:border-x border-brand-stone dark:border-white/10">
          <div className="max-w-xl lg:mr-auto">
            <motion.div 
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <div className="mb-0 lg:mb-16 hidden lg:block lg:h-20" /> {/* Spacer */}
              
              <div className="space-y-6 md:space-y-8">
                <h3 className="text-brand-dark dark:text-brand-cream uppercase tracking-[0.3em] font-bold text-xs sm:text-sm mb-4 md:mb-8">Cellular Inhibitors</h3>
                {inhibitors.map((item, idx) => (
                  <HealthBar key={idx} {...item} isDark={false} />
                ))}
              </div>

              <motion.div variants={fadeUp} className="mt-12 md:mt-20 p-6 sm:p-8 border border-brand-gold/20 rounded-2xl bg-white/50 dark:bg-white/5 shadow-xl">
                 <p className="text-brand-text dark:text-brand-cream font-display text-lg sm:text-xl lg:text-2xl italic leading-relaxed">
                   "Modern environment and lifestyle act as silent inhibitors, reducing the natural bio-voltage of our cells."
                 </p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CellularHealth;
