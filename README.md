# Rasberry Chocolates — Confectionery Marketplace & Brand Outlet

A high-performance luxury European confectionery e-commerce marketplace built with **React 18**, **TypeScript**, **Tailwind CSS**, and **Vite**. Features multi-faceted catalog searching, direct Brand Outlet directory, interactive Help & Support knowledge base, and an end-to-end multi-step checkout workflow with simulated transaction processing.

---

## Key Features

- **European Artisan Catalog**: High-resolution confectionery listings (Godiva, Lindt, Ferrero, Neuhaus, Läderach, Venchi, Milka, etc.) with real-time price filtering, origin badges, and seller rating trust metrics.
- **Brand Outlet Hub**: Dedicated outlet section featuring an A–Z alphabetical index, category format chips, and direct factory deals with up to 40% off MSRP.
- **Multi-Step Checkout Pipeline**:
  - **Shipping & Customs**: Full address validation and destination routing.
  - **Payment Gateways**: Multi-method authorization for Credit/Debit Cards, Apple Pay, Google Pay, and PayPal.
  - **Transaction Processing**: Real-time simulated payment authorization, stock reservation, and instant invoice generation.
- **Help & Support FAQ Center**: Clean accordion dropdowns with search, topic filtering (Shipping & Melt Prevention, Product Authenticity, Returns), and direct concierge contact options.
- **Responsive & Accessible Design**: Optimized for desktop, tablet, and mobile with high-contrast typography, zero-layout-shift image galleries, and smooth Framer Motion transitions.

---

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Framework** | React 19 + TypeScript |
| **Build Tool** | Vite 6 |
| **Styling** | Tailwind CSS v4 |
| **Icons** | Lucide React |
| **Animations** | Motion (Framer Motion) |
| **Backend / Mock API** | Express + TypeScript Node |

---

## Getting Started

### Prerequisites
- **Node.js**: v18.0 or higher
- **npm** or **yarn** / **pnpm**

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/your-username/rasberry-chocolates.git
   cd rasberry-chocolates
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the local development server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

4. **Build for production**:
   ```bash
   npm run build
   ```

5. **Run TypeScript check / linter**:
   ```bash
   npm run lint
   ```

---

## Project Structure

```
├── index.html                  # HTML entry point with meta tags & fonts
├── package.json                # Project scripts and dependencies
├── vite.config.ts              # Vite configuration with Tailwind CSS plugin
├── tsconfig.json               # TypeScript compiler configuration
└── src/
    ├── main.tsx                # Application root entry point
    ├── App.tsx                 # Core application controller & view router
    ├── index.css               # Tailwind CSS theme entry
    ├── types.ts                # TypeScript interfaces (ChocolateItem, Transaction, etc.)
    ├── components/             # Reusable UI modules
    │   ├── Header.tsx          # Top navigation, search bar & user status
    │   ├── Footer.tsx          # Global footer & trust links
    │   ├── HeroBanner.tsx      # Promotional carousel & category banners
    │   ├── SearchListView.tsx  # Product catalog grid with left facet filters
    │   ├── ProductDetailView.tsx # Product page, gallery & buy-now controls
    │   ├── BrandOutletView.tsx # A-Z Brand Outlet directory & direct deals
    │   ├── HelpSupportView.tsx # FAQ knowledge base & contact cards
    │   ├── ShipToModal.tsx     # Shipping address & customs input dialog
    │   ├── PaymentModal.tsx    # Card / digital wallet payment authorization
    │   └── TransactionPipelineModal.tsx # Real-time order settlement pipeline
    ├── data/
    │   └── chocolates.ts       # European confectionery catalog & metadata
    └── assets/
        └── images/             # Product photography & confectionery visuals
```

---

## License

This project is licensed under the [MIT License](LICENSE).
