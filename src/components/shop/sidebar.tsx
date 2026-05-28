// src/components/shop/sidebar.tsx

// Dummy categories sesuai kebutuhan Hoppla
const CATEGORIES = [
  { name: 'Semua Produk', count: 42 },
  { name: 'Baju & Atasan', count: 18 },
  { name: 'Celana & Bawahan', count: 14 },
  { name: 'Aksesoris & Keychain', count: 10 },
];

const TYPES = ['Basic', 'Pattern', 'Oversize', 'Zippers'];
const COLORS = [
  { name: 'Black', hex: '#000000' },
  { name: 'White', hex: '#ffffff', border: true },
  { name: 'Brown', hex: '#7c2d12' },
  { name: 'Indigo', hex: '#4f46e5' },
];

export default function Sidebar() {
  return (
    <aside className="sticky top-16 h-[calc(100vh-4rem)] w-64 overflow-y-auto border-r border-gray-100 bg-white p-6">
      {/* Blok 1: Kategori Utama */}
      <div className="mb-8">
        <h3 className="mb-4 text-xs font-bold uppercase tracking-wider text-gray-400">Kategori</h3>
        <ul className="space-y-1">
          {CATEGORIES.map((category, idx) => (
            <li key={idx}>
              {/* Menggunakan bg-brand-bg dan text-brand-primary untuk status kategori aktif */}
              <button 
                className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition-colors ${
                  idx === 0 
                    ? 'bg-brand-bg font-semibold text-brand-primary' 
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                <span>{category.name}</span>
                <span className="text-xs text-gray-400">{category.count}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Blok 2: Filter Tipe Pakaian */}
      <div className="mb-8">
        <h3 className="mb-4 text-xs font-bold uppercase tracking-wider text-gray-400">Tipe</h3>
        <div className="space-y-2">
          {TYPES.map((type) => (
            <label key={type} className="flex items-center gap-3 text-sm text-gray-600 cursor-pointer select-none">
              {/* Menggunakan text-brand-primary dan focus:ring-brand-primary pada checkbox */}
              <input 
                type="checkbox" 
                className="h-4 w-4 rounded border-gray-300 text-brand-primary focus:ring-brand-primary" 
              />
              <span>{type}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Blok 3: Filter Warna */}
      <div>
        <h3 className="mb-4 text-xs font-bold uppercase tracking-wider text-gray-400">Warna</h3>
        <div className="space-y-2">
          {COLORS.map((color) => (
            <label key={color.name} className="flex items-center gap-3 text-sm text-gray-600 cursor-pointer select-none">
              <span 
                className={`h-4 w-4 rounded-full ${color.border ? 'border border-gray-300' : ''}`}
                style={{ backgroundColor: color.hex }}
              />
              <span>{color.name}</span>
            </label>
          ))}
        </div>
      </div>
    </aside>
  );
}