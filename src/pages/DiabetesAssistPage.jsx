import React from 'react';
import { Heart, TrendingDown, Shield, Clock, CheckCircle, Star, ArrowRight, Phone } from 'lucide-react';
import CTABanner from '../components/CTABanner';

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
      <div className="bg-gradient-to-br from-red-50 to-red-100 dark:from-red-900/20 dark:to-red-800/20">
        <div className="max-w-7xl mx-auto px-4 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-6xl font-bold mb-6 text-gray-800 dark:text-gray-200">
                Diabetes Assist Program
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-400 mb-8">
                Reverse Type 2 diabetes naturally and manage Type 1 diabetes optimally with our comprehensive, 
                medically-supervised program that has helped thousands achieve normal blood sugar levels.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button 
                  onClick={onOpenBooking}
                  className="bg-red-500 text-white px-8 py-4 rounded-lg font-semibold hover:bg-red-600 transition-colors flex items-center justify-center gap-2"
                >
                  Start Your Reversal Journey <ArrowRight size={20} />
                </button>
                <button className="border-2 border-red-500 text-red-600 dark:text-red-400 px-8 py-4 rounded-lg font-semibold hover:bg-red-500 hover:text-white transition-colors flex items-center justify-center gap-2">
                  <Phone size={20} /> Free Consultation
                </button>
              </div>
            </div>
            <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-xl">
              <h3 className="text-2xl font-bold mb-6 text-gray-800 dark:text-gray-200">Program Highlights</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <CheckCircle className="text-green-500" size={20} />
                  <span className="text-gray-700 dark:text-gray-300">Medically supervised diabetes reversal</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="text-green-500" size={20} />
                  <span className="text-gray-700 dark:text-gray-300">Natural blood sugar normalization</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="text-green-500" size={20} />
                  <span className="text-gray-700 dark:text-gray-300">Medication reduction protocols</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="text-green-500" size={20} />
                  <span className="text-gray-700 dark:text-gray-300">Complication prevention strategies</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="text-green-500" size={20} />
                  <span className="text-gray-700 dark:text-gray-300">Lifetime support and maintenance</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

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
        <div className="bg-gradient-to-r from-red-500 to-red-600 text-white rounded-2xl p-8 md:p-12 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            24/7 Emergency Diabetes Support
          </h2>
          <p className="text-xl mb-8 text-red-100">
            Never face a diabetes emergency alone. Our medical team is available around the clock 
            to provide immediate guidance and support when you need it most.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-red-600 px-8 py-4 rounded-lg font-semibold hover:bg-red-50 transition-colors flex items-center justify-center gap-2">
              <Phone size={20} /> Emergency Hotline
            </button>
            <button 
              onClick={onOpenBooking}
              className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-red-600 transition-colors"
            >
              Join Program Today
            </button>
          </div>
        </div>
      </div>

      <CTABanner onOpenBooking={onOpenBooking} />
    </div>
  );
};

export default DiabetesAssistPage;