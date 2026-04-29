import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Activity, Plus, Minus, Shield, TrendingUp, Heart, Award } from 'lucide-react';
import CTABanner from '../components/CTABanner';
import WellproComparison from '../components/WellproComparison';
import ThyroidOffer from '../components/ThyroidOffer';
import TrustBanner from '../components/TrustBanner';

const ThyroidPage = ({ onOpenBooking }) => {
  const [openFAQ, setOpenFAQ] = useState(null);
  const [openWellproFAQ, setOpenWellproFAQ] = useState(null);

  const thyroidFAQs = [
    {
      question: "How long does it take to see results with natural thyroid treatment?",
      answer: "Most people experience initial symptom relief, such as improved energy levels, within 3-4 weeks. Significant improvement in overall thyroid function and blood markers typically occurs within 3-6 months of consistent use of our natural protocol."
    },
    {
      question: "Can natural supplements replace my prescription thyroid medications?",
      answer: "We recommend working with your healthcare provider before making any changes to prescribed medications. Our protocol is designed to support natural thyroid function and complement your medical care."
    },
    {
      question: "Are there any side effects with natural thyroid supplements?",
      answer: "Our natural supplements are generally well-tolerated with minimal side effects. All our ingredients are tested for safety and purity, providing a gentle approach to supporting your thyroid."
    },
    {
      question: "What types of thyroid issues can be supported naturally?",
      answer: "Our protocol is designed to support overall thyroid health, including helping to manage symptoms associated with an underactive thyroid (hypothyroidism) and providing nutritional support for optimal gland function."
    },
    {
      question: "Do I need to follow a special diet along with the supplements?",
      answer: "Yes, our holistic protocol includes dietary guidelines focusing on nutrient-dense foods that support thyroid health, such as iodine-rich foods, selenium, and reducing inflammatory triggers."
    }
  ];

  const wellproFAQs = [
    {
      question: "What makes Wellpro's thyroid support different from other supplements?",
      answer: "Our formulation uses synergistic herbal extracts and essential minerals in clinically proven ratios, enhanced for maximum absorption. Each ingredient is standardized and third-party tested."
    },
    {
      question: "How do I know which Wellpro products are right for my thyroid health?",
      answer: "We offer a free consultation to assess your specific needs. Our wellness experts will recommend the most appropriate protocol based on your symptoms and health goals."
    },
    {
      question: "Is the Wellpro thyroid protocol safe for long-term use?",
      answer: "Yes, our natural formulation is designed for safe long-term use. We recommend periodic check-ins with our wellness team to monitor your progress."
    },
    {
      question: "Do you offer a money-back guarantee?",
      answer: "We offer a 60-day money-back guarantee. If you don't experience significant improvement in your wellness journey, we'll provide a full refund."
    },
    {
      question: "Can I take Wellpro supplements with my current medications?",
      answer: "Our supplements are generally safe, but we always recommend consulting with your healthcare provider. Our team can also review potential interactions during your consultation."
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
                  Thyroid
                </h1>
                <h2 className="text-3xl md:text-4xl font-light text-gray-400 tracking-tight">
                  Balance & Wellness
                </h2>
              </div>

              {/* Anatomical Grid Image */}
              <div className="relative group max-w-[280px]">
                <div className="absolute inset-0 bg-blue-500/20 rounded-2xl blur-xl group-hover:bg-blue-500/40 transition-all" />
                <img 
                  src="/images/thyroid-scan.png" 
                  alt="Thyroid Scan" 
                  className="relative w-full h-auto rounded-2xl border border-white/10 shadow-2xl"
                />
              </div>
            </div>

            {/* Middle Column: Feature List */}
            <div className="lg:col-span-3 space-y-8">
              {[
                { title: "Metabolism", icon: "activity", color: "bg-red-500" },
                { title: "Energy Levels", icon: "activity", color: "bg-orange-500" },
                { title: "Hormone Balance", icon: "activity", color: "bg-blue-500" },
                { title: "Weight Management", icon: "activity", color: "bg-yellow-500" }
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
                  src="/images/thyroid-hero.png" 
                  alt="Thyroid Health" 
                  className="w-full h-auto object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-l from-transparent to-[#050b16]/60" />
              </div>
              
            </div>

          </div>
        </div>
      </div>

      {/* Trust Banner Section */}
      {/* Moved below ThyroidOffer */}

      {/* Supplements for Thyroid Section */}
      <ThyroidOffer onOpenBooking={onOpenBooking} />

      {/* Trust Banner Section */}
      <TrustBanner />

      {/* Why Choose Wellpro Comparison Section */}
      <WellproComparison />

      {/* Thyroid FAQs */}
      <div className="bg-white dark:bg-gray-900 py-20" id="thyroid-faqs">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-black text-[#f39c12] uppercase tracking-tight">
              Thyroid FAQs
            </h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Left Side: Promo Card */}
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src="/images/thyroid-promo.png" 
                alt="Healthy Thyroid Promo" 
                className="w-full h-auto"
              />
              <button 
                onClick={onOpenBooking}
                className="absolute bottom-8 left-8 bg-black text-white px-8 py-3 rounded font-bold text-lg hover:bg-gray-800 transition-all uppercase"
              >
                Consult Now
              </button>
            </div>

            {/* Right Side: Accordion */}
            <div className="space-y-4">
              {thyroidFAQs.map((faq, index) => (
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

export default ThyroidPage;
