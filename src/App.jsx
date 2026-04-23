import React, { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import About from './components/About';
import Protocol from './components/Protocol';
import CellularHealth from './components/CellularHealth';
import Disorders from './components/Disorders';
import Programs from './components/Programs';
import DeepDetox from './components/DeepDetox';
import AlkalineWater from './components/AlkalineWater';
import Yoga from './components/Yoga';
import WOW from './components/WOW';
import DoctorsAssist from './components/DoctorsAssist';
import AdvisoryBoard from './components/AdvisoryBoard';
import Testimonials from './components/Testimonials';
import Quotes from './components/Quotes';
import CTABanner from './components/CTABanner';
import Footer from './components/Footer';
import BookingModal from './components/BookingModal';

function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  // Smooth scroll for anchor links
  useEffect(() => {
    const handleClick = (e) => {
      const targetId = e.target.getAttribute('href');
      if (targetId?.startsWith('#')) {
        e.preventDefault();
        const element = document.querySelector(targetId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }
    };

    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, []);

  return (
    <div className="bg-brand-cream selection:bg-brand-gold/30 selection:text-brand-dark">
      <Navbar onOpenBooking={() => setIsBookingOpen(true)} />
      <main>
        <Hero onOpenBooking={() => setIsBookingOpen(true)} />
        <Stats />
        <About />
        <Protocol />
        <CellularHealth />
        <Programs onOpenBooking={() => setIsBookingOpen(true)} />
        <DeepDetox />
        <AlkalineWater />
        <Yoga />
        <WOW />
        <DoctorsAssist onOpenBooking={() => setIsBookingOpen(true)} />
        <AdvisoryBoard />
        <Testimonials />
        <Quotes />
        <CTABanner onOpenBooking={() => setIsBookingOpen(true)} />
      </main>
      <Footer />
      
      <BookingModal 
        isOpen={isBookingOpen} 
        onClose={() => setIsBookingOpen(false)} 
      />
    </div>
  );
}

export default App;
