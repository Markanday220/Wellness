import React from 'react';
import Disorders from '../components/Disorders';
import DeepDetox from '../components/DeepDetox';
import AlkalineWater from '../components/AlkalineWater';
import CTABanner from '../components/CTABanner';

const LifestyleDisordersPage = ({ onOpenBooking }) => {
  return (
    <div className="pt-20">
      <div className="max-w-7xl mx-auto px-4 py-16">
        <h1 className="text-4xl md:text-6xl font-bold text-center mb-8 text-gray-800 dark:text-gray-200">
          Lifestyle Disorders
        </h1>
        <p className="text-lg text-center mb-16 text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
          Comprehensive solutions for modern lifestyle-related health challenges through natural wellness protocols.
        </p>
      </div>
      <Disorders />
      <DeepDetox />
      <AlkalineWater />
      <CTABanner onOpenBooking={onOpenBooking} />
    </div>
  );
};

export default LifestyleDisordersPage;