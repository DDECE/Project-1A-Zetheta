import React, { useState } from 'react';
import { ChocolateItem } from '../types';
import {
  Tag,
  ShieldCheck,
  Truck,
  Star,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Filter,
  Flame,
  Award,
  Package,
} from 'lucide-react';

interface BrandOutletViewProps {
  chocolates: ChocolateItem[];
  onSelectChocolate: (item: ChocolateItem) => void;
  onInstantBuy: (item: ChocolateItem) => void;
  onGoHome: () => void;
}

interface BrandDirectoryEntry {
  letter: string;
  name: string;
  country: string;
  specialty: string;
  discount: string;
  isFeatured?: boolean;
}

export const BrandOutletView: React.FC<BrandOutletViewProps> = ({
  chocolates,
  onSelectChocolate,
  onInstantBuy,
  onGoHome,
}) => {
  const [selectedBrandFilter, setSelectedBrandFilter] = useState<string>('All');
  const [selectedLetter, setSelectedLetter] = useState<string>('All');
  const [selectedDiscountFilter, setSelectedDiscountFilter] = useState<string>('All');
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState<string>('All');

  // Alphabetical brands directory matching eBay Brand Outlet standard
  const ALL_BRANDS_DIRECTORY: BrandDirectoryEntry[] = [
    { letter: 'F', name: 'Ferrero Rocher', country: 'Italy', specialty: 'Hazelnut Pralines & Gold Boxes', discount: 'Up to 25% Off', isFeatured: true },
    { letter: 'G', name: 'Ghirardelli', country: 'United States', specialty: 'San Francisco Cocoa Squares', discount: 'Up to 20% Off' },
    { letter: 'G', name: 'Godiva Belgium 1926', country: 'Belgium', specialty: 'Royal Truffles & Gold Collections', discount: 'Up to 35% Off', isFeatured: true },
    { letter: 'G', name: 'Guylian Artisanal', country: 'Belgium', specialty: 'Original Roasted Hazelnut Seashells', discount: 'Up to 30% Off' },
    { letter: 'L', name: 'Läderach Chocolatier', country: 'Switzerland', specialty: 'Fresh FrischSchoggi Artisan Slabs', discount: 'Up to 20% Off' },
    { letter: 'L', name: 'Leonidas Fresh Belgian', country: 'Belgium', specialty: 'Pure Butter Ganaches & Manons', discount: 'Up to 25% Off' },
    { letter: 'L', name: 'Lindt & Sprüngli', country: 'Switzerland', specialty: 'Swiss Master Chocolatier Pralines', discount: 'Up to 30% Off', isFeatured: true },
    { letter: 'M', name: 'Marabou Pure Cocoa', country: 'Sweden', specialty: 'Nordic Cream Chocolate Bars', discount: 'Up to 20% Off' },
    { letter: 'M', name: 'Merci Finest Selection', country: 'Germany', specialty: 'Assorted European Chocolate Sticks', discount: 'Up to 25% Off' },
    { letter: 'M', name: 'Milka Alpine Milk', country: 'Germany/Switzerland', specialty: '100% Alpine Milk Confectionery & Oreo', discount: 'Up to 40% Off', isFeatured: true },
    { letter: 'N', name: 'Nestlé Les Recettes', country: 'Switzerland', specialty: 'Whole Roasted Hazelnut Dark Bars', discount: 'Up to 20% Off' },
    { letter: 'N', name: 'Neuhaus Master 1857', country: 'Belgium', specialty: 'Inventor of the Original Praline', discount: 'Up to 30% Off' },
    { letter: 'R', name: 'Ritter Sport Squares', country: 'Germany', specialty: 'Quality Chocolate Knick-Pack Squares', discount: 'Up to 25% Off' },
    { letter: 'R', name: 'Royce Nama Chocolate', country: 'Japan', specialty: 'Velvety Fresh Hokkaido Cream Ganache', discount: 'Up to 15% Off' },
    { letter: 'T', name: 'Toblerone Swiss', country: 'Switzerland', specialty: 'Honey & Almond Nougat Triangles', discount: 'Up to 30% Off' },
    { letter: 'T', name: "Tony's Chocolonely", country: 'Netherlands', specialty: '100% Slave-Free Fairtrade Chocolate', discount: 'Up to 20% Off' },
    { letter: 'V', name: 'Valrhona Grand Cru', country: 'France', specialty: 'Master Pastry Chef Single-Origin', discount: 'Up to 25% Off' },
    { letter: 'V', name: 'Venchi 1878', country: 'Italy', specialty: 'Artisan Chocoviar & Gianduja Cremino', discount: 'Up to 30% Off' },
  ];

  const ALPHABET_INDEX = ['All', 'F', 'G', 'L', 'M', 'N', 'R', 'T', 'V'];

  // Filter directory by letter
  const filteredDirectory = ALL_BRANDS_DIRECTORY.filter((brand) => {
    if (selectedLetter === 'All') return true;
    return brand.letter === selectedLetter;
  });

  // Filter chocolates by selected brand
  const outletChocolates = chocolates.filter((item) => {
    const matchesBrand =
      selectedBrandFilter === 'All' ||
      item.brand.toLowerCase().includes(selectedBrandFilter.toLowerCase()) ||
      selectedBrandFilter.toLowerCase().includes(item.brand.toLowerCase());

    const matchesCategory =
      selectedCategoryFilter === 'All' ||
      (selectedCategoryFilter === 'Truffles' && item.title.toLowerCase().includes('truffle')) ||
      (selectedCategoryFilter === 'Boxes' && (item.title.toLowerCase().includes('box') || item.title.toLowerCase().includes('collection'))) ||
      (selectedCategoryFilter === 'Bars' && (item.title.toLowerCase().includes('bar') || item.title.toLowerCase().includes('tablet')));

    return matchesBrand && matchesCategory;
  });

  // Calculate outlet savings
  const getOutletPricing = (item: ChocolateItem, index: number) => {
    const discountPercent = 20 + ((index * 7) % 21); // 20% to 40% discount
    const originalPrice = (item.priceEUR / (1 - discountPercent / 100)).toFixed(2);
    return {
      discountPercent,
      originalPrice,
    };
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-4 font-sans text-slate-900">
      {/* Breadcrumb matching eBay Brand Outlet standard */}
      <div className="flex items-center space-x-2 text-xs text-slate-500 mb-4">
        <button onClick={onGoHome} className="hover:underline text-slate-700">
          Home
        </button>
        <ChevronRight className="w-3 h-3 text-slate-400" />
        <span className="font-semibold text-purple-700">Brand Outlet</span>
        <ChevronRight className="w-3 h-3 text-slate-400" />
        <span className="text-slate-600">Chocolate & Confectionery Direct</span>
      </div>

      {/* Hero Header Banner */}
      <div className="relative rounded-2xl bg-gradient-to-r from-purple-950 via-purple-900 to-indigo-950 text-white p-6 sm:p-8 mb-8 overflow-hidden shadow-lg border border-purple-800/40">
        <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-gradient-to-l from-purple-500/10 to-transparent pointer-events-none"></div>
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center space-x-2 bg-purple-500/20 text-purple-200 border border-purple-400/30 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider mb-3">
            <Flame className="w-3.5 h-3.5 text-amber-400" />
            <span>Official Confectioner Direct Store</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-2">
            Brand Outlet
          </h1>
          <p className="text-sm sm:text-base text-purple-100/90 leading-relaxed mb-4">
            Direct from world-renowned European chocolatiers with up to 40% off. Guaranteed factory-fresh batches, sealed packaging, and temperature-controlled insulated shipping.
          </p>

          {/* Quick Brand Badges */}
          <div className="flex flex-wrap items-center gap-2 pt-1 text-xs">
            <span className="text-purple-300 font-medium mr-1">Featured Outlets:</span>
            {['Godiva Belgium', 'Lindt Swiss Master', 'Ferrero Rocher', 'Milka Alpine'].map((b) => (
              <button
                key={b}
                onClick={() => {
                  setSelectedBrandFilter(b.split(' ')[0]);
                  setSelectedLetter('All');
                }}
                className="bg-white/10 hover:bg-white/20 text-white px-3 py-1 rounded-full border border-white/20 transition-colors font-medium flex items-center gap-1.5"
              >
                <span>{b}</span>
                <span className="text-amber-300 text-[10px] font-bold">SALE</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main 2-Column Grid (Left: Alphabetical Brands, Right: Brand Showcase & Items) */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* LEFT COLUMN: Alphabetical Brands Directory & Filters */}
        <aside className="lg:col-span-1 space-y-6">
          {/* Alphabetical Brand Index Box */}
          <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-xs sticky top-20">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-3">
              <h2 className="font-bold text-sm text-slate-900 flex items-center gap-1.5">
                <Tag className="w-4 h-4 text-purple-600" />
                <span>Brands in Alphabetical Order</span>
              </h2>
              {selectedBrandFilter !== 'All' && (
                <button
                  onClick={() => {
                    setSelectedBrandFilter('All');
                    setSelectedLetter('All');
                  }}
                  className="text-[11px] text-purple-600 hover:underline font-semibold"
                >
                  Clear
                </button>
              )}
            </div>

            {/* A-Z Quick Jump Index */}
            <div className="mb-4">
              <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider block mb-2">
                A–Z Index Filter:
              </span>
              <div className="flex flex-wrap gap-1">
                {ALPHABET_INDEX.map((letter) => {
                  const isActive = selectedLetter === letter;
                  return (
                    <button
                      key={letter}
                      onClick={() => setSelectedLetter(letter)}
                      className={`text-xs px-2.5 py-1 rounded font-bold transition-colors ${
                        isActive
                          ? 'bg-purple-700 text-white shadow-xs'
                          : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                      }`}
                    >
                      {letter}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Alphabetical Brand List */}
            <div className="space-y-1.5 max-h-[420px] overflow-y-auto pr-1">
              {filteredDirectory.map((brand) => {
                const isSelected =
                  selectedBrandFilter.toLowerCase() === brand.name.toLowerCase() ||
                  selectedBrandFilter.toLowerCase() === brand.name.split(' ')[0].toLowerCase();
                return (
                  <button
                    key={brand.name}
                    onClick={() => {
                      setSelectedBrandFilter(brand.name.split(' ')[0]);
                    }}
                    className={`w-full text-left p-2 rounded-lg transition-all flex items-center justify-between ${
                      isSelected
                        ? 'bg-purple-50 border border-purple-300 text-purple-900 font-bold'
                        : 'hover:bg-slate-50 text-slate-700 border border-transparent'
                    }`}
                  >
                    <div className="min-w-0 pr-2">
                      <div className="text-xs font-semibold truncate flex items-center gap-1.5">
                        <span className="w-5 h-5 rounded-full bg-slate-100 text-slate-600 font-mono text-[10px] flex items-center justify-center font-bold">
                          {brand.letter}
                        </span>
                        <span className="truncate">{brand.name}</span>
                      </div>
                      <div className="text-[10px] text-slate-400 pl-6">
                        {brand.country} · {brand.specialty.split(' ')[0]}
                      </div>
                    </div>
                    <span className="text-[10px] font-bold text-amber-700 bg-amber-50 px-1.5 py-0.5 rounded shrink-0 border border-amber-200">
                      {brand.discount}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Category Filter */}
            <div className="border-t border-slate-100 pt-4 mt-4">
              <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider block mb-2">
                Confectionery Type:
              </span>
              <div className="space-y-1 text-xs">
                {['All', 'Truffles', 'Boxes', 'Bars'].map((cat) => (
                  <label
                    key={cat}
                    onClick={() => setSelectedCategoryFilter(cat)}
                    className="flex items-center space-x-2 text-slate-700 hover:text-purple-700 cursor-pointer py-1"
                  >
                    <input
                      type="radio"
                      name="catFilter"
                      checked={selectedCategoryFilter === cat}
                      onChange={() => setSelectedCategoryFilter(cat)}
                      className="text-purple-600 focus:ring-purple-500 rounded"
                    />
                    <span className={selectedCategoryFilter === cat ? 'font-bold text-purple-900' : ''}>
                      {cat === 'All' ? 'All Formats' : cat === 'Boxes' ? 'Gift Boxes & Tins' : cat === 'Bars' ? 'Tablets & Bars' : 'Truffles & Pralines'}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            {/* Trust Assurance Card */}
            <div className="border-t border-slate-100 pt-4 mt-4 space-y-2 text-[11px] text-slate-600 bg-slate-50 p-3 rounded-lg">
              <div className="flex items-center gap-1.5 font-bold text-slate-800">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                <span>Brand Outlet Guarantee</span>
              </div>
              <p>• 100% Authentic confectionery batches</p>
              <p>• Direct manufacturer warranty & fresh date stamp</p>
              <p>• Free thermal cold-pack packaging</p>
            </div>
          </div>
        </aside>

        {/* RIGHT COLUMN: Featured Brand Cards & Outlet Deals Grid */}
        <main className="lg:col-span-3 space-y-6">
          {/* Top Featured Brand Showcase Cards (eBay Brand Outlet Style) */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Award className="w-4 h-4 text-purple-600" />
                <span>Featured Confectionery Outlets</span>
              </h2>
              <span className="text-xs text-slate-500">Official Brand Stores</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
              {[
                {
                  brand: 'Godiva',
                  fullName: 'Godiva Belgium 1926',
                  tag: 'Up to 35% Off',
                  origin: 'Brussels, Belgium',
                  color: 'from-amber-900 to-amber-950',
                  accent: 'text-amber-300',
                },
                {
                  brand: 'Lindt',
                  fullName: 'Lindt Master Chocolatier',
                  tag: 'Up to 30% Off',
                  origin: 'Kilchberg, Switzerland',
                  color: 'from-blue-900 to-slate-900',
                  accent: 'text-blue-200',
                },
                {
                  brand: 'Ferrero',
                  fullName: 'Ferrero Rocher Gold',
                  tag: 'Up to 25% Off',
                  origin: 'Alba, Italy',
                  color: 'from-yellow-900 to-amber-950',
                  accent: 'text-yellow-300',
                },
                {
                  brand: 'Milka',
                  fullName: 'Milka Alpine Confectionery',
                  tag: 'Up to 40% Off',
                  origin: 'Lörrach / Alpine Region',
                  color: 'from-purple-900 to-purple-950',
                  accent: 'text-purple-300',
                },
              ].map((b) => (
                <div
                  key={b.brand}
                  onClick={() => {
                    setSelectedBrandFilter(b.brand);
                    setSelectedLetter('All');
                  }}
                  className="bg-white border border-slate-200 hover:border-purple-400 rounded-xl p-4 transition-all duration-200 hover:shadow-md cursor-pointer group flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider bg-purple-100 text-purple-800 px-2 py-0.5 rounded">
                        {b.tag}
                      </span>
                      <span className="text-[10px] text-slate-400 font-mono">Official</span>
                    </div>
                    <h3 className="font-bold text-sm text-slate-900 group-hover:text-purple-700 transition-colors">
                      {b.fullName}
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">{b.origin}</p>
                  </div>

                  <div className="mt-4 pt-2 border-t border-slate-100 flex items-center justify-between text-xs text-purple-700 font-semibold group-hover:translate-x-0.5 transition-transform">
                    <span>Explore Outlet</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Active Filter Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between bg-white border border-slate-200 rounded-xl px-4 py-3 gap-2">
            <div>
              <span className="text-xs text-slate-500">Showing Outlet Deals for:</span>
              <span className="ml-1.5 font-bold text-slate-900">
                {selectedBrandFilter === 'All' ? 'All Confectionery Brands' : `${selectedBrandFilter} Official Outlet`}
              </span>
              {selectedCategoryFilter !== 'All' && (
                <span className="ml-1 text-xs text-slate-500">({selectedCategoryFilter})</span>
              )}
            </div>

            <div className="flex items-center space-x-2 text-xs">
              <span className="text-slate-500">Total Items:</span>
              <span className="font-bold text-purple-700">{outletChocolates.length} Available</span>
            </div>
          </div>

          {/* Chocolate Outlet Listings Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {outletChocolates.map((item, idx) => {
              const { discountPercent, originalPrice } = getOutletPricing(item, idx);
              return (
                <div
                  key={item.id}
                  onClick={() => onSelectChocolate(item)}
                  className="bg-white border border-slate-200 hover:border-purple-300 rounded-xl overflow-hidden shadow-xs hover:shadow-md transition-all duration-200 flex flex-col justify-between cursor-pointer group"
                >
                  {/* Card Image Box */}
                  <div className="relative bg-slate-50 p-4 flex items-center justify-center border-b border-slate-100 h-52">
                    <span className="absolute top-3 left-3 bg-red-600 text-white font-black text-[11px] px-2 py-0.5 rounded shadow-xs tracking-wider">
                      {discountPercent}% OFF
                    </span>
                    <span className="absolute top-3 right-3 bg-white/90 backdrop-blur-xs text-slate-700 font-semibold text-[10px] px-2 py-0.5 rounded border border-slate-200">
                      Brand Direct
                    </span>
                    <img
                      src={item.image}
                      alt={item.title}
                      className="max-h-44 max-w-full object-contain group-hover:scale-105 transition-transform duration-300"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  {/* Card Body */}
                  <div className="p-4 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="text-[11px] font-bold text-purple-700 uppercase tracking-wider mb-1">
                        {item.brand} Official Outlet
                      </div>
                      <h3 className="font-bold text-sm text-slate-900 group-hover:text-purple-700 transition-colors line-clamp-2 leading-snug">
                        {item.title}
                      </h3>

                      {/* Details pills */}
                      <div className="flex items-center gap-2 text-xs text-slate-500 mt-2">
                        <span className="bg-slate-100 px-2 py-0.5 rounded text-[11px]">
                          {item.details.weight}
                        </span>
                        <span>·</span>
                        <div className="flex items-center text-amber-500">
                          <Star className="w-3.5 h-3.5 fill-current" />
                          <span className="font-bold text-slate-700 ml-1 text-xs">{item.rating}</span>
                        </div>
                      </div>
                    </div>

                    {/* Pricing & Actions */}
                    <div className="mt-4 pt-3 border-t border-slate-100">
                      <div className="flex items-baseline gap-2 mb-1">
                        <span className="text-lg font-black text-slate-900">
                          €{item.priceEUR.toFixed(2)}
                        </span>
                        <span className="text-xs text-slate-400 line-through">
                          €{originalPrice}
                        </span>
                        <span className="text-[11px] font-bold text-emerald-600">
                          Save €{(parseFloat(originalPrice) - item.priceEUR).toFixed(2)}
                        </span>
                      </div>

                      <div className="text-[11px] text-slate-500 flex items-center gap-1 mb-3">
                        <Truck className="w-3.5 h-3.5 text-blue-600" />
                        <span>Free 2-day insulated delivery</span>
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onSelectChocolate(item);
                          }}
                          className="w-full py-1.5 px-2 bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-xs rounded-lg transition-colors text-center"
                        >
                          View Details
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onInstantBuy(item);
                          }}
                          className="w-full py-1.5 px-2 bg-purple-700 hover:bg-purple-800 text-white font-bold text-xs rounded-lg transition-colors text-center shadow-xs"
                        >
                          Buy Outlet
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {outletChocolates.length === 0 && (
            <div className="text-center py-16 bg-white rounded-xl border border-dashed border-slate-300">
              <Package className="w-10 h-10 text-slate-300 mx-auto mb-2" />
              <p className="text-sm font-semibold text-slate-700">No outlet items found for this brand filter.</p>
              <button
                onClick={() => {
                  setSelectedBrandFilter('All');
                  setSelectedLetter('All');
                  setSelectedCategoryFilter('All');
                }}
                className="mt-3 text-xs text-purple-700 hover:underline font-bold"
              >
                Reset all outlet filters
              </button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};
