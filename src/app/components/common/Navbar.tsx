// src/components/common/Navbar.tsx
"use client";

import React from 'react';

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#F3E5E8] bg-white/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16 h-16 flex items-center justify-between">
        
        {/* Left Side: Navigation Links */}
        <nav className="hidden md:flex items-center space-x-8 text-xs uppercase tracking-[0.2em] font-light text-[#5C554F]">
          <a href="#" className="hover:text-[#C2A1A8] transition-colors">Bags</a>
          <a href="#" className="hover:text-[#C2A1A8] transition-colors">Sandals</a>
          <a href="#" className="hover:text-[#C2A1A8] transition-colors">New In</a>
        </nav>

        {/* Center: Brand Logo */}
        <div className="text-center">
          <a href="#" className="font-serif italic text-xl tracking-[0.15em] text-[#1A1A1A] font-medium">
            GIRLY GOODIES
          </a>
        </div>

        {/* Right Side: Search and Cart Minimal Icons */}
        <div className="flex items-center space-x-6 text-[#1A1A1A]">
          {/* Minimal Search Trigger */}
          <button className="text-xs uppercase tracking-[0.15em] font-light text-[#5C554F] hover:text-[#C2A1A8] transition-colors hidden sm:block">
            Search
          </button>

          {/* Luxury Bag/Cart Icon Button */}
          <button className="relative p-1 flex items-center space-x-1 hover:text-[#C2A1A8] transition-colors">
            <span className="text-xs uppercase tracking-[0.15em] font-light text-[#5C554F]">Bag</span>
            <span className="text-[10px] bg-[#C2A1A8] text-white rounded-full w-4 h-4 flex items-center justify-center font-medium">
              0
            </span>
          </button>
        </div>

      </div>
    </header>
  );
}