import React from 'react';
import { CheckCircle, Clock, Users, Award, ArrowRight, Download } from 'lucide-react';
import CTABanner from '../components/CTABanner';

const WellnessProtocolPage = ({ onOpenBooking }) => {
  const protocolSteps = [
    {
      step: "01",
      title: "Assessment & Analysis",
      description: "Comprehensive health evaluation including lifestyle analysis, dietary habits, and current health markers.",
      duration: "Week 1"
    },
    {
      step: "02", 
      title: "Personalized Protocol Design",
      description: "Custom wellness plan tailored to your specific needs, health goals, and lifestyle requirements.",
      duration: "Week 2"
    },
    {
      step: "03",
      title: "Implementation & Monitoring",
      description: "Guided implementation with regular check-ins, progress tracking, and protocol adjustments.",
      duration: "Weeks 3-8"
    },
    {
      step: "04",
      title: "Optimization & Maintenance",
      description: "Fine-tuning your protocol for optimal results and establishing long-term wellness habits.",
      duration: "Weeks 9-12"
    }
  ];

  const benefits = [
    "Reversal of lifestyle disorders",
    "Improved energy and vitality",
    "Enhanced metabolic function",
    "Better sleep quality",
    "Reduced inflammation",
    "Optimal nutrient absorption",
    "Balanced hormones",
    "Strengthened immune system"
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      condition: "Type 2 Diabetes",
      result: "HbA1c reduced from 9.2% to 5.8% in 6 months",
      quote: "The wellness protocol completely transformed my health. I'm off all medications and feel better than I have in years."
    },
    {
      name: "Michael Chen",
      condition: "High Cholesterol",
      result: "Cholesterol dropped from 280 to 180 mg/dL",
      quote: "I was skeptical at first, but the results speak for themselves. My doctor was amazed at my improvement."
    },
    {
      name: "Priya Sharma",
      condition: "PCOD",
      result: "Regular cycles restored, 25 lbs weight loss",
      quote: "After years of struggling with PCOD, this protocol gave me my life back. I feel confident and healthy again."
    }
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20">
        <div className="max-w-7xl mx-auto px-4 py-20">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-gray-800 dark:text-gray-200">
              Wellness Protocol
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto mb-8">
              A scientifically-backed, personalized approach to reversing lifestyle disorders and achieving optimal health naturally.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={onOpenBooking}
                className="bg-orange-500 text-white px-8 py-4 rounded-lg font-semibold hover:bg-orange-600 transition-colors flex items-center justify-center gap-2"
              >
                Start Your Protocol <ArrowRight size={20} />
              </button>
              <button className="border-2 border-orange-500 text-orange-600 dark:text-orange-400 px-8 py-4 rounded-lg font-semibold hover:bg-orange-500 hover:text-white transition-colors flex items-center justify-center gap-2">
                <Download size={20} /> Download Guide
              </button>
            </div>
          </div>

          {/* Stats */}
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg">
              <div className="text-3xl font-bold text-orange-500 mb-2">10,000+</div>
              <div className="text-gray-600 dark:text-gray-400">Lives Transformed</div>
            </div>
            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg">
              <div className="text-3xl font-bold text-orange-500 mb-2">95%</div>
              <div className="text-gray-600 dark:text-gray-400">Success Rate</div>
            </div>
            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg">
              <div className="text-3xl font-bold text-orange-500 mb-2">12 Weeks</div>
              <div className="text-gray-600 dark:text-gray-400">Average Results</div>
            </div>
            <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg">
              <div className="text-3xl font-bold text-orange-500 mb-2">24/7</div>
              <div className="text-gray-600 dark:text-gray-400">Support Available</div>
            </div>
          </div>
        </div>
      </div>

      {/* What is Wellness Protocol */}
      <div className="max-w-7xl mx-auto px-4 py-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-800 dark:text-gray-200">
              What is the Wellness Protocol?
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 mb-6">
              Our Wellness Protocol is a comprehensive, evidence-based approach that addresses the root causes of lifestyle disorders. 
              Unlike conventional treatments that merely manage symptoms, our protocol focuses on cellular regeneration, 
              metabolic optimization, and sustainable lifestyle changes.
            </p>
            <div className="space-y-4">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle className="text-green-500 flex-shrink-0" size={20} />
                  <span className="text-gray-700 dark:text-gray-300">{benefit}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 p-8 rounded-2xl">
            <h3 className="text-2xl font-bold mb-6 text-gray-800 dark:text-gray-200">
              Protocol Foundations
            </h3>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="bg-orange-500 text-white p-2 rounded-lg">
                  <Award size={20} />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Cellular Nutrition</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Optimizing nutrient delivery at the cellular level for maximum absorption and utilization.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="bg-orange-500 text-white p-2 rounded-lg">
                  <Users size={20} />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Metabolic Reset</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Restoring optimal metabolic function through targeted interventions and lifestyle modifications.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="bg-orange-500 text-white p-2 rounded-lg">
                  <Clock size={20} />
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800 dark:text-gray-200 mb-2">Sustainable Habits</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Building long-term wellness habits that support continued health and vitality.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Protocol Steps */}
      <div className="bg-gray-50 dark:bg-gray-900 py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-800 dark:text-gray-200">
              Your 12-Week Journey
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Our structured approach ensures steady progress and lasting results through four distinct phases.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {protocolSteps.map((step, index) => (
              <div key={index} className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg relative">
                <div className="text-4xl font-bold text-orange-500 mb-4">{step.step}</div>
                <h3 className="text-xl font-semibold mb-3 text-gray-800 dark:text-gray-200">{step.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">{step.description}</p>
                <div className="bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 px-3 py-1 rounded-full text-sm font-medium">
                  {step.duration}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Testimonials */}
      <div className="max-w-7xl mx-auto px-4 py-20">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-800 dark:text-gray-200">
            Real Results from Real People
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            See how our Wellness Protocol has transformed lives and reversed chronic conditions.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg">
              <div className="mb-4">
                <h4 className="font-semibold text-gray-800 dark:text-gray-200">{testimonial.name}</h4>
                <p className="text-sm text-orange-600 dark:text-orange-400">{testimonial.condition}</p>
              </div>
              <div className="bg-green-50 dark:bg-green-900/20 p-3 rounded-lg mb-4">
                <p className="text-sm font-medium text-green-700 dark:text-green-400">{testimonial.result}</p>
              </div>
              <p className="text-gray-600 dark:text-gray-400 italic">"{testimonial.quote}"</p>
            </div>
          ))}
        </div>
      </div>

      <CTABanner onOpenBooking={onOpenBooking} />
    </div>
  );
};

export default WellnessProtocolPage;