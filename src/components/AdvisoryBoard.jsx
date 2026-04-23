import React from 'react';
import { motion } from 'framer-motion';
import { fadeUp, staggerContainer } from './motion-variants';
import { Linkedin, Mail, ExternalLink } from 'lucide-react';

const members = [
  {
    name: "Dr. Elena Vance",
    role: "Chief Scientific Advisor",
    specialty: "Cellular Biology & Longevity",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400",
    bio: "Pioneer in nitric oxide research and its impact on vascular rejuvenation."
  },
  {
    name: "Prof. Marcus Thorne",
    role: "Clinical Director",
    specialty: "Integrated Regenerative Medicine",
    image: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=400",
    bio: "Lead researcher in alkaline-based protocol efficacy for lifestyle reversal."
  },
  {
    name: "Dr. Sarah Chen",
    role: "Botanical Lead",
    specialty: "Phytotherapy & Extraction",
    image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=400",
    bio: "Global expert in isolating active phyto-molecules for metabolic health."
  }
];

const AdvisoryBoard = () => {
  return (
    <section id="advisory" className="py-24 md:py-32 lg:py-40 bg-brand-cream dark:bg-brand-dark relative overflow-hidden">
      
      {/* Subtle Background Markings */}
      <div className="absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-brand-gold/20 to-transparent pointer-events-none" />

      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        
        <motion.div 
           variants={staggerContainer}
           initial="hidden"
           whileInView="visible"
           viewport={{ once: true }}
           className="flex flex-col lg:flex-row justify-between items-end gap-12 mb-20 md:mb-28"
        >
          <div className="text-center lg:text-left max-w-2xl">
            <motion.span variants={fadeUp} className="text-brand-gold font-bold uppercase tracking-[0.4em] text-xs sm:text-sm mb-6 block">Expert Infrastructure</motion.span>
            <motion.h2 variants={fadeUp} className="text-4xl sm:text-5xl md:text-7xl font-display font-medium text-brand-dark dark:text-brand-cream leading-tight">
               Scientific <br /><span className="italic text-brand-gold">Advisory Board</span>
            </motion.h2>
          </div>
          
          <motion.p variants={fadeUp} className="text-brand-text/60 dark:text-brand-stone/60 text-lg max-w-xs text-center lg:text-right">
             Guided by world-class leaders in longevity science and regenerative health.
          </motion.p>
        </motion.div>

        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12"
        >
          {members.map((member, idx) => (
            <motion.div 
              key={idx}
              variants={fadeUp}
              className="group relative"
            >
              {/* Member Card */}
              <div className="relative aspect-[3/4] rounded-[2.5rem] overflow-hidden grayscale hover:grayscale-0 transition-all duration-700 shadow-xl group-hover:shadow-[0_20px_50px_rgba(0,0,0,0.3)]">
                 <img src={member.image} alt={member.name} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
                 
                 {/* Overlay */}
                 <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />
                 
                 {/* Content Overlay */}
                 <div className="absolute inset-0 p-8 flex flex-col justify-end transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <span className="text-brand-gold text-[10px] uppercase font-bold tracking-[0.3em] mb-2 block">{member.specialty}</span>
                    <h3 className="text-2xl md:text-3xl font-display font-medium text-white mb-4">{member.name}</h3>
                    
                    <div className="h-px bg-brand-gold/30 w-full mb-6 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-700" />
                    
                    <div className="flex gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200">
                       <a href="#" className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white hover:bg-brand-gold hover:text-brand-dark transition-all">
                          <Linkedin size={18} />
                       </a>
                       <a href="#" className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white hover:bg-brand-gold hover:text-brand-dark transition-all">
                          <Mail size={18} />
                       </a>
                    </div>
                 </div>
              </div>

              {/* Bio visible on hover area */}
              <div className="mt-8 px-4 opacity-100 lg:opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                 <p className="text-brand-text/60 dark:text-brand-stone/60 text-sm italic leading-relaxed">
                   {member.bio}
                 </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom Call to Action */}
        <motion.div 
           initial={{ opacity: 0 }}
           whileInView={{ opacity: 1 }}
           viewport={{ once: true }}
           transition={{ delay: 0.5 }}
           className="mt-20 md:mt-32 text-center"
        >
           <a href="#" className="inline-flex items-center gap-3 text-brand-gold font-bold uppercase tracking-[0.4em] text-xs hover:gap-5 transition-all">
             View Full Scientific Network <ExternalLink size={14} />
           </a>
        </motion.div>
      </div>

       {/* Grain */}
       <div className="absolute inset-0 pointer-events-none opacity-[0.03] grain" />
    </section>
  );
};

export default AdvisoryBoard;
