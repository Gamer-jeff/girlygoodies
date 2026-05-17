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

interface CartItem extends Product {
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onUpdateQuantity: (productId: number, amount: number) => void;
  onRemoveItem: (productId: number) => void;
  subtotal: number;
  totalItemsInBag: number;
  onCheckoutClick: () => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cart,
  onUpdateQuantity,
  onRemoveItem,
  subtotal,
  totalItemsInBag,
  onCheckoutClick,
}: CartDrawerProps) {
  return (
    <div className={`fixed inset-0 z-50 transition-opacity duration-300 ${isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}>
      {/* Dark backdrop overlay close trigger */}
      <div onClick={onClose} className="absolute inset-0 bg-black/40 backdrop-blur-xs" />
      
      {/* Sliding Drawer Container Panel */}
      <div className={`absolute inset-y-0 right-0 w-full sm:w-[440px] bg-white shadow-2xl flex flex-col transition-transform duration-300 ease-in-out transform ${isOpen ? "translate-x-0" : "translate-x-full"}`}>
        
        {/* Drawer Header Terminal */}
        <div className="p-6 border-b border-black/5 flex items-center justify-between">
          <h3 className="text-lg font-serif tracking-widest uppercase font-black text-black">
            Your Bag ({totalItemsInBag})
          </h3>
          <button 
            onClick={onClose}
            className="text-black hover:text-[#A37887] text-xs tracking-widest uppercase font-semibold focus:outline-none cursor-pointer"
          >
            Close ✕
          </button>
        </div>

        {/* Drawer Scrollable Middle Item Loop */}
        <div className="flex-grow overflow-y-auto p-6 space-y-6">
          {cart.length > 0 ? (
            cart.map((item) => (
              <div key={item.id} className="flex items-start pb-6 border-b border-black/5 last:border-0 last:pb-0">
                {/* Miniature Image Visual Box */}
                <div className={`w-20 aspect-[3/4] ${item.bgPattern} flex-shrink-0 border border-[#A37887]/10 flex items-center justify-center rounded-xs relative`}>
                  {item.category.includes("Handbags") ? (
                    <HandbagIcon className="w-8 h-8 text-black/30" />
                  ) : (
                    <SandalIcon className="w-8 h-8 text-black/30" />
                  )}
                </div>
                
                {/* Item Details Layout */}
                <div className="ml-4 flex-grow flex flex-col text-left">
                  <span className="text-[9px] tracking-widest text-[#A37887] uppercase font-bold">{item.category}</span>
                  <h4 className="text-sm font-medium tracking-tight text-black line-clamp-1 mt-0.5">{item.name}</h4>
                  <p className="text-xs font-serif font-semibold text-black/70 mt-1">GH₵ {(item.numericPrice * item.quantity).toLocaleString()}</p>
                  
                  {/* Quantity Stepper Adjustments */}
                  <div className="flex items-center space-x-3 mt-3">
                    <div className="flex items-center border border-black/10 rounded-sm bg-stone-50">
                      <button 
                        onClick={() => onUpdateQuantity(item.id, -1)}
                        className="px-2 py-1 text-xs text-black hover:bg-black/5 focus:outline-none cursor-pointer font-bold"
                      >
                        −
                      </button>
                      <span className="px-2 text-xs font-medium font-mono text-black">{item.quantity}</span>
                      <button 
                        onClick={() => onUpdateQuantity(item.id, 1)}
                        className="px-2 py-1 text-xs text-black hover:bg-black/5 focus:outline-none cursor-pointer font-bold"
                      >
                        +
                      </button>
                    </div>
                    <button 
                      onClick={() => onRemoveItem(item.id)}
                      className="text-[10px] tracking-widest uppercase text-black/40 hover:text-red-600 font-semibold transition-colors focus:outline-none cursor-pointer"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-center py-20">
              <HandbagIcon className="w-16 h-16 text-black/10 mb-4" />
              <p className="text-xs tracking-widest text-black/40 uppercase font-medium">Your shopping bag is completely empty.</p>
            </div>
          )}
        </div>

        {/* Sticky Calculations Dynamic Panel */}
        {cart.length > 0 && (
          <div className="p-6 bg-stone-50 border-t border-black/5 space-y-4">
            <div className="flex justify-between items-center text-xs tracking-widest uppercase font-semibold">
              <span className="text-black/60">Subtotal</span>
              <span className="text-black text-sm font-serif font-black">GH₵ {subtotal.toLocaleString()}</span>
            </div>
            <p className="text-[10px] tracking-wider uppercase text-[#A37887] bg-[#A37887]/5 py-2 px-3 text-center rounded-sm font-medium">
              {subtotal >= 7500 ? "✓ Congratulations! Your order qualifies for free shipping." : `Add GH₵ ${(7500 - subtotal).toLocaleString()} more for free shipping.`}
            </p>
            <button 
              onClick={onCheckoutClick}
              className="w-full bg-black text-white hover:bg-[#A37887] py-4 text-xs tracking-widest font-medium uppercase transition-colors duration-300 shadow-lg focus:outline-none cursor-pointer"
            >
              Proceed to Checkout
            </button>
          </div>
        )}
      </div>
    </div>
  );
}