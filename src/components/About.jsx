import React from 'react';
import { motion } from 'framer-motion';
import { fadeUp, staggerContainer } from './motion-variants';

const StatCounter = ({ value, label }) => (
  <div className="flex flex-col items-center md:items-start">
    <span className="text-4xl md:text-5xl font-display font-bold text-brand-dark dark:text-brand-cream mb-2">{value}</span>
    <span className="text-sm uppercase tracking-widest text-brand-muted dark:text-brand-stone/60 font-medium">{label}</span>
  </div>
);

const About = () => {
  return (
    <section className="py-16 md:py-20 lg:py-28 bg-brand-cream dark:bg-brand-dark relative overflow-hidden">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center"
        >
          {/* Image Side */}
          <motion.div variants={fadeUp} className="relative group">
            <div className="absolute -inset-4 border border-brand-gold/20 rounded-[2rem] transform rotate-3 group-hover:rotate-0 transition-transform duration-700" />
            <div className="relative overflow-hidden rounded-[2rem] aspect-[4/5] shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=1200" 
                alt="Wellpro Wellness Ecosystem" 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/40 to-transparent dark:from-brand-dark/80" />
            </div>
          </motion.div>

          {/* Text Side */}
          <motion.div variants={fadeUp} className="flex flex-col">
            <h2 className="text-5xl md:text-7xl font-display font-medium text-brand-dark dark:text-brand-cream mb-8 leading-tight">
              India's First <span className="italic">Integrated</span> Wellness Ecosystem
            </h2>
            <p className="text-xl text-brand-text/70 dark:text-brand-stone/70 leading-relaxed mb-12 font-light">
              Wellpro Wellness provides evidence-based tools to reverse lifestyle disorders ensuring 
              <span className="text-brand-dark dark:text-brand-cream font-medium"> Rejuvenation, Vitality, and Longevity</span> — 
              combining 5000 years of Ayurveda with modern medical science.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 pt-12 border-t border-brand-stone dark:border-white/10">
              <StatCounter value="100,000+" label="Cases Treated" />
              <StatCounter value="50+" label="Herbal Nutraceuticals" />
              <StatCounter value="12" label="Wellness Verticals" />
            </div>
          </motion.div>
        </motion.div>
      </div>
      
      {/* Background Accent */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] opacity-5 pointer-events-none -translate-y-1/2 translate-x-1/2">
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          <path fill="#0D2B1F" d="M39.9,-65.7C50.9,-59.4,58.4,-46.9,64.4,-34.1C70.4,-21.3,74.9,-8.2,74.1,4.7C73.3,17.6,67.3,30.3,58.6,40.8C50,51.3,38.7,59.6,26.1,64.9C13.5,70.2,-0.5,72.4,-14.8,70.2C-29,68.1,-43.5,61.6,-54.6,51.4C-65.7,41.2,-73.4,27.3,-76.3,12.5C-79.3,-2.3,-77.4,-18.1,-71.4,-31.8C-65.4,-45.5,-55.4,-57.1,-43.1,-62.8C-30.8,-68.5,-15.4,-68.3,-0.1,-68.2C15.2,-68.1,30.4,-68.1,39.9,-65.7Z" transform="translate(100 100)" />
        </svg>
      </div>
    </section>
  );
};

export default About;
