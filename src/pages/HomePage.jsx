import React from 'react';
import Hero from '../components/Hero';
import Stats from '../components/Stats';
import About from '../components/About';
import Protocol from '../components/Protocol';
import CellularHealth from '../components/CellularHealth';
import CTABanner from '../components/CTABanner';

const HomePage = ({ onOpenBooking }) => {
  return (
    <div>
      <Hero onOpenBooking={onOpenBooking} />
      <Stats />
      <About />
      <Protocol />
      <CellularHealth />
      <CTABanner onOpenBooking={onOpenBooking} />
    </div>
  );
};

export default HomePage;