// src/app/(shop)/page.tsx
import Image from "next/image";
import Link from "next/link";
import { getProducts } from "@/services/product";

// Mengaktifkan Incremental Static Regeneration (ISR) - Update data di background tiap 60 detik
export const revalidate = 60;

export default async function ShopPage() {
  // Mengambil data produk langsung di Server Component
  const products = await getProducts();

  return (
    <div className="space-y-6">
      {/* Bagian Atas: Info Kategori & Sorting */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-brand-dark">Semua Produk</h1>
          <p className="text-sm text-gray-500">{products.length} produk ditemukan</p>
        </div>
        
        {/* Dropdown urutan dengan tag option huruf kecil yang benar */}
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-500">Urutkan:</span>
          <select className="rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-sm text-gray-700 outline-none focus:border-brand-primary">
            <option value="popular">Paling Populer</option>
            <option value="newest">Terbaru</option>
            <option value="price-low">Harga: Rendah ke Tinggi</option>
            <option value="price-high">Harga: Tinggi ke Rendah</option>
          </select>
        </div>
      </div>

      {/* Grid Produk Responsif */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {products.map((product) => (
          <div 
            key={product.id} 
            className="group relative flex flex-col rounded-2xl border border-gray-100 bg-white p-3 transition-all duration-300 hover:shadow-lg hover:shadow-gray-100"
          >
            {/* 1. Area Foto Vertikal */}
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-gray-50">
              <Image
                src={product.imageUrl || "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=500&auto=format&fit=crop&q=60"}
                alt={product.name}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                priority={product.id === "1"} // Gambar pertama di-load lebih cepat untuk mengoptimalkan LCP
              />

              {/* Badge Status Kondisional berdasarkan harga */}
              <div className="absolute top-3 left-3">
                <span className={`rounded-md px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-white shadow-sm ${
                  product.price > 200000 ? 'bg-brand-primary' : 'bg-emerald-500'
                }`}>
                  {product.price > 200000 ? 'Best Seller' : 'New'}
                </span>
              </div>

              {/* Tombol Wishlist (Ikon Hati) */}
              <button className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/80 text-gray-600 backdrop-blur-sm transition-all hover:bg-white hover:text-red-500 shadow-sm">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="h-4 w-4">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
                </svg>
              </button>
            </div>

            {/* 2. Informasi Konten Produk */}
            <div className="mt-4 flex flex-1 flex-col justify-between">
              <div>
                <span className="text-xs font-medium text-gray-400 uppercase tracking-wider">
                  {product.category || "Pakaian"}
                </span>
                <Link href={`/product/${product.id}`} className="mt-1 block">
                  <h3 className="text-sm font-semibold text-brand-dark line-clamp-1 group-hover:text-brand-primary transition-colors">
                    {product.name}
                  </h3>
                </Link>
              </div>

              {/* Bagian Bawah Kartu: Harga & Tombol Add to Cart */}
              <div className="mt-4 flex items-center justify-between">
                <div className="flex flex-col">
                  <span className="text-xs text-gray-400">Harga</span>
                  <span className="text-sm font-bold text-brand-dark">
                    Rp {product.price.toLocaleString("id-ID")}
                  </span>
                </div>

                {/* Tombol Tambah Keranjang Bulat sesuai Opsi 1 */}
                <button className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-primary text-white transition-all hover:bg-brand-primary-hover shadow-md shadow-indigo-100 active:scale-95">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="h-4 w-4">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}