// src/app/layout.tsx
import type { Metadata } from 'next';
import './globals.css'; // Wajib import global CSS (Tailwind)

export const metadata: Metadata = {
  title: 'Katalog Pakaian',
  description: 'Aplikasi katalog pakaian elegan',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}