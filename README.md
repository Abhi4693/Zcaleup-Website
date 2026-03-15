# Zcaleup ERP – Product Showcase Website

Landing website for **Zcaleup Technologies** to help manufacturers, distributors, and retail business owners in India book a live demo of Zcaleup ERP.

**Tagline:** Simplifying Business Operations with Smart Cloud ERP

## Tech stack

- React 18 + TypeScript
- Vite
- Tailwind CSS
- React Router

## Project structure

```
src/
├── components/
│   ├── ui/           # Reusable UI (Button, SectionHeading)
│   └── sections/     # Page sections (Navbar, Hero, Problem, etc.)
├── layouts/
│   └── MainLayout.tsx
├── pages/
│   ├── HomePage.tsx
│   └── ContactPage.tsx
├── App.tsx
├── main.tsx
└── index.css
```

## Setup and run

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Build

```bash
npm run build
npm run preview   # preview production build
```

## Routes

- `/` – Home (all landing sections)
- `/contact` – Book a demo form (validated)

## Design

- B2B SaaS style (Zoho/Razorpay-inspired)
- Blue and white theme (Tailwind `primary` palette)
- Fully responsive (mobile and desktop)
- Reusable components and consistent spacing

## Customization

- **WhatsApp number:** Update `WHATSAPP_LINK` in `src/components/sections/Hero.tsx`.
- **Form submission:** Contact form currently shows a success message; connect to your API or backend in `ContactPage.tsx` `handleSubmit`.
