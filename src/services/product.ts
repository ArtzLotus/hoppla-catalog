// src/services/product.ts
import { Product } from '@/types';

// Data dummy untuk pengembangan awal
const DUMMY_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'HOPPLA WIDE SHORT PANTS ',
    description: 'Gaun dengan potongan modest, dihiasi motif floral klasik yang lembut.',
    price: 350000,
    imageUrl: '/hoppla_pants.jpg',
    category: 'Dress',
    createdAt: new Date(),
  },
  {
    id: '2',
    name: 'HOPPLA CLASSIC JAGUAR SHIRT',
    description: 'Atasan dengan aksen renda (lace) yang memberikan kesan angelic dan elegan.',
    price: 275000,
    imageUrl: '/hoppla_shirt.jpg',
    category: 'Top',
    createdAt: new Date(),
  },
  {
    id: '3',
    name: 'HOPPLA WORKPANTS BLACK',
    description: 'Rok lipit berbahan sifon jatuh yang sangat cocok dipadukan dengan atasan renda.',
    price: 250000,
    imageUrl: '/hoppla_workpants.jpg',
    category: 'Bottom',
    createdAt: new Date(),
  }
];

export async function getProducts(): Promise<Product[]> {
  // Nanti ganti ini dengan koneksi ke database yang sebenarnya (misal: Supabase/Prisma)
  // const { data } = await supabase.from('products').select('*');
  // return data;
  
  return new Promise((resolve) => {
    setTimeout(() => resolve(DUMMY_PRODUCTS), 800); // Simulasi delay network
  });
}

export async function getProductById(id: string): Promise<Product | undefined> {
  return DUMMY_PRODUCTS.find(p => p.id === id);
}