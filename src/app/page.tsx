"use client";

import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import ProductCard from "./components/ProductCard";
import CartDrawer from "./components/CartDrawer";
import QuickView from "./components/QuickView";
import CheckoutModal from "./components/CheckoutModal"; // Import the new Checkout component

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

const PRODUCTS: Product[] = [
  {
    id: 1,
    name: "The Classic Mauve Pochette",
    category: "Premium Handbags",
    price: "GH₵ 18,500",
    numericPrice: 18500,
    bgPattern: "bg-gradient-to-br from-[#A37887]/30 to-[#A37887]/10",
    description: "Sculpted from exquisite full-grain leather, featuring signature gold hardware, tailored interior slots, and an adjustable, elegant shoulder silhouette designed for seamless transitions."
  },
  {
    id: 2,
    name: "Minimalist Sculptural Tote",
    category: "Premium Handbags",
    price: "GH₵ 26,900",
    numericPrice: 26900,
    bgPattern: "bg-gradient-to-br from-black/20 to-black/5",
    description: "An architectural marvel offering generous proportions, structured geometric side panels, raw suede lining, and discreet embossed branding for the modern connoisseur."
  },
  {
    id: 3,
    name: "Satin Ribbon Strapped Sandal",
    category: "Fine Sandals",
    price: "GH₵ 11,200",
    numericPrice: 11200,
    bgPattern: "bg-gradient-to-br from-[#A37887]/20 to-black/10",
    description: "Delicately constructed with premium silk-satin wraps, memory-foam cushioned insoles, and a hand-carved block heel designed to deliver effortless, sophisticated height."
  },
  {
    id: 4,
    name: "Square-Toe Leather Mule",
    category: "Fine Sandals",
    price: "GH₵ 13,400",
    numericPrice: 13400,
    bgPattern: "bg-gradient-to-br from-black/10 to-[#A37887]/10",
    description: "A confident statement piece boasting a modern razor-sharp square silhouette, ultra-supple Italian calfskin composition, and an ergonomic stack finish."
  },
];

const FREE_SHIPPING_THRESHOLD = 7500;

