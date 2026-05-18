"use client";

import React from "react";
import Image from "next/image"; // <-- Imported for permanent image optimization
import { HandbagIcon, SandalIcon } from "./Hero";

interface Product {
  id: number;
  name: string;
  category: string;
  price: string;
  numericPrice: number;
  image: string;
  description: string;
}

interface QuickViewProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product) => void;
}

export default function QuickView({
  product,
  onClose,
  onAddToCart,
}: QuickViewProps) {
  if (!product) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-hidden animate-[fadeIn_0.2s_ease-out]">
      <div onClick={onClose} className="absolute inset-0 bg-black/50 backdrop-blur-xs" />
      
      <div className="bg-white max-w-2xl w-full rounded-sm shadow-2xl overflow-hidden relative z-10 grid grid-cols-1 md:grid-cols-2 animate-[scaleIn_0.3s_cubic-bezier(0.16,1,0.3,1)]">
        
        {/* Left Column: Product Image Display Layer */}
        <div className="relative w-full h-64 md:h-full min-h-[350px] bg-neutral-50 flex items-center justify-center overflow-hidden">
          <div className="absolute inset-6 border border-black/5 rounded-xs z-10 pointer-events-none" />
          
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 100vw, 50vw" // <-- Permanent optimization added here
            className="object-cover"
            priority
          />

          {/* Elegant decorative backdrop icon */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-40 z-0">
            {product.category.includes("Handbags") ? (
              <HandbagIcon className="w-32 h-32 text-black/10" />
            ) : (
              <SandalIcon className="w-28 h-28 text-black/10" />
            )}
          </div>
        </div>

        {/* Right Column: Details Panel */}
        <div className="p-8 flex flex-col justify-between text-left bg-white relative">
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 text-black/40 hover:text-black text-sm font-mono focus:outline-none cursor-pointer z-20"
          >
            ✕
          </button>

          <div className="space-y-4">
            <span className="text-[10px] tracking-widest text-[#A37887] uppercase font-bold block">
              {product.category}
            </span>
            <h3 className="text-xl font-serif tracking-wide text-black uppercase font-black leading-tight">
              {product.name}
            </h3>
            <p className="text-base font-serif font-black text-black/90">
              {product.price}
            </p>
            <div className="h-[1px] w-8 bg-black/20" />
            <p className="text-xs tracking-wide text-black/60 uppercase leading-relaxed font-medium">
              {product.description}
            </p>
          </div>

          <div className="mt-8 pt-4 border-t border-black/5">
            <button
              onClick={() => {
                onAddToCart(product);
                onClose();
              }}
              className="w-full bg-black text-white hover:bg-[#A37887] py-3.5 text-xs tracking-widest font-medium uppercase transition-colors duration-300 rounded-sm focus:outline-none cursor-pointer"
            >
              Add To Shopping Bag
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}