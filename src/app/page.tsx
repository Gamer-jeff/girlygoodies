"use client";

import React, { useState, useEffect } from 'react';

export default function HomePage() {
  const [showWelcome, setShowWelcome] = useState(true);

  useEffect(() => {
    // Welcome splash overlay screen automagic fade after 3.2 seconds
    // (slightly longer to allow animations to complete comfortably)
    const timer = setTimeout(() => {
      setShowWelcome(false);
    }, 3200);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative min-h-screen bg-[#E5C1CB] text-black selection:bg-[#A37887]/30">

      {/* =========================================
          1. ANIMATED MAUVE WELCOME OVERLAY
          ========================================= */}
      {showWelcome && (
        <div 
          className="fixed inset-0 bg-[#A37887] z-[9999] flex flex-col items-center justify-center space-y-8 transition-opacity duration-1500 ease-out p-6 text-center"
          style={{ opacity: showWelcome ? 1 : 0 }} // Handles outer overlay fade-out
        >
          <div className="space-y-4">
            
            {/* Main Brand Title - Cinematic ENTRY Animation */}
            {/* 'animate-brand-entry' utility added */}
            <h1 className="text-6xl md:text-8xl font-serif font-black tracking-widest text-black uppercase opacity-0 animate-brand-entry">
              GIRLY <br/> GOODIES
            </h1>
            
            {/* Delayed SLIDE UP Animation for the line */}
            <div className="w-24 h-[1px] bg-black mx-auto my-4 opacity-0 animate-paragraph-entry delay-300"></div>
            
            {/* Delayed SLIDE UP Animation for the 'You're Welcome' text */}
            {/* 'animate-paragraph-entry' utility added */}
            <p className="text-sm font-serif italic text-white tracking-widest opacity-0 animate-paragraph-entry">
              You're Welcome.
            </p>
          </div>
        </div>
      )}


      {/* =========================================
          2. THE REST OF THE PAGE (Remains static)
          ========================================= */}
      
      {/* BOLD EDITORIAL MAUVE HEADER */}
      <header className="w-full bg-[#A37887] border-b border-black">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col space-y-4 md:space-y-0 md:flex-row items-center justify-between">
          
          <nav className="flex items-center space-x-6 text-xs uppercase tracking-[0.25em] font-bold text-black">
            <a href="#bags" className="hover:opacity-60 transition-opacity">Bags</a>
            <a href="#sandals" className="hover:opacity-60 transition-opacity">Sandals</a>
            <a href="#" className="hover:opacity-60 transition-opacity">New In</a>
          </nav>

          <div className="text-center md:absolute md:left-1/2 md:-translate-x-1/2">
            <a href="#" className="font-serif font-black text-4xl md:text-5xl tracking-tight text-black leading-none block">
              GIRLY GOODIES
            </a>
          </div>

          <div className="flex items-center space-x-6 text-xs uppercase tracking-[0.25em] font-bold text-black">
            <button className="hover:opacity-60 transition-opacity">Search</button>
            <div className="flex items-center space-x-1 cursor-pointer group">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007ZM8.625 10.5a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm7.5 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
              </svg>
              <span className="bg-black text-white text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center transition-transform group-hover:scale-105">0</span>
            </div>
          </div>
        </div>
      </header>

      {/* ANNOUNCEMENT BANNER */}
      <div className="w-full bg-black text-white text-xs tracking-[0.15em] py-3 text-center font-light px-4">
        Welcome to a world of curated luxury. Explore our ateliers for everyday elegance.
      </div>

      {/* HERO SECTION */}
      <main className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16 pt-16 pb-32 space-y-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center border-b border-black/10 pb-20 relative">
          
          <div className="lg:col-span-5 space-y-6">
            <h2 className="text-5xl md:text-6xl font-bold tracking-tight text-black leading-[1.1]">
              Elegance defined <br />
              in every curve.
            </h2>
            <p className="font-serif italic text-2xl md:text-3xl text-black/80 font-light">
              luxury crafted for you.
            </p>
            <div className="pt-4">
              <a href="#collection" className="inline-block bg-black text-white text-xs uppercase tracking-[0.2em] font-bold px-10 py-4 hover:bg-black/80 transition-colors">
                View Collection
              </a>
            </div>
          </div>

          <div id="collection" className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6 scroll-mt-32">
            {/* Bag Spotlight */}
            <div className="bg-white border-2 border-black p-4 space-y-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] transition-all">
              <div className="w-full aspect-square bg-[#A37887]/20 flex flex-col items-center justify-center p-6 border border-black/5 relative">
                <div className="w-24 h-24 border-2 border-black rounded-b-3xl rounded-t-lg relative flex items-center justify-center">
                  <div className="absolute -top-6 w-12 h-8 border-2 border-black rounded-t-full"></div>
                  <div className="w-2 h-2 bg-black rounded-full"></div>
                </div>
              </div>
              <div className="space-y-1">
                <h4 className="text-sm font-bold uppercase tracking-wider">Luxury Mauve Crossbody</h4>
                <p className="text-xs text-black/70 font-serif font-medium">$299</p>
              </div>
            </div>

            {/* Sandal Spotlight */}
            <div className="bg-white border-2 border-black p-4 space-y-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] transition-all">
              <div className="w-full aspect-square bg-white flex flex-col items-center justify-center p-6 border border-black/5 relative">
                <div className="w-28 h-12 border-b-4 border-r-2 border-black relative flex items-end justify-between px-2">
                  <div className="w-4 h-6 border-t-2 border-l-2 border-black absolute left-2 bottom-0"></div>
                  <div className="w-6 h-8 border-t-2 border-r-2 border-black absolute right-2 bottom-0"></div>
                </div>
              </div>
              <div className="space-y-1">
                <h4 className="text-sm font-bold uppercase tracking-wider">High-End Black Sandal</h4>
                <p className="text-xs text-black/70 font-serif font-medium">$185</p>
              </div>
            </div>
          </div>
        </div>

        <div className="w-full flex justify-between items-center text-[10px] uppercase tracking-[0.3em] text-black/60 font-medium py-4">
          <span>❀ Camellia Atelier Cultivation</span>
          <span className="hidden sm:inline">●</span>
          <span>Peony & Rose Formations ❀</span>
        </div>
      </main>
    </div>
  );
}