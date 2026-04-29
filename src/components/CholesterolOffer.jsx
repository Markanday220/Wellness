import React, { useState, useEffect } from 'react';
import { Check } from 'lucide-react';

const CholesterolOffer = ({ onOpenBooking }) => {
  const [timeLeft, setTimeLeft] = useState(8400); // 2 hours, 20 minutes

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds) => {
    const d = Math.floor(seconds / (3600 * 24));
    const h = Math.floor((seconds % (3600 * 24)) / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;

    const dd = d.toString().padStart(2, '0');
    const hh = h.toString().padStart(2, '0');
    const mm = m.toString().padStart(2, '0');
    const ss = s.toString().padStart(2, '0');

    return (dd + hh + mm + ss).split('');
  };

  const digits = formatTime(timeLeft);

  return (
    <section className="bg-[#fdfbe6] py-16 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-black text-[#8b0000] tracking-tight uppercase">
            SUPPLEMENTS FOR CHOLESTEROL
          </h2>
        </div>
        
        <div className="flex flex-col md:flex-row gap-4 items-stretch">
        
        {/* Left Side: Product Image Card */}
        <div className="flex-1 bg-gradient-to-br from-[#8b0000] to-[#4a0000] rounded-2xl overflow-hidden shadow-xl border border-black/10 flex flex-col items-center">
           <div className="w-full relative pt-4 pb-3 px-4 flex flex-col items-center h-full">
             <div className="text-center mb-3">
                <h3 className="text-white text-lg md:text-xl font-medium leading-tight">
                  Protect Your Heart <br />
                  <span className="font-bold text-xl md:text-3xl">Clear Your Arteries</span>
                </h3>
             </div>
             
             {/* Cholesterol Product Bottles */}
             <div className="flex-1 flex items-center justify-center w-full mb-3">
               <img 
                 src="/Cholestrol.png" 
                 alt="URZANO Cholesterol Supplements - Garlic, LDL-X, Diabcol" 
                 onError={(e) => {
                   e.target.onerror = null; 
                   e.target.src = "https://images.unsplash.com/photo-1550831107-1553da8c8464?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"; // Fallback placeholder
                 }}
                 className="w-full max-w-lg h-auto object-contain transform hover:scale-105 transition-transform duration-700"
               />
             </div>

             <div className="w-full mt-auto flex justify-between items-center px-3 py-3 border-t border-white/10">
                <div className="text-white/80 text-[10px] md:text-xs text-center flex-1 border-r border-white/20">
                  Lowers LDL<br />(Bad Cholesterol)
                </div>
                <div className="text-white/80 text-[10px] md:text-xs text-center flex-1 border-r border-white/20 px-2">
                  Increases HDL<br />(Good Cholesterol)
                </div>
                <div className="text-white/80 text-[10px] md:text-xs text-center flex-1 border-r border-white/20 px-2">
                  Improves<br />Cardiac Function
                </div>
                <div className="text-white/80 text-[10px] md:text-xs text-center flex-1">
                  Prevents Plaque<br />Buildup
                </div>
             </div>
           </div>
        </div>

        {/* Right Side: Offer Details Card */}
        <div className="flex-1 bg-gradient-to-br from-[#c8102e] to-[#8b0000] rounded-2xl p-4 md:p-6 text-center flex flex-col items-center justify-between shadow-xl relative overflow-hidden border border-black/10">
          <div className="absolute inset-0 bg-black/20 pointer-events-none" />
          
          <div className="relative z-10 w-full h-full flex flex-col items-center">
            <h4 className="text-white text-xs font-bold tracking-[0.3em] mb-2 uppercase">LIMITED TIME DEAL</h4>
            
            <div className="flex justify-center gap-1.5 mb-4">
              {digits.map((digit, i) => (
                <div key={i} className="flex items-center">
                  <div className="bg-white text-[#8b0000] w-8 h-12 md:w-10 md:h-14 flex items-center justify-center text-2xl md:text-3xl font-bold rounded-md shadow-lg border-b-4 border-gray-300">
                    {digit}
                  </div>
                  {(i === 1 || i === 3 || i === 5) && (
                    <div className="w-1.5" />
                  )}
                </div>
              ))}
            </div>

            <p className="text-white text-sm md:text-base font-medium mb-3">
              Take the first step towards a healthy heart today
            </p>
            
            <div className="bg-white px-2 py-2 rounded mb-4 shadow-xl w-full max-w-sm">
              <h2 className="text-[#8b0000] text-lg md:text-2xl font-black tracking-tight uppercase">HEART HEALTH BUNDLE</h2>
            </div>

            <div className="space-y-2 mb-4">
              <div className="relative inline-block">
                <span className="text-white/50 text-2xl md:text-3xl font-bold line-through tracking-tighter">₹ 3999</span>
                <div className="absolute top-1/2 left-0 w-[110%] h-[2px] bg-white/40 -rotate-12 transform -translate-x-[5%]" />
              </div>
              
              <div className="mt-1">
                <div className="bg-white text-green-600 px-3 py-1.5 rounded font-bold text-base md:text-lg shadow-lg inline-block">
                  Save 20%
                </div>
              </div>
              
              <div className="text-white text-4xl md:text-5xl font-black tracking-tighter mt-2 flex items-center justify-center">
                <span>₹ 3199</span>
                <span className="text-2xl font-bold ml-1">/-</span>
              </div>
            </div>

            <div className="w-full max-w-xs mt-auto">
              <button 
                onClick={onOpenBooking}
                className="w-full bg-[#70c131] hover:bg-[#80d141] text-white py-2.5 rounded-xl font-bold text-lg flex items-center justify-center gap-3 shadow-lg active:scale-95 transition-all"
              >
                <div className="bg-white/20 p-1.5 rounded-md border border-white/30">
                  <Check size={18} strokeWidth={4} />
                </div>
                Buy Now
              </button>
              
              <p className="text-white text-xs mt-3 font-semibold tracking-wide">
                Exclusive Online Offer
              </p>
            </div>
          </div>
        </div>
        </div>
      </div>
    </section>
  );
};

export default CholesterolOffer;
