
import React from 'react';
import { motion } from 'framer-motion';

interface NavbarProps {
  onReserveClick: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onReserveClick }) => {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-[100] px-8 py-8 flex justify-between items-center mix-blend-difference">
      <motion.div 
        className="flex items-center gap-3 group cursor-pointer"
        whileHover={{ scale: 1.05 }}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        <div className="w-12 h-12 border border-white/20 rounded-full flex items-center justify-center overflow-hidden group-hover:border-[#CC4E3C] transition-colors">
            <div className="w-8 h-[1px] bg-[#FFBF00] rotate-45 group-hover:rotate-[225deg] transition-transform duration-700" />
        </div>
        <span className="text-white font-bold wide-sans text-xs tracking-[0.4em] hidden md:block">VALLES VIEW</span>
      </motion.div>

      <div className="flex gap-8 md:gap-16 items-center">
        {['Gallery', 'Menu'].map((item) => (
          <button
            key={item}
            onClick={() => scrollToSection(item.toLowerCase())}
            className="text-white text-[10px] uppercase tracking-[0.4em] font-bold hover:text-[#FFBF00] transition-colors opacity-60 hover:opacity-100 cursor-pointer"
          >
            {item}
          </button>
        ))}
        <motion.button
          onClick={onReserveClick}
          className="px-6 py-2 border border-[#FFBF00] text-[#FFBF00] text-[10px] uppercase tracking-[0.3em] font-bold hover:bg-[#FFBF00] hover:text-[#0D0D0D] transition-all"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Reserve
        </motion.button>
      </div>
    </nav>
  );
};
