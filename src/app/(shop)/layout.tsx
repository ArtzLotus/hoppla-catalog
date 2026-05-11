import Footer from "@/components/shop/footer";

export default function ShopLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-[#fafafa]">
        <header className="border-b bg-white py-4 shadow-sm">
            <div className="container mx-auto px-4">
                <h1 className="text-2xl font-semibold tracking-wider text-gray-800">HOPPLA</h1>
            </div>
        </header>
                
        <main className="flex-grow container mx-auto px-4 py-8">
            {children}
        </main>

        <Footer />
    </div>
  );
}