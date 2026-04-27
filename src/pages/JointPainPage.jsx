import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Activity, AlertCircle, CheckCircle, Clock, Heart, Shield, TrendingUp, Users, Zap, Plus, Minus, Star, Award } from 'lucide-react';
import CTABanner from '../components/CTABanner';
import JointPainOffer from '../components/JointPainOffer';
import WellproComparison from '../components/WellproComparison';
import PainReliefSection from '../components/PainReliefSection';

const JointPainPage = ({ onOpenBooking }) => {
  const [openFAQ, setOpenFAQ] = useState(null);
  const [openWellproFAQ, setOpenWellproFAQ] = useState(null);

  const herbalSupplements = [
    {
      name: "Turmeric (Curcumin)",
      dosage: "500-1000mg daily",
      benefits: ["Reduces inflammation", "Alleviates joint pain", "Improves mobility"],
      scientificEvidence: "95% reduction in inflammatory markers",
      image: "https://images.unsplash.com/photo-1615485500704-8e990f9900f7?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80"
    },
    {
      name: "Boswellia Serrata",
      dosage: "300-400mg daily",
      benefits: ["Inhibits inflammatory enzymes", "Protects cartilage", "Reduces morning stiffness"],
      scientificEvidence: "65% improvement in joint function",
      image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80"
    },
    {
      name: "Ginger Extract",
      dosage: "250mg twice daily",
      benefits: ["Natural pain relief", "Anti-inflammatory", "Improves circulation"],
      scientificEvidence: "40% reduction in knee pain",
      image: "https://images.unsplash.com/photo-1599639832862-bd92c6222f56?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80"
    },
    {
      name: "Glucosamine & Chondroitin",
      dosage: "1500mg + 1200mg daily",
      benefits: ["Rebuilds cartilage", "Lubricates joints", "Slows degeneration"],
      scientificEvidence: "20-30% pain reduction in studies",
      image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80"
    }
  ];

  const wellproCombobenefits = [
    {
      icon: <Shield className="text-green-500" size={24} />,
      title: "Complete Joint Protection",
      description: "Our synergistic formula provides 360-degree joint protection with clinically proven ingredients."
    },
    {
      icon: <TrendingUp className="text-blue-500" size={24} />,
      title: "Faster Pain Relief",
      description: "Experience significant pain reduction within 7-14 days with our fast-acting herbal blend."
    },
    {
      icon: <Heart className="text-red-500" size={24} />,
      title: "Natural & Safe",
      description: "100% natural ingredients with no harmful side effects, safe for long-term use."
    },
    {
      icon: <Award className="text-orange-500" size={24} />,
      title: "Clinically Tested",
      description: "Backed by clinical studies showing 85% improvement in joint mobility and pain reduction."
    }
  ];

  const whyChooseWellpro = [
    {
      title: "15+ Years of Expertise",
      description: "Over a decade of experience in natural joint pain solutions with thousands of success stories.",
      stat: "15+ Years"
    },
    {
      title: "Scientifically Formulated",
      description: "Our formulations are based on extensive research and clinical trials for maximum efficacy.",
      stat: "50+ Studies"
    },
    {
      title: "Quality Assurance",
      description: "GMP certified manufacturing with third-party testing for purity and potency.",
      stat: "100% Pure"
    },
    {
      title: "Personalized Support",
      description: "Dedicated wellness coaches provide personalized guidance throughout your healing journey.",
      stat: "24/7 Support"
    }
  ];

  const jointPainFAQs = [
    {
      question: "How long does it take to see results with natural joint pain treatment?",
      answer: "Most people experience initial pain relief within 7-14 days. Significant improvement in mobility and inflammation typically occurs within 4-6 weeks of consistent use of our herbal supplements and protocol."
    },
    {
      question: "Can natural supplements replace my prescription medications?",
      answer: "While our natural approach has helped many reduce or eliminate medications, we always recommend working with your healthcare provider before making any changes to prescribed medications. Our protocol is designed to complement medical care."
    },
    {
      question: "Are there any side effects with herbal joint pain supplements?",
      answer: "Our natural supplements are generally well-tolerated with minimal side effects. Some people may experience mild digestive upset initially. All our ingredients are tested for safety and purity."
    },
    {
      question: "What types of joint pain can be treated naturally?",
      answer: "Our protocol is effective for osteoarthritis, rheumatoid arthritis, joint stiffness, sports injuries, and age-related joint degeneration. We customize treatment based on your specific condition."
    },
    {
      question: "Do I need to follow a special diet along with the supplements?",
      answer: "Yes, our anti-inflammatory nutrition protocol enhances the effectiveness of supplements. We provide detailed dietary guidelines focusing on foods that reduce inflammation and support joint health."
    }
  ];

  const wellproFAQs = [
    {
      question: "What makes Wellpro's joint pain combo different from other supplements?",
      answer: "Our combo uses synergistic herbal extracts in clinically proven ratios, enhanced with bioavailability boosters for maximum absorption. Each ingredient is standardized for active compounds and third-party tested."
    },
    {
      question: "How do I know which Wellpro products are right for my joint pain?",
      answer: "We offer a free consultation to assess your specific needs. Our wellness experts recommend the most appropriate combination based on your pain level, joint condition, and health goals."
    },
    {
      question: "Is the Wellpro joint pain combo safe for long-term use?",
      answer: "Yes, our natural formulation is designed for safe long-term use. All ingredients have extensive safety profiles, and we recommend periodic check-ins with our wellness team to monitor progress."
    },
    {
      question: "Do you offer a money-back guarantee?",
      answer: "We offer a 60-day money-back guarantee. If you don't experience significant improvement in your joint pain and mobility, we'll provide a full refund."
    },
    {
      question: "Can I take Wellpro supplements with my current medications?",
      answer: "Our supplements are generally safe with most medications, but we always recommend consulting with your healthcare provider. Our team can also review potential interactions during your consultation."
    }
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <div className="bg-[#050b16] text-white relative overflow-hidden min-h-[600px] flex items-center">
        {/* Background Glows */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-[120px] -mr-64 -mt-64" />
        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-blue-900/30 rounded-full blur-[100px] -ml-32 -mb-32" />

        <div className="max-w-7xl mx-auto px-4 py-16 w-full relative z-10">
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Column: Heading & Anatomical Grid */}
            <div className="lg:col-span-4 space-y-12">
              <div className="space-y-2">
                <h1 className="text-6xl md:text-8xl font-black tracking-tighter leading-none">
                  Joint Pain
                </h1>
                <h2 className="text-3xl md:text-4xl font-light text-gray-400 tracking-tight">
                  Can Be Managed
                </h2>
              </div>

              {/* Anatomical Grid Image */}
              <div className="relative group max-w-[280px]">
                <div className="absolute inset-0 bg-blue-500/20 rounded-2xl blur-xl group-hover:bg-blue-500/40 transition-all" />
                <img 
                  src="/images/anatomical-scans.png" 
                  alt="Anatomical Scans" 
                  className="relative w-full h-auto rounded-2xl border border-white/10 shadow-2xl"
                />
              </div>
            </div>

            {/* Middle Column: Feature List */}
            <div className="lg:col-span-3 space-y-8">
              {[
                { title: "Inflammation", icon: "/images/icon-inflammation.png", color: "bg-red-500" },
                { title: "Joint Mobility", icon: "/images/icon-mobility.png", color: "bg-orange-500" },
                { title: "Bone Health", icon: "/images/icon-bone.png", color: "bg-blue-500" },
                { title: "Joint Pain", icon: "/images/icon-joint.png", color: "bg-yellow-500" }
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
              <div className="relative rounded-[2.5rem] overflow-hidden border border-white/10 shadow-[0_0_50px_rgba(37,99,235,0.2)]">
                <img 
                  src="/images/joint-pain-hero.png" 
                  alt="Joint Pain Relief" 
                  className="w-full h-auto object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-l from-transparent to-[#050b16]/60" />
              </div>
              
              {/* Floating Stat or Label could go here */}
              <div className="absolute -bottom-6 -left-6 bg-blue-600 p-6 rounded-2xl shadow-2xl hidden md:block">
                 <p className="text-sm font-bold uppercase tracking-widest text-blue-100 mb-1">Success Rate</p>
                 <p className="text-4xl font-black text-white">95%</p>
              </div>
            </div>

          </div>
        </div>
      </div>
      {/* Joint Pain Offer Section */}
      <JointPainOffer onOpenBooking={onOpenBooking} />


      {/* Why Choose Wellpro Comparison Section */}
      <WellproComparison />

      {/* Empathy Section */}
      <PainReliefSection onOpenBooking={onOpenBooking} />

      {/* Joint Pain FAQs */}
      <div className="bg-white dark:bg-gray-900 py-20" id="joint-pain-faqs">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-black text-[#f39c12] uppercase tracking-tight">
              Joint Pain FAQs
            </h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Left Side: Promo Card */}
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src="/images/joint-pain-faq-promo.png" 
                alt="Stronger Joints Promo" 
                className="w-full h-auto"
              />
              <button 
                onClick={onOpenBooking}
                className="absolute bottom-8 left-8 bg-black text-white px-8 py-3 rounded font-bold text-lg hover:bg-gray-800 transition-all uppercase"
              >
                Buy Now
              </button>
            </div>

            {/* Right Side: Accordion */}
            <div className="space-y-4">
              {jointPainFAQs.map((faq, index) => (
                <div key={index} className="bg-white dark:bg-gray-800 rounded-lg shadow-md border border-gray-100 dark:border-white/5">
                  <button
                    onClick={() => setOpenFAQ(openFAQ === index ? null : index)}
                    className="w-full p-5 text-left flex items-center hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
                  >
                    <span className="text-[#f39c12] text-2xl font-light mr-4">+</span>
                    <div className="w-[1px] h-6 bg-gray-200 dark:bg-white/10 mr-4" />
                    <h3 className="text-lg font-semibold text-[#f39c12]">
                      {faq.question}
                    </h3>
                  </button>
                  {openFAQ === index && (
                    <div className="px-14 pb-5">
                      <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Wellpro FAQs */}
      <div className="max-w-4xl mx-auto px-4 py-20" id="wellpro-faqs">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-800 dark:text-gray-200">
            Wellpro FAQs
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            Everything you need to know about Wellpro products and services.
          </p>
        </div>

        <div className="space-y-4">
          {wellproFAQs.map((faq, index) => (
            <div key={index} className="bg-white dark:bg-gray-800 rounded-lg shadow-lg">
              <button
                onClick={() => setOpenWellproFAQ(openWellproFAQ === index ? null : index)}
                className="w-full p-6 text-left flex items-center justify-between hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
              >
                <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 pr-4">
                  {faq.question}
                </h3>
                {openWellproFAQ === index ? (
                  <Minus className="text-blue-500 flex-shrink-0" size={20} />
                ) : (
                  <Plus className="text-blue-500 flex-shrink-0" size={20} />
                )}
              </button>
              {openWellproFAQ === index && (
                <div className="px-6 pb-6">
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <CTABanner onOpenBooking={onOpenBooking} />
    </div>
  );
};

export default JointPainPage;