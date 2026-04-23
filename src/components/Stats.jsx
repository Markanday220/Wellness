import React, { useEffect, useRef } from 'react';
import { motion, useInView, animate } from 'framer-motion';

const Counter = ({ from, to, duration = 2, delay = 0, suffix = "" }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  
  useEffect(() => {
    if (isInView) {
      const controls = animate(from, to, {
        duration,
        delay,
        ease: "easeOut",
        onUpdate(value) {
          if (ref.current) {
            ref.current.textContent = Math.round(value).toLocaleString() + suffix;
          }
        }
      });
      return () => controls.stop();
    }
  }, [isInView, from, to, duration, delay, suffix]);

  return <span ref={ref} className="font-display italic">{from}{suffix}</span>;
};

const Stats = () => {
  const items = [
    { value: 100000, suffix: "+", label: "Lives Rejuvenated" },
    { value: 50, suffix: "+", label: "Medical Experts" },
    { value: 12, suffix: "", label: "Health Verticals" }
  ];

  return (
    <section className="py-20 md:py-28 bg-[#F7F3EE] dark:bg-[#071E16] relative overflow-hidden">
       {/* High-end ambient backdrop */}
       <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[80vw] max-w-[800px] max-h-[800px] bg-[#C9A84C]/5 rounded-full blur-[100px] pointer-events-none" />
       
       <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:divide-x divide-[#0D2B1F]/10 dark:divide-[#C9A84C]/20 border-y border-[#0D2B1F]/10 dark:border-[#C9A84C]/20 py-16">
             
             {items.map((item, index) => (
                <div key={index} className="flex flex-col items-center justify-center">
                   <motion.div 
                     initial={{ opacity: 0, y: 20 }}
                     whileInView={{ opacity: 1, y: 0 }}
                     viewport={{ once: true, margin: "-50px" }}
                     transition={{ duration: 0.8, delay: index * 0.2 }}
                     className="text-5xl sm:text-6xl md:text-7xl font-display font-medium text-[#C9A84C] mb-4"
                   >
                     <Counter from={0} to={item.value} suffix={item.suffix} delay={index * 0.1} />
                   </motion.div>
                   
                   <motion.p 
                     initial={{ opacity: 0, y: 10 }}
                     whileInView={{ opacity: 1, y: 0 }}
                     viewport={{ once: true, margin: "-50px" }}
                     transition={{ duration: 0.8, delay: (index * 0.2) + 0.3 }}
                     className="text-sm md:text-base uppercase tracking-[0.2em] font-bold text-[#0D2B1F]/70 dark:text-[#E8E0D5]/70"
                   >
                     {item.label}
                   </motion.p>
                </div>
             ))}

          </div>
       </div>

       {/* Grain */}
       <div className="absolute inset-0 pointer-events-none opacity-[0.03] grain" />
    </section>
  );
};

export default Stats;
