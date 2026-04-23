import React from 'react';
import { motion } from 'framer-motion';
import { fadeUp, staggerContainer } from './motion-variants';
import { ArrowRight } from 'lucide-react';

const verticals = [
  { num: "01", name: "Cellular Nutrition" },
  { num: "02", name: "Alkaline Hydration" },
  { num: "03", name: "Deep Detox" },
  { num: "04", name: "Botanical Science" },
  { num: "05", name: "Pranayama & Yoga" },
  { num: "06", name: "Nitric Oxide Therapy" },
  { num: "07", name: "Hormonal Balance" },
  { num: "08", name: "Mental Wellness" },
  { num: "09", name: "Sleep Optimization" },
  { num: "10", name: "Gut Microbiome" },
  { num: "11", name: "Metabolic Reset" },
  { num: "12", name: "Longevity Protocol" },
];

const stats = [
  { value: "12", label: "Integrated Verticals" },
  { value: "5K+", label: "Years of Ayurvedic Wisdom" },
  { value: "100+", label: "Evidence-Based Protocols" },
];

const WOW = () => {
  return (
    <section className="py-24 md:py-32 lg:py-40 bg-brand-cream dark:bg-brand-dark relative overflow-hidden">

      {/* Background watermark */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
        <span className="text-[25vw] font-display font-bold text-brand-stone/[0.04] dark:text-white/[0.02] leading-none">WOW</span>
      </div>

      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Header */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center mb-20 md:mb-28"
        >
          <motion.span variants={fadeUp} className="text-brand-gold font-bold uppercase tracking-[0.4em] text-xs sm:text-sm mb-6 block">
            Our Ecosystem
          </motion.span>
          <motion.h2 variants={fadeUp} className="text-4xl sm:text-5xl md:text-7xl font-display font-medium text-brand-dark dark:text-brand-cream mb-8 leading-tight">
            World Of <span className="italic text-brand-gold">Wellness</span>
          </motion.h2>
          <motion.p variants={fadeUp} className="text-xl text-brand-text/60 dark:text-brand-stone/60 max-w-2xl mx-auto leading-relaxed mb-10">
            For the first time, know where you stand — quantified as your <span className="text-brand-gold font-semibold">Wellpro Score</span>.
          </motion.p>
          <motion.div variants={fadeUp} className="w-24 h-px bg-brand-gold mx-auto" />
        </motion.div>

        {/* Stats Row */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-3 gap-4 mb-20 md:mb-28 max-w-3xl mx-auto"
        >
          {stats.map((s, i) => (
            <motion.div key={i} variants={fadeUp} className="text-center p-6 md:p-8 border border-brand-gold/10 rounded-3xl bg-white/40 dark:bg-white/5 backdrop-blur-md">
              <div className="text-3xl md:text-5xl font-display font-bold text-brand-gold mb-2">{s.value}</div>
              <div className="text-[10px] md:text-xs uppercase tracking-widest text-brand-text/50 dark:text-brand-stone/50 font-bold">{s.label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* 12 Verticals Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 md:gap-6 mb-20"
        >
          {verticals.map((v, idx) => (
            <motion.div
              key={idx}
              variants={fadeUp}
              whileHover={{ y: -6, scale: 1.02 }}
              className="group p-5 md:p-6 border border-brand-stone/30 dark:border-white/5 rounded-3xl bg-white/60 dark:bg-white/5 backdrop-blur-sm hover:border-brand-gold/30 hover:bg-brand-gold/5 transition-all duration-500 cursor-default text-center"
            >
              <span className="text-[10px] font-bold text-brand-gold/40 tracking-widest block mb-3">{v.num}</span>
              <span className="text-xs md:text-sm font-medium text-brand-dark/70 dark:text-brand-cream/70 group-hover:text-brand-dark dark:group-hover:text-brand-cream transition-colors leading-tight block">{v.name}</span>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <button className="inline-flex items-center gap-4 bg-brand-dark dark:bg-brand-gold text-brand-cream dark:text-brand-dark hover:bg-brand-gold hover:text-brand-dark dark:hover:bg-brand-goldLight px-10 py-5 rounded-full font-bold text-lg transition-all duration-300 transform hover:scale-105 shadow-2xl group">
            Get Your Wellpro Score
            <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
          </button>
          <p className="text-brand-text/40 dark:text-brand-stone/40 text-xs uppercase tracking-widest mt-6 font-medium">Free Assessment · No Card Required</p>
        </motion.div>

      </div>

      {/* Grain */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03] grain" />
    </section>
  );
};

export default WOW;
