import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import BookingModal from './components/BookingModal';

// Import page components
import HomePage from './pages/HomePage';
import LifestyleDisordersPage from './pages/LifestyleDisordersPage';
import ProgramsPage from './pages/ProgramsPage';
import DoctorsAssistPage from './pages/DoctorsAssistPage';
import SoleusActivationPage from './pages/SoleusActivationPage';
import WellnessProtocolPage from './pages/WellnessProtocolPage';
import DiabetesAssistPage from './pages/DiabetesAssistPage';
import JointPainPage from './pages/JointPainPage';
import ThyroidPage from './pages/ThyroidPage';
import CholesterolPage from './pages/CholesterolPage';

function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  return (
    <Router>
      <div className="bg-brand-cream selection:bg-brand-gold/30 selection:text-brand-dark">
        <Navbar onOpenBooking={() => setIsBookingOpen(true)} />
        <main>
          <Routes>
            <Route path="/" element={<HomePage onOpenBooking={() => setIsBookingOpen(true)} />} />
            <Route path="/lifestyle-disorders" element={<LifestyleDisordersPage onOpenBooking={() => setIsBookingOpen(true)} />} />
            <Route path="/joint-pain" element={<JointPainPage onOpenBooking={() => setIsBookingOpen(true)} />} />
            <Route path="/thyroid" element={<ThyroidPage onOpenBooking={() => setIsBookingOpen(true)} />} />
            <Route path="/programs" element={<ProgramsPage onOpenBooking={() => setIsBookingOpen(true)} />} />
            <Route path="/doctors-assist" element={<DoctorsAssistPage onOpenBooking={() => setIsBookingOpen(true)} />} />
            <Route path="/soleus-activation" element={<SoleusActivationPage onOpenBooking={() => setIsBookingOpen(true)} />} />
            <Route path="/wellness-protocol" element={<WellnessProtocolPage onOpenBooking={() => setIsBookingOpen(true)} />} />
            <Route path="/diabetes-assist" element={<DiabetesAssistPage onOpenBooking={() => setIsBookingOpen(true)} />} />
            <Route path="/cholesterol" element={<CholesterolPage onOpenBooking={() => setIsBookingOpen(true)} />} />
          </Routes>
        </main>
        <Footer />
        
        <BookingModal 
          isOpen={isBookingOpen} 
          onClose={() => setIsBookingOpen(false)} 
        />
      </div>
    </Router>
  );
}

export default App;
