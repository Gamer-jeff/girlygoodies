// src/app/page.tsx
import React from 'react';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#FAF9F6]">
      {/* Top Luxury Announcement Banner */}
      <div className="w-full bg-[#1C1B1A] text-[#FAF9F6] text-[11px] tracking-[0.2em] uppercase py-2 text-center font-light">
        Complimentary Worldwide Shipping on Orders Over $250
      </div>

      {/* Main Layout Container */}
      <main className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16 pt-24 pb-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Side: Editorial Typography */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-3">
              <p className="text-xs uppercase tracking-[0.3em] text-[#9A8F87] font-medium">
                The Summer Atelier
              </p>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-extralight tracking-tight text-[#1C1B1A] leading-[1.15]">
                Curated <br />
                <span className="font-serif italic text-[#8A7968]">Elegance</span> <br />
                for the Modern Era.
              </h1>
            </div>
            
            <p className="text-sm md:text-base text-[#5C554F] font-light leading-relaxed max-w-sm">
              Discover carefully tailored premium handbags and fine accessories designed to elevate everyday rituals with effortless refinement.
            </p>

            <div className="pt-4">
              <button className="bg-[#1C1B1A] text-[#FAF9F6] text-xs uppercase tracking-[0.2em] px-8 py-4 transition-all duration-300 hover:bg-[#33312F]">
                Explore The Collection
              </button>
            </div>
          </div>

          {/* Right Side: Luxury Campaign Visual Placeholder */}
          <div className="lg:col-span-7 w-full h-[500px] md:h-[650px] bg-[#F2ECE7] flex items-center justify-center border border-[#EBE3DC]">
            <div className="text-center space-y-2 px-4">
              <span className="text-[10px] uppercase tracking-[0.4em] text-[#A69B92] block">Visual Concept Frame</span>
              <p className="font-serif italic text-2xl text-[#6E6359]">Girly Goodies Campaign Imagery</p>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}