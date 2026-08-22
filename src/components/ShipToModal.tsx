import React, { useState } from 'react';
import { UserShippingInfo } from '../types';
import { X, AlertCircle } from 'lucide-react';

interface ShipToModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirmShipping: (shipping: UserShippingInfo) => void;
  initialShipping?: UserShippingInfo;
}

export const ShipToModal: React.FC<ShipToModalProps> = ({
  isOpen,
  onClose,
  onConfirmShipping,
  initialShipping,
}) => {
  const [shipping, setShipping] = useState<UserShippingInfo>(
    initialShipping || {
      email: 'derindaja5@gmail.com',
      country: 'Germany',
      firstName: 'Derin',
      lastName: 'Daja',
      streetAddress: 'Friedrichstraße 42',
      securityCode: 'SEC-8942', // Replaced Street address 2 (optional) as instructed
      zipCode: '10117',
      city: 'Berlin',
      countryCode: '+49',
      phone: '1768923011',
    }
  );

  const [errors, setErrors] = useState<Record<string, string>>({});

  if (!isOpen) return null;

  const validateAndSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};

    if (!shipping.email || !shipping.email.includes('@')) {
      newErrors.email = 'Enter a valid email address.';
    }
    if (!shipping.firstName.trim()) newErrors.firstName = 'Enter first name.';
    if (!shipping.lastName.trim()) newErrors.lastName = 'Enter last name.';
    if (!shipping.streetAddress.trim()) newErrors.streetAddress = 'Enter street address.';
    if (!shipping.securityCode.trim()) newErrors.securityCode = 'Enter security code.';
    if (!shipping.zipCode.trim()) newErrors.zipCode = 'Enter ZIP code.';
    if (!shipping.city.trim()) newErrors.city = 'Enter city.';
    if (!shipping.phone.trim()) newErrors.phone = 'Enter phone number.';

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    onConfirmShipping(shipping);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto font-sans">
      <div className="bg-white rounded-2xl max-w-xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 relative my-8 animate-in fade-in zoom-in-95 duration-200">
        
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-slate-400 hover:text-slate-700 p-1.5 rounded-full hover:bg-slate-100 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="mb-6">
          <div className="flex items-center space-x-2 mb-1">
            <span className="bg-blue-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
              Step 1 of 3
            </span>
            <span className="text-xs text-slate-500 font-mono">HTTPE Checkout Flow</span>
          </div>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
            Ship to
          </h2>
        </div>

        <form onSubmit={validateAndSubmit} className="space-y-4 text-xs font-sans">
          
          {/* Email field matching ship to.jpg */}
          <div>
            <div
              className={`border rounded-lg p-3 transition-colors ${
                errors.email ? 'border-red-600 bg-red-50/20' : 'border-slate-300 focus-within:border-blue-600 focus-within:ring-1 focus-within:ring-blue-600'
              }`}
            >
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-0.5">
                Email
              </label>
              <input
                type="email"
                value={shipping.email}
                onChange={(e) => {
                  setShipping({ ...shipping, email: e.target.value });
                  if (errors.email) setErrors({ ...errors, email: '' });
                }}
                className="w-full text-sm font-semibold text-slate-900 bg-transparent focus:outline-none"
                placeholder="name@example.com"
              />
            </div>
            {errors.email && (
              <p className="text-red-600 text-[11px] mt-1 font-medium flex items-center">
                <AlertCircle className="w-3 h-3 mr-1" />
                Error: {errors.email}
              </p>
            )}
            <p className="text-[11px] text-slate-400 mt-1">
              We'll send your order confirmation and shard receipt after checkout.
            </p>
          </div>

          {/* Country or region dropdown */}
          <div className="border border-slate-300 rounded-lg p-3 focus-within:border-blue-600 focus-within:ring-1 focus-within:ring-blue-600">
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-0.5">
              Country or region
            </label>
            <select
              value={shipping.country}
              onChange={(e) => setShipping({ ...shipping, country: e.target.value })}
              className="w-full text-sm font-semibold text-slate-900 bg-transparent focus:outline-none cursor-pointer"
            >
              <option value="Germany">Germany</option>
              <option value="France">France</option>
              <option value="Italy">Italy</option>
              <option value="Belgium">Belgium</option>
              <option value="Switzerland">Switzerland</option>
              <option value="United States">United States</option>
              <option value="United Kingdom">United Kingdom</option>
            </select>
          </div>

          {/* First Name & Last Name (2 columns) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="border border-slate-300 rounded-lg p-3 focus-within:border-blue-600 focus-within:ring-1 focus-within:ring-blue-600">
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-0.5">First name</label>
              <input
                type="text"
                value={shipping.firstName}
                onChange={(e) => setShipping({ ...shipping, firstName: e.target.value })}
                className="w-full text-sm font-semibold text-slate-900 bg-transparent focus:outline-none"
                placeholder="First name"
              />
            </div>
            <div className="border border-slate-300 rounded-lg p-3 focus-within:border-blue-600 focus-within:ring-1 focus-within:ring-blue-600">
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-0.5">Last name</label>
              <input
                type="text"
                value={shipping.lastName}
                onChange={(e) => setShipping({ ...shipping, lastName: e.target.value })}
                className="w-full text-sm font-semibold text-slate-900 bg-transparent focus:outline-none"
                placeholder="Last name"
              />
            </div>
          </div>

          {/* Street Address & Security Code (Replaces Street Address 2 as requested) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="border border-slate-300 rounded-lg p-3 focus-within:border-blue-600 focus-within:ring-1 focus-within:ring-blue-600">
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-0.5">Street address</label>
              <input
                type="text"
                value={shipping.streetAddress}
                onChange={(e) => setShipping({ ...shipping, streetAddress: e.target.value })}
                className="w-full text-sm font-semibold text-slate-900 bg-transparent focus:outline-none"
                placeholder="Street and house number"
              />
            </div>

            {/* Security code (Explicitly replacing street address 2 optional) */}
            <div className="border border-slate-300 rounded-lg p-3 focus-within:border-blue-600 focus-within:ring-1 focus-within:ring-blue-600">
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-0.5">
                Security code
              </label>
              <input
                type="text"
                value={shipping.securityCode}
                onChange={(e) => setShipping({ ...shipping, securityCode: e.target.value })}
                className="w-full text-sm font-semibold text-slate-900 bg-transparent focus:outline-none"
                placeholder="Security code"
              />
            </div>
          </div>

          {/* ZIP code & City (2 columns) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="border border-slate-300 rounded-lg p-3 focus-within:border-blue-600 focus-within:ring-1 focus-within:ring-blue-600">
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-0.5">ZIP code</label>
              <input
                type="text"
                value={shipping.zipCode}
                onChange={(e) => setShipping({ ...shipping, zipCode: e.target.value })}
                className="w-full text-sm font-semibold text-slate-900 bg-transparent focus:outline-none"
                placeholder="ZIP code"
              />
            </div>
            <div className="border border-slate-300 rounded-lg p-3 focus-within:border-blue-600 focus-within:ring-1 focus-within:ring-blue-600">
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-0.5">City</label>
              <input
                type="text"
                value={shipping.city}
                onChange={(e) => setShipping({ ...shipping, city: e.target.value })}
                className="w-full text-sm font-semibold text-slate-900 bg-transparent focus:outline-none"
                placeholder="City"
              />
            </div>
          </div>

          {/* Country Code & Phone number (required) */}
          <div>
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
              <div className="border border-slate-300 rounded-lg p-3 focus-within:border-blue-600 focus-within:ring-1 focus-within:ring-blue-600">
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-0.5">Country Code</label>
                <div className="flex items-center space-x-1.5">
                  <span className="text-base">🇩🇪</span>
                  <input
                    type="text"
                    value={shipping.countryCode}
                    onChange={(e) => setShipping({ ...shipping, countryCode: e.target.value })}
                    className="w-full text-sm font-semibold text-slate-900 bg-transparent focus:outline-none"
                  />
                </div>
              </div>

              <div className="col-span-2 sm:col-span-3 border border-slate-300 rounded-lg p-3 focus-within:border-blue-600 focus-within:ring-1 focus-within:ring-blue-600">
                <label className="block text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-0.5">
                  Phone number (required)
                </label>
                <input
                  type="tel"
                  value={shipping.phone}
                  onChange={(e) => setShipping({ ...shipping, phone: e.target.value })}
                  className="w-full text-sm font-semibold text-slate-900 bg-transparent focus:outline-none"
                  placeholder="176 8923011"
                />
              </div>
            </div>
            <p className="text-[11px] text-slate-400 mt-1">
              We only use this number for carrier SMS dispatch tracking.
            </p>
          </div>

          {/* Done Button matching Professional Polish exact blue pill */}
          <div className="pt-4 flex items-center justify-between">
            <button
              type="button"
              onClick={onClose}
              className="text-slate-500 hover:text-slate-800 font-semibold px-4 py-2"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm px-10 py-3 rounded-full transition-colors shadow-sm cursor-pointer"
            >
              Done
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
