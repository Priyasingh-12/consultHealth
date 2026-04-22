# ConsulTOpen — Frontend Developer Assignment

> **Harij Softech Pvt. Ltd.** — Frontend Developer Assignment  
> Built with **Next.js 14 (App Router)** + **TypeScript** + **CSS Modules**

---

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — auto-redirects to `/dashboard`.

```bash
# Production build
npm run build && npm run start
```

---

## Pages

| Route | Description |
|-------|-------------|
| `/dashboard` | Main dashboard — greeting, AI assistant, focus card, career roadmap strip, build basics tasks, mind gym, mood trends, skills progress |
| `/career-roadmap` | Sessions timeline — stage cards with progress, journey donut, special recommendation, quick resources |
| `/session` | Sessions stub |
| `/mental-wellness` | Mental Wellness stub |
| `/marketplace` | Consultant Marketplace stub |
| `/ai` | ConsulTOpen AI stub |
| `/subscription` | Subscription stub |
| `/wallet` | Wallet & Payments stub |
| `/settings` | Settings stub |

---

## Project Structure

```
consultopen/
├── app/
│   ├── globals.css                  # CSS custom properties (design tokens)
│   ├── layout.tsx                   # Root layout — next/font, metadata
│   ├── not-found.tsx                # Custom 404 page
│   ├── stub.module.css              # Shared stub page styles
│   ├── page.tsx                     # / → redirect /dashboard
│   ├── dashboard/
│   │   ├── page.tsx
│   │   └── page.module.css
│   ├── career-roadmap/
│   │   ├── page.tsx
│   │   └── page.module.css
│   └── [session|mental-wellness|marketplace|ai|subscription|wallet|settings|logout]/
│       └── page.tsx
│
├── components/
│   ├── AppShell.tsx                 # Layout wrapper
│   ├── Sidebar.tsx                  # Active-link nav (Client Component)
│   └── Topbar.tsx                   # Search + icons + upgrade CTA
│
├── next.config.js
├── package.json
└── tsconfig.json
```

---

## Tech Stack

- **Next.js 14** App Router · Server Components by default
- **TypeScript** — full type safety
- **CSS Modules** — scoped, zero-runtime styles
- **next/font** — optimised Google Fonts (DM Sans + Sora), zero layout shift

No external UI libraries. All styles are hand-written CSS Modules.

---

## Design Notes

- CSS custom properties in `globals.css` for the complete design token system
- Only `Sidebar.tsx` is a Client Component — needed for `usePathname()` active link detection
- `next/font` replaces `@import` to eliminate render-blocking font requests
