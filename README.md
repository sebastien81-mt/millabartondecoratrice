# Milla Barton Design — Landing Page

This is an elegant, modern dark-themed landing page designed for the Paris-based interior architect Milla Barton. Its primary objective is to convert high-end clients through Google Ads campaigns by focusing on visual excellence, immediate lead capture, and responsive design.

## Features & Goals
- **Lead Generation Built-in**: Intuitive Call-to-Action flows (direct Phone, direct WhatsApp interface, and an integrated Quote Request form).
- **Premium Aesthetics**: Highly refined "modern dark" aesthetic featuring glassmorphism, responsive grid layouts, and smooth transition mechanics entirely built using vanilla CSS.
- **Conversion Focused**: Above-the-fold CTA anchoring, clear 3-step process documentation, and integrated Google Reviews testimonials.
- **Performant & Scalable**: Lightning-fast compilation and HMR provided by Vite.

---

## 🛠️ Technology Stack
- **Framework**: [React 18](https://react.dev/) via [Vite](https://vitejs.dev/)
- **Language**: TypeScript
- **Styling**: Vanilla CSS (Global tokens + Component-scoped approach)
- **Icons**: [Lucide-React](https://lucide.dev/) (v1.8.0)

---

## 📂 Project Structure
The application employs a flat, highly maintainable component structure.

```text
Landing-Page-Milla/
├── public/
│   └── assets/                  # High-quality architectural imagery (.png)
├── src/
│   ├── components/              # Core UI Components
│   │   ├── Header.tsx / .css    # Glassmorphic top navigation + CTA
│   │   ├── HeroSection.tsx/css  # Top-fold splash, dynamic typography, mobile alignment
│   │   ├── PortfolioGallery.tsx/css # Asymmetrical project showcase masking
│   │   ├── ProcessSection.tsx/css # 3-step vertical timeline
│   │   ├── Testimonials.tsx/css # 3-column review mapping
│   │   ├── QuoteForm.tsx/css    # Internal state form for 24h quote submissions
│   │   └── ContactSection.tsx/css # Footer wrapper, social links, direct interactions
│   ├── App.tsx                  # Main assembly point for all components
│   ├── index.css                # Global design system (Variables, Fonts, Utility classes)
│   └── main.tsx                 # React DOM Root
├── package.json
├── tsconfig.json
└── vite.config.ts
```

---

## 🚀 Getting Started

### Prerequisites
Make sure you have [Node.js](https://nodejs.org/) (version 18+ recommended) installed.

### Installation
Clone the repository and install the dependencies:
```bash
npm install
```

### Development Server
Run the local Vite development server. It will fire up at `http://localhost:5173/` by default with Hot Module Replacement enabled.
```bash
npm run dev
```

### Production Build
To create an optimized production build (minified and tree-shaken):
```bash
npm run build
```
This script will type-check the codebase (`tsc -b`) and bundle the React artifacts natively via Vite. The output directory will be `dist/`.

---

## 🎨 Design System Notes (index.css)
The design system heavily utilizes CSS variables scoped to `:root` to preserve cross-component thematic reliability. 
- **Typography Layouts**: Heading styles (`.text-h1` -> `.text-h3`) leverage `clamp()` for fluid, native window scaling without requiring arbitrary media query breakpoints.
- **CSS Animations**: Basic utility classes like `.fade-up` exist to coordinate entry animations effortlessly across disparate elements.
