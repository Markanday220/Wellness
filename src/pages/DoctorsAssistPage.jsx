import React from 'react';
import DoctorsAssist from '../components/DoctorsAssist';
import WOW from '../components/WOW';
import AdvisoryBoard from '../components/AdvisoryBoard';
import Testimonials from '../components/Testimonials';
import CTABanner from '../components/CTABanner';

const DoctorsAssistPage = ({ onOpenBooking }) => {
  return (
    <div className="pt-20">
      <div className="max-w-7xl mx-auto px-4 py-16">
        <h1 className="text-4xl md:text-6xl font-bold text-center mb-8 text-gray-800 dark:text-gray-200">
          Doctors Assist Program
        </h1>
        <p className="text-lg text-center mb-16 text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
          Professional medical support and guidance for your wellness journey with expert healthcare providers.
        </p>
      </div>
      <DoctorsAssist onOpenBooking={onOpenBooking} />
      <WOW />
      <AdvisoryBoard />
      <Testimonials />
      <CTABanner onOpenBooking={onOpenBooking} />
    </div>
  );
};

export default DoctorsAssistPage;