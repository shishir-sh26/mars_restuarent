
import React from 'react';
import { motion } from 'framer-motion';

export const Atmosphere: React.FC = () => {
  return (
    <>
      <div className="noise-overlay" />
      <div className="fixed inset-0 pointer-events-none z-[50] overflow-hidden">
        {/* Animated Dust Particles */}
        <svg className="w-full h-full opacity-20" viewBox="0 0 100 100" preserveAspectRatio="none">
          {[...Array(20)].map((_, i) => (
            <motion.circle
              key={i}
              r={Math.random() * 0.15 + 0.05}
              fill="#CC4E3C"
              initial={{ 
                cx: Math.random() * 100, 
                cy: Math.random() * 100,
                opacity: Math.random()
              }}
              animate={{
                cx: [null, Math.random() * 100],
                cy: [null, Math.random() * 100],
                opacity: [0.1, 0.4, 0.1]
              }}
              transition={{
                duration: Math.random() * 20 + 20,
                repeat: Infinity,
                ease: "linear"
              }}
            />
          ))}
        </svg>
      </div>
    </>
  );
};
