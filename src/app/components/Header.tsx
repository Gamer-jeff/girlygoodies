"use client";

import React from "react";

interface HeaderProps {
  activeFilter: string;
  setActiveFilter: (filter: string) => void;
  totalItemsInBag: number;
  setIsCartOpen: (isOpen: boolean) => void;
}

export default function Header({
  activeFilter,
  setActiveFilter,
  totalItemsInBag,
  setIsCartOpen,
}: HeaderProps) {
  
  const handleNavClick = (filter: string) => {
    setActiveFilter(filter);
    // Smoothly scroll down to the product display area automatically
    document.getElementById("collection-grid")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="sticky top-0 z-40 bg-[#E5C1CB]/90 backdrop-blur-md border-b border-[#A37887]/20 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        
        {/* Left Navigation Menu */}
        <nav className="hidden md:flex space-x-8 text-xs font-medium tracking-widest uppercase">
          <button 
            onClick={() => handleNavClick("Premium Handbags")} 
            className={`hover:text-[#A37887] transition-colors uppercase tracking-widest cursor-pointer focus:outline-none ${
              activeFilter === "Premium Handbags" ? "text-[#A37887] font-bold" : "text-black"
            }`}
          >
            Bags
          </button>
          <button 
            onClick={() => handleNavClick("Fine Sandals")} 
            className={`hover:text-[#A37887] transition-colors uppercase tracking-widest cursor-pointer focus:outline-none ${
              activeFilter === "Fine Sandals" ? "text-[#A37887] font-bold" : "text-black"
            }`}
          >
            Sandals
          </button>
          <button 
            onClick={() => handleNavClick("All")} 
            className={`hover:text-[#A37887] transition-colors uppercase tracking-widest cursor-pointer focus:outline-none ${
              activeFilter === "All" ? "text-[#A37887] font-bold" : "text-black"
            }`}
          >
            New In
          </button>
        </nav>

        {/* Center Brand Identity Logo */}
        <div className="flex-1 md:absolute md:left-1/2 md:-translate-x-1/2 text-center">
          <button 
            onClick={() => handleNavClick("All")} 
            className="text-2xl md:text-3xl font-serif tracking-widest font-black uppercase text-black focus:outline-none cursor-pointer"
          >
            GIRLY GOODIES
          </button>
        </div>

        {/* Right Shopping Bag Access Terminal */}
        <div className="flex items-center space-x-4 ml-auto">
          <button 
            onClick={() => setIsCartOpen(true)}
            className="relative p-2 text-black hover:text-[#A37887] transition-colors focus:outline-none flex items-center cursor-pointer"
          >
            <span className="text-xs font-medium tracking-widest uppercase mr-1 hidden sm:inline">Bag</span>
            <span className="inline-flex items-center justify-center bg-black text-white text-[10px] font-bold px-2 py-0.5 rounded-full min-w-[20px]">
              {totalItemsInBag}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}