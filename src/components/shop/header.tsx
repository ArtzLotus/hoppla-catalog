// src/components/shop/header.tsx
import Link from 'next/link';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 flex h-16 w-full items-center justify-between border-b border-gray-100 bg-white px-8">
      {/* Kiri: Logo */}
      <div className="flex items-center gap-2">
        {/* Menggunakan text-brand-primary-text untuk warna teks utama logo */}
        <Link href="/" className="text-xl font-bold tracking-tight text-brand-primary-text">
          HO<span className="text-brand-secondary-text">PP</span><span className="text-brand-tertiary-text">LA</span>
        </Link>
      </div>

      {/* Tengah: Search Bar Dummy */}
      <div className="w-full max-w-md px-4">
        <div className="relative flex items-center">
          {/* Menggunakan focus:border-brand-primary saat input aktif */}
          <input
            type="text"
            placeholder="Cari produk produk di sini..."
            className="w-full rounded-full border border-gray-200 bg-gray-50 px-4 py-2 text-sm text-gray-900 outline-none transition-all focus:border-brand-primary focus:bg-white"
          />
          <kbd className="absolute right-3 hidden rounded bg-gray-200 px-1.5 py-0.5 text-[10px] font-medium text-gray-500 sm:inline-block">
            ⌘
          </kbd>
        </div>
      </div>

      {/* Kanan: Navigasi Menu & Cart */}
      <div className="flex items-center gap-4 text-sm font-medium text-gray-700">
        <button className="flex items-center gap-1 rounded-full px-3 py-2 transition-colors hover:bg-gray-50">
          <span>Wishlist</span>
          {/* Menggunakan bg-brand-bg dan text-brand-primary untuk badge aktif */}
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-brand-bg text-xs font-semibold text-brand-primary">
            0
          </span>
        </button>
        {/* Menggunakan bg-brand-primary dan hover:bg-brand-primary-hover untuk tombol utama */}
        <button className="flex items-center gap-1 rounded-full bg-brand-primary px-4 py-2 text-white transition-colors hover:bg-brand-primary-hover">
          <span>Keranjang</span>
          {/* Menggunakan background opacity atau tint warna senada di dalam tombol */}
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white/20 text-xs font-semibold text-white">
            0
          </span>
        </button>
      </div>
    </header>
  );
}