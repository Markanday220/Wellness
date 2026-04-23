import React from 'react';
import { motion } from 'framer-motion';
import { fadeUp, staggerContainer } from './motion-variants';

const quotes = [
  {
    text: "Presence of Life Force is Life. Absence of Life Force is Death. Blockages in Life Force Cause Disease.",
    author: "Dr. Ashutosh Rastogi",
    role: "Mentor, Wellpro Wellness",
    image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=300",
  },
  {
    text: "Take care of your body, mind and spirit and you will find joy in everything you do.",
    author: "Nikhil Sharma",
    role: "Founder & CEO, Wellpro Wellness",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=300",
  }
];

const Quotes = () => {
  return (
    <section className="py-24 md:py-32 bg-[#0D2B1F] relative overflow-hidden">

      {/* Ambient glow */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-brand-gold/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-[#2D6E50]/10 rounded-full blur-[80px] pointer-events-none" />

      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Label */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="text-center mb-20"
        >
          <motion.span variants={fadeUp} className="text-brand-gold font-bold uppercase tracking-[0.4em] text-xs sm:text-sm mb-6 block">
            Words That Guide Us
          </motion.span>
          <motion.div variants={fadeUp} className="w-24 h-px bg-brand-gold/30 mx-auto" />
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid lg:grid-cols-2 gap-12 lg:gap-16"
        >
          {quotes.map((q, idx) => (
            <motion.div
              key={idx}
              variants={fadeUp}
              className={`relative group ${idx === 1 ? 'lg:mt-16' : ''}`}
            >
              <div className="p-10 md:p-16 border border-brand-gold/10 rounded-[3rem] bg-white/5 backdrop-blur-sm hover:border-brand-gold/30 hover:bg-white/10 transition-all duration-700 flex flex-col h-full">
                
                {/* Quote mark */}
                <span className="text-brand-gold/20 font-display text-[8rem] leading-none -mt-8 mb-4 block select-none">"</span>

                <blockquote className="text-2xl sm:text-3xl md:text-4xl font-display italic text-white leading-tight mb-12 flex-grow -mt-8">
                  <span className="text-brand-gold">
                    {/* Highlight first part */}
                    {q.text.split(' ').slice(0, 4).join(' ')}
                  </span>{' '}
                  {q.text.split(' ').slice(4).join(' ')}
                </blockquote>

                <div className="flex items-center gap-6 pt-8 border-t border-white/10">
                  <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-brand-gold/30 flex-shrink-0 group-hover:scale-110 transition-transform duration-500 shadow-xl">
                    <img src={q.image} alt={q.author} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-white mb-1">{q.author}</h4>
                    <p className="text-brand-gold/60 text-xs uppercase tracking-[0.2em] font-medium">{q.role}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Grain */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.04] grain" />
    </section>
  );
};

export default Quotes;
