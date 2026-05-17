"use client";

import React, { useState } from "react";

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

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  subtotal: number;
  onClearCart: () => void;
}

export default function CheckoutModal({
  isOpen,
  onClose,
  cart,
  subtotal,
  onClearCart,
}: CheckoutModalProps) {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    city: "Accra",
    address: "",
    paymentMethod: "momo",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [orderId, setOrderId] = useState("");

  if (!isOpen) return null;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate luxury processing state (e.g., validating transaction via local gateway API architecture)
    setTimeout(() => {
      const generatedId = "GG-" + Math.floor(100000 + Math.random() * 900000);
      setOrderId(generatedId);
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 2500);
  };

  const handleFinalClose = () => {
    onClearCart();
    setIsSuccess(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-end overflow-hidden animate-[fadeIn_0.2s_ease-out]">
      {/* Dark backdrop overlay close trigger */}
      <div onClick={isSuccess ? handleFinalClose : onClose} className="absolute inset-0 bg-black/50 backdrop-blur-xs" />

      {/* Sliding Checkout Sheet */}
      <div className="relative bg-white w-full sm:w-[500px] h-full shadow-2xl flex flex-col z-10 animate-[scaleIn_0.3s_cubic-bezier(0.16,1,0.3,1)] overflow-y-auto">
        
        {/* SUCCESS STATE DISPLAY PANEL */}
        {isSuccess ? (
          <div className="flex-grow flex flex-col items-center justify-center p-8 text-center bg-white space-y-6 animate-[fadeIn_0.4s_ease-out]">
            <div className="w-16 h-16 bg-[#A37887]/10 text-[#A37887] rounded-full flex items-center justify-center text-2xl font-bold animate-bounce">
              ✓
            </div>
            <div className="space-y-2">
              <span className="text-[10px] tracking-[0.3em] text-[#A37887] uppercase font-bold block">
                Reservation Confirmed
              </span>
              <h3 className="text-2xl font-serif tracking-wide text-black uppercase font-black">
                Thank You, {formData.fullName.split(" ")[0]}
              </h3>
              <p className="text-xs font-mono text-black/40 mt-1">Order Ref: {orderId}</p>
            </div>
            <div className="h-[1px] w-12 bg-black/10" />
            <p className="text-xs tracking-wide text-black/60 uppercase leading-relaxed max-w-sm font-medium">
              Your luxury request has been logged. Our private concierge will contact you via phone at <span className="text-black font-bold">{formData.phone}</span> shortly to finalize delivery tracking coordinates.
            </p>
            <button
              onClick={handleFinalClose}
              className="w-full bg-black text-white hover:bg-[#A37887] py-4 text-xs tracking-widest font-medium uppercase transition-colors duration-300 rounded-sm focus:outline-none cursor-pointer"
            >
              Return To Gallery
            </button>
          </div>
        ) : (
          /* ACTIVE CHECKOUT FORM PANEL */
          <div className="flex flex-col h-full">
            {/* Form Header */}
            <div className="p-6 border-b border-black/5 flex items-center justify-between bg-stone-50">
              <h3 className="text-base font-serif tracking-widest uppercase font-black text-black">
                Secure Checkout
              </h3>
              <button 
                onClick={onClose}
                className="text-black/40 hover:text-black text-xs font-mono focus:outline-none cursor-pointer"
              >
                ✕
              </button>
            </div>

            {/* Form Body Wrap */}
            <form onSubmit={handleSubmit} className="flex-grow flex flex-col justify-between p-6 overflow-y-auto space-y-6 text-left">
              
              {/* Customer Contact Inputs */}
              <div className="space-y-4">
                <h4 className="text-[10px] tracking-[0.25em] text-[#A37887] uppercase font-black border-b border-black/5 pb-1">
                  1. Contact Information
                </h4>
                <div className="space-y-3">
                  <div>
                    <label className="text-[9px] tracking-widest uppercase font-bold text-black/50 block mb-1">Full Name</label>
                    <input 
                      type="text" required name="fullName" value={formData.fullName} onChange={handleInputChange}
                      className="w-full border border-black/10 rounded-sm p-2.5 text-xs focus:outline-none focus:border-[#A37887] bg-stone-50/50 uppercase tracking-wider text-black"
                      placeholder="e.g., Ama Mensah"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="text-[9px] tracking-widest uppercase font-bold text-black/50 block mb-1">Email Address</label>
                      <input 
                        type="email" required name="email" value={formData.email} onChange={handleInputChange}
                        className="w-full border border-black/10 rounded-sm p-2.5 text-xs focus:outline-none focus:border-[#A37887] bg-stone-50/50 text-black"
                        placeholder="ama@domain.com"
                      />
                    </div>
                    <div>
                      <label className="text-[9px] tracking-widest uppercase font-bold text-black/50 block mb-1">Phone Number</label>
                      <input 
                        type="tel" required name="phone" value={formData.phone} onChange={handleInputChange}
                        className="w-full border border-black/10 rounded-sm p-2.5 text-xs focus:outline-none focus:border-[#A37887] bg-stone-50/50 text-black"
                        placeholder="e.g., 050 123 4567"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Delivery Logistics */}
              <div className="space-y-4">
                <h4 className="text-[10px] tracking-[0.25em] text-[#A37887] uppercase font-black border-b border-black/5 pb-1">
                  2. Delivery Coordinates
                </h4>
                <div className="space-y-3">
                  <div>
                    <label className="text-[9px] tracking-widest uppercase font-bold text-black/50 block mb-1">City / Region</label>
                    <select 
                      name="city" value={formData.city} onChange={handleInputChange}
                      className="w-full border border-black/10 rounded-sm p-2.5 text-xs focus:outline-none focus:border-[#A37887] bg-stone-50/50 uppercase tracking-wider text-black font-medium"
                    >
                      <option value="Accra">Accra / Greater Accra</option>
                      <option value="Tarkwa">Tarkwa / Western</option>
                      <option value="Kumasi">Kumasi / Ashanti</option>
                      <option value="Takoradi">Takoradi / Western</option>
                      <option value="Tamale">Tamale / Northern</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-[9px] tracking-widest uppercase font-bold text-black/50 block mb-1">Street Address / Digital Address</label>
                    <input 
                      type="text" required name="address" value={formData.address} onChange={handleInputChange}
                      className="w-full border border-black/10 rounded-sm p-2.5 text-xs focus:outline-none focus:border-[#A37887] bg-stone-50/50 uppercase tracking-wider text-black"
                      placeholder="e.g., WS-123-4567, University Blvd"
                    />
                  </div>
                </div>
              </div>

              {/* Local Payment Options */}
              <div className="space-y-4">
                <h4 className="text-[10px] tracking-[0.25em] text-[#A37887] uppercase font-black border-b border-black/5 pb-1">
                  3. Luxury Remittance
                </h4>
                <div className="grid grid-cols-2 gap-3">
                  <label className={`border rounded-sm p-3 flex flex-col items-center justify-center space-y-1 cursor-pointer transition-all ${formData.paymentMethod === "momo" ? "border-black bg-stone-50 font-bold" : "border-black/10 hover:border-black/30"}`}>
                    <input type="radio" name="paymentMethod" value="momo" checked={formData.paymentMethod === "momo"} onChange={handleInputChange} className="sr-only" />
                    <span className="text-xs uppercase tracking-widest">Mobile Money</span>
                    <span className="text-[9px] text-black/40 uppercase tracking-wider">(MTN / Telecel / AT)</span>
                  </label>
                  <label className={`border rounded-sm p-3 flex flex-col items-center justify-center space-y-1 cursor-pointer transition-all ${formData.paymentMethod === "card" ? "border-black bg-stone-50 font-bold" : "border-black/10 hover:border-black/30"}`}>
                    <input type="radio" name="paymentMethod" value="card" checked={formData.paymentMethod === "card"} onChange={handleInputChange} className="sr-only" />
                    <span className="text-xs uppercase tracking-widest">Payment Card</span>
                    <span className="text-[9px] text-black/40 uppercase tracking-wider">(Visa / Mastercard)</span>
                  </label>
                </div>
              </div>

              {/* Checkout Summary Invoice sticky container footer */}
              <div className="pt-4 border-t border-black/5 bg-stone-50/50 p-4 rounded-sm space-y-3">
                <div className="flex justify-between text-xs uppercase tracking-wider text-black/60">
                  <span>Bag Total Items</span>
                  <span className="font-mono text-black font-semibold">{cart.reduce((tot, i) => tot + i.quantity, 0)}</span>
                </div>
                <div className="flex justify-between items-center text-xs tracking-widest uppercase font-bold border-t border-black/5 pt-2">
                  <span>Total Due</span>
                  <span className="text-sm font-serif text-[#A37887]">GH₵ {subtotal.toLocaleString()}</span>
                </div>
                
                <button
                  type="submit"
                  disabled={isSubmitting || cart.length === 0}
                  className="w-full bg-black text-white hover:bg-[#A37887] disabled:bg-black/20 py-4 text-xs tracking-widest font-medium uppercase transition-colors duration-300 shadow-md focus:outline-none flex items-center justify-center cursor-pointer"
                >
                  {isSubmitting ? (
                    <span className="animate-pulse tracking-[0.2em]">Authorizing Remittance...</span>
                  ) : (
                    `Complete Order Request`
                  )}
                </button>
              </div>

            </form>
          </div>
        )}
      </div>
    </div>
  );
}