
import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';

gsap.registerPlugin(ScrollTrigger);

export const Hero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const skyRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const citiesRef = useRef<HTMLDivElement>(null);
  const venusRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Surface Descent (Scaling up and blurring to reveal the "interior" valley)
      gsap.to(bgRef.current, {
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
        scale: 4,
        filter: "blur(40px)",
        y: "30%",
        opacity: 0.1,
        ease: "none"
      });

      // 2. Sky Evolution (Atmospheric shift from Rust to Deep Space)
      gsap.to(skyRef.current, {
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
        backgroundColor: "#030205",
        opacity: 1,
        ease: "none"
      });

      // 3. Venus Movement (Rising and brightening as the day turns to night)
      gsap.fromTo(venusRef.current, 
        { 
          x: "10vw", 
          y: "30vh", 
          opacity: 0, 
          scale: 0.2 
        },
        {
          scrollTrigger: {
            trigger: containerRef.current,
            start: "10% top",
            end: "bottom top",
            scrub: 2,
          },
          x: "75vw",
          y: "-70vh",
          scale: 2,
          opacity: 1,
          ease: "power1.inOut"
        }
      );

      // 4. Colony Lights reveal (The hidden life of Valles Marineris)
      gsap.to(citiesRef.current, {
        scrollTrigger: {
          trigger: containerRef.current,
          start: "40% top",
          end: "100% top",
          scrub: 0.5,
        },
        opacity: 0.9,
        scale: 1.15,
        ease: "none"
      });

      // 5. Hero Text - Cinematic Perspective Shift
      gsap.to(textRef.current, {
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "50% top",
          scrub: true,
        },
        scale: 0.6,
        y: -400,
        z: -1000,
        opacity: 0,
        ease: "power2.in"
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative h-[400vh] w-full bg-[#CC4E3C] perspective-1000">
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
        
        {/* Layer 0: Sky Evolution */}
        <div ref={skyRef} className="absolute inset-0 bg-[#CC4E3C] z-0 transition-colors duration-1000" />
        
        {/* Layer 1: Moving Celestial Body (Venus) */}
        <div 
          ref={venusRef}
          className="absolute bottom-0 left-0 w-12 h-12 md:w-20 md:h-20 rounded-full z-[1] venus-orb"
        />

        {/* Layer 2: Deep Space Stars */}
        <div className="absolute inset-0 z-[1] opacity-25 pointer-events-none" 
             style={{ backgroundImage: `radial-gradient(1.5px 1.5px at 15% 25%, #fff, transparent), radial-gradient(1px 1px at 85% 75%, #fff, transparent), radial-gradient(2px 2px at 45% 15%, #fff, transparent)` }}>
        </div>

        {/* Layer 3: Martian Surface (The Foundation) */}
        <div 
          ref={bgRef}
          className="absolute inset-0 bg-cover bg-bottom z-[2] mix-blend-multiply opacity-80"
          style={{ 
            backgroundImage: `url('https://images.unsplash.com/photo-1614728894747-a83421e2b9c9?auto=format&fit=crop&q=80&w=2560')`,
            backgroundPosition: 'center 95%'
          }}
        />

        {/* Layer 4: Interactive Colony Lights */}
        <div 
          ref={citiesRef}
          className="absolute inset-0 z-[3] opacity-0 pointer-events-none mix-blend-screen"
        >
          {[...Array(25)].map((_, i) => (
            <motion.div 
              key={i}
              className="absolute bg-[#FFBF00] rounded-full"
              style={{
                width: Math.random() * 5 + 1 + 'px',
                height: Math.random() * 5 + 1 + 'px',
                left: Math.random() * 90 + 5 + '%',
                top: Math.random() * 15 + 75 + '%',
                boxShadow: '0 0 12px 2px #FFBF00',
              }}
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{ duration: Math.random() * 4 + 2, repeat: Infinity }}
            />
          ))}
        </div>

        {/* Layer 5: Hero Content */}
        <div ref={textRef} className="relative z-10 text-center px-4" style={{ transformStyle: 'preserve-3d' }}>
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <h2 className="text-[#FFBF00] text-xs md:text-sm mb-8 font-bold tracking-[1em] wide-sans">
              SOL 1,284 · SECTOR 7G
            </h2>
            <h1 className="text-7xl md:text-[16rem] font-bold text-white mb-8 leading-[0.7] wide-sans italic tracking-tighter">
              VALLES<br />VIEW
            </h1>
            <p className="text-white/60 max-w-2xl mx-auto text-sm md:text-lg tracking-[0.4em] uppercase font-light">
              Gastronomy Beyond the Horizon.
            </p>
          </motion.div>
        </div>

        {/* Scroll Call-to-Action */}
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-6">
          <span className="text-[10px] text-[#FFBF00] uppercase tracking-[0.6em] font-bold">Initiate Descent</span>
          <div className="w-[1px] h-24 bg-gradient-to-b from-[#FFBF00] to-transparent overflow-hidden">
            <motion.div 
              className="w-full h-full bg-[#FFBF00]"
              animate={{ y: ["-100%", "100%"] }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            />
          </div>
        </div>
      </div>
    </section>
  );
};
