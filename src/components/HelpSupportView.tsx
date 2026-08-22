import React, { useState } from 'react';
import {
  Search,
  ChevronDown,
  ChevronRight,
  HelpCircle,
  ShieldCheck,
  Truck,
  RotateCcw,
  CreditCard,
  Sparkles,
  MessageSquare,
  Mail,
  Phone,
  CheckCircle,
  ThermometerSnowflake,
  HeartHandshake,
  Gift,
} from 'lucide-react';

interface HelpSupportViewProps {
  onGoHome: () => void;
  onOpenBrandOutlet: () => void;
}

interface FAQItem {
  id: string;
  category: 'shipping' | 'orders' | 'authenticity' | 'payment' | 'returns';
  categoryLabel: string;
  question: string;
  answer: string;
  highlights?: string[];
}

export const HelpSupportView: React.FC<HelpSupportViewProps> = ({
  onGoHome,
  onOpenBrandOutlet,
}) => {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [openIds, setOpenIds] = useState<string[]>(['faq-1', 'faq-2']); // Default first two open

  const FAQS: FAQItem[] = [
    {
      id: 'faq-1',
      category: 'shipping',
      categoryLabel: 'Shipping & Melt Protection',
      question: 'How do you prevent chocolates from melting during transit in warm weather?',
      answer:
        'All shipments on Rasberry Chocolates are packed using specialized temperature-controlled packaging. We enclose your chocolate inside food-grade thermal insulation foil along with reusable non-toxic frozen gel packs. This keeps the internal parcel temperature between 15°C and 18°C throughout the entire courier transit across Europe.',
      highlights: [
        'Multi-layer thermal bubble foil & non-toxic food ice gel packs',
        'Expedited express dispatch with real-time temperature tracking',
        '100% No-Melt Guarantee: free immediate replacement if melted',
      ],
    },
    {
      id: 'faq-2',
      category: 'authenticity',
      categoryLabel: 'Product Authenticity',
      question: 'Are all chocolates sold on Rasberry Chocolates 100% authentic and fresh?',
      answer:
        'Yes, without exception. We source all confectionery directly from official European master chocolatiers—including Godiva Belgium (Brussels), Lindt & Sprüngli (Kilchberg, Switzerland), Ferrero Rocher (Alba, Italy), and Milka Alpine. Every single box and tablet features factory-sealed batch stamps, official holograms, and has a minimum guaranteed 6 to 12 months of remaining shelf life.',
      highlights: [
        'Direct authorization from master European confectioners',
        'Factory batch numbers & tamper-evident seals on every item',
        'Guaranteed minimum 6–12 months fresh expiration dates',
      ],
    },
    {
      id: 'faq-3',
      category: 'orders',
      categoryLabel: 'Orders & Tracking',
      question: 'How fast is delivery and how can I track my chocolate parcel?',
      answer:
        'Orders placed before 2:00 PM CET are prepared in our climate-controlled fulfillment hub and dispatched on the same business day. Delivery takes 1–2 business days within Germany and 2–4 business days across the rest of the European Union. You will automatically receive an SMS and email notification containing your live parcel tracking link as soon as it leaves the warehouse.',
      highlights: [
        'Same-day dispatch for orders completed before 2:00 PM CET',
        '1–2 days delivery in Germany, 2–4 days EU-wide',
        'Real-time courier GPS tracking via SMS & Email',
      ],
    },
    {
      id: 'faq-4',
      category: 'payment',
      categoryLabel: 'Payments & Security',
      question: 'What payment methods are supported and how is my payment secured?',
      answer:
        'We accept all major credit and debit cards (Visa, MasterCard, American Express), Apple Pay, Google Pay, PayPal, and Klarna Pay Later. All checkout transactions are encrypted with 256-bit SSL protocols and processed through Level 1 PCI-DSS certified banking gateways with 3D Secure 2.0 fraud authentication.',
      highlights: [
        'Credit/Debit Cards, Apple Pay, Google Pay, PayPal & Klarna',
        'Bank-grade 256-bit SSL encryption & 3D Secure verification',
        'Instant digital invoice and purchase receipt via email',
      ],
    },
    {
      id: 'faq-5',
      category: 'returns',
      categoryLabel: 'Returns & Guarantees',
      question: 'What is your refund, replacement, and satisfaction guarantee?',
      answer:
        'We back every purchase with our 100% Freshness & Happiness Guarantee. If your chocolate arrives damaged, melted, or compromised in any way during shipping, you do not even need to send it back. Simply contact our support team with a photo within 30 days, and we will immediately send a complimentary replacement or issue a full 100% refund.',
      highlights: [
        '30-Day No-Hassle Freshness & Happiness Guarantee',
        'Instant free replacement without requiring perishable returns',
        '100% refund credited back to your original payment method',
      ],
    },
    {
      id: 'faq-6',
      category: 'orders',
      categoryLabel: 'Gifting & Personalization',
      question: 'Can I include gift wrapping, satin ribbons, or a personalized message card?',
      answer:
        'Yes! On the product page or during checkout, you can select our Luxury Satin Ribbon Gift Box option. You can also type a customized greeting message which will be printed on an elegant embossed card enclosed with your gift. Invoices and price tags are automatically excluded from gift deliveries.',
      highlights: [
        'Luxury royal purple & gold satin ribbon packaging available',
        'Personalized printed message cards included upon request',
        'All prices and receipts hidden from gift recipient packages',
      ],
    },
    {
      id: 'faq-7',
      category: 'authenticity',
      categoryLabel: 'Ingredients & Dietary',
      question: 'Where can I find allergen information and dietary specifications?',
      answer:
        'Complete nutritional tables, cocoa percentages, and allergen highlights (such as tree nuts, hazelnuts, milk, soy, and gluten) are detailed on every product page under the "Item specifics" section. Many of our dark chocolate selections are naturally dairy-free or certified Kosher/Halal.',
      highlights: [
        'Detailed allergen badges on every chocolate item view',
        'Clear cocoa percentages from 33% milk to 85% extra dark',
        'Vegetarian, Kosher, and Halal certified options clearly marked',
      ],
    },
    {
      id: 'faq-8',
      category: 'payment',
      categoryLabel: 'Brand Outlet Discounts',
      question: 'How does the Brand Outlet provide up to 40% discount on luxury brands?',
      answer:
        'Our Brand Outlet partners directly with master European chocolatiers to allocate overstock production runs, direct-from-factory seasonal batches, and manufacturer wholesale bundles. This allows us to offer genuine premium chocolates at wholesale outlet pricing while maintaining pristine freshness and quality.',
      highlights: [
        'Direct confectioner allocation without retail middleman markups',
        'Same guaranteed fresh shelf life as regular retail boxes',
        'Exclusive limited-edition bundles and seasonal overstock deals',
      ],
    },
  ];

  const toggleFAQ = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  // Filter FAQs by search and category
  const filteredFAQs = FAQS.filter((faq) => {
    const matchesSearch =
      !searchQuery ||
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.categoryLabel.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory =
      activeCategory === 'all' || faq.category === activeCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="max-w-4xl mx-auto px-4 py-4 font-sans text-slate-900">
      {/* Breadcrumbs matching Zetheta FAQ style */}
      <div className="flex items-center space-x-2 text-xs text-slate-500 mb-6">
        <button onClick={onGoHome} className="hover:underline text-slate-700">
          Home
        </button>
        <ChevronRight className="w-3 h-3 text-slate-400" />
        <span className="font-semibold text-purple-700">Help & Support</span>
        <ChevronRight className="w-3 h-3 text-slate-400" />
        <span className="text-slate-600">Frequently Asked Questions</span>
      </div>

      {/* Hero Header Section (Zetheta FAQ design) */}
      <div className="text-center py-6 sm:py-10">
        <div className="inline-flex items-center space-x-1.5 bg-purple-50 text-purple-700 border border-purple-200 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-3">
          <HelpCircle className="w-3.5 h-3.5 text-purple-600" />
          <span>Customer Support & Knowledge Base</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 mb-3">
          Frequently Asked Questions
        </h1>
        <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed mb-6">
          Find instant answers to common questions about purchasing authentic confectionery, temperature-controlled insulated shipping, payment security, and our 100% Freshness Guarantee.
        </p>

        {/* Live Search Input Box (Zetheta style) */}
        <div className="max-w-xl mx-auto relative shadow-xs">
          <div className="relative flex items-center border-2 border-purple-600 rounded-xl overflow-hidden bg-white">
            <Search className="w-5 h-5 text-purple-600 ml-4" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search questions (e.g. melting in summer, delivery, refunds, authenticity)..."
              className="w-full py-3.5 pl-3 pr-4 text-sm text-slate-900 focus:outline-none placeholder:text-slate-400"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="text-xs text-slate-400 hover:text-slate-700 pr-4 font-semibold"
              >
                Clear
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Category Filter Pills (Zetheta Tab Navigation) */}
      <div className="flex flex-wrap items-center justify-center gap-2 mb-8 border-b border-slate-200 pb-4">
        {[
          { id: 'all', label: 'All Questions' },
          { id: 'shipping', label: 'Shipping & Melt Protection' },
          { id: 'authenticity', label: 'Product Authenticity' },
          { id: 'orders', label: 'Orders & Tracking' },
          { id: 'payment', label: 'Payments & Security' },
          { id: 'returns', label: 'Returns & Guarantees' },
        ].map((tab) => {
          const isActive = activeCategory === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveCategory(tab.id)}
              className={`text-xs font-semibold px-4 py-2 rounded-full transition-all ${
                isActive
                  ? 'bg-purple-700 text-white shadow-xs'
                  : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Dropdown Accordion Questions List (Zetheta FAQ Design) */}
      <div className="space-y-3.5 mb-12">
        {filteredFAQs.map((faq) => {
          const isOpen = openIds.includes(faq.id);
          return (
            <div
              key={faq.id}
              className={`bg-white border rounded-xl transition-all duration-200 overflow-hidden shadow-xs ${
                isOpen
                  ? 'border-purple-300 ring-1 ring-purple-100'
                  : 'border-slate-200 hover:border-slate-300'
              }`}
            >
              {/* Question Clickable Header */}
              <button
                onClick={() => toggleFAQ(faq.id)}
                className="w-full p-5 sm:p-6 text-left flex items-start justify-between gap-4 cursor-pointer focus:outline-none"
              >
                <div className="space-y-1">
                  <span className="text-[10px] font-bold text-purple-700 uppercase tracking-wider bg-purple-50 px-2 py-0.5 rounded border border-purple-100">
                    {faq.categoryLabel}
                  </span>
                  <h2 className="text-base sm:text-lg font-bold text-slate-900 hover:text-purple-700 transition-colors pt-1">
                    {faq.question}
                  </h2>
                </div>

                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-200 ${
                    isOpen
                      ? 'bg-purple-700 text-white rotate-180'
                      : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                  }`}
                >
                  <ChevronDown className="w-4 h-4" />
                </div>
              </button>

              {/* Dropdown Answer Content */}
              {isOpen && (
                <div className="px-5 pb-6 sm:px-6 text-sm text-slate-600 border-t border-slate-100 pt-4 leading-relaxed animate-in fade-in-50 duration-150">
                  <p className="text-slate-700 text-sm sm:text-base leading-relaxed mb-4">
                    {faq.answer}
                  </p>

                  {faq.highlights && faq.highlights.length > 0 && (
                    <div className="bg-slate-50 rounded-lg p-3.5 border border-slate-200 space-y-2">
                      <span className="text-xs font-bold text-slate-700 uppercase tracking-wider block mb-1">
                        Key Highlights:
                      </span>
                      {faq.highlights.map((h, i) => (
                        <div key={i} className="flex items-start text-xs text-slate-700 gap-2">
                          <CheckCircle className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{h}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}

        {filteredFAQs.length === 0 && (
          <div className="text-center py-12 bg-white rounded-xl border border-dashed border-slate-300">
            <HelpCircle className="w-10 h-10 text-slate-300 mx-auto mb-2" />
            <p className="text-sm font-semibold text-slate-700">No questions found matching '{searchQuery}'</p>
            <p className="text-xs text-slate-500 mt-1">Try searching for keywords like "melt", "shipping", "card", or "brand outlet".</p>
            <button
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('all');
              }}
              className="mt-3 text-xs text-purple-700 hover:underline font-bold"
            >
              Reset Search & Filters
            </button>
          </div>
        )}
      </div>

      {/* Still Have Questions Contact Section (Zetheta FAQ style) */}
      <div className="bg-gradient-to-br from-slate-900 via-purple-950 to-slate-900 text-white rounded-2xl p-6 sm:p-8 shadow-md border border-purple-800/30">
        <div className="text-center max-w-xl mx-auto mb-6">
          <h2 className="text-xl sm:text-2xl font-bold mb-2 text-white">Still have questions?</h2>
          <p className="text-xs sm:text-sm text-purple-200/90 leading-relaxed">
            Our chocolate concierge specialists and customer support team are available 24 hours a day, 7 days a week.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white/10 backdrop-blur-xs rounded-xl p-4 border border-white/10 text-center hover:bg-white/15 transition-colors">
            <MessageSquare className="w-5 h-5 text-purple-300 mx-auto mb-2" />
            <h3 className="font-bold text-sm text-white mb-0.5">Live Concierge Chat</h3>
            <p className="text-[11px] text-purple-200 mb-2">Average response time: 45 seconds</p>
            <button
              onClick={() => alert('Rasberry Chocolates 24/7 Live Support Concierge is ready to assist you!')}
              className="text-xs font-bold text-purple-300 hover:text-white underline"
            >
              Start Live Chat
            </button>
          </div>

          <div className="bg-white/10 backdrop-blur-xs rounded-xl p-4 border border-white/10 text-center hover:bg-white/15 transition-colors">
            <Mail className="w-5 h-5 text-purple-300 mx-auto mb-2" />
            <h3 className="font-bold text-sm text-white mb-0.5">Email Support</h3>
            <p className="text-[11px] text-purple-200 mb-2">support@rasberrychocolates.com</p>
            <a
              href="mailto:support@rasberrychocolates.com"
              className="text-xs font-bold text-purple-300 hover:text-white underline"
            >
              Send an Email
            </a>
          </div>

          <div className="bg-white/10 backdrop-blur-xs rounded-xl p-4 border border-white/10 text-center hover:bg-white/15 transition-colors">
            <Phone className="w-5 h-5 text-purple-300 mx-auto mb-2" />
            <h3 className="font-bold text-sm text-white mb-0.5">Toll-Free Phone</h3>
            <p className="text-[11px] text-purple-200 mb-2">+49 (0) 30 8923-011</p>
            <span className="text-xs font-bold text-emerald-400">Available 24/7</span>
          </div>
        </div>
      </div>
    </div>
  );
};
