import React from 'react';
import { motion } from 'framer-motion';
import { 
  Zap, Droplets, Utensils, Activity, Wind, 
  Sparkles, Leaf, Moon, CloudSun 
} from 'lucide-react';
import { fadeUp, staggerContainer } from './motion-variants';

const pillars = [
  { 
    title: "Deep Detox", 
    icon: <Droplets className="w-8 h-8" />, 
    desc: "Comprehensive metabolic cleansing protocols." 
  },
  { 
    title: "Restore Alkalinity", 
    icon: <Sparkles className="w-8 h-8" />, 
    desc: "Optimizing blood pH for cellular health." 
  },
  { 
    title: "Personalized Intermittent Fasting (PIFD)", 
    icon: <Utensils className="w-8 h-8" />, 
    desc: "Science-backed nutrition timing for metabolic flexibility." 
  },
  { 
    title: "Soleus Activation Series", 
    icon: <Activity className="w-8 h-8" />, 
    desc: "Enhancing cellular respiration through physical activation." 
  },
  { 
    title: "Divyanubhuti Dhyan", 
    icon: <Wind className="w-8 h-8" />, 
    desc: "Cellular relaxation techniques to mitigate chronic stress." 
  },
  { 
    title: "Super Antioxidants", 
    icon: <Zap className="w-8 h-8" />, 
    desc: "Counteracting free radicals at the mitochondrial level." 
  },
  { 
    title: "Herbal Nutraceuticals", 
    icon: <Leaf className="w-8 h-8" />, 
    desc: "Restarting blocked biochemical reactions naturally." 
  },
  { 
    title: "Adequate Sleep", 
    icon: <Moon className="w-8 h-8" />, 
    desc: "Prioritizing recovery and cellular regeneration cycles." 
  },
  { 
    title: "Nature Connect", 
    icon: <CloudSun className="w-8 h-8" />, 
    desc: "Realigning with circadian rhythms and grounding." 
  }
];

const Protocol = () => {
  return (
    <section id="protocol" className="py-16 md:py-20 lg:py-28 bg-brand-cream dark:bg-brand-dark relative overflow-hidden">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mb-12 md:mb-20">
          <motion.h2 
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-4xl sm:text-5xl md:text-7xl font-display font-medium text-brand-dark dark:text-brand-cream mb-6 leading-tight tracking-tight"
          >
            Lifestyle Disorders We Address
          </motion.h2>
          <motion.p 
             variants={fadeUp}
             initial="hidden"
             whileInView="visible"
             viewport={{ once: true }}
             className="text-brand-gold text-lg sm:text-xl md:text-2xl font-light tracking-[0.2em] flex flex-wrap gap-x-4 gap-y-2"
          >
            <span>Vitality</span> | <span>Reverse Lifestyle Disorders</span> | <span>Rejuvenation</span> | <span>Longevity</span>
          </motion.p>
        </div>

        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 lg:gap-10"
        >
          {pillars.map((pillar, idx) => (
            <motion.div 
              key={idx}
              variants={fadeUp}
              whileHover={{ y: -10 }}
              className={`group p-10 bg-white dark:bg-brand-mid/40 backdrop-blur-xl border border-brand-stone dark:border-brand-gold/10 rounded-3xl transition-all duration-500 hover:bg-brand-gold/5 dark:hover:bg-brand-mid/60 hover:border-brand-gold/40 shadow-xl dark:shadow-2xl relative overflow-hidden ${
                idx % 2 !== 0 ? 'md:translate-y-12' : ''
              }`}
            >
              <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                {React.cloneElement(pillar.icon, { className: 'w-24 h-24' })}
              </div>
              
              <div className="text-brand-gold mb-8 transform transition-transform group-hover:scale-110 origin-left duration-500">
                {pillar.icon}
              </div>
              
              <h3 className="text-2xl font-display text-brand-dark dark:text-brand-cream mb-4 group-hover:text-brand-gold transition-colors">
                {pillar.title}
              </h3>
              
              <p className="text-brand-muted dark:text-brand-stone/60 leading-relaxed group-hover:text-brand-text dark:group-hover:text-brand-stone/90 transition-colors">
                {pillar.desc}
              </p>

              <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-brand-gold group-hover:w-full transition-all duration-700" />
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Botanical Background Pattern */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] opacity-5 pointer-events-none grayscale invert">
         <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          <path fill="#C9A84C" d="M37.8,-62.4C48.6,-56.3,56.7,-45.5,62.8,-33.7C68.9,-21.9,73,-9.1,72.4,3.7C71.8,16.5,66.6,29.3,58.3,39.9C50,50.5,38.6,58.9,26,64.2C13.4,69.5,-0.4,71.7,-14,69.8C-27.6,67.9,-41,61.9,-51.8,52.4C-62.6,42.9,-70.7,30,-73.9,15.7C-77.2,1.4,-75.6,-14.3,-69.1,-27.7C-62.6,-41.1,-51.2,-52.2,-38.3,-57.8C-25.4,-63.3,-11,-63.3,1.6,-66C14.2,-68.8,27,-74.3,37.8,-62.4Z" transform="translate(100 100)" />
        </svg>
      </div>
    </section>
  );
};

export default Protocol;
