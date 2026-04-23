import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote, ShieldCheck } from 'lucide-react';
import { fadeUp, staggerContainer } from './motion-variants';

const testimonials = [
  {
    name: "Rajesh Kumar",
    condition: "Diabetes Reversal",
    text: "My HbA1c dropped from 8.5 to 5.8 in just 4 months. The protocol is structured and evidence-based. It's not just a diet; it's a new way of living.",
    rating: 5,
    avatar: "https://i.pravatar.cc/150?u=rajesh",
    verified: true
  },
  {
    name: "Anita Sharma",
    condition: "PCOD & Weight Loss",
    text: "I had struggled with hormonal issues for years. The personalized nutrition and deep detox helped me lose 12kg and finally normalize my cycles.",
    rating: 5,
    avatar: "https://i.pravatar.cc/150?u=anita",
    verified: true
  },
  {
    name: "Dr. Sameer Gupta",
    condition: "Joint Pain Reversal",
    text: "As a medical professional, I was skeptical. But the science behind cellular charge and alkalinity is solid. My chronic knee pain is now a thing of the past.",
    rating: 5,
    avatar: "https://i.pravatar.cc/150?u=sameer",
    verified: true
  }
];

const Testimonials = () => {
  return (
    <section className="py-24 md:py-32 lg:py-40 bg-brand-cream dark:bg-brand-dark relative overflow-hidden">
      
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-brand-gold/5 rounded-full blur-[120px] pointer-events-none" />
      
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        
        <motion.div 
           variants={staggerContainer}
           initial="hidden"
           whileInView="visible"
           viewport={{ once: true }}
           className="text-center mb-20 md:mb-28"
        >
          <motion.span variants={fadeUp} className="text-brand-gold font-bold uppercase tracking-[0.4em] text-xs sm:text-sm mb-6 block">Social Proof</motion.span>
          <motion.h2 variants={fadeUp} className="text-4xl sm:text-5xl md:text-7xl font-display font-medium text-brand-dark dark:text-brand-cream mb-8 leading-tight">
             Voices of <span className="italic text-brand-gold">Transformation</span>
          </motion.h2>
          <motion.div variants={fadeUp} className="w-24 h-px bg-brand-gold mx-auto" />
        </motion.div>

        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12"
        >
          {testimonials.map((item, index) => (
            <motion.div
              key={index}
              variants={fadeUp}
              whileHover={{ y: -10 }}
              className="bg-white/40 dark:bg-white/5 backdrop-blur-xl p-8 md:p-12 rounded-[3.5rem] border border-brand-stone dark:border-white/10 flex flex-col h-full relative group transition-all duration-700 hover:shadow-[0_20px_50px_rgba(0,0,0,0.1)] dark:hover:shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
            >
              <Quote className="absolute top-10 right-10 w-12 h-12 text-brand-gold/10 group-hover:text-brand-gold/20 transition-colors duration-500" />
              
              <div className="flex items-center gap-1.5 mb-8">
                {[...Array(item.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-brand-gold text-brand-gold" />
                ))}
              </div>

              <blockquote className="text-xl md:text-2xl font-display italic text-brand-dark dark:text-brand-cream leading-relaxed mb-12 flex-grow">
                "{item.text}"
              </blockquote>

              <div className="flex items-center gap-6 mt-auto pt-10 border-t border-brand-dark/5 dark:border-white/5">
                 <div className="relative">
                    <div className="w-16 h-16 rounded-2xl overflow-hidden border-2 border-brand-gold/20 shadow-xl flex-shrink-0 group-hover:scale-110 transition-transform duration-500">
                      <img src={item.avatar} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    {item.verified && (
                      <div className="absolute -bottom-2 -right-2 bg-brand-gold text-brand-dark p-1 rounded-lg border-2 border-white dark:border-brand-dark shadow-lg">
                        <ShieldCheck size={14} />
                      </div>
                    )}
                 </div>
                 <div className="overflow-hidden">
                    <h4 className="text-xl font-bold text-brand-dark dark:text-brand-cream truncate mb-1">{item.name}</h4>
                    <span className="text-[10px] font-bold text-brand-gold uppercase tracking-[0.2em]">{item.condition}</span>
                 </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

       {/* Grain */}
       <div className="absolute inset-0 pointer-events-none opacity-[0.03] grain" />
    </section>
  );
};

export default Testimonials;
