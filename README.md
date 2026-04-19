# Shonali Shrot — শোনালি শ্রোত

A high-end, minimalist e-commerce website for **Shonali Shrot**, a Bangladeshi clothing brand blending traditional heritage textiles with contemporary urban fashion.

## About the Brand

Shonali Shrot ("Golden Stream") celebrates Bangladesh's rich weaving traditions — Jamdani, Rajshahi Silk, Tangail Handloom, and Dhaka Muslin — reimagined for the modern wardrobe. The site is designed for Dhaka's urban fashion audience with a mobile-first approach.

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | [TanStack Start](https://tanstack.com/start) |
| Frontend | React 19, TanStack Router v1 |
| Build | Vite 7 |
| Styling | Tailwind CSS 4 + custom CSS variables |
| Fonts | Cormorant Garant (serif), Jost (sans-serif), Hind Siliguri (Bengali) |
| Payments | Stripe (configured for BDT) |
| Deployment | Netlify |

## Features

- **Brand Design System** — Deep Jamdani Blue, Kora Off-White, and Antique Gold colour palette
- **Dual Script** — UI supports both Latin and Bengali (বাংলা) scripts throughout
- **Product Catalog** — 6 products across Men, Women, and Heritage Collection categories
- **Product Detail Pages** — With Fabric Story section (origin, technique, historical context)
- **Size Guide** — Detailed chart calibrated for South Asian body types, with Men's and Women's tabs
- **Shipping Info** — Inside Dhaka (৳60) and Outside Dhaka (৳120) tiered rates displayed throughout
- **Payment Badges** — bKash, Nagad, VISA, Mastercard displayed on product pages
- **WhatsApp Chat** — Floating button for direct customer service
- **Category Navigation** — New Arrivals, Men, Women, Heritage Collection, Sustainability
- **BDT Pricing** — All prices displayed in Bangladeshi Taka (৳)
- **Mobile-First** — Responsive layout optimised for smartphone browsing

## Running Locally

### Prerequisites

- Node.js 18+
- A Stripe account (optional — checkout will show as unavailable without it)

### Setup

```bash
# Install dependencies
npm install

# Set environment variables (optional)
cp .env.example .env
# Add STRIPE_SECRET_KEY=sk_test_... to .env

# Start dev server
npm run dev
```

The site will be available at `http://localhost:3000`.

### With Netlify CLI (recommended for full feature parity)

```bash
netlify dev
```

Available at `http://localhost:8888`.

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `STRIPE_SECRET_KEY` | Optional | Stripe secret key for checkout. Without it, buy buttons show as unavailable. |
| `SITE_URL` | Optional | Full URL for Stripe redirect callbacks (auto-detected in production). |

## Deployment

The project is configured for Netlify. Push to your connected repository or run:

```bash
netlify deploy --prod
```

## Customisation

- **Products**: Edit `src/data/products.ts` — update images, prices, descriptions, and fabric stories
- **WhatsApp number**: Edit `src/components/WhatsAppButton.tsx` — update the `phone` variable
- **Brand colours**: Edit the `@theme` block in `src/styles.css`
- **Navigation categories**: Edit `src/components/Header.tsx`
