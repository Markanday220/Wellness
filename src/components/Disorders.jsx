import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Activity, Thermometer, Droplets, Zap, ShieldAlert, Heart, Wind, Waves, FlaskConical, Brain, Search } from 'lucide-react';
import { fadeUp, staggerContainer } from './motion-variants';

const disorders = [
  { name: "Joint Pain", icon: <Waves className="w-6 h-6" /> },
  { name: "Thyroid", icon: <Thermometer className="w-6 h-6" /> },
  { name: "Diabetes", icon: <Activity className="w-6 h-6" /> },
  { name: "Cholesterol", icon: <Heart className="w-6 h-6" /> },
  { name: "Depression", icon: <Brain className="w-6 h-6" /> },
  { name: "Erectile Dysfunction", icon: <Zap className="w-6 h-6" /> },
  { name: "Immune System", icon: <ShieldAlert className="w-6 h-6" /> },
  { name: "PCOD", icon: <Droplets className="w-6 h-6" /> },
  { name: "Fatty Liver", icon: <FlaskConical className="w-6 h-6" /> },
  { name: "IBS & Bloating", icon: <Wind className="w-6 h-6" /> },
  { name: "Constipation", icon: <Search className="w-6 h-6" /> },
  { name: "Osteoporosis", icon: <ShieldAlert className="w-6 h-6" /> },
];

const Disorders = () => {
  return (
    <section id="disorders" className="py-16 md:py-20 lg:py-28 bg-brand-cream dark:bg-brand-dark relative overflow-hidden">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-20"
        >
          <h2 className="text-4xl sm:text-5xl md:text-7xl font-display font-medium text-brand-dark dark:text-brand-cream mb-6 leading-tight tracking-tight">
            Lifestyle Disorders We Address
          </h2>
          <div className="w-24 h-1 bg-brand-gold mx-auto" />
        </motion.div>

        {/* Mobile: Horizontal Scroll | Desktop: Grid */}
        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex overflow-x-auto lg:grid lg:grid-cols-4 gap-4 md:gap-6 pb-8 lg:pb-0 snap-x snap-mandatory hide-scrollbar"
        >
          {disorders.map((disorder, idx) => (
            <motion.div 
              key={idx}
              variants={fadeUp}
              whileHover={{ y: -8, scale: 1.02 }}
              className="flex-shrink-0 w-[280px] sm:w-auto p-8 bg-white dark:bg-brand-mid/40 border border-brand-stone dark:border-white/10 hover:border-brand-gold rounded-2xl transition-all duration-300 shadow-sm hover:shadow-xl snap-center"
            >
              <div className="text-brand-gold/60 group-hover:text-brand-gold transition-colors mb-6 transform group-hover:scale-110 duration-300 origin-left">
                {disorder.icon}
              </div>
              <h3 className="text-2xl font-display font-medium text-brand-dark dark:text-brand-cream mb-4">
                {disorder.name}
              </h3>
              <a href="#" className="flex items-center text-sm font-bold text-brand-muted dark:text-brand-stone/60 hover:text-brand-gold transition-colors">
                Learn More <ArrowRight className="ml-2 w-4 h-4 transform group-hover:translate-x-2 transition-transform" />
              </a>
            </motion.div>
          ))}
        </motion.div>
      </div>

       {/* Top Border Accent */}
       <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-brand-gold/30 to-transparent" />
    </section>
  );
};

export default Disorders;
