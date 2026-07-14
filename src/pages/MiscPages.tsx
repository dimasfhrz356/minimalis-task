import { useAuth } from '../store/auth';
import { Button } from '../components/ui/Button';
import { useCart } from '../store/cart';
import { formatRupiah } from '../utils/currency';

export function Profile() {
  const { user, logout } = useAuth();

  return (
    <div className="max-w-2xl mx-auto p-6 pt-12">
      <h1 className="text-3xl font-bold text-slate-900 mb-8">Profil</h1>
      
      <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm mb-6">
        <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center text-2xl font-bold text-slate-900 mb-4">
          {user?.name.charAt(0).toUpperCase()}
        </div>
        <h2 className="text-xl font-bold text-slate-900">{user?.name}</h2>
        <p className="text-slate-500">{user?.email}</p>
      </div>

      <Button onClick={logout} variant="outline" fullWidth className="text-red-500 hover:text-red-600 border-red-100 hover:bg-red-50">
        Keluar
      </Button>
    </div>
  );
}

export function Cart() {
  const { items, removeFromCart, clearCart } = useCart();

  const total = items.reduce((s, it) => s + it.price * (it.quantity ?? 1), 0);

  return (
    <div className="max-w-2xl mx-auto p-6 pt-12">
      <h1 className="text-3xl font-bold text-slate-900 mb-6">Keranjang Belanja</h1>

      {items.length === 0 ? (
        <div className="flex flex-col items-center justify-center min-h-[40vh]">
          <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mb-6">
            <span className="text-3xl">🛒</span>
          </div>
          <h2 className="text-xl font-semibold text-slate-900">Keranjang kosong</h2>
          <p className="text-slate-500 text-center max-w-sm">Tambahkan produk ke keranjang untuk melihatnya di sini.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {items.map((it) => (
            <div key={it.id} className="flex items-center gap-4 bg-white p-4 rounded-2xl border border-slate-100">
              <img src={it.thumbnail} className="w-20 h-20 object-contain" alt={it.title} />
              <div className="flex-1">
                <div className="font-semibold">{it.title}</div>
                <div className="text-sm text-slate-500">Jumlah: {it.quantity}</div>
              </div>
              <div className="text-right">
                <div className="font-bold">{formatRupiah(it.price)}</div>
                <button className="text-sm text-red-500 mt-2" onClick={() => removeFromCart(it.id)}>Hapus</button>
              </div>
            </div>
          ))}

          <div className="bg-white p-4 rounded-2xl border border-slate-100 flex items-center justify-between">
            <div>
              <div className="text-sm text-slate-500">Total</div>
              <div className="text-xl font-bold">{formatRupiah(total)}</div>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" onClick={clearCart}>Kosongkan</Button>
              <Button>Checkout</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
