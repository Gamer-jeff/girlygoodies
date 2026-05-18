"use client";

import React from "react";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative min-h-[85vh] bg-stone-50 flex items-center py-12 px-6 md:px-12 lg:px-24 overflow-hidden">
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Column: Text Luxury Content (Kept exactly the same) */}
        <div className="lg:col-span-5 space-y-6 z-10 text-left">
          <span className="text-[10px] tracking-[0.25em] text-[#A37887] uppercase font-bold block animate-paragraph-entry">
            Soft Luxury Atelier
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-black text-black leading-[1.1] tracking-tight animate-brand-entry">
            Elevate Every <br />
            <span className="italic font-normal text-[#A37887]">Moment</span>
          </h1>
          <p className="text-xs md:text-sm text-stone-600 max-w-md leading-relaxed tracking-wide animate-paragraph-entry">
            Experience the fine balance of contemporary design and timeless craftsmanship. Our curated premium handbags and sandals are designed to seamlessly integrate into a luxury lifestyle.
          </p>
          <div className="pt-4">
            <button className="bg-black text-white text-xs tracking-widest font-medium uppercase py-4 px-8 hover:bg-[#A37887] transition-colors duration-300 shadow-md cursor-pointer focus:outline-none">
              Explore Collection
            </button>
          </div>
        </div>

        {/* Right Column: Streamlined Single Image Showcase */}
        <div className="lg:col-span-7 flex items-center justify-center lg:justify-end w-full h-full mt-10 lg:mt-0">
          <div className="relative w-full aspect-[4/5] sm:aspect-auto sm:h-[600px] max-w-xl shadow-2xl border border-black/5 overflow-hidden rounded-xs bg-stone-200">
            <Image
              src="/images/single.jpg" // CODE LOCATION: This points to your new downloaded image file
              alt="Lifestyle portrait of a woman with Girly Goodies products"
              fill
              priority // This ensures the main hero image loads immediately for performance
              sizes="(max-w-1024px) 100vw, 60vw"
              className="object-cover transition-transform duration-700 hover:scale-105"
            />
          </div>
        </div>

      </div>
    </section>
  );
}

{/* CRITICAL: Keeping these SVG icon exports intact exactly as before
    so that your CartDrawer.tsx file imports do not break!
*/}
export function HandbagIcon({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1} stroke="currentColor" className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007ZM8.625 10.5a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm7.5 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
    </svg>
  );
}

export function SandalIcon({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1} stroke="currentColor" className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M2 19c0-1.726 1.396-3.125 3.125-3.125H19c1.657 0 3-1.343 3-3V9c0-.552-.448-1-1-1h-2.5c-.552 0-1 .448-1 1v2c0 .552-.448 1-1 1h-2c-.552 0-1-.448-1-1V5c0-.552-.448-1-1-1H9.5c-.552 0-1 .448-1 1v8c0 .552-.448 1-1 1H5.125A5.122 5.122 0 0 0 2 15.125V19Zm0 0h20v1a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1v-1Z" />
    </svg>
  );
}