import React from 'react';
import { motion } from 'framer-motion';
import { fadeUp, staggerContainer } from './motion-variants';

const programs = [
  {
    title: "Diabetes Reversal Program",
    desc: "A specialized 12-week protocol focusing on insulin sensitivity and glucose equilibrium.",
    image: "https://images.unsplash.com/photo-1505576399279-565b52d4ac71?auto=format&fit=crop&q=80&w=800",
    size: "large"
  },
  {
    title: "Weight Loss Program",
    desc: "Sustainable fat loss through metabolic rejuvenation, not deprivation.",
    image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&q=80&w=800",
    size: "small"
  },
  {
    title: "Cholesterol Reversal",
    desc: "Optimize lipid profiles through nutrient-dense protocols and lifestyle realignment.",
    image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=800",
    size: "small"
  },
  {
    title: "PCOD Program",
    desc: "Balancing endocrine functions through holistic botanical interventions and diet.",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=800",
    size: "small"
  },
  {
    title: "The Happy Life",
    desc: "Scaling joy through mental resilience and cellular relaxation at anandbodh.com.",
    image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=1200",
    size: "wide"
  }
];

const Programs = () => {
  return (
    <section id="programs" className="py-16 md:py-20 lg:py-28 bg-brand-cream dark:bg-brand-dark relative overflow-hidden">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div 
           initial={{ opacity: 0, x: -20 }}
           whileInView={{ opacity: 1, x: 0 }}
           viewport={{ once: true }}
           className="mb-12 md:mb-20"
        >
          <h2 className="text-4xl sm:text-5xl md:text-7xl font-display font-medium text-brand-dark dark:text-brand-cream mb-6 leading-tight tracking-tight">
            Structured Wellness Programs
          </h2>
          <div className="w-24 h-1 bg-brand-gold" />
        </motion.div>

        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 lg:gap-10"
        >
          {programs.map((program, idx) => (
            <motion.div 
              key={idx}
              variants={fadeUp}
              className={`group bg-white dark:bg-brand-mid/20 rounded-[2rem] overflow-hidden shadow-2xl transition-all duration-300 hover:shadow-brand-gold/10 ${
                program.size === 'large' ? 'lg:col-span-2' : 
                program.size === 'wide' ? 'md:col-span-2 lg:col-span-3' : 
                'md:col-span-1'
              }`}
            >
              {/* Image Section */}
              <div 
                className={`relative overflow-hidden ${
                  program.size === 'large' ? 'h-[260px] md:h-[300px]' : 
                  program.size === 'wide' ? 'h-[300px] md:h-[340px]' : 
                  'h-[180px] md:h-[220px]'
                }`}
              >
                <img 
                  src={program.image} 
                  alt={program.title} 
                  className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 ${
                    program.title === 'The Happy Life' ? 'object-[center_30%]' : 'object-center'
                  }`}
                />
                
                {/* Specific Overlay for 'The Happy Life' vs Others */}
                <div className={`absolute inset-0 bg-gradient-to-t transition-opacity duration-500 ${
                  program.title === 'The Happy Life' 
                    ? 'from-brand-dark/95 via-brand-dark/40 to-transparent' 
                    : 'from-brand-dark/80 via-brand-dark/20 to-transparent opacity-80 group-hover:opacity-90'
                }`} />

                {/* 'The Happy Life' Text Inside Image */}
                {program.title === 'The Happy Life' && (
                  <div className="absolute bottom-0 left-0 p-8 md:p-10 w-full">
                    <h3 className="text-3xl md:text-5xl font-display font-medium text-brand-cream mb-2">
                      {program.title}
                    </h3>
                    <p className="text-brand-stone/70 text-lg max-w-xl">
                      {program.desc}
                    </p>
                  </div>
                )}
              </div>

              {/* Standard Content Below Image (for non-wide cards) */}
              {program.title !== 'The Happy Life' && (
                <div className="p-8 md:p-10">
                  <h3 className="text-2xl md:text-3xl font-display font-medium text-brand-dark dark:text-brand-cream mb-4">
                    {program.title}
                  </h3>
                  <p className="text-brand-text/70 dark:text-brand-stone/70 mb-8 min-h-[60px] line-clamp-3">
                    {program.desc}
                  </p>
                  <button className="flex items-center gap-2 text-brand-gold font-bold uppercase tracking-widest text-xs group-hover:gap-4 transition-all">
                    Explore Program <div className="h-px w-8 bg-brand-gold" />
                  </button>
                </div>
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>

       {/* Grain Texture */}
       <div className="absolute inset-0 pointer-events-none opacity-10 grain" />
    </section>
  );
};

export default Programs;
