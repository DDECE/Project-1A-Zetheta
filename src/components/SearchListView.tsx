import React, { useState } from 'react';
import { ChocolateItem } from '../types';
import { Star, ShieldCheck, Heart, Eye, ArrowUpDown, Filter, Sparkles, Truck, Check } from 'lucide-react';

interface SearchListViewProps {
  chocolates: ChocolateItem[];
  searchQuery: string;
  onSelectChocolate: (item: ChocolateItem) => void;
  onInstantBuy: (item: ChocolateItem) => void;
}

export const SearchListView: React.FC<SearchListViewProps> = ({
  chocolates,
  searchQuery,
  onSelectChocolate,
  onInstantBuy,
}) => {
  const [selectedBrand, setSelectedBrand] = useState<string>('All');
  const [sortBy, setSortBy] = useState<string>('best_match');
  const [viewMode, setViewMode] = useState<'list' | 'gallery'>('list');
  const [watchlistIds, setWatchlistIds] = useState<string[]>([]);

  const toggleWatchlist = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setWatchlistIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  // Filter chocolates
  const filtered = chocolates.filter((item) => {
    const matchesQuery =
      !searchQuery ||
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesBrand = selectedBrand === 'All' || item.brand.toLowerCase() === selectedBrand.toLowerCase();
    return matchesQuery && matchesBrand;
  });

  // Sort chocolates
  const sorted = [...filtered].sort((a, b) => {
    if (sortBy === 'price_asc') return a.priceEUR - b.priceEUR;
    if (sortBy === 'price_desc') return b.priceEUR - a.priceEUR;
    if (sortBy === 'rating') return b.rating - a.rating;
    return b.quantitySold - a.quantitySold; // Best match / popular
  });

  return (
    <div className="max-w-7xl mx-auto px-4 py-4 text-sm font-sans">
      {/* Search Header Info Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-200 pb-3 mb-5 gap-2">
        <div>
          <div className="text-sm text-slate-500">
            {sorted.length} results for <span className="font-bold text-slate-900">'{searchQuery || 'luxury dark chocolate'}'</span>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">
            Authentic European Confectionery Catalog · 100% Freshness Guarantee · Direct Factory Sealed Batches
          </p>
        </div>

        <div className="flex items-center space-x-3 text-xs">
          <div className="flex items-center space-x-1.5 bg-white border border-slate-200 rounded px-2.5 py-1.5 shadow-xs">
            <span className="text-slate-500 font-medium">Sort:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-transparent font-medium text-slate-800 focus:outline-none cursor-pointer"
            >
              <option value="best_match">Best Match</option>
              <option value="price_asc">Price: Lowest First</option>
              <option value="price_desc">Price: Highest First</option>
              <option value="rating">Customer Rating</option>
            </select>
          </div>

          <div className="hidden sm:flex border border-slate-300 rounded overflow-hidden shadow-xs">
            <button
              onClick={() => setViewMode('list')}
              className={`px-3 py-1 text-xs transition-colors ${viewMode === 'list' ? 'bg-slate-200 font-bold text-slate-900' : 'bg-white text-slate-600 hover:bg-slate-50'}`}
            >
              List
            </button>
            <button
              onClick={() => setViewMode('gallery')}
              className={`px-3 py-1 text-xs transition-colors ${viewMode === 'gallery' ? 'bg-slate-200 font-bold text-slate-900' : 'bg-white text-slate-600 hover:bg-slate-50'}`}
            >
              Gallery
            </button>
          </div>
        </div>
      </div>

      {/* Main 2-column Layout: Sidebar Filters (Left) + Search Results (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left Filter Sidebar */}
        <aside className="hidden lg:block lg:col-span-1 space-y-6 text-xs text-slate-700 pr-2">
          {/* Brand Filter */}
          <div className="border-b border-slate-200 pb-4">
            <h3 className="font-bold text-xs uppercase tracking-wider text-slate-500 mb-2.5">Brand</h3>
            <div className="space-y-2">
              {['All', 'Godiva', 'Ferrero Rocher', 'Milka', 'Lindt'].map((brand) => (
                <label key={brand} className="flex items-center space-x-2 cursor-pointer hover:text-blue-600">
                  <input
                    type="radio"
                    name="brandFilter"
                    checked={selectedBrand === brand || (brand === 'Ferrero Rocher' && selectedBrand === 'Ferrero')}
                    onChange={() => setSelectedBrand(brand === 'Ferrero Rocher' ? 'Ferrero' : brand)}
                    className="accent-blue-600 cursor-pointer"
                  />
                  <span className="font-medium text-slate-800">{brand}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Condition Filter */}
          <div className="border-b border-slate-200 pb-4">
            <h3 className="font-bold text-xs uppercase tracking-wider text-slate-500 mb-2.5">Condition</h3>
            <div className="space-y-1.5">
              <label className="flex items-center space-x-2 cursor-pointer">
                <input type="checkbox" defaultChecked className="accent-blue-600" />
                <span className="text-slate-800">Brand New / Factory Sealed</span>
              </label>
              <label className="flex items-center space-x-2 cursor-pointer text-slate-400">
                <input type="checkbox" disabled className="accent-blue-600" />
                <span>Refurbished (N/A)</span>
              </label>
            </div>
          </div>

          {/* Delivery & Shipping */}
          <div className="border-b border-slate-200 pb-4">
            <h3 className="font-bold text-xs uppercase tracking-wider text-slate-500 mb-2.5">Delivery Options</h3>
            <div className="space-y-2">
              <label className="flex items-center space-x-2 text-emerald-800 font-medium">
                <Truck className="w-3.5 h-3.5 text-emerald-600" />
                <span>Free 2-day shipping</span>
              </label>
              <label className="flex items-center space-x-2 text-blue-800 font-medium">
                <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
                <span>P2P Instant Settlement</span>
              </label>
            </div>
          </div>

          {/* Rasberry Authenticity Widget */}
          <div className="bg-white border border-slate-200 rounded-lg p-3.5 shadow-xs">
            <div className="flex items-center space-x-1.5 text-purple-700 font-bold mb-1">
              <Sparkles className="w-4 h-4 text-purple-600" />
              <span>100% Confectioner Direct</span>
            </div>
            <p className="text-[11px] text-slate-600 leading-relaxed mb-2">
              Every box is delivered in climate-controlled packaging with cold gel insulation packs. Guaranteed fresh & authentic.
            </p>
            <div className="text-[10px] text-purple-700 font-medium bg-purple-50 p-1.5 rounded border border-purple-100">
              Freshness & Melt-Free Guarantee
            </div>
          </div>
        </aside>

        {/* Right Search Results Listing */}
        <main className="lg:col-span-3">
          {sorted.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-lg border border-dashed border-slate-300">
              <p className="text-base font-semibold text-slate-700">No chocolates found matching your filter.</p>
              <button
                onClick={() => {
                  setSelectedBrand('All');
                }}
                className="mt-3 text-xs text-purple-700 hover:underline font-medium"
              >
                Reset filters
              </button>
            </div>
          ) : viewMode === 'list' ? (
            /* List View - Formatted in Professional Polish style */
            <div className="space-y-3.5">
              {sorted.map((item, idx) => {
                const isWatchlisted = watchlistIds.includes(item.id);
                const tagLine = idx % 3 === 0 
                  ? 'Official Confectionery Direct Batch' 
                  : idx % 3 === 1 
                  ? 'Guaranteed Sealed Fresh Packaging' 
                  : 'Premium European Artisan Stock';
                
                const shippingLine = idx % 2 === 0 
                  ? 'Free 2-day insulated delivery' 
                  : 'Express temperature-controlled shipping';

                return (
                  <div
                    key={item.id}
                    onClick={() => onSelectChocolate(item)}
                    className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4 p-4 border border-slate-200 rounded-lg hover:bg-slate-50 bg-white transition-all cursor-pointer shadow-xs group"
                  >
                    {/* Thumbnail Left */}
                    <div className="relative w-full sm:w-44 h-36 bg-slate-50 rounded border border-slate-200 overflow-hidden flex-shrink-0 flex items-center justify-center p-2">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-200"
                        referrerPolicy="no-referrer"
                      />
                      <button
                        onClick={(e) => toggleWatchlist(item.id, e)}
                        className="absolute top-2 right-2 p-1.5 bg-white/90 rounded-full hover:bg-white shadow-xs border border-slate-200 text-slate-400 hover:text-red-500 transition-colors"
                        title="Add to Watchlist"
                      >
                        <Heart className={`w-3.5 h-3.5 ${isWatchlisted ? 'fill-red-500 text-red-500' : ''}`} />
                      </button>
                      {item.activeOfferText && (
                        <div className="absolute bottom-2 left-2 bg-blue-600 text-white text-[9px] font-bold px-1.5 py-0.5 rounded shadow-xs uppercase tracking-wider">
                          Active Offer
                        </div>
                      )}
                    </div>

                    {/* Content Right */}
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <h3 className="text-blue-700 hover:underline font-medium text-lg leading-tight line-clamp-2">
                          {item.title}
                        </h3>
                        
                        <div className="text-xs text-slate-400 mt-1">
                          {tagLine}
                        </div>

                        <div className="flex items-center space-x-2 text-xs text-slate-500 mt-1.5">
                          <span className="font-semibold text-slate-700">{item.brand}</span>
                          <span>·</span>
                          <span className="text-slate-600">{item.condition}</span>
                          <span>·</span>
                          <div className="flex items-center text-amber-600">
                            <Star className="w-3 h-3 fill-amber-400 text-amber-400 mr-0.5" />
                            <span className="font-medium">{item.rating}</span>
                            <span className="text-slate-400 ml-1">({item.ratingCount})</span>
                          </div>
                        </div>
                      </div>

                      {/* Pricing & CTA Row */}
                      <div className="mt-3 flex items-end justify-between border-t border-slate-100 pt-2">
                        <div>
                          <div className="flex items-baseline space-x-2">
                            <span className="text-2xl font-bold text-slate-900">
                              EUR {item.priceEUR.toFixed(2)}
                            </span>
                            {item.originalPriceEUR && (
                              <span className="text-xs text-slate-400 line-through">
                                EUR {item.originalPriceEUR.toFixed(2)}
                              </span>
                            )}
                          </div>
                          <div className="text-xs text-emerald-600 font-semibold mt-0.5">
                            {shippingLine}
                          </div>
                          <div className="text-[11px] text-slate-400 mt-0.5">
                            Approx {item.approxPriceUSD} · Seller: <span className="font-medium text-slate-600">{item.seller.name}</span>
                          </div>
                        </div>

                        <div className="flex items-center space-x-2" onClick={(e) => e.stopPropagation()}>
                          <button
                            onClick={() => onInstantBuy(item)}
                            className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold px-4 py-2 rounded-full transition-colors shadow-xs"
                          >
                            Buy It Now
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            /* Gallery View */
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {sorted.map((item) => (
                <div
                  key={item.id}
                  onClick={() => onSelectChocolate(item)}
                  className="border border-slate-200 rounded-lg p-3 hover:shadow-md transition-shadow bg-white flex flex-col justify-between cursor-pointer group"
                >
                  <div>
                    <div className="relative h-44 bg-slate-50 rounded border border-slate-200 overflow-hidden mb-3 flex items-center justify-center p-2">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform"
                        referrerPolicy="no-referrer"
                      />
                      <button
                        onClick={(e) => toggleWatchlist(item.id, e)}
                        className="absolute top-2 right-2 p-1 bg-white/90 rounded-full hover:bg-white text-slate-400 hover:text-red-500"
                      >
                        <Heart className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <h3 className="text-sm font-medium text-blue-700 group-hover:underline line-clamp-2 leading-tight">
                      {item.title}
                    </h3>
                    <div className="text-[10px] text-slate-400 mt-1">Official Confectionery Stock</div>
                  </div>

                  <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between">
                    <div>
                      <div className="text-lg font-bold text-slate-900">EUR {item.priceEUR.toFixed(2)}</div>
                      <div className="text-[10px] text-emerald-600 font-medium">Free shipping</div>
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onInstantBuy(item);
                      }}
                      className="bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-xs"
                    >
                      Buy
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
};
