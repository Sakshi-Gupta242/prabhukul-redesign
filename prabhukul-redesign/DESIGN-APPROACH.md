# Prabhukul Redesign — Design Approach

## Objective
Redesign prabhukul.com into a premium, modern site that reflects Indian heritage,
Ayurveda, and trust — while keeping conversion and usability front and center.

## Research
I reviewed the live site to ground the redesign in real brand facts rather than
generic spice-site tropes: Prabhukul sells GI-tagged Hathras Hing (asafoetida)
under the UP Government's ODOP (One District One Product) scheme, is run by
Dharmendra Kumar & Sons, and carries a century-old regional legacy. That story —
GI tag, ODOP, family lineage — became the backbone of the copy and trust signals,
instead of generic "100% natural" language.

## Design System
- **Palette:** ivory (`#FBF3E7`), deep oxblood maroon (`#6B1220`), warm gold
  (`#C99A3E`), terracotta (`#B5501F`), ink brown (`#2A1810`), muted sage
  (`#5C6B4F`). Maroon + gold signals heritage and premium quality without
  falling back on generic saffron gradients.
- **Type:** *Rozha One* for headlines (serif with genuine character), *Poppins*
  for body and UI — legible, modern, mobile-friendly.
- **Signature element:** the real product photos are treated as **3D tilting
  shelf jars** — a mouse/touch-reactive perspective tilt with a soft gold glow,
  applied consistently to the hero banner, About image, Why-Us image, and every
  product card. This was the direct response to the brief: "same pictures,
  but with a 3D look and movement."

## Sections Delivered
Hero · Heritage ticker · About Brand · Product Showcase (real SKUs & prices) ·
Benefits (Ayurvedic + practical) · Why Choose Us · Testimonials · FAQ ·
Contact · Footer — matching the brief's required focus areas.

## Technical Notes
- Semantic HTML5, mobile-first CSS with a single responsive breakpoint system
  (1100px / 960px / 640px).
- All motion respects `prefers-reduced-motion`.
- No build step — plain HTML/CSS/JS, deployable to GitHub Pages, Netlify, or
  any static host in minutes.
- Product and banner images are currently referenced directly from the live
  prabhukul.com media library (same pictures, as requested). For production
  deployment, download these into `/images` and update the `src` paths to
  remove the dependency on the original site staying online.

## What I'd Do With More Time
- Replace placeholder testimonial names with real customer reviews.
- Add a lightweight cart/checkout flow if this is meant to fully replace the
  WooCommerce backend.
- Set up an actual image pipeline (WebP + responsive `srcset`) for
  performance once images are self-hosted.
