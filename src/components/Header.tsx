import React from 'react';
import { Search, ShoppingCart, Heart, Bell, Cpu, ShieldCheck, Activity, ChevronDown, Layers } from 'lucide-react';

interface HeaderProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  onSearch: () => void;
  selectedCategory: string;
  setSelectedCategory: (cat: string) => void;
  onGoHome: () => void;
  onOpenBrandOutlet: () => void;
  onOpenHelpSupport: () => void;
  onOpenLoadTest: () => void;
  activeView: string;
  cartCount: number;
  userEmail: string;
  userBalance: number;
}

export const Header: React.FC<HeaderProps> = ({
  searchQuery,
  setSearchQuery,
  onSearch,
  selectedCategory,
  setSelectedCategory,
  onGoHome,
  onOpenBrandOutlet,
  onOpenHelpSupport,
  onOpenLoadTest,
  activeView,
  cartCount,
  userEmail,
  userBalance,
}) => {
  return (
    <header className="w-full bg-white border-b border-slate-200 text-xs font-sans select-none sticky top-0 z-40 shadow-xs">
      {/* Top micro bar */}
      <div className="max-w-7xl mx-auto px-4 py-2 flex items-center justify-between text-slate-500 border-b border-slate-100">
        <div className="flex items-center space-x-3 sm:space-x-4">
          <span>
            Hi <span className="font-semibold text-slate-800">{userEmail.split('@')[0]}</span>!
          </span>
          <span className="hidden sm:inline text-slate-200">|</span>
          <span
            onClick={onGoHome}
            className={`hidden md:inline hover:underline cursor-pointer ${
              activeView === 'search_list' ? 'text-purple-700 font-bold' : ''
            }`}
          >
            Daily Deals
          </span>
          <span
            onClick={onOpenBrandOutlet}
            className={`cursor-pointer hover:underline flex items-center gap-1 ${
              activeView === 'brand_outlet' ? 'text-purple-700 font-bold' : 'text-slate-700 font-medium'
            }`}
          >
            <span>Brand Outlet</span>
            <span className="bg-purple-100 text-purple-800 text-[10px] font-bold px-1.5 py-0.2 rounded">
              SALE
            </span>
          </span>
          <span
            onClick={onOpenHelpSupport}
            className={`cursor-pointer hover:underline ${
              activeView === 'help_support' ? 'text-purple-700 font-bold' : 'text-slate-700'
            }`}
          >
            Help & Support
          </span>
        </div>

        <div className="flex items-center space-x-3 sm:space-x-5">
          {/* Top Live System Badges */}
          <div className="hidden sm:flex items-center space-x-4 text-[11px] text-slate-500 uppercase tracking-wider font-semibold">
            <button
              onClick={onOpenLoadTest}
              className="flex items-center hover:text-slate-800 transition-colors"
            >
              <span className="w-2 h-2 bg-emerald-500 rounded-full mr-1.5 animate-ping"></span>
              <span className="w-2 h-2 bg-emerald-500 rounded-full -ml-3 mr-1.5"></span>
              <span className="font-mono font-bold text-slate-800">12,402 TPS</span>
            </button>
          </div>

          <div className="flex items-center space-x-1 text-slate-700 bg-slate-50 px-2.5 py-1 rounded border border-slate-200">
            <span className="text-slate-500 text-[11px]">Balance:</span>
            <span className="font-bold text-slate-900 font-mono">€{userBalance.toFixed(2)}</span>
          </div>

          <div className="flex items-center space-x-3">
            <span className="hidden md:inline hover:underline cursor-pointer text-slate-600">Ship to: 🇩🇪 Germany</span>
            <div className="relative cursor-pointer" onClick={onGoHome}>
              <ShoppingCart className="w-4 h-4 text-slate-700 hover:text-purple-700 transition-colors" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-purple-700 text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Rasberry Brand Bar & Search Section */}
      <div className="max-w-7xl mx-auto px-4 py-3 flex flex-col md:flex-row items-center gap-3">
        {/* Rasberry Logo (Color Purple) + CHOCOLATES */}
        <div className="flex items-center justify-between w-full md:w-auto">
          <div
            onClick={onGoHome}
            className="cursor-pointer select-none pr-4 flex items-center group"
          >
            <span className="text-purple-700 font-black text-3xl tracking-tight group-hover:text-purple-800 transition-colors">
              Rasberry
            </span>
            <span className="ml-2 text-xs font-black px-2 py-0.5 rounded bg-purple-50 text-purple-700 tracking-wider uppercase border border-purple-200">
              CHOCOLATES
            </span>
          </div>
        </div>

        {/* Shop by Category */}
        <div className="hidden lg:flex items-center text-slate-700 cursor-pointer hover:text-purple-700 pr-2">
          <span className="font-medium text-xs">Shop by category</span>
          <ChevronDown className="w-3.5 h-3.5 ml-1 text-slate-400" />
        </div>

        {/* Search Bar Input Group with crisp Purple accent styling */}
        <div className="flex-1 w-full flex items-center">
          <div className="relative flex-1 flex items-center border-2 border-purple-600 rounded-l-md overflow-hidden bg-white shadow-xs">
            <Search className="w-4 h-4 text-slate-400 ml-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && onSearch()}
              placeholder="Search for chocolates (e.g. luxury dark chocolate, Godiva, Ferrero Rocher)..."
              className="w-full py-2 pl-2.5 pr-3 text-sm focus:outline-none text-slate-900 placeholder:text-slate-400"
            />
            <div className="hidden sm:flex items-center border-l border-slate-200 px-3 bg-slate-50 py-2 text-xs text-slate-600 cursor-pointer">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="bg-transparent focus:outline-none cursor-pointer pr-1 font-medium text-slate-700"
              >
                <option value="All">All Confectionery</option>
                <option value="Godiva">Godiva Belgium</option>
                <option value="Ferrero">Ferrero Rocher</option>
                <option value="Milka">Milka Alpine</option>
                <option value="Lindt">Lindt Master</option>
              </select>
            </div>
          </div>

          <button
            onClick={onSearch}
            className="bg-purple-700 hover:bg-purple-800 text-white font-bold text-sm px-6 py-2 rounded-r-md transition-colors border-2 border-purple-700 cursor-pointer shadow-xs h-10 flex items-center justify-center"
          >
            Search
          </button>
        </div>
      </div>
    </header>
  );
};
