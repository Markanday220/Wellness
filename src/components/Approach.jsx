import React from 'react';
import { motion } from 'framer-motion';
import { fadeUp, staggerContainer } from './motion-variants';
import { Droplets, Leaf, Sparkles, Sun, Moon, Mountain } from 'lucide-react';

const Approach = () => {
  const cards = [
    {
      title: "Cellular Resonance",
      desc: "Harnessing the vibrational frequency of natural elements to restore bio-voltage.",
      image: "/images/approach-2.png",
      icon: <Droplets className="w-6 h-6" />,
      tag: "Fluidity"
    },
    {
      title: "Botanical Precision",
      desc: "Selecting rare forest-harvested botanicals with active molecular structures.",
      image: "/images/approach-3.png",
      icon: <Leaf className="w-6 h-6" />,
      tag: "Vitality"
    },
    {
      title: "Ancient Equilibrium",
      desc: "Balancing the internal landscape through zen-inspired grounding protocols.",
      image: "/images/approach-1.png",
      icon: <Mountain className="w-6 h-6" />,
      tag: "Grounding"
    }
  ];

  return (
    <section className="py-20 md:py-28 lg:py-36 bg-gradient-to-br from-[#0D2B1F] via-[#05140D] to-black relative overflow-hidden">
      
      {/* Ambient Lighting & Glow */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-brand-gold/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-brand-mid/10 rounded-full blur-[100px] pointer-events-none" />

      {/* Floating Botanical Background Elements */}
      <div className="absolute top-20 left-10 opacity-20 hidden lg:block animate-float">
         <Leaf size={100} className="text-brand-gold/20 rotate-45" />
      </div>

      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header content */}
        <motion.div 
           initial="hidden"
           whileInView="visible"
           viewport={{ once: true }}
           className="max-w-3xl mx-auto text-center mb-16 md:mb-24"
        >
          <motion.span variants={fadeUp} className="text-brand-gold font-bold uppercase tracking-[0.4em] text-xs sm:text-sm mb-6 block">Our High-End Philosophy</motion.span>
          <motion.h2 variants={fadeUp} className="text-4xl sm:text-5xl md:text-7xl font-display font-medium text-brand-cream mb-8 leading-tight">
            Luxurious Wellness Meets <br /><span className="italic text-brand-gold">Scientific Precision</span>
          </motion.h2>
          <motion.div variants={fadeUp} className="w-24 h-px bg-brand-gold mx-auto" />
        </motion.div>

        {/* Glassmorphism Cards Grid */}
        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12"
        >
          {cards.map((card, idx) => (
            <motion.div 
              key={idx}
              variants={fadeUp}
              whileHover={{ y: -15 }}
              className="relative rounded-[3rem] p-1 glass-panel border border-brand-gold/10 group transition-all duration-700 hover:shadow-[0_20px_50px_rgba(0,0,0,0.5)] bg-black/20"
            >
              <div className="p-8 md:p-10 flex flex-col h-full">
                 
                 {/* Card Branding */}
                 <div className="flex justify-between items-center mb-8">
                    <div className="w-12 h-12 rounded-full border border-brand-gold/20 flex items-center justify-center text-brand-gold bg-brand-dark/40 group-hover:bg-brand-gold/20 transition-colors duration-500">
                       {card.icon}
                    </div>
                    <span className="text-[10px] uppercase font-bold tracking-widest text-[#C9A84C]/60">{card.tag}</span>
                 </div>

                 {/* Typography */}
                 <h3 className="text-2xl md:text-3xl font-display font-medium text-brand-cream mb-4 group-hover:text-brand-gold transition-colors duration-500">
                   {card.title}
                 </h3>
                 <p className="text-brand-stone/60 text-sm md:text-base leading-relaxed mb-10 min-h-[60px]">
                   {card.desc}
                 </p>

                 {/* Imagery Section */}
                 <div className="relative mt-auto overflow-hidden rounded-[2rem] aspect-[4/3] group-hover:shadow-[0_0_30px_rgba(201,168,76,0.1)] transition-all duration-700">
                    <img 
                      src={card.image}
                      alt={card.title}
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                    <div className="absolute bottom-4 right-4 animate-pulse">
                       <Sparkles size={16} className="text-brand-gold/40" />
                    </div>
                 </div>
              </div>

              {/* Card Glow Effect */}
              <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-brand-gold/5 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Background Texture Overlay */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.05] grain" />
    </section>
  );
};

export default Approach;
