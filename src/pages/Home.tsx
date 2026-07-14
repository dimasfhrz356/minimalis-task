import { useState, useEffect, useMemo } from 'react';
import { Search, Loader2 } from 'lucide-react';
import { Input } from '../components/ui/Input';
import { ProductCard, Product } from '../components/ui/ProductCard';

export function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');
  
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setStatus('loading');
        const res = await fetch('https://dummyjson.com/products?limit=100');
        if (!res.ok) throw new Error('Failed to fetch');
        const data = await res.json();
        
        setProducts(data.products);
        
        const cats = Array.from(new Set(data.products.map((p: Product) => p.category))) as string[];
        setCategories(cats);
        
        setStatus('success');
      } catch (err) {
        setStatus('error');
      }
    };
    fetchData();
  }, []);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchSearch = product.title.toLowerCase().includes(search.toLowerCase());
      const matchCategory = selectedCategory ? product.category === selectedCategory : true;
      return matchSearch && matchCategory;
    });
  }, [products, search, selectedCategory]);

  return (
    <div className="max-w-2xl mx-auto p-6 pt-12">
      <header className="mb-8 rounded-[2rem] border border-slate-200 bg-white/85 p-6 shadow-sm backdrop-blur-xl">
        <p className="text-sm uppercase tracking-[0.3em] text-slate-400 mb-3">Katalog</p>
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Temukan produk yang Anda sukai</h1>
        <p className="text-slate-500 max-w-xl">Cari dan saring produk terbaru, lalu buka detail produk untuk informasi lengkap.</p>
      </header>

      <div className="sticky top-0 bg-slate-50/90 backdrop-blur-xl py-4 z-10 mb-2 -mx-6 px-6 border-b border-slate-200">
        <Input
          placeholder="Cari produk..."
          icon={<Search className="w-5 h-5" />}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        
        <div className="flex gap-2 overflow-x-auto mt-4 pb-2 scrollbar-hide snap-x">
          <button
            onClick={() => setSelectedCategory(null)}
            className={`snap-start whitespace-nowrap px-4 py-2 rounded-2xl text-sm font-medium transition-colors ${
              selectedCategory === null ? 'bg-slate-900 text-white' : 'bg-white text-slate-600 border border-slate-200'
            }`}
          >
            Semua
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`snap-start whitespace-nowrap px-4 py-2 rounded-2xl text-sm font-medium transition-colors capitalize ${
                selectedCategory === cat ? 'bg-slate-900 text-white' : 'bg-white text-slate-600 border border-slate-200'
              }`}
            >
              {cat.replace('-', ' ')}
            </button>
          ))}
        </div>

        <div className="mt-3 flex items-center justify-between gap-4 text-sm text-slate-500">
          <span>{filteredProducts.length} produk</span>
          <span>{selectedCategory ? selectedCategory.replace('-', ' ') : 'Semua kategori'}</span>
        </div>
      </div>

      {status === 'loading' && (
        <div className="flex flex-col items-center justify-center py-20 text-slate-400">
          <Loader2 className="w-8 h-8 animate-spin mb-4" />
          <p>Memuat produk...</p>
        </div>
      )}

      {status === 'error' && (
        <div className="text-center py-20 text-red-500">
          <p>Gagal memuat produk. Silakan coba lagi nanti.</p>
        </div>
      )}

      {status === 'success' && (
        <>
          {filteredProducts.length === 0 ? (
            <div className="text-center py-20 text-slate-500">
              <p>Tidak ditemukan produk yang sesuai.</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}
