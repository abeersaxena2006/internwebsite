# JG University — Redesigned Landing Page

A modern, visually stunning redesign of [jguni.in](https://jguni.in/) built with **Next.js 14** and **Tailwind CSS**.

## ✨ Design Highlights

- **Dark luxury aesthetic** — deep ink backgrounds with gold accents create a premium feel
- **Playfair Display** serif headlines paired with **DM Sans** for refined typography
- **Animated hero** with floating orbs, decorative grid, and a card stack layout
- **Scroll-reveal animations** — sections animate as they enter the viewport
- **Interactive programs filter** — tabbed filtering of 60+ programs by category
- **Auto-counting stats** using IntersectionObserver
- **Testimonials carousel** with smooth navigation
- **Marquee company ticker** for placement highlights
- **Sticky navbar** with glass blur effect and dropdown menus
- **Fully responsive** — mobile-first design with a collapsible mobile nav
- **Custom scrollbar**, gold gradient text, shimmer animations

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🏗️ Build for Production

```bash
npm run build
npm run start
```

## 📁 Project Structure

```
jg-university/
├── app/
│   ├── layout.tsx          # Root layout with Google Fonts
│   ├── page.tsx            # Main page assembling all sections
│   └── globals.css         # Global styles & custom animations
├── components/
│   ├── Navbar.tsx          # Sticky navbar with mobile menu
│   ├── Hero.tsx            # Hero with stats counter & card stack
│   ├── About.tsx           # About section with pillar grid
│   ├── Programs.tsx        # Tabbed programs grid
│   ├── Campus.tsx          # Strengths + company marquee
│   ├── Testimonials.tsx    # Carousel with navigation
│   ├── CTA.tsx             # Application steps + contact
│   └── Footer.tsx          # Full footer with links & socials
├── tailwind.config.js
├── tsconfig.json
└── next.config.js
```

## 🎨 Tech Stack

- **Next.js 14** (App Router)
- **Tailwind CSS** with custom design tokens
- **TypeScript**
- **Lucide React** for icons
- **Google Fonts** — Playfair Display, DM Sans, Space Mono
- Pure CSS animations (no animation library needed)

## 🌐 Deployment

Deploy instantly to Vercel:

```bash
npx vercel
```

Or push to GitHub and connect to [vercel.com](https://vercel.com).

## 📱 Responsive Breakpoints

- **Mobile**: `< 640px` — single column, collapsible nav
- **Tablet**: `640px – 1024px` — 2-column grids
- **Desktop**: `> 1024px` — full layout with all animations

---

Built as an internship assignment for [CodingJr](https://codingjr.online).
