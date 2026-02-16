
import React, { useState } from 'react';
import { Hero } from './components/Hero';
import { MenuSection } from './components/MenuSection';
import { GallerySection } from './components/GallerySection';
import { Atmosphere } from './components/Atmosphere';
import { SmoothScroll } from './components/SmoothScroll';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ReservationModal } from './components/ReservationModal';

const App: React.FC = () => {
  const [isModalOpen, setModalOpen] = useState(false);

  return (
    <SmoothScroll>
      <Atmosphere />
      <Navbar onReserveClick={() => setModalOpen(true)} />
      
      <main className="relative z-10">
        <Hero />
        <GallerySection />
        <MenuSection />
        
        <div className="h-screen flex flex-col items-center justify-center bg-[#0D0D0D] px-4">
          <h2 className="text-4xl md:text-6xl font-bold text-white text-center max-w-4xl leading-tight wide-sans">
            DINING AT THE EDGE OF THE <span className="text-[#CC4E3C]">RED HORIZON</span>.
          </h2>
          <button 
            onClick={() => setModalOpen(true)}
            className="mt-12 px-10 py-4 bg-transparent border-2 border-[#FFBF00] text-[#FFBF00] font-bold wide-sans hover:bg-[#FFBF00] hover:text-[#0D0D0D] transition-all duration-300 tracking-[0.2em]"
          >
            SECURE YOUR SOL
          </button>
        </div>
        
        <Footer />
      </main>

      <ReservationModal isOpen={isModalOpen} onClose={() => setModalOpen(false)} />
    </SmoothScroll>
  );
};

export default App;
