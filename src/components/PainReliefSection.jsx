import React from 'react';
import { motion } from 'framer-motion';

const PainReliefSection = ({ onOpenBooking }) => {
  return (
    <section className="relative w-full py-24 overflow-hidden bg-[#1e2a3b]">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="/images/pain-relief-banner.png" 
          alt="Freedom from pain" 
          className="w-full h-full object-cover opacity-40 scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1e2a3b] via-[#1e2a3b]/80 to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h4 className="text-orange-500 font-bold tracking-[0.3em] uppercase mb-4">You Don't Have to Suffer</h4>
            <h2 className="text-5xl md:text-7xl font-black text-white mb-6 leading-tight">
              DON'T LET YOUR <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-yellow-500">PAIN STOP YOU</span>
            </h2>
            <p className="text-xl md:text-2xl text-white/80 font-medium mb-10 max-w-xl leading-relaxed">
              We are here to help you in your pain... Our specialized protocols are designed to restore your mobility and joy.
            </p>
            
            <div className="flex flex-wrap gap-6">
              <button 
                onClick={onOpenBooking}
                className="bg-orange-500 hover:bg-orange-600 text-white px-10 py-5 rounded-full font-bold text-xl shadow-2xl shadow-orange-500/20 transition-all transform hover:-translate-y-1 active:scale-95"
              >
                Talk to a Pain Expert
              </button>
              
              <div className="flex items-center gap-4 text-white/60">
                <div className="w-12 h-[1px] bg-white/20" />
                <span className="text-sm font-semibold uppercase tracking-widest italic">Take the first step today</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Decorative element */}
      <div className="absolute bottom-0 right-0 w-1/3 h-1 bg-gradient-to-l from-orange-500 to-transparent opacity-50" />
    </section>
  );
};

export default PainReliefSection;
