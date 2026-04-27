import React from 'react';
import CTABanner from '../components/CTABanner';

const SoleusActivationPage = ({ onOpenBooking }) => {
  return (
    <div className="pt-20">
      <div className="max-w-7xl mx-auto px-4 py-16">
        <h1 className="text-4xl md:text-6xl font-bold text-center mb-8 text-gray-800 dark:text-gray-200">
          Soleus Activation
        </h1>
        <p className="text-lg text-center mb-16 text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
          Revolutionary muscle activation technique for enhanced metabolic health and glucose regulation.
        </p>
        
        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h2 className="text-3xl font-bold mb-6 text-gray-800 dark:text-gray-200">
              What is Soleus Activation?
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              The soleus muscle, often called the "second heart," plays a crucial role in metabolic health. 
              Our Soleus Activation protocol helps optimize glucose metabolism and improve overall health markers.
            </p>
            <ul className="space-y-3 text-gray-600 dark:text-gray-400">
              <li className="flex items-center">
                <span className="w-2 h-2 bg-orange-500 rounded-full mr-3"></span>
                Improves glucose regulation
              </li>
              <li className="flex items-center">
                <span className="w-2 h-2 bg-orange-500 rounded-full mr-3"></span>
                Enhances metabolic efficiency
              </li>
              <li className="flex items-center">
                <span className="w-2 h-2 bg-orange-500 rounded-full mr-3"></span>
                Supports cardiovascular health
              </li>
              <li className="flex items-center">
                <span className="w-2 h-2 bg-orange-500 rounded-full mr-3"></span>
                Easy to implement daily
              </li>
            </ul>
          </div>
          <div className="bg-gradient-to-br from-orange-100 to-orange-200 dark:from-orange-900/20 dark:to-orange-800/20 p-8 rounded-2xl">
            <h3 className="text-2xl font-bold mb-4 text-gray-800 dark:text-gray-200">
              Program Benefits
            </h3>
            <div className="space-y-4">
              <div className="bg-white dark:bg-gray-800 p-4 rounded-lg">
                <h4 className="font-semibold text-gray-800 dark:text-gray-200">Metabolic Boost</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">Increase glucose uptake by up to 52%</p>
              </div>
              <div className="bg-white dark:bg-gray-800 p-4 rounded-lg">
                <h4 className="font-semibold text-gray-800 dark:text-gray-200">Simple Protocol</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">Just 15 minutes daily activation</p>
              </div>
              <div className="bg-white dark:bg-gray-800 p-4 rounded-lg">
                <h4 className="font-semibold text-gray-800 dark:text-gray-200">Proven Results</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">Backed by scientific research</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <CTABanner onOpenBooking={onOpenBooking} />
    </div>
  );
};

export default SoleusActivationPage;