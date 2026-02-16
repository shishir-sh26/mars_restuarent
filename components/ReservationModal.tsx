
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface ReservationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ReservationModal: React.FC<ReservationModalProps> = ({ isOpen, onClose }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/90 backdrop-blur-xl"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-2xl bg-[#0D0D0D] border border-white/10 p-12 overflow-hidden"
          >
            {/* Background elements */}
            <div className="absolute top-0 right-0 p-8 text-[120px] font-black wide-sans italic text-white/[0.03] pointer-events-none select-none">
              BOOK
            </div>

            <div className="relative z-10">
              <div className="flex justify-between items-start mb-12">
                <div>
                  <h2 className="text-4xl font-bold text-white wide-sans mb-2">SECURE YOUR DESCENT</h2>
                  <p className="text-[#CC4E3C] text-xs font-bold tracking-[0.4em] uppercase">Limited Slots Per Sol Cycle</p>
                </div>
                <button 
                  onClick={onClose}
                  className="text-white/40 hover:text-white transition-colors uppercase text-[10px] tracking-[0.2em]"
                >
                  Close [ESC]
                </button>
              </div>

              <form className="space-y-8" onSubmit={(e) => { e.preventDefault(); alert("Manifest Transmitted to Orbital Relay."); onClose(); }}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-[10px] text-white/40 uppercase tracking-widest block font-bold">Party Size</label>
                    <select className="w-full bg-transparent border-b border-white/20 text-white py-2 focus:border-[#FFBF00] outline-none transition-colors">
                      <option className="bg-[#0D0D0D]">1 Traveler</option>
                      <option className="bg-[#0D0D0D]">2 Travelers</option>
                      <option className="bg-[#0D0D0D]">4 Travelers (V.I.P)</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] text-white/40 uppercase tracking-widest block font-bold">Target Sol</label>
                    <input type="date" className="w-full bg-transparent border-b border-white/20 text-white py-2 focus:border-[#FFBF00] outline-none transition-colors" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] text-white/40 uppercase tracking-widest block font-bold">Shuttle Landing Hub</label>
                  <input placeholder="Terminal Alpha, Hub Prime..." className="w-full bg-transparent border-b border-white/20 text-white py-2 focus:border-[#FFBF00] outline-none transition-colors placeholder:text-white/10" />
                </div>

                <button 
                  type="submit"
                  className="w-full py-5 bg-[#CC4E3C] text-white font-bold wide-sans text-xs tracking-[0.5em] hover:bg-[#FFBF00] hover:text-[#0D0D0D] transition-all duration-500 mt-8"
                >
                  TRANSMIT REQUEST
                </button>
              </form>

              <p className="mt-8 text-[10px] text-white/20 text-center uppercase tracking-widest">
                All bookings subject to atmospheric conditions and shuttle availability.
              </p>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
