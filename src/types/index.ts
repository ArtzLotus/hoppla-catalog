// src/types/index.ts
export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  category: string;
  createdAt: Date;
}

export interface User {
  id: string;
  email: string;
  role: 'admin';
}