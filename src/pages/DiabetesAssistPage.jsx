import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, TrendingDown, Shield, Clock, CheckCircle, Star, ArrowRight, Phone, Activity } from 'lucide-react';
import CTABanner from '../components/CTABanner';
import TrustBanner from '../components/TrustBanner';
import WellproComparison from '../components/WellproComparison';
import DiabetesOffer from '../components/DiabetesOffer';

const DiabetesAssistPage = ({ onOpenBooking }) => {
  const programFeatures = [
    {
      icon: <Heart className="text-red-500" size={24} />,
      title: "Personalized Care Plan",
      description: "Customized diabetes management strategy based on your specific type, lifestyle, and health goals."
    },
    {
      icon: <TrendingDown className="text-green-500" size={24} />,
      title: "Blood Sugar Optimization",
      description: "Proven techniques to naturally lower and stabilize blood glucose levels without harsh medications."
    },
    {
      icon: <Shield className="text-blue-500" size={24} />,
      title: "Complication Prevention",
      description: "Comprehensive approach to prevent diabetic complications including neuropathy, retinopathy, and nephropathy."
    },
    {
      icon: <Clock className="text-orange-500" size={24} />,
      title: "24/7 Support System",
      description: "Round-the-clock access to diabetes educators, nutritionists, and healthcare professionals."
    }
  ];

  const results = [
    { metric: "Average HbA1c Reduction", value: "2.3%", description: "In 12 weeks" },
    { metric: "Medication Reduction", value: "78%", description: "Of participants" },
    { metric: "Weight Loss", value: "15-25 lbs", description: "Average loss" },
    { metric: "Energy Improvement", value: "95%", description: "Report better energy" }
  ];

  const successStories = [
    {
      name: "Robert Martinez",
      age: 52,
      type: "Type 2 Diabetes",
      before: "HbA1c: 10.2%, On 3 medications",
      after: "HbA1c: 6.1%, Medication-free",
      story: "I was told I'd be on insulin for life. The Diabetes Assist program proved my doctors wrong. I'm now completely off medications and feel 20 years younger."
    },
    {
      name: "Linda Thompson", 
      age: 45,
      type: "Pre-diabetes",
      before: "Fasting glucose: 118 mg/dL",
      after: "Fasting glucose: 89 mg/dL",
      story: "Caught my pre-diabetes early and reversed it completely. The program taught me sustainable habits that I'll use for life."
    },
    {
      name: "David Kim",
      age: 38,
      type: "Type 1 Diabetes",
      before: "Unstable glucose, frequent lows",
      after: "Stable control, 70% less insulin",
      story: "Even with Type 1, I've achieved better control than ever before. My insulin needs dropped dramatically and I rarely have dangerous lows anymore."
    }
  ];

  const programComponents = [
    {
      week: "Weeks 1-2",
      title: "Assessment & Foundation",
      activities: [
        "Comprehensive diabetes evaluation",
        "Metabolic testing and analysis", 
        "Personalized nutrition plan creation",
        "Initial lifestyle modifications"
      ]
    },
    {
      week: "Weeks 3-6",
      title: "Active Intervention",
      activities: [
        "Targeted supplement protocol",
        "Exercise prescription implementation",
        "Stress management techniques",
        "Sleep optimization strategies"
      ]
    },
    {
      week: "Weeks 7-10",
      title: "Optimization Phase",
      activities: [
        "Fine-tuning nutrition protocols",
        "Advanced metabolic interventions",
        "Medication tapering (with doctor approval)",
        "Habit reinforcement training"
      ]
    },
    {
      week: "Weeks 11-12",
      title: "Maintenance & Mastery",
      activities: [
        "Long-term sustainability planning",
        "Emergency management protocols",
        "Ongoing monitoring systems",
        "Graduation to maintenance program"
      ]
    }
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <div className="bg-[#050b16] text-white relative overflow-hidden min-h-[600px] flex items-center">
        {/* Background Glows */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-red-600/20 rounded-full blur-[120px] -mr-64 -mt-64" />
        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-red-900/30 rounded-full blur-[100px] -ml-32 -mb-32" />

        <div className="max-w-7xl mx-auto px-4 py-16 w-full relative z-10">
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Column: Heading & Anatomical Grid */}
            <div className="lg:col-span-4 space-y-12">
              <div className="space-y-2">
                <h1 className="text-6xl md:text-8xl font-black tracking-tighter leading-none">
                  Diabetes
                </h1>
                <h2 className="text-3xl md:text-4xl font-light text-gray-400 tracking-tight">
                  Control & Reversal
                </h2>
              </div>

              {/* Anatomical Grid Image */}
              <div className="relative group max-w-[280px]">
                <div className="absolute inset-0 bg-red-500/20 rounded-2xl blur-xl group-hover:bg-red-500/40 transition-all" />
                <img 
                  src="/images/diabetes-scan.png" 
                  alt="Diabetes Scan" 
                  className="relative w-full h-auto rounded-2xl border border-white/10 shadow-2xl"
                />
              </div>
            </div>

            {/* Middle Column: Feature List */}
            <div className="lg:col-span-3 space-y-8">
              {[
                { title: "Blood Sugar", icon: "activity", color: "bg-red-500" },
                { title: "Insulin Sensitivity", icon: "activity", color: "bg-orange-500" },
                { title: "Metabolic Health", icon: "activity", color: "bg-blue-500" },
                { title: "Weight Management", icon: "activity", color: "bg-green-500" }
              ].map((item, i) => (
                <motion.div 
                  key={i}
                  initial={{ x: -20, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center gap-4 group cursor-default"
                >
                  <div className={`w-14 h-14 rounded-2xl ${item.color} flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform border border-white/20`}>
                    <Activity size={24} className="text-white" />
                  </div>
                  <span className="text-xl font-bold tracking-tight text-gray-200 group-hover:text-white transition-colors">
                    {item.title}
                  </span>
                </motion.div>
              ))}
            </div>

            {/* Right Column: Hero Image */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-[2.5rem] overflow-hidden border border-white/10 shadow-[0_0_50px_rgba(239,68,68,0.2)]">
                <img 
                  src="https://images.unsplash.com/photo-1576086213369-97a306d36557?w=800&q=80&auto=format&fit=crop" 
                  alt="Blood Glucose Meter - Diabetes Management" 
                  className="w-full h-auto object-cover"
                  crossOrigin="anonymous"
                />
                <div className="absolute inset-0 bg-gradient-to-l from-transparent to-[#050b16]/60" />
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Moved below DiabetesOffer */}

      <DiabetesOffer onOpenBooking={onOpenBooking} />

      <TrustBanner />

      <WellproComparison />

      {/* Results Section */}
      <div className="max-w-7xl mx-auto px-4 py-20">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-800 dark:text-gray-200">
            Proven Results That Speak for Themselves
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            Our participants achieve remarkable improvements in their diabetes management and overall health.
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-8 mb-16">
          {results.map((result, index) => (
            <div key={index} className="text-center bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg">
              <div className="text-4xl font-bold text-red-500 mb-2">{result.value}</div>
              <div className="font-semibold text-gray-800 dark:text-gray-200 mb-1">{result.metric}</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">{result.description}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Program Features */}
      <div className="bg-gray-50 dark:bg-gray-900 py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-800 dark:text-gray-200">
              Comprehensive Diabetes Care
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400">
              Our multi-faceted approach addresses every aspect of diabetes management and reversal.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {programFeatures.map((feature, index) => (
              <div key={index} className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    {feature.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-3 text-gray-800 dark:text-gray-200">{feature.title}</h3>
                    <p className="text-gray-600 dark:text-gray-400">{feature.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Program Timeline */}
      <div className="max-w-7xl mx-auto px-4 py-20">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-800 dark:text-gray-200">
            Your 12-Week Transformation Timeline
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            A structured approach to diabetes reversal with clear milestones and measurable progress.
          </p>
        </div>

        <div className="space-y-8">
          {programComponents.map((component, index) => (
            <div key={index} className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden">
              <div className="bg-gradient-to-r from-red-500 to-red-600 text-white p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-2xl font-bold">{component.title}</h3>
                    <p className="text-red-100">{component.week}</p>
                  </div>
                  <div className="text-4xl font-bold opacity-50">{String(index + 1).padStart(2, '0')}</div>
                </div>
              </div>
              <div className="p-6">
                <div className="grid md:grid-cols-2 gap-4">
                  {component.activities.map((activity, actIndex) => (
                    <div key={actIndex} className="flex items-center gap-3">
                      <CheckCircle className="text-green-500 flex-shrink-0" size={16} />
                      <span className="text-gray-700 dark:text-gray-300">{activity}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Success Stories */}
      <div className="bg-gray-50 dark:bg-gray-900 py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-800 dark:text-gray-200">
              Life-Changing Success Stories
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400">
              Real people who reversed their diabetes and reclaimed their health.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {successStories.map((story, index) => (
              <div key={index} className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden">
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="text-yellow-400 fill-current" size={16} />
                    ))}
                  </div>
                  <h4 className="text-xl font-semibold text-gray-800 dark:text-gray-200 mb-2">
                    {story.name}, {story.age}
                  </h4>
                  <p className="text-red-600 dark:text-red-400 font-medium mb-4">{story.type}</p>
                  
                  <div className="bg-red-50 dark:bg-red-900/20 p-4 rounded-lg mb-4">
                    <div className="text-sm font-medium text-red-700 dark:text-red-400 mb-2">Before:</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">{story.before}</div>
                  </div>
                  
                  <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg mb-4">
                    <div className="text-sm font-medium text-green-700 dark:text-green-400 mb-2">After:</div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">{story.after}</div>
                  </div>
                  
                  <p className="text-gray-600 dark:text-gray-400 italic">"{story.story}"</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Emergency Support */}
      <div className="max-w-7xl mx-auto px-4 py-20">
        <div className="bg-gradient-to-r from-red-500 to-red-600 text-white rounded-2xl p-8 md:p-12 shadow-2xl relative overflow-hidden">
          {/* Background pattern */}
          <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-white/10 rounded-full blur-[80px] -mr-32 -mt-32" />
          
          <div className="grid lg:grid-cols-2 gap-12 items-center relative z-10">
            <div className="text-left">
              <h2 className="text-3xl md:text-5xl font-bold mb-6 leading-tight">
                24/7 Emergency <br />Diabetes Support
              </h2>
              <p className="text-lg md:text-xl mb-8 text-red-50">
                Never face a diabetes emergency alone. Our medical team is available around the clock 
                to provide immediate guidance and support when you need it most.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <a href="tel:+18001234567" className="bg-white text-red-600 px-8 py-4 rounded-xl font-bold text-lg hover:bg-gray-100 transition-colors flex items-center justify-center gap-3 shadow-lg">
                  <Phone size={24} className="animate-pulse" /> +1 (800) 123-4567
                </a>
              </div>
            </div>
            
            <div className="bg-white/10 backdrop-blur-md p-8 rounded-2xl border border-white/20">
              <h3 className="text-2xl font-bold mb-6">Request Immediate Callback</h3>
              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <div>
                  <input 
                    type="text" 
                    placeholder="Your Name" 
                    className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50"
                  />
                </div>
                <div>
                  <input 
                    type="tel" 
                    placeholder="Phone Number" 
                    className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50"
                  />
                </div>
                <div>
                  <textarea 
                    placeholder="Describe your emergency (optional)" 
                    rows={3}
                    className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50 resize-none"
                  ></textarea>
                </div>
                <button 
                  type="submit"
                  className="w-full bg-[#1e3a8a] text-white py-4 rounded-xl font-bold text-lg hover:bg-[#1e3a8a]/90 transition-colors shadow-lg mt-2"
                >
                  Request Callback Now
                </button>
                <p className="text-xs text-white/70 text-center mt-4">
                  By submitting, our on-call doctor will contact you within 5 minutes.
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>

      <CTABanner onOpenBooking={onOpenBooking} />
    </div>
  );
};

export default DiabetesAssistPage;