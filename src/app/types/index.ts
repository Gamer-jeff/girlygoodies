// src/types/index.ts

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  images: string[];    // Array of image paths for your product gallery
  category: string;
  stock: number;
  isFeatured: boolean;
  colors?: string[];   // Optional variants like ['Onyx', 'Blush']
  createdAt: string;
}

export interface CartItem extends Product {
  quantity: number;
  selectedColor?: string;
}