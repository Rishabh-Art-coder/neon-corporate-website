# Neon Corporate — Global Trade & Logistics Homepage

A responsive, modern corporate **Homepage Only** web application built for **Neon Corporate Global Trade**, representing an international export, import, sourcing, and logistics business.

Built with **React 19**, **Vite 8**, and **Tailwind CSS v4**, structured using a clean separation of concerns (`components/`, `hooks/`, `utils/`, `data/`, and `pages/`).

---

## Project Scope (All 17 Homepage Sections)

1. **Corporate Header & Navigation** — Sticky navbar with Neon brand logo, 6 core links, scroll-spy active highlighting, responsive mobile menu (`Escape` key support), and working CTA actions.
2. **Global Trade Hero Section** — Interactive 3-slide hero banner (4s auto-advance with hover pause, smooth crossfade, dot/arrow controls, and reduced-motion support), headline, value proposition, dual CTA buttons, and interactive **Track Shipment / Request Quote / Trade Enquiry** panel with multi-modal transport options.
3. **Our Comprehensive Services** — Sea Freight, Air Freight, Land Transportation, Warehouse & Distribution, and Customs Clearance.
4. **Explore Our Global Product Portfolio** — Agricultural Products, Industrial Machinery, Textiles & Garments, Electronics & Electrical, Raw Materials, Consumer Goods, and additional specialized categories.
5. **Procurement Solutions** — Global Supplier Sourcing, Product Procurement, Supplier Identification, Price Negotiation Support, Purchase Coordination, and Bulk Order Procurement.
6. **Why Choose Our Procurement Network?** — Key procurement network advantages checklist.
7. **Documentation & Compliance** — Commercial Invoice, Packing List, Certificate of Origin, Bill of Lading / Airway Bill, Export & Import Documentation, and Applicable Trade Documentation Guidance.
8. **Customs & Trade Compliance** — Customs Clearance Coordination, Import / Export Regulations, HS Code Classification Support, Duties & Tax Information, and Trade Compliance Documentation.
9. **Quality Assurance** — Inspection, supplier verification, specification checks, packaging standards, pre-shipment inspection, and quality documentation.
10. **End-to-End Logistics Supply Chain Operations** — 8-step horizontal flow from Sourcing to Final Delivery.
11. **How Neon Corporate Global Trade Works** — 6-step responsive process timeline.
12. **Warehousing & Distribution** — Coordination, inventory handling, cargo storage, distribution management, and shipment tracking coordination.
13. **Global Buyers & Suppliers** — World trade map visual, capability highlights (Buyer Network, Supplier Network, Partnership Opportunities, Buyer & Supplier Enquiry), and Partner Registration CTA.
14. **Why Businesses Choose Neon** — 6 core corporate strengths.
15. **Trusted by Businesses Worldwide** — Accessible horizontal carousel presenting the transparency-first feedback structure (*verified reviews published only when approved client feedback is available*).
16. **Global Business Enquiry & Call to Action** — High-contrast neon CTA band with interactive modal triggers (`Business Quote`, `Partnership`, `Import / Export Enquiry`) and direct Contact link.
17. **Corporate Footer** — Responsive multi-column layout with section links, interactive contact enquiry triggers, validated Newsletter subscription form, and copyright notice.

---

## Key Highlights

- **Separation of Concerns:** UI components stay focused on presentation while React state/effects live in `src/hooks/`, pure validation helpers live in `src/utils/`, and static content lives in `src/data/`.
- **Interactive Client-Side Workflows:**
  - Auto-advancing **Hero Slideshow** (3 custom logistics visuals, hover pause, Prev/Next & dot controls).
  - Tabbed **Track Shipment / Request Quote / Trade Enquiry** form with trimmed required-field validation and inline feedback.
  - Shared **Enquiry Modal** (`Business Quote`, `Partnership`, `Import / Export`) triggered from CTAs across the Navbar, Hero, Global Network, CTA Banner, and Footer.
  - **Newsletter Form** with email format validation and honest demo confirmation.
  - Accessible **Carousel** with edge-clamped smooth scrolling and symmetric Prev/Next controls.
