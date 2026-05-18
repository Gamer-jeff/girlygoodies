"use client";

import React from "react";
import Image from "next/image";

interface Product {
  id: number;
  name: string;
  category: string;
  price: string;
  numericPrice: number;
  image: string;       // Clean and matched with the page.tsx layout!
  description: string;
}

interface ProductCardProps {
  product: Product;
  onProductClick: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

export default function ProductCard({ product, onProductClick, onAddToCart }: ProductCardProps) {
  return (
    <div 
      onClick={() => onProductClick(product)}
      className="group cursor-pointer flex flex-col text-left"
    >
      {/* Product Image Wrapper Canvas */}
      <div className="w-full aspect-[3/4] bg-stone-100 overflow-hidden relative rounded-xs border border-black/5 shadow-xs">
        <Image
          src={product.image}
          alt={product.name}
          fill
         sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
         priority={product.id === 4 || product.id === 2 || product.id === 1}
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        
        {/* Quick Add To Bag Action Hover Trigger */}
        <div className="absolute inset-x-0 bottom-0 p-4 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 z-10">
          <button
            onClick={(e) => { e.stopPropagation(); onAddToCart(product); }}
            className="w-full bg-black text-white text-[10px] tracking-widest font-medium uppercase py-3 hover:bg-[#A37887] transition-colors duration-300 shadow-md cursor-pointer focus:outline-none"
          >
            Add to Bag
          </button>
        </div>
      </div>

      {/* Product Metadata Detail Segment */}
      <div className="mt-4 space-y-1">
        <span className="text-[9px] tracking-widest text-[#A37887] uppercase font-bold">
          {product.category}
        </span>
        <h3 className="text-sm font-medium tracking-tight text-black group-hover:text-[#A37887] transition-colors line-clamp-1">
          {product.name}
        </h3>
        <p className="text-xs font-serif font-semibold text-black/80">
          {product.price}
        </p>
      </div>
    </div>
  );
}