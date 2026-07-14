import { Link } from 'react-router';
import { Star } from 'lucide-react';
import { Button } from './Button';
import { useCart } from '../../store/cart';
import { formatRupiah } from '../../utils/currency';

export interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  rating: number;
  thumbnail: string;
  category: string;
  brand?: string;
  stock?: number;
  discountPercentage?: number;
  images?: string[];
}

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();

  return (
    <div className="group flex flex-col bg-white rounded-2xl overflow-hidden border border-slate-100 hover:shadow-lg hover:border-slate-200 transition-all">
      <Link to={`/product/${product.id}`} className="aspect-square bg-slate-50 relative overflow-hidden p-4 block">
        <img 
          src={product.thumbnail} 
          alt={product.title}
          className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
      </Link>
      <div className="p-4 flex flex-col flex-1">
        <div className="flex items-center space-x-1 mb-2">
          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
          <span className="text-xs font-medium text-slate-600">{product.rating.toFixed(1)}</span>
        </div>
        <h3 className="font-semibold text-slate-900 leading-tight mb-1 line-clamp-2">{product.title}</h3>
        <p className="text-xs text-slate-500 mb-3 capitalize">{product.category.replace('-', ' ')}</p>
        <div className="mt-auto flex items-center justify-between gap-3">
          <span className="font-bold text-lg text-slate-900">{formatRupiah(product.price)}</span>
          <Button variant="primary" onClick={() => addToCart(product)}>
            Tambah
          </Button>
        </div>
      </div>
    </div>
  );
}
