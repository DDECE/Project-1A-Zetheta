import React, { useState } from 'react';
import { ChocolateItem, UserShippingInfo, PaymentCardInfo } from '../types';
import { CreditCard, Lock, ShieldCheck, X } from 'lucide-react';

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  item: ChocolateItem;
  quantity: number;
  shipping: UserShippingInfo;
  onProceedToTerminal: (card: PaymentCardInfo) => void;
}

export const PaymentModal: React.FC<PaymentModalProps> = ({
  isOpen,
  onClose,
  item,
  quantity,
  shipping,
  onProceedToTerminal,
}) => {
  const [card, setCard] = useState<PaymentCardInfo>({
    cardNumber: '4242 •••• •••• 4242',
    expirationDate: '12/28',
    securityCode: '894',
    cardholderName: `${shipping.firstName} ${shipping.lastName}`.trim() || 'Derin Daja',
    billingAddress: `${shipping.streetAddress}, ${shipping.zipCode} ${shipping.city}, ${shipping.country}`,
  });

  const [useShippingAsBilling, setUseShippingAsBilling] = useState(true);

  if (!isOpen) return null;

  const totalEUR = item.priceEUR * quantity;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onProceedToTerminal(card);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto font-sans">
      <div className="bg-white rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-200 relative my-8 animate-in fade-in zoom-in-95 duration-200">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-slate-400 hover:text-slate-700 p-1.5 rounded-full hover:bg-slate-100 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Step Header */}
        <div className="flex items-center space-x-2 text-[10px] font-bold text-blue-600 uppercase tracking-wider mb-1">
          <span className="bg-blue-50 text-blue-700 px-2 py-0.5 rounded border border-blue-200">Step 2 of 5</span>
          <span className="text-slate-300">·</span>
          <span className="text-slate-500 font-mono">Payment Processing Gateway</span>
        </div>

        <h2 className="text-2xl font-bold text-slate-900 mb-2 tracking-tight">
          Payment Authorization
        </h2>

        {/* Summary Card */}
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 mb-5 flex items-center justify-between text-xs">
          <div className="flex items-center space-x-3">
            <img src={item.image} alt={item.title} className="w-12 h-12 object-contain bg-white rounded-md border border-slate-200 p-1" referrerPolicy="no-referrer" />
            <div>
              <p className="font-bold text-slate-800 line-clamp-1">{item.title}</p>
              <p className="text-slate-500">Qty: {quantity} · Free Express Shipping</p>
            </div>
          </div>
          <div className="text-right">
            <span className="text-base font-bold text-slate-900">EUR {totalEUR.toFixed(2)}</span>
            <p className="text-[10px] text-slate-400">Approx US ${(item.priceUSD * quantity).toFixed(2)}</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-xs font-sans">
          
          {/* Cardholder Name */}
          <div className="border border-slate-300 rounded-lg p-3 focus-within:border-blue-600 focus-within:ring-1 focus-within:ring-blue-600">
            <label className="block text-[10px] uppercase font-bold text-slate-500 mb-0.5">
              Cardholder Name
            </label>
            <input
              type="text"
              required
              value={card.cardholderName}
              onChange={(e) => setCard({ ...card, cardholderName: e.target.value })}
              className="w-full text-sm font-semibold text-slate-900 bg-transparent focus:outline-none"
              placeholder="Full Name as shown on card"
            />
          </div>

          {/* Card Number */}
          <div className="border border-slate-300 rounded-lg p-3 focus-within:border-blue-600 focus-within:ring-1 focus-within:ring-blue-600">
            <div className="flex items-center justify-between mb-0.5">
              <label className="block text-[10px] uppercase font-bold text-slate-500">Card Number</label>
              <span className="text-[10px] text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded font-semibold flex items-center border border-emerald-200">
                <Lock className="w-2.5 h-2.5 mr-0.5" /> 256-bit Encrypted
              </span>
            </div>
            <div className="flex items-center space-x-2">
              <CreditCard className="w-5 h-5 text-slate-400" />
              <input
                type="text"
                required
                value={card.cardNumber}
                onChange={(e) => setCard({ ...card, cardNumber: e.target.value })}
                className="w-full text-sm font-mono font-semibold text-slate-900 bg-transparent focus:outline-none"
                placeholder="4000 1234 5678 9010"
              />
            </div>
          </div>

          {/* Expiration Date & Security Code */}
          <div className="grid grid-cols-2 gap-3">
            <div className="border border-slate-300 rounded-lg p-3 focus-within:border-blue-600 focus-within:ring-1 focus-within:ring-blue-600">
              <label className="block text-[10px] uppercase font-bold text-slate-500 mb-0.5">
                Expiration Date
              </label>
              <input
                type="text"
                required
                maxLength={5}
                value={card.expirationDate}
                onChange={(e) => setCard({ ...card, expirationDate: e.target.value })}
                className="w-full text-sm font-mono font-semibold text-slate-900 bg-transparent focus:outline-none"
                placeholder="MM/YY"
              />
            </div>

            <div className="border border-slate-300 rounded-lg p-3 focus-within:border-blue-600 focus-within:ring-1 focus-within:ring-blue-600">
              <label className="block text-[10px] uppercase font-bold text-slate-500 mb-0.5">
                Security Code (CVV)
              </label>
              <input
                type="password"
                required
                maxLength={4}
                value={card.securityCode}
                onChange={(e) => setCard({ ...card, securityCode: e.target.value })}
                className="w-full text-sm font-mono font-semibold text-slate-900 bg-transparent focus:outline-none"
                placeholder="123"
              />
            </div>
          </div>

          {/* Billing Address */}
          <div className="border border-slate-300 rounded-lg p-3 focus-within:border-blue-600 focus-within:ring-1 focus-within:ring-blue-600">
            <div className="flex items-center justify-between mb-1">
              <label className="block text-[10px] uppercase font-bold text-slate-500">Billing Address</label>
              <label className="flex items-center space-x-1 cursor-pointer text-[11px] text-blue-600 font-medium">
                <input
                  type="checkbox"
                  checked={useShippingAsBilling}
                  onChange={(e) => {
                    setUseShippingAsBilling(e.target.checked);
                    if (e.target.checked) {
                      setCard({
                        ...card,
                        billingAddress: `${shipping.streetAddress}, ${shipping.zipCode} ${shipping.city}, ${shipping.country}`,
                      });
                    }
                  }}
                  className="accent-blue-600"
                />
                <span>Same as shipping</span>
              </label>
            </div>
            <textarea
              rows={2}
              required
              value={card.billingAddress}
              onChange={(e) => setCard({ ...card, billingAddress: e.target.value })}
              className="w-full text-xs font-medium text-slate-900 bg-transparent focus:outline-none resize-none"
            />
          </div>

          {/* Proceed Button */}
          <div className="pt-3">
            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm py-3.5 rounded-full transition-colors shadow-sm flex items-center justify-center space-x-2 cursor-pointer"
            >
              <span>Authorize Payment (EUR {totalEUR.toFixed(2)})</span>
            </button>
            <p className="text-center text-[10px] text-slate-400 mt-2 flex items-center justify-center">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 mr-1" />
              Protected by Distributed HTTPE API Gateway & ACID Shard Ledger
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};
