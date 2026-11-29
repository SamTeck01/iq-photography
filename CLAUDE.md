# IQ Photography Oyo — website

Marketing site for IQ Photography's Oyo branch (photo studio). Goal: look premium and turn visitors into WhatsApp bookings.

## Studio facts (use exactly)
- Name: IQ Photography Oyo
- Address: 3rd Floor, Kamil Building, Tengba, Oyo
- Hours: 8am – 6pm daily
- Phone / WhatsApp: 0705 488 7791 → https://wa.me/2347054887791
- Instagram: @iqphotosoyotown · Facebook: IQ Photos Oyo Town
- Google: 4.1 stars, 40 reviews
- Motto (footer): "God 1st, Then God."
- Prices and reviews are NOT known yet: keep `[PRICE]` / review placeholders, never invent.

## Stack
Next.js 15 (App Router), TypeScript, Tailwind, Framer Motion (`motion/react`), next/image. Deploy on Vercel. Static site, no backend for v1.

## Design source of truth
- Claude Design canvas: https://claude.ai/artifact/Er2FuZwSKeGekeKFZ18Vty (boards: Home desktop, Home mobile, Motion spec)
- The same boards are in `docs/*.dc.html` — open them for exact sizes, colours, copy and layout. Match them closely.
- Reference it was copied from: Nurun Nabi, "Wedding Photography Studio Website" on Dribbble (shots/27753050).
- Details: `docs/DESIGN.md`. Motion: `docs/MOTION.md`.

## Rules
- Copy is Title Case like the design. Don't rewrite it.
- Every "Reserve" button opens WhatsApp with a prefilled message.
- Photos live in `public/photos/`; always next/image with alt text.
- Mobile first. Sticky "Reserve on WhatsApp" bar on mobile.
- Animate only transform, opacity, clip-path. Respect prefers-reduced-motion.
- Lighthouse 90+ on mobile. Work ticket by ticket in `PROGRESS.md`; tick each off when done.
