"use client"; // This tells Next.js we need dynamic interactivity (State and Effects)

import React, { useState, useEffect } from 'react';

export default function HomePage() {
  // --- Logic for the Welcome Overlay ---
  const [showWelcome, setShowWelcome] = useState(true);

  useEffect(() => {
    // Automatically hide the welcome screen after 3 seconds (3000ms)
    const timer = setTimeout(() => {
      setShowWelcome(false);
    }, 3000);

    return () => clearTimeout(timer); // Cleanup timer if the component unmounts
  }, []);

  return (
    <div className="relative min-h-screen selection:bg-[#F3E5E8]">

      {/* =========================================
          THE FULL-SCREEN WELCOME OVERLAY
          (Blush Pink, Flowers, & "You're Welcome")
          ========================================= */}
      {showWelcome && (
        <div 
          className="fixed inset-0 bg-[#FFF0F3] z-[9999] flex flex-col items-center justify-center space-y-12 transition-opacity duration-1000 ease-out p-10 text-center"
          style={{ opacity: showWelcome ? 1 : 0 }} // Smooth fade handling
        >
          {/* Subtle flower motif placeholders - Elegant sans-serif typography */}
          <div className="space-y-3 font-extralight uppercase tracking-[0.4em] text-[#C2A1A8]">
            <p>❀ Soft Luxury Florals ❀</p>
            <p>Camellia • Peony • Rose</p>
          </div>

          <div className="space-y-4">
            <h1 className="text-5xl md:text-6xl font-serif italic tracking-tight text-[#8A7968] leading-tight">
              You're Welcome.
            </h1>
            <p className="text-xs uppercase tracking-[0.3em] text-[#9A8F87] max-w-xs font-medium">
              to the world of <br/> Girly Goodies
            </p>
          </div>

          <p className="text-sm font-light text-[#A69B92]">Opening the Atelier...</p>
        </div>
      )}


      {/* =========================================
          THE MAIN LUXURY PAGE (White & Blush)
          ========================================= */}
      
      {/* Top Banner (Optional, keeping structure clean) */}
      <div className="w-full bg-[#1A1A1A] text-white text-[11px] tracking-[0.2em] uppercase py-2 text-center font-light">
        Complimentary Shipping on Luxury Curation
      </div>

      <main className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16 pt-16 pb-24 space-y-24 bg-white">
        
        {/* Editorial Title Section */}
        <div className="space-y-6 text-center max-w-2xl mx-auto">
          <p className="text-xs uppercase tracking-[0.3em] text-[#C2A1A8] font-medium">
            Curated Elegance
          </p>
          <h2 className="text-4xl md:text-5xl font-extralight tracking-tight text-[#1A1A1A] leading-[1.15]">
            Discover Soft Sophistication for <span className="font-serif italic text-[#8A7968]">Every Ritual</span>
          </h2>
        </div>

        {/* =========================================
            PRODUCT DISPLAY GRID: BAGS
            ========================================= */}
        <section className="space-y-12">
          <div className="space-y-2">
            <h3 className="text-2xl font-serif italic text-[#1A1A1A]">Iconic Handbags</h3>
            <p className="text-sm font-light text-[#5C554F]">Explore our core leather goods, curated for modern elegance.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Bag Placeholder 1: Soft Blush */}
            <div className="group border border-[#EBE3DC] bg-white p-6 space-y-4">
              <div className="w-full aspect-[4/5] bg-[#FFF0F3] flex items-center justify-center border border-[#F3E5E8]">
                <p className="text-sm font-light text-[#A69B92] font-serif italic">Soft Pink Handbag Photo</p>
              </div>
              <div className="space-y-1">
                <p className="text-sm uppercase tracking-wider text-[#1A1A1A]">Le Jour Tote</p>
                <p className="text-sm font-medium text-[#C2A1A8]">$350</p>
              </div>
            </div>

            {/* Bag Placeholder 2: Clean White */}
            <div className="group border border-[#EBE3DC] bg-white p-6 space-y-4 relative">
                <span className="absolute top-8 left-8 bg-[#C2A1A8] text-white px-3 py-1 text-[10px] uppercase tracking-[0.2em] z-10">Featured</span>
              <div className="w-full aspect-[4/5] bg-[#F2F2F2] flex items-center justify-center border border-[#EBE3DC]">
                <p className="text-sm font-light text-[#A69B92] font-serif italic">Pure White Crossbody Photo</p>
              </div>
              <div className="space-y-1">
                <p className="text-sm uppercase tracking-wider text-[#1A1A1A]">The Atelier Clutch</p>
                <p className="text-sm font-medium text-[#C2A1A8]">$275</p>
              </div>
            </div>
          </div>
        </section>


        {/* =========================================
            PRODUCT DISPLAY GRID: SANDALS
            ========================================= */}
        <section className="space-y-12">
          <div className="space-y-2">
            <h3 className="text-2xl font-serif italic text-[#1A1A1A]">Refined Sandals</h3>
            <p className="text-sm font-light text-[#5C554F]">Fine accessories designed to elevate everyday rituals.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Sandal Placeholder 1: Taupe */}
            <div className="group border border-[#EBE3DC] bg-white p-6 space-y-4">
              <div className="w-full aspect-[4/5] bg-[#EBE3DC] flex items-center justify-center border border-[#E0D7D0]">
                <p className="text-sm font-light text-[#9A8F87] font-serif italic">Soft Taupe Slide Photo</p>
              </div>
              <div className="space-y-1">
                <p className="text-sm uppercase tracking-wider text-[#1A1A1A]">Soleil Sandal</p>
                <p className="text-sm font-medium text-[#C2A1A8]">$195</p>
              </div>
            </div>
            
            {/* Sandal Placeholder 2: Soft Blush Accent */}
            <div className="group border border-[#EBE3DC] bg-white p-6 space-y-4">
              <div className="w-full aspect-[4/5] bg-[#FFF0F3] flex items-center justify-center border border-[#F3E5E8]">
                <p className="text-sm font-light text-[#C2A1A8] font-serif italic">Blush Strap Sandal Photo</p>
              </div>
              <div className="space-y-1">
                <p className="text-sm uppercase tracking-wider text-[#1A1A1A]">Riviera Espadrille</p>
                <p className="text-sm font-medium text-[#C2A1A8]">$210</p>
              </div>
            </div>
          </div>
        </section>

      </main>
    </div>
  );
}