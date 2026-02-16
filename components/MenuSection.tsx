
import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion, AnimatePresence } from 'framer-motion';
import { GoogleGenAI } from "@google/genai";

gsap.registerPlugin(ScrollTrigger);

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

interface MenuItemProps {
  title: string;
  description: string;
  price: string;
  image: string;
  index: number;
}

const MenuItem: React.FC<MenuItemProps> = ({ title, description, price, image, index }) => {
  const itemRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const [pairing, setPairing] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(imgRef.current, {
        scrollTrigger: {
          trigger: itemRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
        y: -100,
        ease: "none",
      });

      gsap.from(textRef.current, {
        scrollTrigger: {
          trigger: itemRef.current,
          start: "top 90%",
          end: "top 70%",
          toggleActions: "play none none reverse"
        },
        opacity: 0,
        y: 50,
        duration: 1,
        ease: "power3.out"
      });
    }, itemRef);

    return () => ctx.revert();
  }, []);

  const consultSommelier = async () => {
    if (pairing) return;
    setIsLoading(true);
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `As a Martian Sommelier at the luxury restaurant "Valles View", suggest a unique, futuristic drink pairing for this dish: "${title} - ${description}". Keep it under 30 words and very immersive/sci-fi.`,
      });
      setPairing(response.text || "A chilled synthetic 'Red Dust' infusion.");
    } catch (error) {
      setPairing("An aged hydroponic Cabernet.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div ref={itemRef} className={`flex flex-col md:flex-row items-center gap-16 mb-48 md:mb-80 ${index % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}>
      <div className="w-full md:w-1/2 relative">
        <div className="aspect-[4/5] overflow-hidden rounded-none shadow-2xl shadow-black/50">
          <img 
            ref={imgRef}
            src={image} 
            alt={title}
            className="w-full h-full object-cover grayscale brightness-75 hover:grayscale-0 hover:brightness-100 transition-all duration-1000 scale-110"
          />
        </div>
        <div className="absolute -bottom-6 -right-6 md:-right-12 w-32 h-32 md:w-48 md:h-48 z-10 pointer-events-none">
          <div className="w-full h-full border border-[#FFBF00]/30 rounded-full animate-spin-slow" />
        </div>
      </div>

      <div ref={textRef} className="w-full md:w-1/2 text-left px-4">
        <span className="text-[#CC4E3C] font-bold text-xs tracking-[0.5em] uppercase mb-4 block">Selection {index + 1}</span>
        <h3 className="text-5xl md:text-7xl font-bold text-white mb-8 wide-sans italic">{title}</h3>
        <p className="text-white/60 text-lg md:text-xl mb-10 leading-relaxed font-light max-w-lg">
          {description}
        </p>
        
        <div className="flex flex-col gap-8">
          <div className="flex items-center gap-8">
            <span className="text-[#FFBF00] text-3xl font-bold wide-sans tracking-tighter">{price}</span>
            <div className="h-[1px] flex-grow bg-white/10" />
          </div>

          <div className="relative">
            <button 
              onClick={consultSommelier}
              disabled={isLoading}
              className="text-[10px] tracking-[0.3em] font-bold text-white/40 uppercase hover:text-[#FFBF00] transition-colors flex items-center gap-3 group"
            >
              <span className="w-8 h-[1px] bg-white/20 group-hover:bg-[#FFBF00] group-hover:w-12 transition-all" />
              {isLoading ? 'ANALYZING PALATE...' : pairing ? 'SOMMELIER RECOMMENDATION' : 'CONSULT AI SOMMELIER'}
            </button>
            
            <AnimatePresence>
              {pairing && (
                <motion.p 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-4 text-[#FFBF00] text-sm italic font-light max-w-xs leading-relaxed border-l border-[#FFBF00]/30 pl-4"
                >
                  {pairing}
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
};

export const MenuSection: React.FC = () => {
  const menuItems = [
    {
      title: "Dust Crust Soba",
      description: "Organic Martian buckwheat hand-pressed with pulverized meteorite salt and aged in oxygen-rich chambers.",
      price: "0.12 BTC",
      image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Regolith Risotto",
      description: "Simulated earth-soil rice varieties, slow-cooked in subterranean spring water from the Tharsis volcanic plateau.",
      price: "0.08 BTC",
      image: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Solar Flare Sorbet",
      description: "Infused with distilled ozone and garnished with ionized gold flakes. Served at precisely -120°C.",
      price: "0.05 BTC",
      image: "https://images.unsplash.com/photo-1579954115545-a95591f28be0?auto=format&fit=crop&q=80&w=800"
    }
  ];

  return (
    <section id="menu" className="relative z-10 py-40 bg-[#0D0D0D]">
      <div className="container mx-auto px-6">
        <div className="mb-48 flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1 }}
          >
            <h2 className="text-[#CC4E3C] text-sm font-bold tracking-[0.6em] mb-6 wide-sans">THE CURATED EXPERIENCE</h2>
            <p className="text-white text-5xl md:text-9xl font-bold wide-sans uppercase leading-[0.9] tracking-tighter">
              FORGED IN THE <br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FFBF00] to-[#CC4E3C]">CRIMSON</span> CANYON
            </p>
          </motion.div>
        </div>
        
        <div className="max-w-7xl mx-auto">
          {menuItems.map((item, idx) => (
            <MenuItem key={idx} {...item} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
};