export default function HomePage() {
  const [showOverlay, setShowOverlay] = useState(true);
  const [activeFilter, setActiveFilter] = useState("All");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false); // Phase 4 Checkout Control state

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowOverlay(false);
    }, 3200);
    return () => clearTimeout(timer);
  }, []);

  const totalItemsInBag = cart.reduce((total, item) => total + item.quantity, 0);
  const subtotal = cart.reduce((total, item) => total + (item.numericPrice * item.quantity), 0);

  const handleAddToCart = (product: Product, openDrawer: boolean = true) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === product.id);
      if (existingItem) {
        return prevCart.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
    if (openDrawer) setIsCartOpen(true);
  };

  const handleUpdateQuantity = (productId: number, amount: number) => {
    setCart((prevCart) =>
      prevCart
        .map((item) => {
          if (item.id === productId) {
            const newQty = item.quantity + amount;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter((item): item is CartItem => item !== null)
    );
  };

  const handleRemoveItem = (productId: number) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== productId));
  };

  const handleClearCart = () => setCart([]);

  const filteredProducts = PRODUCTS.filter((product) => {
    if (activeFilter === "All") return true;
    return product.category === activeFilter;
  });

  return (
    <div className="min-h-screen flex flex-col selection:bg-[#A37887] selection:text-white relative overflow-x-hidden">
      
      {showOverlay && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#E5C1CB] text-black animate-[fadeOut_0.5s_ease-out_2.7s_forwards] overflow-hidden">
          <div className="text-center z-10 px-4">
            <h1 className="text-4xl md:text-6xl font-serif tracking-widest uppercase font-black opacity-0 animate-[welcomeEntryBrand_1.2s_ease-out_forwards]">
              GIRLY GOODIES
            </h1>
            <p className="mt-4 text-sm md:text-base tracking-[0.3em] uppercase text-[#A37887] font-semibold opacity-0 animate-[welcomeEntryParagraph_1s_ease-out_0.4s_forwards]">
              You're Welcome
            </p>
          </div>
        </div>
      )}

      <Header 
        activeFilter={activeFilter}
        setActiveFilter={setActiveFilter}
        totalItemsInBag={totalItemsInBag}
        setIsCartOpen={setIsCartOpen}
      />

      <div className="bg-black text-white py-2 text-center overflow-hidden">
        <p className="text-[10px] md:text-xs tracking-[0.25em] uppercase font-medium animate-pulse">
          Complimentary Nationwide Shipping on All Orders Over GH₵ {FREE_SHIPPING_THRESHOLD.toLocaleString()}
        </p>
      </div>

      <Hero setActiveFilter={setActiveFilter} />

      <main id="collection-grid" className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-12 max-w-xl mx-auto">
          <span className="text-xs font-semibold tracking-[0.3em] text-[#A37887] uppercase block mb-3">
            The Edit
          </span>
          <h2 className="text-3xl md:text-4xl font-serif tracking-wide uppercase text-black mb-4">
            Curated Masterpieces
          </h2>
          <div className="h-[1px] w-12 bg-black mx-auto"></div>
        </div>

        <div className="flex justify-center items-center space-x-8 md:space-x-12 mb-16 border-b border-[#A37887]/20 pb-4 text-xs tracking-[0.2em] font-medium uppercase">
          {["All", "Premium Handbags", "Fine Sandals"].map((tabName) => (
            <button
              key={tabName}
              onClick={() => setActiveFilter(tabName)}
              className={`pb-4 relative transition-colors duration-300 cursor-pointer focus:outline-none ${
                activeFilter === tabName ? "text-black font-bold" : "text-black/40 hover:text-black"
              }`}
            >
              {tabName}
              {activeFilter === tabName && (
                <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#A37887] animate-[fadeIn_0.3s_ease-out]" />
              )}
            </button>
          ))}
        </div>

        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
            {filteredProducts.map((product) => (
              <ProductCard 
                key={product.id}
                product={product}
                onProductClick={setSelectedProduct}
                onAddToCart={handleAddToCart}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 text-sm tracking-widest text-black/40 uppercase">
            No items found in this category selection.
          </div>
        )}
      </main>

      <CartDrawer 
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        subtotal={subtotal}
        totalItemsInBag={totalItemsInBag}
        onCheckoutClick={() => {
          setIsCartOpen(false); // Close cart sidebar drawer automatically
          setIsCheckoutOpen(true); // Open the checkout payment sheet
        }}
      />

      <QuickView 
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
      />

      {/* New Modular Checkout View Layer */}
      <CheckoutModal 
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cart={cart}
        subtotal={subtotal}
        onClearCart={handleClearCart}
      />

      <footer className="bg-black text-white pt-20 pb-8 border-t border-[#A37887]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-12 pb-16 border-b border-white/10">
          <div className="flex flex-col items-start text-left">
            <h3 className="text-xl font-serif tracking-widest uppercase font-black mb-4">
              GIRLY GOODIES
            </h3>
            <p className="text-xs tracking-wider text-white/60 uppercase leading-relaxed max-w-sm">
              An uncompromised dedication to premium style, bringing curated luxury directly to your wardrobe line.
            </p>
          </div>

          <div className="flex flex-col items-start text-left">
            <h4 className="text-xs font-bold tracking-[0.25em] text-[#E5C1CB] uppercase mb-4">
              Assistance
            </h4>
            <div className="flex flex-col space-y-2.5 text-[11px] tracking-widest uppercase text-white/70">
              <a href="#" className="hover:text-[#E5C1CB] transition-colors">Complimentary Shipping</a>
              <a href="#" className="hover:text-[#E5C1CB] transition-colors">Returns & Exchanges</a>
              <a href="#" className="hover:text-[#E5C1CB] transition-colors">Track Your Order</a>
            </div>
          </div>

          <div className="flex flex-col items-start text-left">
            <h4 className="text-xs font-bold tracking-[0.25em] text-[#E5C1CB] uppercase mb-4">
              The Journal
            </h4>
            <p className="text-[11px] tracking-wider text-white/60 uppercase mb-4">
              Subscribe to receive private collection previews and editorial updates.
            </p>
            <form onSubmit={(e) => e.preventDefault()} className="w-full flex border-b border-white/30 focus-within:border-[#E5C1CB] transition-colors duration-300 pb-1">
              <input 
                type="email" 
                placeholder="ENTER YOUR EMAIL" 
                className="bg-transparent text-xs tracking-widest w-full py-2 text-white focus:outline-none placeholder:text-white/30 uppercase"
              />
              <button type="submit" className="text-xs tracking-widest text-[#E5C1CB] hover:text-white font-bold ml-2 uppercase focus:outline-none">
                Join
              </button>
            </form>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 pt-8 text-center">
          <p className="text-[10px] tracking-[0.4em] uppercase text-[#E5C1CB]/80">
            © 2026 GIRLY GOODIES — All Rights Reserved.
          </p>
        </div>
      </footer>

    </div>
  );
}