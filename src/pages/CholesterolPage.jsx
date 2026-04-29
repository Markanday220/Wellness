import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, CheckCircle, ArrowRight, Phone, Activity, Shield, TrendingDown } from 'lucide-react';
import CTABanner from '../components/CTABanner';
import TrustBanner from '../components/TrustBanner';
import WellproComparison from '../components/WellproComparison';
import CholesterolOffer from '../components/CholesterolOffer';

const CholesterolPage = ({ onOpenBooking }) => {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <div className="bg-[#0f0000] text-white relative overflow-hidden min-h-[600px] flex items-center">
        {/* Background Glows */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-red-600/30 rounded-full blur-[150px] -mr-64 -mt-64" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-orange-600/20 rounded-full blur-[120px] -ml-32 -mb-32" />

        <div className="max-w-7xl mx-auto px-4 py-16 w-full relative z-10">
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Column: Heading */}
            <div className="lg:col-span-5 space-y-12">
              <div className="space-y-4">
                <h1 className="text-5xl md:text-7xl font-black tracking-tighter leading-none text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-orange-400">
                  Cholesterol <br />
                  <span className="text-white">Management</span>
                </h1>
                <p className="text-xl text-gray-300 font-light leading-relaxed max-w-lg">
                  Naturally lower your LDL, boost HDL, and clean your arteries with our scientifically-backed, premium health protocol.
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <button 
                  onClick={onOpenBooking}
                  className="bg-red-600 text-white px-8 py-4 rounded-xl font-bold hover:bg-red-500 transition-colors flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(220,38,38,0.4)]"
                >
                  Start Reversal <ArrowRight size={20} />
                </button>
              </div>
            </div>

            {/* Middle Column: Feature Grid */}
            <div className="lg:col-span-3 space-y-6">
              {[
                { title: "Arterial Health", desc: "Clear plaque naturally", icon: <Heart size={24} />, color: "bg-red-500" },
                { title: "Lower LDL", desc: "Reduce bad cholesterol", icon: <TrendingDown size={24} />, color: "bg-orange-500" },
                { title: "Boost HDL", desc: "Increase good cholesterol", icon: <Activity size={24} />, color: "bg-blue-500" },
                { title: "Heart Protection", desc: "Strengthen cardiac muscle", icon: <Shield size={24} />, color: "bg-green-500" }
              ].map((item, i) => (
                <motion.div 
                  key={i}
                  initial={{ x: -20, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-start gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm hover:bg-white/10 transition-colors cursor-default"
                >
                  <div className={`w-12 h-12 rounded-xl ${item.color} flex items-center justify-center flex-shrink-0 shadow-lg`}>
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white leading-tight">{item.title}</h3>
                    <p className="text-sm text-gray-400">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Right Column: Hero Image */}
            <div className="lg:col-span-4 relative pl-4">
              <div className="relative rounded-[2rem] overflow-hidden border border-red-500/20 shadow-[0_0_60px_rgba(220,38,38,0.3)]">
                <img 
                  src="https://images.unsplash.com/photo-1628595351029-c2bf17511435?w=800&q=80&auto=format&fit=crop" 
                  alt="Cholesterol & Heart Health" 
                  className="w-full h-[450px] object-cover"
                  crossOrigin="anonymous"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0f0000] via-transparent to-transparent" />
              </div>
            </div>

          </div>
        </div>
      </div>

      <CholesterolOffer onOpenBooking={onOpenBooking} />
      
      <TrustBanner />

      <WellproComparison />

      {/* Program Details Section */}
      <div className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-black text-[#8b0000] mb-6">
              Why You Need Our Cholesterol Protocol
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              High cholesterol is a silent killer. Our natural protocol attacks the root cause, detoxifying your liver and clearing out blockages safely and effectively.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="rounded-3xl overflow-hidden shadow-2xl relative">
              <img 
                src="https://images.unsplash.com/photo-1530026405186-ed1f139313f8?w=1000&q=80&auto=format&fit=crop" 
                alt="Heart Health and Cholesterol Management" 
                crossOrigin="anonymous"
                className="w-full h-full object-cover min-h-[350px]"
              />
            </div>
            
            <div className="space-y-6">
              {[
                "100% Natural, Plant-Based Ingredients",
                "Clinically Proven to Lower LDL by up to 30%",
                "No Harmful Side Effects (Unlike Statins)",
                "Reduces Risk of Heart Attack and Stroke",
                "Improves Overall Blood Circulation"
              ].map((benefit, idx) => (
                <div key={idx} className="flex items-center gap-4 bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                  <div className="bg-green-100 p-2 rounded-full">
                    <CheckCircle className="text-green-600" size={24} />
                  </div>
                  <span className="text-lg font-bold text-gray-800">{benefit}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <CTABanner onOpenBooking={onOpenBooking} />
    </div>
  );
};

export default CholesterolPage;