- **Responsive Layout Shell:** Unified `container-shell` utility (`max-w-[1440px]`) prevents excessive side margins on wide desktop screens while adapting cleanly to tablet and mobile.
- **Typography & Theme:** Dark navy (`#0a1224`), slate card (`#14213a`), neon cyan (`#22e4f5`), `Plus Jakarta Sans` font, custom SVG favicon, and `color-scheme: dark` for consistent native form controls.
- **Transparency & Guideline Compliance:** No fabricated client reviews, fake shipment statistics, unverified certifications, or placeholder phone/email/social claims are displayed.

---

## Tech Stack

| Layer | Tools |
| --- | --- |
| UI Framework | React 19 |
| Build Tool | Vite 8 |
| Styling | Tailwind CSS v4 (`@tailwindcss/vite`) |
| Icons | `react-icons` |
| Linting | Oxlint |
| Formatting | Prettier |

---

## Architecture — Logic vs UI Separation

This project follows **Separation of Concerns** so updates, debugging, and future backend integration stay simple and low-risk. UI components handle layout and rendering, while state, validation, and static content live in dedicated modules.

| What You Want to Change | Where to Edit | Examples |
| --- | --- | --- |
| **Visual design, layout & responsiveness** | `frontend/src/components/`, `frontend/src/pages/Home/sections/` | `Navbar.jsx`, `Footer.jsx`, `EnquiryModal.jsx`, `TrackingForm.jsx` |
| **Interactive state & React behavior** | `frontend/src/hooks/` | `useActiveSection.js`, `useCarousel.js`, `useEnquiryModal.js`, `useHeroSlider.js`, `useNewsletter.js`, `useTrackingForm.js` |
| **Pure helper & validation logic** | `frontend/src/utils/` | `validators.js` (`isValidEmail`) |
| **Copy, links, labels & card lists** | `frontend/src/data/` | `services.js`, `products.js`, `compliance.js`, `footer.js`, `testimonials.js` |

### Why This Helps
- **Easier updates:** Change text or links in `data/` without touching JSX, or refine styles in components without risking business logic.
- **Reusable logic:** Validation and interactive hooks (like `isValidEmail` and `useEnquiryModal`) are shared across multiple sections.
- **Backend-ready:** When APIs are added later, network calls can be connected inside a `services/` layer and hooks without rewriting UI components.

---

## Folder Structure

```text
neon-corporate-website/
├── README.md
└── frontend/
    ├── index.html
    ├── package.json
    ├── vite.config.js
    ├── public/
    │   ├── favicon.svg
    │   └── images/
    └── src/
        ├── App.jsx
        ├── main.jsx
        ├── index.css
        ├── components/
        │   ├── layout/
        │   │   ├── Navbar.jsx
        │   │   └── Footer.jsx
        │   └── ui/
        │       ├── Card.jsx
        │       ├── EnquiryModal.jsx
        │       └── SectionTitle.jsx
        ├── data/                  # Static section content & configuration
        ├── hooks/                 # Reusable React state & effect hooks
        │   ├── useActiveSection.js
        │   ├── useCarousel.js
        │   ├── useEnquiryModal.js
        │   ├── useHeroSlider.js
        │   ├── useNewsletter.js
        │   └── useTrackingForm.js
        ├── utils/                 # Pure helper functions
        │   └── validators.js
        └── pages/
            └── Home/
                ├── Home.jsx
                └── sections/      # All homepage sections
```

---

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Local Development

```bash
git clone https://github.com/Rishabh-Art-coder/neon-corporate-website.git
cd neon-corporate-website/frontend
npm install
npm run dev
```

### Quality Checks & Production Build

```bash
cd frontend
npm run lint          # Run Oxlint checks
npm run format:check  # Verify Prettier formatting
npm run build         # Create production build in dist/
npm run preview       # Preview the production build locally
```

---

## Demo Mode Note

This deliverable is a **frontend-only corporate homepage** (no backend server or database required). Form submissions (Shipment Tracking, Business Quotes, Partnership Requests, Trade Enquiries, and Newsletter) validate inputs client-side and display clear demo confirmation states without transmitting data externally.

Direct phone, email, official social links, and verified client testimonials can be added directly inside `frontend/src/data/footer.js` and `frontend/src/data/testimonials.js` once approved business details are ready for production launch.
