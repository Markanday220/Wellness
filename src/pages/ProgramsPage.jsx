import React from 'react';
import Programs from '../components/Programs';
import Yoga from '../components/Yoga';
import CTABanner from '../components/CTABanner';

const ProgramsPage = ({ onOpenBooking }) => {
  return (
    <div className="pt-20">
      <div className="max-w-7xl mx-auto px-4 py-16">
        <h1 className="text-4xl md:text-6xl font-bold text-center mb-8 text-gray-800 dark:text-gray-200">
          Wellness Programs
        </h1>
        <p className="text-lg text-center mb-16 text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
          Structured programs designed to reverse lifestyle disorders and optimize your health naturally.
        </p>
      </div>
      <Programs onOpenBooking={onOpenBooking} />
      <Yoga />
      <CTABanner onOpenBooking={onOpenBooking} />
    </div>
  );
};

export default ProgramsPage;