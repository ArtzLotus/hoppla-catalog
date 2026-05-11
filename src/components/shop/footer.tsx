// src/components/shop/Footer.tsx
'use client';

import { useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';

export default function Footer() {
  const router = useRouter();
  const [clickCount, setClickCount] = useState(0);

  // CARA 1: Klik teks footer 3 kali dengan cepat
  const handleSecretAccess = () => {
    const newCount = clickCount + 1;
    setClickCount(newCount);
    
    if (newCount >= 3) {
      router.push('/login');
      setClickCount(0);
    }
    
    // Reset hitungan jika jeda klik lebih dari 1 detik
    setTimeout(() => setClickCount(0), 1000);
  };

  // CARA 2: Shortcut Keyboard (Ctrl + Shift + A)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Jika tekan Ctrl + Shift + A di keyboard, langsung ke login
      if (e.altKey && (e.key === 'A' || e.key === 'a')) {
        e.preventDefault(); // Mencegah fungsi bawaan browser
        router.push('/login');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [router]);

  return (
    <footer className="mt-16 border-t py-8 text-center text-sm text-gray-500">
      <div className="container mx-auto px-4">
        {/* Sekarang area kliknya besar, tidak perlu cari titik */}
        <p 
          onClick={handleSecretAccess}
          className="cursor-default select-none transition-colors hover:text-gray-700"
        >
          &copy; {new Date().getFullYear()} Katalog Pakaian Elegance. All rights reserved.
        </p>
      </div>
    </footer>
  );
}