import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router';
import { ChevronLeft, Star, ShoppingCart, Loader2 } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Product } from '../components/ui/ProductCard';
import { useCart } from '../store/cart';
import { formatRupiah } from '../utils/currency';

export function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState<Product | null>(null);
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchDetail = async () => {
      try {
        setStatus('loading');
        const res = await fetch(`https://dummyjson.com/products/${id}`);
        if (!res.ok) throw new Error('Failed to fetch');
        const data = await res.json();
        setProduct(data);
        setStatus('success');
      } catch (err) {
        setStatus('error');
      }
    };
    fetchDetail();
  }, [id]);

  const imageSources = product?.images ?? (product?.thumbnail ? [product.thumbnail] : []);

  if (status === 'loading') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <Loader2 className="w-8 h-8 animate-spin text-slate-400" />
      </div>
    );
  }

  if (status === 'error' || !product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-white">
        <p className="text-red-500 mb-4">Failed to load product detail.</p>
        <Button onClick={() => navigate(-1)} variant="outline">Go Back</Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white pb-24">
      <div className="relative bg-slate-50 pb-6">
        <button
          onClick={() => navigate(-1)}
          className="absolute left-6 top-6 z-10 w-11 h-11 bg-white/90 backdrop-blur-md rounded-2xl flex items-center justify-center shadow-sm"
        >
          <ChevronLeft className="w-6 h-6 text-slate-900" />
        </button>

        <div className="aspect-square overflow-hidden bg-slate-50 flex items-center justify-center p-6">
          <img
            src={product.thumbnail}
            alt={product.title}
            className="max-h-full max-w-full object-contain"
          />
        </div>

        <div className="mt-4 px-6">
          <div className="flex gap-3 overflow-x-auto scrollbar-hide pb-2">
            {imageSources.map((src, index) => (
              <button
                key={index}
                className="flex-shrink-0 rounded-3xl border border-slate-200 bg-white p-2 shadow-sm"
              >
                <img src={src} alt={`${product.title} ${index + 1}`} className="h-20 w-20 object-contain" />
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="p-6 max-w-2xl mx-auto">
        <div className="flex flex-wrap items-center gap-2 mb-4">
          <span className="bg-slate-100 text-slate-600 px-3 py-1 rounded-full text-xs font-semibold capitalize">
            {product.category.replace('-', ' ')}
          </span>
          <div className="flex items-center gap-1 text-sm font-medium text-slate-700">
            <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
            {product.rating.toFixed(1)}
          </div>
          <span className="ml-auto rounded-full bg-emerald-100 text-emerald-700 px-3 py-1 text-xs font-semibold">
            {product.stock} tersedia
          </span>
        </div>

        <h1 className="text-3xl font-bold text-slate-900 mb-2 leading-tight">{product.title}</h1>
        <p className="text-3xl font-bold text-slate-900 mb-6">{formatRupiah(product.price)}</p>

        <div className="grid gap-4 sm:grid-cols-2 mb-8">
          <div className="rounded-3xl bg-slate-50 p-5">
            <p className="text-xs uppercase tracking-[0.3em] text-slate-400 mb-2">Brand</p>
            <p className="text-sm font-semibold text-slate-900">{product.brand}</p>
          </div>
          <div className="rounded-3xl bg-slate-50 p-5">
            <p className="text-xs uppercase tracking-[0.3em] text-slate-400 mb-2">Discount</p>
            <p className="text-sm font-semibold text-slate-900">{product.discountPercentage}%</p>
          </div>
        </div>

        <div className="mb-8">
          <h2 className="text-base font-semibold text-slate-900 mb-3">Description</h2>
          <p className="text-slate-600 leading-relaxed text-sm">
            {product.description}
          </p>
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-100 p-6 pb-safe">
        <div className="max-w-2xl mx-auto flex gap-4">
          <Button variant="outline" className="w-14 h-14 flex-shrink-0 rounded-2xl border-slate-200">
            <ShoppingCart className="w-6 h-6 text-slate-900" />
          </Button>
          <Button className="flex-1 h-14 rounded-2xl text-base shadow-lg shadow-slate-900/10" onClick={() => product && addToCart(product)}>
            Tambah ke Keranjang
          </Button>
        </div>
      </div>
    </div>
  );
}
