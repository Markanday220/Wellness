import React from 'react';
import { Leaf, ShieldCheck, CheckCircle, Pill, Sprout } from 'lucide-react';

const TrustBanner = () => {
  const trustItems = [
    {
      icon: (
        <div className="flex flex-col items-center">
          <Leaf size={40} className="text-green-500" strokeWidth={1.5} fill="#4ade80" />
          <span className="text-green-500 font-bold text-xs mt-1 leading-none tracking-tight">100%<br/>ORGANIC</span>
        </div>
      ),
      title: "100% Genuine Products."
    },
    {
      icon: (
        <ShieldCheck size={56} className="text-green-500" strokeWidth={1.5} fill="#4ade80" />
      ),
      title: "Secure & Tested"
    },
    {
      icon: (
        <div className="relative flex items-center justify-center w-14 h-14 rounded-full border-2 border-green-600 border-dashed">
          <div className="text-green-600 font-bold text-[10px] leading-tight text-center flex flex-col">
            <span>NO</span>
            <span>SIDE</span>
            <span>EFFECTS</span>
          </div>
        </div>
      ),
      title: "No Negative Side Effects"
    },
    {
      icon: (
        <div className="flex items-center">
          <Leaf size={28} className="text-green-500 -mr-2 z-10" fill="#4ade80" strokeWidth={1.5} />
          <Pill size={40} className="text-yellow-400 rotate-45" fill="#facc15" strokeWidth={1.5} />
        </div>
      ),
      title: "Customers Products"
    },
    {
      icon: (
        <div className="flex flex-col items-center">
          <span className="text-[#1e3a8a] font-black text-xs leading-none mb-1 text-center">NON<br/>TOXIC</span>
          <Sprout size={36} className="text-green-500" strokeWidth={1.5} fill="#4ade80" />
        </div>
      ),
      title: "Non-Toxic"
    }
  ];

  return (
    <section className="bg-[#f8a326] py-8 border-y border-white/20">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-6 gap-y-10 items-start justify-items-center">
          {trustItems.map((item, index) => (
            <div key={index} className="flex flex-col items-center text-center max-w-[150px] group cursor-default">
              <div className="h-20 flex items-center justify-center mb-3 transform group-hover:scale-110 transition-transform duration-300">
                {item.icon}
              </div>
              <h4 className="text-white font-medium text-sm md:text-base leading-snug">
                {item.title}
              </h4>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustBanner;
