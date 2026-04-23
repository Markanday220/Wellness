import React from 'react';
import { Leaf } from 'lucide-react';

export default function Hero({ onOpenBooking }) {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-[#0D2B1F] pt-28 md:pt-32 pb-16 md:pb-24">

      {/* ── Ambient gradient layers ── */}
      <div className="absolute inset-0 z-0">
        {/* Deep radial glow center-left where figure sits */}
        <div className="absolute left-1/4 top-1/2 -translate-y-1/2 w-[700px] h-[700px]
          rounded-full bg-[#C9A84C]/10 blur-[120px]" />
        {/* Secondary green glow */}
        <div className="absolute left-1/3 top-1/3 w-[400px] h-[400px]
          rounded-full bg-[#2D6E50]/20 blur-[80px]" />
        {/* Edge dark vignette */}
        <div className="absolute inset-0 bg-gradient-to-r 
          from-[#0D2B1F]/20 via-transparent to-[#0D2B1F]/80" />
        <div className="absolute inset-0 bg-gradient-to-t 
          from-[#0D2B1F] via-transparent to-[#0D2B1F]/40" />
      </div>

      {/* ── Geometric figure image (left/center) ── */}
      <div className="absolute left-0 md:left-8 lg:left-0 bottom-0 
        w-full md:w-[55%] lg:w-[50%] h-full z-10 flex items-end md:items-center">
        <img
          src="/images/hero-figure.png"
          alt="Wellpro Wellness geometric human figure"
          className="w-full h-full object-contain object-bottom md:object-center
            drop-shadow-[0_0_80px_rgba(201,168,76,0.3)]
            animate-float"
          style={{ maskImage: 'linear-gradient(to top, transparent 0%, black 20%)' }}
        />
      </div>

      {/* ── Floating particle dots (CSS animated) ── */}
      <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-[#C9A84C] opacity-40 animate-pulse"
            style={{
              width: `${Math.random() * 4 + 2}px`,
              height: `${Math.random() * 4 + 2}px`,
              left: `${Math.random() * 60}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${Math.random() * 3 + 2}s`,
            }}
          />
        ))}
      </div>

      {/* ── Hero text content (right side) ── */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-6 md:px-10 lg:px-16
        flex flex-col items-center md:items-end text-center md:text-right mt-16 md:mt-0 pb-20 md:pb-0">
        <div className="w-full md:w-[50%] lg:w-[45%]">

          {/* Eyebrow */}
          <p className="text-[#C9A84C] text-xs md:text-sm font-medium tracking-[0.25em] uppercase mb-4 md:mb-5
            animate-fade-up opacity-0 [animation-delay:200ms] [animation-fill-mode:forwards]">
            India's First Integrated Wellness Ecosystem
          </p>

          {/* Main headline */}
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light italic 
            text-white leading-[1.1] mb-6
            animate-fade-up opacity-0 [animation-delay:400ms] [animation-fill-mode:forwards]">
            Vitality.<br />
            Rejuvenation.<br />
            <span className="text-[#C9A84C] not-italic font-semibold">Longevity.</span>
          </h1>

          {/* Divider */}
          <div className="w-16 h-px bg-[#C9A84C] mx-auto md:ml-auto md:mr-0 mb-6
            animate-fade-up opacity-0 [animation-delay:500ms] [animation-fill-mode:forwards]" />

          {/* Subtext */}
          <p className="text-white/75 text-base md:text-lg leading-relaxed mb-8 md:mb-10 max-w-md mx-auto md:ml-auto md:mr-0
            animate-fade-up opacity-0 [animation-delay:600ms] [animation-fill-mode:forwards]">
            Wellpro Wellness provides evidence-based tools to reverse lifestyle disorders 
            ensuring Rejuvenation, Vitality, and Longevity — combining 5000 years of Ayurveda 
            with modern medical science.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-end
            animate-fade-up opacity-0 [animation-delay:800ms] [animation-fill-mode:forwards]">
            <button 
              onClick={onOpenBooking}
              className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-[#C9A84C] text-[#0D2B1F] 
              font-semibold text-sm tracking-wide hover:bg-[#E8C97A] 
              transition-all duration-300 shadow-[0_0_30px_rgba(201,168,76,0.4)]
              hover:shadow-[0_0_50px_rgba(201,168,76,0.6)] hover:scale-105"
            >
              Book Consultation
            </button>
            <button className="w-full sm:w-auto px-8 py-3.5 rounded-full border border-white/30 text-white 
              font-semibold text-sm tracking-wide hover:border-[#C9A84C] hover:text-[#C9A84C] 
              transition-all duration-300 backdrop-blur-sm">
              Our Protocol →
            </button>
          </div>
        </div>
      </div>

      {/* ── Scroll indicator ── */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 
        flex flex-col items-center gap-2 opacity-60">
        <span className="text-white/50 text-xs tracking-widest uppercase">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-[#C9A84C] to-transparent 
          animate-pulse" />
      </div>

    </section>
  );
}
