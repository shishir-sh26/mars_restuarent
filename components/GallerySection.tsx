
import React from 'react';
import { motion } from 'framer-motion';

export const GallerySection: React.FC = () => {
  const images = [
    { url: "https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80&w=800", label: "Atmospheric Dining" },
    { url: "https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&q=80&w=800", label: "Ionized Cocktails" },
    { url: "https://images.unsplash.com/photo-1551218808-94e220e084d2?auto=format&fit=crop&q=80&w=800", label: "Hydroponic Garden" },
    { url: "https://images.unsplash.com/photo-1534422298391-e4f8c170db76?auto=format&fit=crop&q=80&w=800", label: "Canyon View Suite" }
  ];

  return (
    <section id="gallery" className="relative z-10 py-32 bg-[#0D0D0D]">
      <div className="container mx-auto px-6">
        <div className="mb-24">
          <h2 className="text-[#CC4E3C] text-sm font-bold tracking-[0.6em] mb-4 wide-sans">VISUAL MANIFEST</h2>
          <p className="text-white text-4xl md:text-6xl font-bold wide-sans uppercase leading-tight">
            THE ART OF THE <span className="text-[#FFBF00]">RELICT</span>.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16">
          {images.map((img, idx) => (
            <motion.div 
              key={idx}
              className="relative group cursor-crosshair overflow-hidden"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
            >
              <div className="aspect-[16/10] overflow-hidden grayscale hover:grayscale-0 transition-all duration-700">
                <motion.img 
                  src={img.url} 
                  alt={img.label}
                  className="w-full h-full object-cover scale-110 group-hover:scale-100 transition-transform duration-1000"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-8">
                <div>
                  <span className="text-[10px] text-[#FFBF00] tracking-[0.4em] uppercase font-bold block mb-2">Sol-Captured</span>
                  <h4 className="text-2xl text-white wide-sans">{img.label}</h4>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
