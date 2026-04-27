import React from 'react';
import { motion } from 'framer-motion';

const WellproComparison = () => {
  const withoutWellpro = [
    "Side Effects?",
    "Made with Natural Ingredients?",
    "Problem Solution?",
    "Quality Assurance?",
    "Certified?"
  ];

  const withWellpro = [
    { text: "No Side Effect", color: "from-orange-400 to-yellow-400" },
    { text: "Made with Natural Ingredients", color: "from-pink-500 to-purple-500" },
    { text: "Problem Solution", color: "from-blue-600 to-purple-600" },
    { text: "Assured Quality", color: "from-teal-500 to-blue-500" },
    { text: "Certified Products", color: "from-green-400 to-green-600" }
  ];

  return (
    <section className="bg-white py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-center mb-16">
          <div className="bg-[#1e2a3b] text-white px-12 py-4 rounded shadow-xl">
            <h2 className="text-3xl md:text-4xl font-bold text-center uppercase tracking-tight">
              Why Choose Wellpro?
            </h2>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 items-center">
          
          {/* WITHOUT WELLPRO */}
          <div className="text-center lg:text-left flex flex-col items-center lg:items-start order-2 lg:order-1">
            <h3 className="text-4xl md:text-6xl font-black text-gray-300 uppercase leading-none mb-8">
              WITHOUT<br />WELLPRO
            </h3>
            <div className="relative mb-8">
               <img 
                 src="https://cdn-icons-png.flaticon.com/512/3061/3061141.png" 
                 alt="Pain Illustration" 
                 className="w-48 h-48 opacity-50 grayscale"
               />
            </div>
            <ul className="space-y-3 text-left">
              {withoutWellpro.map((item, i) => (
                <li key={i} className="flex items-center gap-2 text-gray-500 font-medium">
                  <span className="w-1.5 h-1.5 bg-gray-400 rounded-full" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* MIDDLE PEOPLE */}
          <div className="flex justify-center items-center order-1 lg:order-2">
            <img 
              src="/images/wellpro-comparison.png" 
              alt="Comparison of people" 
              className="w-full max-w-md h-auto"
            />
          </div>

          {/* WITH WELLPRO */}
          <div className="text-center lg:text-right flex flex-col items-center lg:items-end order-3">
            <h3 className="text-4xl md:text-6xl font-black text-[#1e2a3b] uppercase leading-none mb-8">
              WITH<br />WELLPRO
            </h3>
            
            <div className="space-y-4 w-full">
              {withWellpro.map((item, i) => (
                <motion.div 
                  key={i}
                  initial={{ x: 20, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  transition={{ delay: i * 0.1 }}
                  className={`bg-gradient-to-r ${item.color} text-white py-3 px-6 rounded-l-full relative shadow-lg transform hover:scale-105 transition-transform cursor-default`}
                  style={{ width: `${100 - i * 5}%`, marginLeft: 'auto' }}
                >
                  <span className="font-bold text-sm md:text-base uppercase tracking-wider">{item.text}</span>
                  {/* Arrow Tip */}
                  <div className={`absolute top-0 -right-4 h-full w-4 bg-inherit`} style={{ clipPath: 'polygon(0 0, 100% 50%, 0 100%)' }} />
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default WellproComparison;
