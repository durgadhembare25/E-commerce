
import React from 'react';
import { ShoppingBag, LayoutDashboard, Sparkles, ShoppingCart } from 'lucide-react';

interface HeaderProps {
  activeTab: 'shop' | 'dashboard';
  setActiveTab: (tab: 'shop' | 'dashboard') => void;
  cartCount: number;
}

const Header: React.FC<HeaderProps> = ({ activeTab, setActiveTab, cartCount }) => {
  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
              <Sparkles className="text-white" size={18} />
            </div>
            <span className="font-bold text-xl tracking-tight hidden sm:block">OmniSuggest AI</span>
          </div>

          <nav className="flex items-center gap-1">
            <button
              onClick={() => setActiveTab('shop')}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all flex items-center gap-2 ${
                activeTab === 'shop' 
                  ? 'bg-indigo-50 text-indigo-700' 
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <ShoppingBag size={18} /> Store
            </button>
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all flex items-center gap-2 ${
                activeTab === 'dashboard' 
                  ? 'bg-indigo-50 text-indigo-700' 
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <LayoutDashboard size={18} /> Model Analytics
            </button>
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <div className="relative">
            <button className="p-2 text-slate-600 hover:text-indigo-600 transition-colors">
              <ShoppingCart size={24} />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-indigo-600 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-white">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
          <div className="h-8 w-[1px] bg-slate-200 hidden sm:block"></div>
          <button className="hidden sm:block text-sm font-bold text-indigo-600 hover:text-indigo-700">
            Sign In
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
