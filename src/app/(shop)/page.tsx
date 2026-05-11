import { getProducts } from '@/services/product';
import Image from 'next/image';

export const revalidate = 60; // ISR: Cache ulang setiap 60 detik

export default async function CatalogPage() {
  const products = await getProducts();

  return (
    <div>
      <h2 className="mb-8 text-xl font-medium text-gray-700">Koleksi Terbaru</h2>
      
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {products.map((product) => (
          <div key={product.id} className="group flex flex-col rounded-lg bg-white p-4 shadow-sm transition-shadow hover:shadow-md">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-md bg-gray-100">
              <img 
                src={product.imageUrl} 
                alt={product.name}
                className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <div className="mt-4 flex flex-col flex-grow">
              <h3 className="text-sm font-medium text-gray-900">{product.name}</h3>
              <p className="mt-1 text-sm text-gray-500 line-clamp-2">{product.description}</p>
              <div className="mt-auto pt-4">
                <p className="font-semibold text-gray-900">
                  Rp {product.price.toLocaleString('id-ID')}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}