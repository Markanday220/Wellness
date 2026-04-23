import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, User, Mail, Phone, MessageSquare, ArrowRight, Sparkles } from 'lucide-react';

const BookingModal = ({ isOpen, onClose }) => {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      onClose();
    }, 3000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-md z-[100] cursor-pointer"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed inset-0 m-auto w-[calc(100%-2rem)] md:w-full max-w-xl h-fit max-h-[90vh] z-[101] overflow-hidden"
          >
            <div className="bg-brand-cream dark:bg-brand-dark rounded-[3rem] shadow-2xl border border-brand-gold/10 overflow-hidden relative">
              
              {/* Header Visual */}
              <div className="h-24 bg-brand-gold relative flex items-center justify-center">
                 <div className="absolute inset-0 opacity-20 pointer-events-none grain" />
                 <Calendar size={40} className="text-brand-dark" />
                 <button 
                  onClick={onClose}
                  className="absolute top-6 right-6 p-2 bg-brand-dark/10 rounded-full hover:bg-brand-dark/20 transition-colors"
                 >
                   <X size={20} className="text-brand-dark" />
                 </button>
              </div>

              <div className="p-8 md:p-12 overflow-y-auto max-h-[calc(90vh-96px)]">
                {!isSubmitted ? (
                  <>
                    <h2 className="text-3xl font-display font-medium text-brand-dark dark:text-brand-cream mb-2">Book Your Consultation</h2>
                    <p className="text-brand-text/60 dark:text-brand-stone/60 text-sm mb-8">Start your journey towards cellular rejuvenation and longevity today.</p>

                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Name Input */}
                        <div className="space-y-2">
                           <label className="text-xs uppercase tracking-widest font-bold text-brand-gold">Full Name</label>
                           <div className="relative">
                              <User size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-gold/40" />
                              <input 
                                type="text"
                                required
                                placeholder="Aarav Sharma"
                                className="w-full bg-white dark:bg-white/5 border border-brand-stone dark:border-white/10 rounded-xl py-3 pl-12 pr-4 text-brand-dark dark:text-brand-cream focus:border-brand-gold transition-all outline-none"
                              />
                           </div>
                        </div>

                        {/* Email Input */}
                        <div className="space-y-2">
                           <label className="text-xs uppercase tracking-widest font-bold text-brand-gold">Email Address</label>
                           <div className="relative">
                              <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-gold/40" />
                              <input 
                                type="email"
                                required
                                placeholder="aarav@wellpro.one"
                                className="w-full bg-white dark:bg-white/5 border border-brand-stone dark:border-white/10 rounded-xl py-3 pl-12 pr-4 text-brand-dark dark:text-brand-cream focus:border-brand-gold transition-all outline-none"
                              />
                           </div>
                        </div>
                      </div>

                      {/* Phone Input */}
                      <div className="space-y-2">
                         <label className="text-xs uppercase tracking-widest font-bold text-brand-gold">WhatsApp Number</label>
                         <div className="relative">
                            <Phone size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-gold/40" />
                            <input 
                              type="tel"
                              required
                              placeholder="+91 98765 43210"
                              className="w-full bg-white dark:bg-white/5 border border-brand-stone dark:border-white/10 rounded-xl py-3 pl-12 pr-4 text-brand-dark dark:text-brand-cream focus:border-brand-gold transition-all outline-none"
                            />
                         </div>
                      </div>

                      {/* Program Select */}
                      <div className="space-y-2">
                         <label className="text-xs uppercase tracking-widest font-bold text-brand-gold">Interested Program</label>
                         <select className="w-full bg-white dark:bg-white/5 border border-brand-stone dark:border-white/10 rounded-xl py-3 px-4 text-brand-dark dark:text-brand-cream focus:border-brand-gold transition-all outline-none appearance-none cursor-pointer">
                            <option>Diabetes Reversal</option>
                            <option>Weight Loss</option>
                            <option>Cholesterol Reversal</option>
                            <option>PCOD/Hormonal Balance</option>
                            <option>The Happy Life</option>
                         </select>
                      </div>

                      {/* Message */}
                      <div className="space-y-2">
                         <label className="text-xs uppercase tracking-widest font-bold text-brand-gold">Brief Message (Optional)</label>
                         <div className="relative">
                            <MessageSquare size={18} className="absolute left-4 top-4 text-brand-gold/40" />
                            <textarea 
                              rows="3"
                              placeholder="Tell us about your health goals..."
                              className="w-full bg-white dark:bg-white/5 border border-brand-stone dark:border-white/10 rounded-xl py-3 pl-12 pr-4 text-brand-dark dark:text-brand-cream focus:border-brand-gold transition-all outline-none resize-none"
                            ></textarea>
                         </div>
                      </div>

                      {/* Submit Button */}
                      <button 
                        type="submit"
                        className="w-full bg-brand-gold hover:bg-brand-goldLight text-brand-dark py-4 rounded-xl font-bold transition-all shadow-xl flex items-center justify-center gap-3 transform hover:scale-[1.02]"
                      >
                        Confirm Booking
                        <ArrowRight size={20} />
                      </button>
                    </form>
                  </>
                ) : (
                  <div className="py-12 text-center">
                    <motion.div 
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="w-20 h-20 bg-brand-gold/20 rounded-full flex items-center justify-center mx-auto mb-6"
                    >
                      <Sparkles size={40} className="text-brand-gold" />
                    </motion.div>
                    <h2 className="text-3xl font-display font-medium text-brand-dark dark:text-brand-cream mb-4">Request Received!</h2>
                    <p className="text-brand-text/60 dark:text-brand-stone/60 leading-relaxed max-w-sm mx-auto">
                      A wellness advisor will reach out to you via WhatsApp within the next 24 hours.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default BookingModal;
