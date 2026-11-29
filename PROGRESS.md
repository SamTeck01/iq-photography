# Progress

## T0 Setup
- [x] T0.1 Next.js 15 + TS + Tailwind + motion, fonts (Instrument Serif, Inter) via next/font
- [x] T0.2 Tokens in Tailwind config from docs/DESIGN.md; `lib/site.ts` with studio facts + WhatsApp link helper (prefilled message)

## T1 Home (match docs/Main.dc.html + Mobile.dc.html)
- [x] T1.1 Hero + nav (mobile menu sheet)
- [x] T1.2 The Studio
- [x] T1.3 Masterpiece gallery (thumbs swipe on mobile)
- [x] T1.4 Signature Sessions list
- [x] T1.5 Closing prints CTA
- [x] T1.6 Footer
- [x] T1.7 Sticky mobile WhatsApp bar

## T2 Motion (docs/MOTION.md)
- [x] T2.1 Hero drop + headline rise
- [x] T2.2 Hero drift, photo develop-in
- [x] T2.3 Sessions hover/tap, closing spread, button fill, WhatsApp bar
- [x] T2.4 Reduced-motion pass

## T3 Ship
- [x] T3.1 SEO: title, description, Open Graph image, LocalBusiness schema (address, hours, phone)
- [x] T3.2 Google Map embed in footer/contact
- [x] T3.3 Lighthouse 90+ mobile, alt text, focus states
- [ ] T3.4 Deploy to Vercel

## Waiting on client
- Prices per session · 2–3 Google reviews to show · logo file · domain

## Notes
- Lighthouse (mobile, local prod build): Performance 92 · Accessibility 100 · Best Practices 100 · SEO 100.
- `site.url` in `lib/site.ts` is a placeholder (`iqphotographyoyo.vercel.app`) — update once the domain/Vercel URL is known (used for canonical, OG, schema).
- Facebook link is a search URL until the exact page URL is confirmed.
- T3.4: connect this repo in Vercel (framework preset: Next.js, no env vars needed).
