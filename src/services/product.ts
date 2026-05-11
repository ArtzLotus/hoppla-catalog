// src/services/product.ts
import { Product } from '@/types';

// Data dummy untuk pengembangan awal
const DUMMY_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Vintage Floral Midi Dress',
    description: 'Gaun dengan potongan modest, dihiasi motif floral klasik yang lembut.',
    price: 350000,
    imageUrl: 'https://via.placeholder.com/400x500?text=Floral+Dress',
    category: 'Dress',
    createdAt: new Date(),
  },
  {
    id: '2',
    name: 'White Lace Blouse',
    description: 'Atasan dengan aksen renda (lace) yang memberikan kesan angelic dan elegan.',
    price: 275000,
    imageUrl: 'https://via.placeholder.com/400x500?text=Lace+Blouse',
    category: 'Top',
    createdAt: new Date(),
  },
  {
    id: '3',
    name: 'Pleated Chiffon Skirt',
    description: 'Rok lipit berbahan sifon jatuh yang sangat cocok dipadukan dengan atasan renda.',
    price: 250000,
    imageUrl: 'https://via.placeholder.com/400x500?text=Pleated+Skirt',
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