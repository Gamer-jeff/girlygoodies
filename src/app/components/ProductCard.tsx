"use client";

import React from "react";
import { HandbagIcon, SandalIcon } from "./Hero";

interface Product {
  id: number;
  name: string;
  category: string;
  price: string;
  numericPrice: number;
  bgPattern: string;
  description: string;
}

interface ProductCardProps {
  product: Product;
  onProductClick: (product: Product) => void;
  onAddToCart: (product: Product, openDrawer: boolean) => void;
}

export default function ProductCard({
  product,
  onProductClick,
  onAddToCart,
}: ProductCardProps) {
  return (
    <div 
      onClick={() => onProductClick(product)}
      className="group flex flex-col h-full animate-[fadeIn_0.5s_ease-out] cursor-pointer"
    >
      {/* Product Image Box Container */}
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-white rounded-sm border border-[#A37887]/10 flex items-center justify-center transition-all duration-500">
        <div className={`absolute inset-0 ${product.bgPattern} transition-transform duration-700 ease-out group-hover:scale-105`} />
        
        {/* Subtle Luxury Silhouette Grid Box Asset */}
        <div className="w-24 h-24 border border-black/10 rounded-full group-hover:border-[#A37887]/30 transition-colors duration-500 flex items-center justify-center relative z-10">
          <div className="w-12 h-12 bg-white/40 backdrop-blur-sm rotate-45 transform group-hover:rotate-90 transition-transform duration-700" />
        </div>

        {/* Action Tray Slide-Up Overlay */}
        <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out z-20 bg-gradient-to-t from-black/40 via-black/20 to-transparent">
          <button
            onClick={(e) => {
              e.stopPropagation(); // Prevents opening the Quick View modal when clicking Add to Bag
              onAddToCart(product, true);
            }}
            className="w-full bg-black text-white hover:bg-[#A37887] py-3 text-xs tracking-widest font-medium uppercase transition-colors duration-300 shadow-md focus:outline-none cursor-pointer"
          >
            Add to Bag
          </button>
        </div>
      </div>

      {/* Product Information Metadata */}
      <div className="mt-4 flex flex-col flex-grow text-center sm:text-left">
        <span className="text-[10px] tracking-widest text-[#A37887] uppercase font-bold mb-1">
          {product.category}
        </span>
        <h3 className="text-sm font-medium tracking-tight text-black group-hover:text-[#A37887] transition-colors duration-300 line-clamp-1">
          {product.name}
        </h3>
        <p className="mt-1 text-sm font-serif tracking-wide text-black/80 font-semibold">
          {product.price}
        </p>
      </div>
    </div>
  );
}