// src/app/(shop)/layout.tsx
import Header from "@/components/shop/header";
import Sidebar from "@/components/shop/sidebar";
import Footer from "@/components/shop/footer";

export default function ShopLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      {/* Navigasi Atas */}
      <Header />
      
      {/* Konten Utama dengan Sidebar */}
      <div className="flex flex-1">
        <Sidebar />
        <main className="flex-1 bg-gray-50/50 p-8">
          {children}
        </main>
      </div>

      {/* Footer Bawah */}
      <Footer />
    </div>
  );
}