
import React, { useEffect, useState } from 'react';
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const Footer: React.FC = () => {
  const [weather, setWeather] = useState<string>("CALIBRATING SENSORS...");

  useEffect(() => {
    const fetchWeather = async () => {
      try {
        const response = await ai.models.generateContent({
          model: 'gemini-3-flash-preview',
          contents: "Provide a very short, realistic 'Martian Weather Report' for Valles Marineris. Include Temp (in C), Dust Clarity, and Sol Number. Keep it under 15 words and sci-fi style.",
        });
        setWeather(response.text || "TEMP: -65°C | CLARITY: OPTIMAL | SOL: 1284");
      } catch (e) {
        setWeather("TEMP: -82°C | CLARITY: LOW | SOL: 1284");
      }
    };
    fetchWeather();
    const interval = setInterval(fetchWeather, 300000); // Update every 5 mins
    return () => clearInterval(interval);
  }, []);

  return (
    <footer className="bg-[#0D0D0D] text-white py-24 px-8 border-t border-white/5 relative overflow-hidden">
      {/* Background large text */}
      <div className="absolute bottom-0 right-0 translate-y-1/2 translate-x-1/4 select-none opacity-[0.02] pointer-events-none">
        <h2 className="text-[30vw] font-black wide-sans italic whitespace-nowrap">MARS 2084</h2>
      </div>

      <div className="container mx-auto grid grid-cols-1 md:grid-cols-4 gap-16 relative z-10">
        <div className="md:col-span-2">
            <h3 className="text-3xl font-bold wide-sans mb-8">VALLES VIEW</h3>
            <p className="text-white/40 max-w-sm mb-10 leading-relaxed">
                The pinnacle of terrestrial-inspired Martian cuisine. We invite you to experience the ultimate rarity: 
                The taste of Earth, 140 million miles away.
            </p>
            
            <div className="inline-block border border-[#FFBF00]/30 p-4 bg-white/[0.02]">
                <span className="text-[10px] text-[#FFBF00] font-bold tracking-[0.3em] block mb-2 uppercase">Atmosphere Feed</span>
                <p className="text-xs text-white/80 font-mono tracking-wider">{weather}</p>
            </div>
        </div>

        <div>
            <h4 className="text-[#CC4E3C] text-xs font-bold tracking-[0.4em] uppercase mb-8">Coordinates</h4>
            <ul className="text-white/60 space-y-3 text-sm tracking-wide">
                <li>Valles Marineris, Sector 7G</li>
                <li>Tharsis Volcanic Plateau</li>
                <li>Mars, Central Meridian</li>
            </ul>
        </div>

        <div>
            <h4 className="text-[#CC4E3C] text-xs font-bold tracking-[0.4em] uppercase mb-8">Reservations</h4>
            <p className="text-white/60 text-sm mb-6 leading-relaxed">Shuttle docking available at Hub Prime. Priority clearance for Earth-bound citizens.</p>
            <button className="w-full bg-[#CC4E3C] text-white px-8 py-4 rounded-none wide-sans text-[10px] font-bold tracking-[0.4em] hover:bg-[#FFBF00] hover:text-[#0D0D0D] transition-all duration-300">
                BOOK YOUR DESCENT
            </button>
        </div>
      </div>

      <div className="container mx-auto mt-24 pt-10 border-t border-white/5 text-[10px] text-white/30 tracking-[0.4em] uppercase flex flex-col md:flex-row justify-between">
        <span>&copy; 2084 Valles View interplanetary. All rights reserved.</span>
        <span className="mt-4 md:mt-0">Built for the Red Frontier</span>
      </div>
    </footer>
  );
};
