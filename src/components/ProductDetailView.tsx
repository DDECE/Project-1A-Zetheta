import React, { useState } from 'react';
import { ChocolateItem } from '../types';
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Heart,
  Info,
  ChevronRight as ChevronSmallRight,
  ShieldCheck,
  Truck,
  RotateCcw,
  Share2,
  ArrowLeft,
} from 'lucide-react';

interface ProductDetailViewProps {
  item: ChocolateItem;
  onBack: () => void;
  onBuyNow: (item: ChocolateItem, quantity: number) => void;
  onAddToCart: (item: ChocolateItem, quantity: number) => void;
}

export const ProductDetailView: React.FC<ProductDetailViewProps> = ({
  item,
  onBack,
  onBuyNow,
  onAddToCart,
}) => {
  const [quantity, setQuantity] = useState<number>(1);
  const [isWatchlisted, setIsWatchlisted] = useState<boolean>(false);
  const [watchlistCount, setWatchlistCount] = useState<number>(6);
  const [activeImageIndex, setActiveImageIndex] = useState<number>(0);
  const [showNotification, setShowNotification] = useState<string | null>(null);

  const handleToggleWatchlist = () => {
    if (isWatchlisted) {
      setIsWatchlisted(false);
      setWatchlistCount((prev) => prev - 1);
    } else {
      setIsWatchlisted(true);
      setWatchlistCount((prev) => prev + 1);
    }
  };

  const handleMakeOffer = () => {
    setShowNotification('Offer window opened: Propose a custom price to seller for batch purchase.');
    setTimeout(() => setShowNotification(null), 3000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-4 font-sans text-slate-900">
      {/* Breadcrumb navigation */}
      <div className="flex items-center space-x-2 text-xs text-slate-500 mb-4">
        <button
          onClick={onBack}
          className="flex items-center text-blue-600 hover:underline font-medium"
        >
          <ArrowLeft className="w-3.5 h-3.5 mr-1" />
          Back to all chocolates
        </button>
        <span className="text-slate-300">/</span>
        <span>Confectionery & Gourmet Food</span>
        <span className="text-slate-300">/</span>
        <span>{item.brand}</span>
        <span className="text-slate-300">/</span>
        <span className="text-slate-800 font-medium truncate max-w-xs">{item.title}</span>
      </div>

      {showNotification && (
        <div className="mb-4 p-3 bg-blue-50 border border-blue-200 text-blue-800 text-xs rounded-md flex items-center justify-between animate-fadeIn">
          <span>{showNotification}</span>
          <button onClick={() => setShowNotification(null)} className="font-bold ml-2">×</button>
        </div>
      )}

      {/* Main Single Group with Row Alignment */}
      <div className="flex flex-col lg:flex-row gap-8 bg-white p-6 sm:p-8 rounded-xl border border-slate-200 shadow-sm">
        
        {/* FIRST GROUP: Product Photo (Left of the webpage, matching buy now.jpg layout) */}
        <div className="lg:w-1/2 flex flex-col items-center">
          <div className="relative w-full aspect-square max-w-[500px] bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-center p-6 select-none group">
            {/* Top Left Badge */}
            <div className="absolute top-4 left-4 bg-blue-600 text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider shadow-xs">
              1 Active Offer
            </div>

            {/* Top Right Actions (Expand & Watchlist Count) */}
            <div className="absolute top-4 right-4 flex items-center space-x-2">
              <button
                className="w-8 h-8 rounded-full bg-white hover:bg-slate-50 border border-slate-300 flex items-center justify-center text-slate-700 shadow-xs transition-transform hover:scale-105"
                title="Expand View"
              >
                <Maximize2 className="w-4 h-4" />
              </button>

              <button
                onClick={handleToggleWatchlist}
                className="h-8 px-2.5 rounded-full bg-white hover:bg-slate-50 border border-slate-300 flex items-center space-x-1 text-slate-700 shadow-xs transition-transform hover:scale-105"
                title="Watchlist"
              >
                <span className="text-xs font-semibold">{watchlistCount}</span>
                <Heart className={`w-3.5 h-3.5 ${isWatchlisted ? 'fill-red-500 text-red-500' : 'text-slate-600'}`} />
              </button>
            </div>

            {/* Left / Right Carousel Controls */}
            <button
              onClick={() => setActiveImageIndex((prev) => (prev > 0 ? prev - 1 : 0))}
              className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white hover:bg-slate-50 border border-slate-300 shadow-sm flex items-center justify-center text-slate-700 hover:scale-110 transition-transform"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <button
              onClick={() => setActiveImageIndex((prev) => (prev < 2 ? prev + 1 : 0))}
              className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white hover:bg-slate-50 border border-slate-300 shadow-sm flex items-center justify-center text-slate-700 hover:scale-110 transition-transform"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            {/* Main Product Image */}
            <img
              src={item.image}
              alt={item.title}
              className="max-h-full max-w-full object-contain filter drop-shadow-md transition-transform duration-300 group-hover:scale-105"
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Secondary Thumbnail Strip */}
          <div className="flex items-center space-x-3 mt-4">
            {[item.image, item.image, item.image].map((img, idx) => (
              <button
                key={idx}
                onClick={() => setActiveImageIndex(idx)}
                className={`w-14 h-14 rounded-lg border-2 p-1 bg-slate-50 flex items-center justify-center overflow-hidden transition-all ${
                  activeImageIndex === idx ? 'border-blue-600 ring-2 ring-blue-100' : 'border-slate-200 opacity-70 hover:opacity-100'
                }`}
              >
                <img src={img} alt="thumbnail" className="max-h-full max-w-full object-contain" referrerPolicy="no-referrer" />
              </button>
            ))}
          </div>

          {/* Guarantee Badges */}
          <div className="w-full max-w-[500px] mt-6 grid grid-cols-3 gap-2 text-center text-xs text-slate-600 bg-slate-50 p-3 rounded-lg border border-slate-200">
            <div className="flex flex-col items-center">
              <ShieldCheck className="w-4 h-4 text-emerald-600 mb-1" />
              <span className="font-semibold text-slate-800">Authentic Batch</span>
              <span className="text-[10px] text-slate-500">100% Genuine</span>
            </div>
            <div className="flex flex-col items-center border-x border-slate-200 px-1">
              <Truck className="w-4 h-4 text-blue-600 mb-1" />
              <span className="font-semibold text-slate-800">Climate Safe</span>
              <span className="text-[10px] text-slate-500">Insulated Box</span>
            </div>
            <div className="flex flex-col items-center">
              <RotateCcw className="w-4 h-4 text-purple-600 mb-1" />
              <span className="font-semibold text-slate-800">30-Day Returns</span>
              <span className="text-[10px] text-slate-500">Free return label</span>
            </div>
          </div>
        </div>

        {/* SECOND GROUP: Right of webpage with Column Alignment matching buy now.jpg */}
        <div className="lg:w-1/2 flex flex-col justify-start space-y-4">
          
          {/* Main Title matching buy now.jpg display */}
          <div>
            <h1 className="text-xl sm:text-2xl font-bold uppercase tracking-tight text-slate-800 leading-snug">
              {item.title}
              <span className="text-xs lowercase text-blue-600 hover:underline font-normal cursor-pointer ml-2">
                - show original title
              </span>
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              Rasberry Direct European Confectionery · 100% Guaranteed Fresh Batch & Insulated Shipping
            </p>
          </div>

          {/* Seller Card Banner */}
          <div className="flex items-center justify-between p-3.5 bg-slate-50 rounded-lg border border-slate-200">
            <div className="flex items-center space-x-3">
              <div className="w-9 h-9 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center text-xs shadow-xs">
                {item.seller.name.slice(0, 2).toUpperCase()}
              </div>
              <div className="text-xs">
                <div className="font-bold text-slate-800 flex items-center">
                  <span className="hover:underline cursor-pointer">{item.seller.name}</span>
                  <span className="text-slate-400 font-normal ml-1">({item.seller.totalFeedback})</span>
                </div>
                <div className="text-slate-600 flex items-center space-x-2">
                  <span className="text-emerald-700 font-medium">{item.seller.positiveFeedback} positive</span>
                  <span>·</span>
                  <span className="text-blue-600 hover:underline cursor-pointer">Seller's items</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => alert(`Direct message sent to ${item.seller.name}`)}
              className="flex items-center space-x-1 text-xs font-semibold text-slate-700 bg-white border border-slate-300 px-3 py-1.5 rounded-full hover:bg-slate-100 transition-colors shadow-xs"
            >
              <span>Message</span>
              <ChevronSmallRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="border-t border-slate-200 pt-3">
            {/* Price section */}
            <div className="flex items-baseline space-x-2">
              <span className="text-3xl font-bold text-slate-900">
                EUR {item.priceEUR.toFixed(2)}
              </span>
              <span className="text-xs text-slate-500 font-medium">or Best Offer</span>
            </div>
            <div className="text-xs text-slate-500 mt-0.5 font-normal">
              Approximately {item.approxPriceUSD} · <span className="text-emerald-600 font-semibold">Free 2-day shipping</span>
            </div>
          </div>

          {/* Condition Row */}
          <div className="grid grid-cols-4 items-center text-xs py-1">
            <span className="text-slate-500 font-medium">Condition:</span>
            <div className="col-span-3 flex items-center space-x-1 font-bold text-slate-800">
              <span>{item.condition}</span>
              <Info className="w-3.5 h-3.5 text-slate-400 cursor-pointer" />
            </div>
          </div>

          {/* Quantity Selector Row */}
          <div className="grid grid-cols-4 items-center text-xs py-1">
            <span className="text-slate-500 font-medium">Quantity:</span>
            <div className="col-span-3 flex items-center space-x-3">
              <input
                type="number"
                min={1}
                max={item.quantityAvailable}
                value={quantity}
                onChange={(e) => setQuantity(Math.max(1, Math.min(item.quantityAvailable, parseInt(e.target.value) || 1)))}
                className="w-16 py-1.5 px-2 text-center border border-slate-300 rounded font-bold text-slate-900 focus:outline-blue-600 shadow-xs"
              />
              <span className="text-slate-500">
                {item.quantityAvailable} available · <span className="font-semibold text-slate-700">{item.quantitySold} sold</span>
              </span>
            </div>
          </div>

          {/* ACTION BUTTONS (Exact buy now.jpg button stack with Professional Polish styling) */}
          <div className="flex flex-col space-y-2.5 pt-2">
            {/* Solid Blue "Buy It Now" pill */}
            <button
              onClick={() => onBuyNow(item, quantity)}
              className="w-full bg-blue-600 text-white font-bold py-3 rounded-full hover:bg-blue-700 shadow-md transition-colors cursor-pointer text-center text-sm"
            >
              Buy It Now
            </button>

            {/* White pill with blue outline "Add to cart" */}
            <button
              onClick={() => onAddToCart(item, quantity)}
              className="w-full bg-white border border-blue-600 text-blue-600 font-bold py-3 rounded-full hover:bg-blue-50 transition-colors cursor-pointer text-center text-sm"
            >
              Add to cart
            </button>

            {/* White pill with blue outline "Make offer" */}
            <button
              onClick={handleMakeOffer}
              className="w-full bg-white border border-slate-300 text-slate-700 font-bold py-2.5 rounded-full hover:bg-slate-50 transition-colors cursor-pointer text-center text-sm"
            >
              Make offer
            </button>

            {/* White pill with blue outline "Add to Watchlist" */}
            <button
              onClick={handleToggleWatchlist}
              className="w-full bg-white border border-slate-300 text-slate-700 font-bold py-2.5 rounded-full hover:bg-slate-50 transition-colors cursor-pointer flex items-center justify-center space-x-1.5 text-sm"
            >
              <Heart className={`w-4 h-4 ${isWatchlisted ? 'fill-red-500 text-red-500' : ''}`} />
              <span>{isWatchlisted ? 'Added to Watchlist' : 'Add to Watchlist'}</span>
            </button>
          </div>

          {/* Product Specs Box */}
          <div className="border-t border-slate-200 pt-3 text-xs text-slate-700">
            <h3 className="font-bold text-xs uppercase tracking-wider text-slate-500 mb-2">Item specifics</h3>
            <div className="grid grid-cols-2 gap-y-2 bg-slate-50 p-3 rounded-lg border border-slate-200">
              <div>
                <span className="text-slate-500">Weight:</span> <span className="font-semibold text-slate-800">{item.details.weight}</span>
              </div>
              <div>
                <span className="text-slate-500">Flavor:</span> <span className="font-semibold text-slate-800">{item.details.flavor}</span>
              </div>
              <div>
                <span className="text-slate-500">Country of Origin:</span> <span className="font-semibold text-slate-800">{item.details.origin}</span>
              </div>
              <div>
                <span className="text-slate-500">Cocoa Content:</span> <span className="font-semibold text-slate-800">{item.details.cocoaPercentage}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
