"use client";

import React from "react";

// Shared Luxury SVG Icons
export const HandbagIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.5" className={className}>
    <path d="M30 40C30 25 40 15 50 15C60 15 70 25 70 40" strokeLinecap="round"/>
    <rect x="20" y="40" width="60" height="45" rx="4" fill="currentColor" fillOpacity="0.05"/>
    <path d="M50 55V60" strokeLinecap="round"/>
    <circle cx="50" cy="63" r="2" fill="currentColor"/>
  </svg>
);

export const SandalIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1.5" className={className}>
    <path d="M15 75C25 75 35 70 45 60C55 50 75 45 85 45" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M80 45L83 75H75L73 51" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M25 75C22 68 28 62 35 65" strokeLinecap="round"/>
    <path d="M55 51C60 42 70 40 75 44" strokeLinecap="round"/>
  </svg>
);

interface HeroProps {
  setActiveFilter: (filter: string) => void;
}

export default function Hero({ setActiveFilter }: HeroProps) {
  
  const handleHeroAction = (filter: string) => {
    setActiveFilter(filter);
    // Smoothly scroll down to the collection grid section
    document.getElementById("collection-grid")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="bg-white border-b border-[#A37887]/10 overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center min-h-[70vh]">
        
        {/* Left Column: Editorial Branding & Typography */}
        <div className="flex-1 p-8 md:p-16 lg:p-24 flex flex-col justify-center items-start text-left">
          <span className="text-xs font-bold tracking-[0.3em] text-[#A37887] uppercase mb-4">
            Season's Curation
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif tracking-tight text-black uppercase font-black leading-[1.1] mb-6">
            Elevate Every <br />Moment
          </h2>
          <p className="text-sm tracking-wide text-black/60 max-w-md uppercase font-medium leading-relaxed mb-8">
            Discover the uncompromising blend of architectural style, refined textures, and meticulous craftsmanship.
          </p>
          
          <div className="flex flex-wrap gap-4">
            <button 
              onClick={() => handleHeroAction("Premium Handbags")}
              className="border border-black text-black hover:bg-black hover:text-white px-6 py-3.5 text-xs tracking-widest font-medium uppercase transition-colors duration-300 rounded-sm cursor-pointer focus:outline-none"
            >
              Shop Bags
            </button>
            <button 
              onClick={() => handleHeroAction("Fine Sandals")}
              className="border border-black text-black hover:bg-black hover:text-white px-6 py-3.5 text-xs tracking-widest font-medium uppercase transition-colors duration-300 rounded-sm cursor-pointer focus:outline-none"
            >
              Shop Sandals
            </button>
          </div>
        </div>

        {/* Right Column: Placeholder Aesthetic Panel */}
        <div className="flex-1 w-full h-[40vh] md:h-[70vh] bg-gradient-to-tr from-[#E5C1CB]/40 via-white to-[#A37887]/20 relative flex items-center justify-center p-12">
          <div className="absolute inset-12 border border-[#A37887]/10 rounded-sm pointer-events-none" />
          <div className="relative w-48 h-48 md:w-64 md:h-64 border border-black/5 rounded-full flex items-center justify-center">
            <HandbagIcon className="w-24 h-24 text-[#A37887]/40" />
            <SandalIcon className="w-20 h-20 text-black/20 absolute bottom-4 right-4 rotate-12" />
          </div>
        </div>

      </div>
    </section>
  );
}