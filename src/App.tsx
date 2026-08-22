import React, { useState } from 'react';
import { ChocolateItem, UserShippingInfo, PaymentCardInfo } from './types';
import { CHOCOLATES } from './data/chocolates';
import { Header } from './components/Header';
import { SearchListView } from './components/SearchListView';
import { ProductDetailView } from './components/ProductDetailView';
import { BrandOutletView } from './components/BrandOutletView';
import { HelpSupportView } from './components/HelpSupportView';
import { ShipToModal } from './components/ShipToModal';
import { PaymentModal } from './components/PaymentModal';
import { TransactionProgressModal } from './components/TransactionProgressModal';
import { LoadTestTPSModal } from './components/LoadTestTPSModal';

export default function App() {
  const [chocolates] = useState<ChocolateItem[]>(CHOCOLATES);
  const [selectedChocolate, setSelectedChocolate] = useState<ChocolateItem>(CHOCOLATES[0]);
  const [activeView, setActiveView] = useState<'search_list' | 'product_detail' | 'brand_outlet' | 'help_support'>('search_list');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [cartCount, setCartCount] = useState<number>(0);
  const [userBalance, setUserBalance] = useState<number>(850.00);

  // Shipping details state (matching ship to.jpg requirements)
  const [shippingInfo, setShippingInfo] = useState<UserShippingInfo>({
    email: 'derindaja5@gmail.com',
    country: 'Germany',
    firstName: 'Derin',
    lastName: 'Daja',
    streetAddress: 'Friedrichstraße 42',
    securityCode: 'SEC-8942', // Replaced street address 2 (optional) as requested
    zipCode: '10117',
    city: 'Berlin',
    countryCode: '+49',
    phone: '1768923011',
  });

  // Card details state
  const [cardInfo, setCardInfo] = useState<PaymentCardInfo>({
    cardNumber: '4242 •••• •••• 4242',
    expirationDate: '12/28',
    securityCode: '894',
    cardholderName: 'Derin Daja',
    billingAddress: 'Friedrichstraße 42, 10117 Berlin, Germany',
  });

  // Active purchasing item & quantity
  const [checkoutItem, setCheckoutItem] = useState<ChocolateItem>(CHOCOLATES[0]);
  const [checkoutQuantity, setCheckoutQuantity] = useState<number>(1);

  // Modal toggles
  const [isShipToOpen, setIsShipToOpen] = useState<boolean>(false);
  const [isPaymentOpen, setIsPaymentOpen] = useState<boolean>(false);
  const [isTxProgressOpen, setIsTxProgressOpen] = useState<boolean>(false);
  const [isLoadTestOpen, setIsLoadTestOpen] = useState<boolean>(false);

  // Toast notification
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4000);
  };

  // Nav actions
  const handleSelectChocolate = (item: ChocolateItem) => {
    setSelectedChocolate(item);
    setActiveView('product_detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleGoHome = () => {
    setActiveView('search_list');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenBrandOutlet = () => {
    setActiveView('brand_outlet');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenHelpSupport = () => {
    setActiveView('help_support');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Step 1: Initiate Buy Now -> Open Ship to.jpg modal
  const handleStartCheckout = (item: ChocolateItem, qty: number = 1) => {
    setCheckoutItem(item);
    setCheckoutQuantity(qty);
    setIsShipToOpen(true);
  };

  // Step 1 Completed -> Proceed to Step 2 (Card Details)
  const handleConfirmShipping = (confirmedShipping: UserShippingInfo) => {
    setShippingInfo(confirmedShipping);
    setIsShipToOpen(false);
    setIsPaymentOpen(true);
  };

  // Step 2 Completed -> Proceed to Step 3, 4, 5 (Terminal & Bank Verification)
  const handleProceedToTerminal = (confirmedCard: PaymentCardInfo) => {
    setCardInfo(confirmedCard);
    setIsPaymentOpen(false);
    setIsTxProgressOpen(true);
  };

  const handleAddToCart = (item: ChocolateItem, qty: number) => {
    setCartCount((prev) => prev + qty);
    showToast(`Added ${qty}x ${item.title.slice(0, 32)}... to cart.`);
  };

  const handleOrderComplete = (txId: string) => {
    showToast(`Order confirmed with Transaction ID: ${txId}!`);
  };

  return (
    <div className="min-h-screen bg-[#f4f7f9] text-slate-900 flex flex-col font-sans selection:bg-purple-600 selection:text-white">
      {/* Toast popup */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white text-xs font-semibold px-4 py-3 rounded-xl shadow-2xl border border-slate-700 flex items-center space-x-2 animate-in slide-in-from-bottom-3">
          <span>{toastMessage}</span>
          <button onClick={() => setToastMessage(null)} className="text-slate-400 hover:text-white ml-2 font-bold">×</button>
        </div>
      )}

      {/* Rasberry Authentic Header */}
      <Header
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onSearch={() => setActiveView('search_list')}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        onGoHome={handleGoHome}
        onOpenBrandOutlet={handleOpenBrandOutlet}
        onOpenHelpSupport={handleOpenHelpSupport}
        onOpenLoadTest={() => setIsLoadTestOpen(true)}
        activeView={activeView}
        cartCount={cartCount}
        userEmail={shippingInfo.email}
        userBalance={userBalance}
      />

      {/* Main View Router */}
      <div className="flex-1 py-4">
        {activeView === 'search_list' ? (
          /* PAGE 1: Search & Chocolate Listing matching Rasberry Chocolates structure */
          <SearchListView
            chocolates={chocolates}
            searchQuery={searchQuery}
            onSelectChocolate={handleSelectChocolate}
            onInstantBuy={(item) => handleStartCheckout(item, 1)}
          />
        ) : activeView === 'product_detail' ? (
          /* PAGE 2: Product Details matching buy now layout */
          <ProductDetailView
            item={selectedChocolate}
            onBack={handleGoHome}
            onBuyNow={(item, qty) => handleStartCheckout(item, qty)}
            onAddToCart={handleAddToCart}
          />
        ) : activeView === 'brand_outlet' ? (
          /* PAGE 3: Brand Outlet View matching eBay Brand Outlet structure */
          <BrandOutletView
            chocolates={chocolates}
            onSelectChocolate={handleSelectChocolate}
            onInstantBuy={(item) => handleStartCheckout(item, 1)}
            onGoHome={handleGoHome}
          />
        ) : (
          /* PAGE 4: Help & Support View matching Zetheta FAQ structure */
          <HelpSupportView
            onGoHome={handleGoHome}
            onOpenBrandOutlet={handleOpenBrandOutlet}
          />
        )}
      </div>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 mt-12 py-8 text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <p className="font-semibold text-slate-800 flex items-center gap-1.5">
              <span className="text-purple-700 font-bold">Rasberry Chocolates</span>
              <span>— European Confectionery Marketplace & Direct Brand Outlet</span>
              <span className="text-[10px] font-bold uppercase bg-purple-50 text-purple-700 px-2 py-0.5 rounded border border-purple-200">
                100% Authentic
              </span>
            </p>
            <p className="text-[11px] mt-0.5 text-slate-400">
              Direct Confectioner Distribution · Temperature-Controlled Insulated Shipping · 256-Bit SSL Checkout Protection
            </p>
          </div>

          <div className="flex items-center space-x-4">
            <button
              onClick={handleOpenBrandOutlet}
              className="text-purple-700 hover:underline font-semibold"
            >
              Brand Outlet
            </button>
            <span className="text-slate-300">·</span>
            <button
              onClick={handleOpenHelpSupport}
              className="text-purple-700 hover:underline font-semibold"
            >
              Help & Support
            </button>
            <span className="text-slate-300">·</span>
            <button
              onClick={() => setIsLoadTestOpen(true)}
              className="text-slate-600 hover:underline font-medium"
            >
              12,000+ TPS Benchmark
            </button>
          </div>
        </div>
      </footer>

      {/* STEP 1: Ship to Modal */}
      <ShipToModal
        isOpen={isShipToOpen}
        onClose={() => setIsShipToOpen(false)}
        onConfirmShipping={handleConfirmShipping}
        initialShipping={shippingInfo}
      />

      {/* STEP 2: Credit Card Payment Modal */}
      <PaymentModal
        isOpen={isPaymentOpen}
        onClose={() => setIsPaymentOpen(false)}
        item={checkoutItem}
        quantity={checkoutQuantity}
        shipping={shippingInfo}
        onProceedToTerminal={handleProceedToTerminal}
      />

      {/* STEP 3, 4, 5: Terminal, Acquirer & Bank Verification Modal */}
      <TransactionProgressModal
        isOpen={isTxProgressOpen}
        onClose={() => setIsTxProgressOpen(false)}
        item={checkoutItem}
        quantity={checkoutQuantity}
        shipping={shippingInfo}
        card={cardInfo}
        userBalance={userBalance}
        setUserBalance={setUserBalance}
        onOrderComplete={handleOrderComplete}
      />

      {/* Gamified 12,000+ TPS Load Testing Benchmark Modal */}
      <LoadTestTPSModal
        isOpen={isLoadTestOpen}
        onClose={() => setIsLoadTestOpen(false)}
      />
    </div>
  );
}
