import { NavLink } from 'react-router';
import { Home, ShoppingBag, User } from 'lucide-react';

export function BottomTabs() {
  const tabs = [
    { to: '/', icon: Home, label: 'Beranda' },
    { to: '/cart', icon: ShoppingBag, label: 'Keranjang' },
    { to: '/profile', icon: User, label: 'Profil' },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white/95 border-t border-slate-200 px-6 pb-safe pt-3 backdrop-blur-xl z-50 shadow-[0_-12px_40px_rgba(15,23,42,0.06)]">
      <div className="flex justify-between items-center max-w-md mx-auto">
        {tabs.map((tab) => (
          <NavLink
            key={tab.to}
            to={tab.to}
            className={({ isActive }) =>
              `flex flex-col items-center gap-1 rounded-3xl px-4 py-2 transition-all ${
                isActive ? 'bg-slate-900 text-white shadow-xl shadow-slate-900/10' : 'text-slate-400 hover:text-slate-600 hover:bg-slate-100'
              }`
            }
          >
            <tab.icon className="w-6 h-6" />
            <span className="text-[10px] font-semibold">{tab.label}</span>
          </NavLink>
        ))}
      </div>
    </div>
  );
}
