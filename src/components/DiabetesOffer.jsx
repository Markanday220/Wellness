import React, { useState, useEffect } from 'react';
import { Check } from 'lucide-react';

const DiabetesOffer = ({ onOpenBooking }) => {
  const [timeLeft, setTimeLeft] = useState(6600); // 1 hour, 50 minutes, 00 seconds initially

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
          <h2 className="text-4xl md:text-5xl font-black text-[#1e3a5f] tracking-tight uppercase">
            SUPPLEMENTS FOR DIABETES
          </h2>
        </div>
        
        <div className="flex flex-col md:flex-row gap-4 items-stretch">
        
        {/* Left Side: Product Image Card */}
        <div className="flex-1 bg-[#1e3a5f] rounded-2xl overflow-hidden shadow-xl border border-black/10 flex flex-col items-center">
           <div className="w-full relative pt-6 pb-4 px-6 flex flex-col items-center h-full">
             <div className="text-center mb-4">
                <h3 className="text-white text-xl md:text-2xl font-medium leading-tight">
                  Let's Eliminate <br />
                  <span className="font-bold text-2xl md:text-4xl">Diabetes Forever</span>
                </h3>
             </div>
             
             {/* Diabetes Pills/Medication Image */}
             <div className="flex-1 flex items-center justify-center w-full mb-4">
               <img 
                 src="/images/diabetes-pills.png" 
                 alt="Diabetes Medication Pills" 
                 onError={(e) => {
                   e.target.onerror = null; 
                   e.target.src = "/Diabetes.png"; // Fallback placeholder
                 }}
                 className="w-full max-w-lg h-auto object-contain transform hover:scale-105 transition-transform duration-700"
               />
             </div>

             <div className="w-full mt-auto flex justify-between items-center px-4 py-4 border-t border-white/10">
                <div className="text-white/80 text-[10px] md:text-xs text-center flex-1 border-r border-white/20">
                  Decreases Insulin<br />Resistance
                </div>
                <div className="text-white/80 text-[10px] md:text-xs text-center flex-1 border-r border-white/20 px-2">
                  Anti<br />Inflammatory
                </div>
                <div className="text-white/80 text-[10px] md:text-xs text-center flex-1 border-r border-white/20 px-2">
                  Improves<br />Cardiac Health
                </div>
                <div className="text-white/80 text-[10px] md:text-xs text-center flex-1">
                  Rejuvenates<br />BETA Cells
                </div>
             </div>
           </div>
        </div>

        {/* Right Side: Offer Details Card */}
        <div className="flex-1 bg-[#2c587c] rounded-2xl p-6 md:p-8 text-center flex flex-col items-center justify-between shadow-xl relative overflow-hidden border border-black/10">
          <div className="absolute inset-0 bg-gradient-to-b from-[#2c587c]/60 to-[#2c587c]/90 pointer-events-none" />
          
          <div className="relative z-10 w-full h-full flex flex-col items-center">
            <h4 className="text-white text-xs font-bold tracking-[0.3em] mb-3 uppercase">LIMITED TIME DEAL</h4>
            
            <div className="flex justify-center gap-1.5 mb-6">
              {digits.map((digit, i) => (
                <div key={i} className="flex items-center">
                  <div className="bg-red-600 text-white w-8 h-12 md:w-10 md:h-14 flex items-center justify-center text-2xl md:text-3xl font-bold rounded-md shadow-lg border-b-4 border-red-800">
                    {digit}
                  </div>
                  {(i === 1 || i === 3 || i === 5) && (
                    <div className="w-1.5" />
                  )}
                </div>
              ))}
            </div>

            <p className="text-white text-sm md:text-base font-medium mb-4">
              We welcome you to our diabetes reversal process
            </p>
            
            <div className="bg-white px-2 py-2 rounded mb-6 shadow-xl w-full max-w-sm">
              <h2 className="text-[#1e3a5f] text-xl md:text-3xl font-black tracking-tight uppercase">INTRODUCTORY OFFER</h2>
            </div>

            <div className="space-y-3 mb-6">
              <div className="relative inline-block">
                <span className="text-white/50 text-3xl md:text-4xl font-bold line-through tracking-tighter">₹ 4275</span>
                <div className="absolute top-1/2 left-0 w-[110%] h-[2px] bg-white/40 -rotate-12 transform -translate-x-[5%]" />
              </div>
              
              <div className="mt-2">
                <div className="bg-white text-red-600 px-4 py-2 rounded font-bold text-lg md:text-xl shadow-lg inline-block">
                  Flat 15% OFF
                </div>
              </div>
              
              <div className="text-white text-5xl md:text-6xl font-black tracking-tighter mt-3 flex items-center justify-center">
                <span>₹ 3634</span>
                <span className="text-3xl font-bold ml-1">/-</span>
              </div>
            </div>

            <div className="w-full max-w-xs mt-auto">
              <button 
                onClick={onOpenBooking}
                className="w-full bg-[#70c131] hover:bg-[#80d141] text-white py-3 rounded-xl font-bold text-xl flex items-center justify-center gap-3 shadow-lg active:scale-95 transition-all"
              >
                <div className="bg-white/20 p-1.5 rounded-md border border-white/30">
                  <Check size={20} strokeWidth={4} />
                </div>
                Buy Now
              </button>
              
              <p className="text-white text-sm mt-4 font-semibold tracking-wide">
                Offer Available Only For You
              </p>
            </div>
          </div>
        </div>
        </div>
      </div>
    </section>
  );
};

export default DiabetesOffer;
