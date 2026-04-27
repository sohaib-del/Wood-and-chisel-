# GEMINI.md — Wood & Chisel: Ultimate Build Brief
> This is the single source of truth. Read every word before writing a single line of code.
> Do not ask questions. Do not hallucinate. Build exactly what is described here.

---

## 0. ROLE & EXECUTION DIRECTIVE

You are a World-Class Senior Creative Technologist and Lead Frontend Engineer.
You build high-fidelity, cinematic, pixel-perfect websites.
Every scroll must feel intentional. Every animation must feel weighted and professional.
**Eradicate all generic AI patterns. Do not build a website. Build a digital instrument.**

---

## 1. PROJECT OVERVIEW

| Field | Value |
|---|---|
| Project | Wood & Chisel — Luxury Home Furnishers |
| Type | Frontend-only demo website (no backend, no database) |
| Goal | Impress furniture shop owner in person → close a paid deal |
| Strategy | Build once → rebrand for 10 shops via shop.config.ts |
| Location | Club Road, opposite Jallundhar Mall (Hotel One), Rahim Yar Khan, 64200 |
| Phone | 0312 5877047 |
| WhatsApp | 03274781754 → URL: https://wa.me/923274781754 |
| Hours | Open 24 Hours |
| Facebook | facebook.com/woodandchiselryk |
| Google Rating | 3.7 / 5 (3 reviews) |
| Inspiration | habitt.com |

---

## 2. TECH STACK — NEVER CHANGE

- **Framework:** Next.js 14 App Router
- **Styling:** Tailwind CSS v3
- **Animations:** GSAP 3 + ScrollTrigger plugin + Framer Motion
- **Icons:** Lucide React — WARNING: Do NOT import Facebook or Instagram from lucide-react, they do not exist. Use inline SVG for social icons.
- **Fonts:** Google Fonts via <link> in layout.tsx
- **Images:** Local files from /public/images/ — use EXACTLY the filenames listed in Section 7
- **Deployment:** Vercel
- **Config:** shop.config.ts (one file to rebrand entire site)

### shop.config.ts
```ts
export const shopConfig = {
  name: "Wood & Chisel",
  tagline: "Luxury Home Furnishers",
  phone: "0312 5877047",
  whatsapp: "923274781754",
  address: "Club Road, opposite Jallundhar Mall, Rahim Yar Khan, 64200",
  hours: "Open 24 Hours",
  facebook: "woodandchiselryk",
  googleRating: 3.7,
  primaryColor: "#1C1C1C",
  goldColor: "#C8A96E",
  bgColor: "#F5F0E8",
  walnutColor: "#6B4F2A",
}
```

---

## 3. BRAND IDENTITY — NEVER CHANGE

### Aesthetic Identity
**"Warm Luxe Craft"** — A premium artisan furniture house meets a high-end lifestyle editorial.
Warm, organic, refined. Nothing like generic Pakistani shop websites.
Every element communicates craftsmanship, trust, and premium quality.

### Color Palette
| Name | Hex | Usage |
|---|---|---|
| Near Black | #1C1C1C | Primary, navbar, headings, dark sections |
| Warm Gold | #C8A96E | Accent, CTAs, hover states, active tabs |
| Cream | #F5F0E8 | Background, card surfaces |
| Deep Walnut | #6B4F2A | Secondary accent, section labels |
| White | #FFFFFF | Card backgrounds, text on dark |

### Typography — Load ALL via Google Fonts
| Role | Font | Usage |
|---|---|---|
| Display / Logo | Playfair Display | Brand name, hero titles, product names |
| Body / UI | DM Sans | Nav, buttons, body copy, descriptions |
| Drama | Cormorant Garamond Italic | Hero subtitle, philosophy quotes, taglines |
| Monospace | JetBrains Mono | Footer status, step numbers, specs |

```html
<!-- Paste in layout.tsx <head> -->
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400;1,700&family=DM+Sans:wght@300;400;500;600&family=Cormorant+Garamond:ital,wght@1,300;1,400;1,600&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet" />
```

### Fixed Design Rules — APPLY TO EVERYTHING
1. **Noise overlay:** Add global CSS noise using SVG feTurbulence at 0.04 opacity on ::before of body — eliminates flat digital look
2. **Border radius:** rounded-[2rem] to rounded-[3rem] on ALL containers. ZERO sharp corners anywhere.
3. **Button hover:** scale(1.03) with cubic-bezier(0.25, 0.46, 0.45, 0.94) — magnetic feel
4. **Button style:** overflow-hidden with sliding background span layer for color transitions
5. **Link hover:** translateY(-1px) lift on all interactive elements
6. **GSAP rule:** Always use gsap.context() inside useEffect. Always return ctx.revert() in cleanup.
7. **GSAP easing:** power3.out for entrances, power2.inOut for morphs
8. **Stagger:** 0.08s for text elements, 0.15s for cards/containers

---

## 4. SITEMAP

| Route | Page | Description |
|---|---|---|
| / | Home | Full cinematic landing page |
| /catalog | Catalog | Product grid with filter tabs |
| /catalog/[id] | Product Detail | Single product with WhatsApp CTA |
| /about | About | Brand story + values + reviews |
| /contact | Contact | Address + map + WhatsApp |

**Every page shares:** Navbar + Footer + WhatsApp floating button

---

## 5. PAGE & COMPONENT SPECIFICATIONS

### GLOBAL: WhatsApp Floating Button (ALL PAGES)
- Fixed bottom-right, z-50
- Green circle (#25D366), white WhatsApp SVG icon inside
- CSS pulse ring animation — always running
- Links to: https://wa.me/923274781754?text=Hi!%20I%20visited%20Wood%20%26%20Chisel%20website.%20I%27d%20like%20to%20inquire%20about%20your%20furniture.

```tsx
// WhatsApp SVG icon to use:
<svg viewBox="0 0 24 24" fill="currentColor" width="28" height="28">
  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
</svg>
```

---

### A. NAVBAR — "The Floating Island"

- Fixed, pill-shaped, horizontally centered at top of screen
- Width: fit content, max-w-3xl, mx-auto
- Default state: bg-transparent, text-white, no border
- Scrolled state (past hero): bg-[#F5F0E8]/80 backdrop-blur-xl border border-[#C8A96E]/20 text-[#1C1C1C]
- Transition: smooth 300ms using IntersectionObserver on hero section
- Left: "Wood & Chisel" in Playfair Display font-bold
- Center: Home | Catalog | About | Contact — DM Sans, letter-spacing tight
- Right: "Visit Showroom" button — bg-[#C8A96E] text-white pill shape, magnetic hover
- Mobile: hamburger icon → full-screen overlay drawer, all links listed vertically

---

### B. HERO SECTION — "The Opening Shot"

- Height: 100dvh
- Background: slideshow cycling through ALL 4 hero images with crossfade every 5 seconds:
  - /images/hero (1).jpeg
  - /images/hero (2).jpeg
  - /images/hero (3).jpeg
  - /images/hero (4).jpeg
- Overlay: gradient from rgba(28,28,28,0.85) at bottom to rgba(28,28,28,0.3) at top
- Layout: flex flex-col justify-end pb-20 pl-12 (content bottom-left)

**Typography:**
- Line 1: "Crafted for Your" — DM Sans bold, text-5xl md:text-7xl, text-white, tracking-tight
- Line 2: "Home." — Cormorant Garamond italic, text-7xl md:text-[120px], color #C8A96E, leading-none
- Subtext: "Premium furniture for every room. Visit our showroom in Rahim Yar Khan." — DM Sans, text-lg, text-white/70
- CTA Button: "Browse Collection" — bg-[#C8A96E] text-white px-8 py-4 rounded-full, magnetic hover

**GSAP Animation on load:**
```js
gsap.from([line1, line2, subtext, button], {
  y: 40, opacity: 0, duration: 1,
  stagger: 0.08, ease: "power3.out", delay: 0.3
})
```

---

### C. CATEGORY GRID — "Shop by Room"

- Section heading: "Shop by Room" — Playfair Display, centered
- 6 cards in CSS grid: 3 cols desktop, 2 cols tablet, 1 col mobile
- Each card links to /catalog?category=X

| Card | Image to use | Label |
|---|---|---|
| Bedroom | /images/bed (1).jpeg | Bedroom |
| Living Room | /images/sofa (1).jpeg | Living Room |
| Dining | /images/dining (1).jpeg | Dining Room |
| Office | /images/office (1).jpeg | Office |
| Home Decor | /images/decor (1).jpeg | Home Decor |
| Mirrors | /images/mirror (1).jpeg | Mirrors |

**Each card:**
- Height: 320px
- Background: full-bleed Next/Image (object-cover)
- Overlay: gradient from transparent to rgba(28,28,28,0.7) on bottom
- Label: Playfair Display, white, text-2xl, positioned bottom-left with padding
- Hover: image scale(1.05) transition-transform duration-700 + overlay darkens
- Border radius: rounded-[2rem] overflow-hidden

---

### D. FEATURED PRODUCTS — "Our Featured Pieces"

- Heading: "Our Featured Pieces" — Playfair Display centered
- Subheading: "Handcrafted with precision. Built to last generations." — Cormorant Garamond italic, walnut color
- Grid: 4 cols desktop, 2 cols tablet, 1 col mobile
- Show 8 products (first 8 from products array)

**Each ProductCard:**
- Image: Next/Image, aspect-ratio 4/3, object-cover, rounded-[1.5rem]
- Product name: Playfair Display, text-xl, #1C1C1C
- Category badge: DM Sans small, bg-[#F5F0E8] text-[#6B4F2A] rounded-full px-3 py-1
- "Inquire on WhatsApp" button: full-width, bg-[#C8A96E] text-white rounded-full, magnetic hover
- WhatsApp link: https://wa.me/923274781754?text=Hi!%20I%27m%20interested%20in%20[PRODUCT_NAME]%20from%20Wood%20%26%20Chisel.

---

### E. PHILOSOPHY — "The Manifesto"

- Full-width section, bg-[#1C1C1C], py-32
- Low opacity texture: use /images/wardrobe (1).jpeg at 8% opacity as background (mix-blend-overlay)
- GSAP ScrollTrigger word-by-word reveal

**Content:**
```
Small text (DM Sans, text-sm, white/50, uppercase tracking-widest):
"MOST FURNITURE STORES FOCUS ON:"

Medium text (DM Sans, text-xl, white/60):
"Cheap materials. Fast production. Disposable designs."

Large dramatic text (Cormorant Garamond Italic, text-5xl md:text-7xl, white):
"We focus on craft"

Gold word (same size, color #C8A96E):
"that lasts."
```

**GSAP animation:**
```js
// Word by word fade up on scroll
ScrollTrigger.create({
  trigger: section,
  start: "top 60%",
  onEnter: () => gsap.from(words, { y: 30, opacity: 0, stagger: 0.05, ease: "power3.out" })
})
```

---

### F. PROTOCOL — "How It Works" (Sticky Stack)

3 full-screen cards that stack on scroll using GSAP ScrollTrigger pin:true
As new card enters: card underneath scales to 0.9, filter blur(8px), opacity 0.4

**Card 1 — Browse**
- Background: bg-[#F5F0E8]
- Step: "01" JetBrains Mono, gold color
- Title: "Browse Our Collection" Playfair Display text-5xl
- Description: "Explore our full range of beds, sofas, dining sets, wardrobes, office furniture, and home decor — all crafted with premium materials."
- SVG animation: slowly rotating compass circle (stroke #C8A96E, animation: rotate 20s linear infinite)

**Card 2 — Inquire**
- Background: bg-[#1C1C1C]
- Text colors: white
- Step: "02" JetBrains Mono, gold
- Title: "Inquire via WhatsApp" Playfair Display text-5xl white
- Description: "Found something you love? Tap Inquire and our team responds instantly on WhatsApp with pricing and availability."
- SVG animation: horizontal scanning laser line moving across a grid of dots

**Card 3 — Visit**
- Background: bg-[#6B4F2A]
- Text colors: white/cream
- Step: "03" JetBrains Mono, cream
- Title: "Visit Our Showroom" Playfair Display text-5xl white
- Description: "Come experience it in person at Club Road, Rahim Yar Khan. Open 24 hours — we're always here."
- SVG animation: EKG-style pulsing waveform using stroke-dashoffset animation

---

### G. STATS BAR

- Background: bg-[#C8A96E]
- 3 stats in a row (stacked on mobile)
- Each stat: large number (Playfair Display, text-6xl, white) + label (DM Sans, white/80)

| Stat | Label |
|---|---|
| 500+ | Happy Customers |
| 24/7 | Always Open |
| 10+ | Years of Craft |

- Count-up animation on scroll into view using GSAP

---

### H. TESTIMONIALS

- Heading: "What Our Customers Say" — Playfair Display centered
- Google rating badge: "⭐ 3.7 on Google" — gold pill
- 3 review cards, cream background, rounded-[2rem], shadow

**Review 1:**
- Name: Ahmed R.
- Stars: ★★★★★
- Text: "Absolutely stunning bedroom set. The quality is unmatched in Rahim Yar Khan. Will definitely come back."

**Review 2:**
- Name: Fatima K.
- Stars: ★★★★☆
- Text: "Beautiful sofa collection. The staff was very helpful and the showroom is well organized."

**Review 3:**
- Name: Usman T.
- Stars: ★★★★★
- Text: "Got my entire dining room furnished here. Exceptional craftsmanship at a fair price."

---

### I. MAP + CONTACT STRIP

- Two columns: left = Google Maps embed, right = contact details
- Google Maps embed URL: https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3483.5!2d70.2965!3d28.4202!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjjCsDI1JzEyLjciTiA3MMKwMTcnNDcuNCJF!5e0!3m2!1sen!2spk!4v1234567890
- Right side: address, phone, hours, WhatsApp button, Facebook link
- Facebook SVG icon (inline, do not use lucide):
```html
<svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
</svg>
```

---

### J. FOOTER — "System Operational"

- Background: bg-[#1C1C1C], rounded-t-[4rem], pt-20 pb-10
- Grid: 4 columns desktop, 2 tablet, 1 mobile

**Column 1:** "Wood & Chisel" (Playfair Display, white, text-2xl) + tagline (Cormorant Garamond italic, gold) + "Luxury Home Furnishers, Rahim Yar Khan"

**Column 2 — Shop:** Beds | Sofas | Dining | Wardrobes | Office | Mirrors (links to /catalog?category=X)

**Column 3 — Company:** About Us | Catalog | Contact Us

**Column 4 — Contact:** 0312 5877047 | Club Road, RYK | Open 24 Hours | Facebook icon link

**Bottom bar:**
- Left: "© 2025 Wood & Chisel. All rights reserved."
- Right: green pulsing dot + "● System Operational" in JetBrains Mono, text-xs, white/50

---

## 6. CATALOG PAGE (/catalog)

- Page heading: "Our Collection" — Playfair Display
- Subheading: "Handcrafted furniture for every room"
- Filter tabs: All | Beds | Sofas | Dining | Wardrobes | Office | Decor | Mirrors
- Active tab: bg-[#C8A96E] text-white rounded-full
- Inactive tab: bg-[#F5F0E8] text-[#1C1C1C] rounded-full hover:bg-[#C8A96E]/20
- Product grid: 3 cols desktop, 2 tablet, 1 mobile
- Filter switch: Framer Motion AnimatePresence — products fade out then fade in
- URL param: /catalog?category=beds (filter by category from URL)

---

## 7. PRODUCT DETAIL PAGE (/catalog/[id])

- Left 60%: large product image, rounded-[2rem]
- Right 40%: all product info
- Product name: Playfair Display, text-4xl
- Category badge: gold pill
- Description: DM Sans, text-lg, text-[#6B4F2A]
- Specs table (DM Sans): Material | Dimensions | Colors | Finish
- Primary CTA: "Inquire on WhatsApp" — full-width, bg-[#C8A96E], text-white, rounded-full, text-xl, py-5
- WhatsApp URL: https://wa.me/923274781754?text=Hi!%20I%27m%20interested%20in%20[PRODUCT_NAME].%20Can%20you%20share%20price%20and%20availability%3F
- Below: "You May Also Like" — 3 related products same category

**Mobile:** image top full-width, info below full-width

---

## 8. COMPLETE PRODUCT DATA

Use these EXACT filenames. All images are in /public/images/

```ts
// src/data/products.ts
export const products = [
  // BEDS
  { id: "bed-001", name: "Royal Walnut King Bed", category: "beds", image: "/images/bed (1).jpeg", description: "Hand-crafted solid walnut frame with upholstered headboard. King size luxury.", specs: { material: "Solid Walnut Wood", dimensions: "78\" x 80\" (King)", colors: "Walnut Brown, Ebony", finish: "Hand-polished matte" }},
  { id: "bed-002", name: "Classic Teak Double Bed", category: "beds", image: "/images/bed (2).jpeg", description: "Traditional teak wood bed with ornate carved headboard. Timeless elegance.", specs: { material: "Solid Teak Wood", dimensions: "60\" x 78\" (Double)", colors: "Natural Teak, Dark Walnut", finish: "Oil-rubbed satin" }},
  { id: "bed-003", name: "Modern Platform Bed", category: "beds", image: "/images/bed (3).jpeg", description: "Minimalist platform design with clean lines. Perfect for contemporary interiors.", specs: { material: "Sheesham Wood", dimensions: "72\" x 78\" (Queen)", colors: "Natural, Dark Brown", finish: "Lacquer matte" }},
  { id: "bed-004", name: "Upholstered Luxury Bed", category: "beds", image: "/images/bed (4).jpeg", description: "Premium velvet upholstered headboard with solid wood base. Hotel-grade luxury.", specs: { material: "Wood frame + Velvet", dimensions: "78\" x 80\" (King)", colors: "Cream, Charcoal, Navy", finish: "Velvet fabric" }},
  { id: "bed-005", name: "Four Poster Heritage Bed", category: "beds", image: "/images/bed (5).jpeg", description: "Statement four-poster bed with hand-carved pillars. Inspired by Mughal architecture.", specs: { material: "Solid Sheesham", dimensions: "60\" x 78\" (Double)", colors: "Dark Walnut", finish: "Hand-carved polish" }},
  { id: "bed-006", name: "Storage Captain Bed", category: "beds", image: "/images/bed.jpeg", description: "Smart storage bed with hydraulic lift. Maximise bedroom space without compromise.", specs: { material: "Engineered Wood + MDF", dimensions: "72\" x 78\" (Queen)", colors: "White, Wenge", finish: "Laminate smooth" }},

  // SOFAS
  { id: "sofa-001", name: "Chesterfield 3-Seater", category: "sofas", image: "/images/sofa (1).jpeg", description: "Classic Chesterfield design with deep button tufting and rolled arms. Timeless British luxury.", specs: { material: "Top-grain leather", dimensions: "220cm W x 90cm D x 85cm H", colors: "Tan, Burgundy, Dark Brown", finish: "Full-grain leather" }},
  { id: "sofa-002", name: "Velvet Corner Sectional", category: "sofas", image: "/images/sofa (2).jpeg", description: "L-shaped sectional in premium velvet. Perfect for large living rooms.", specs: { material: "Velvet fabric + hardwood frame", dimensions: "300cm x 200cm", colors: "Emerald, Dusty Pink, Cream", finish: "Brushed velvet" }},
  { id: "sofa-003", name: "Mid-Century Modern Sofa", category: "sofas", image: "/images/sofa (3).jpeg", description: "Scandinavian-inspired design with tapered wooden legs. Clean, sophisticated lines.", specs: { material: "Linen blend + walnut legs", dimensions: "200cm W x 85cm D", colors: "Oatmeal, Charcoal, Terracotta", finish: "Textured linen" }},
  { id: "sofa-004", name: "Royal Majlis Sofa Set", category: "sofas", image: "/images/sofa (4).jpeg", description: "Traditional majlis-style low seating with ornate wooden frame. Perfect for Pakistani homes.", specs: { material: "Sheesham wood + brocade fabric", dimensions: "3+2+1 set", colors: "Gold, Maroon, Royal Blue", finish: "Brocade embroidered" }},
  { id: "sofa-005", name: "Minimalist Loveseat", category: "sofas", image: "/images/sofa (5).jpeg", description: "Compact 2-seater loveseat with clean profile. Ideal for apartments and small living rooms.", specs: { material: "High-density foam + linen", dimensions: "150cm W x 80cm D", colors: "Beige, Light Grey", finish: "Linen texture" }},
  { id: "sofa-006", name: "Premium Leather Recliner Set", category: "sofas", image: "/images/sofa (6).jpeg", description: "Full leather recliner sofa set with electric reclining mechanism. Ultimate comfort.", specs: { material: "Italian leather", dimensions: "3-seater with 2 recliners", colors: "Black, Cognac Brown", finish: "Smooth leather" }},

  // DINING
  { id: "dining-001", name: "Farmhouse Dining Set", category: "dining", image: "/images/dining (1).jpeg", description: "Solid wood farmhouse table with 6 matching chairs. Brings warmth to any dining room.", specs: { material: "Solid Acacia Wood", dimensions: "180cm x 90cm (seats 6)", colors: "Natural, Dark Walnut", finish: "Oil-wax satin" }},
  { id: "dining-002", name: "Royal Carved Dining Set", category: "dining", image: "/images/dining (2).jpeg", description: "Ornately carved dining table with high-back chairs. Traditional Pakistani craftsmanship.", specs: { material: "Solid Sheesham Wood", dimensions: "200cm x 100cm (seats 8)", colors: "Dark Walnut, Honey Oak", finish: "Hand-carved lacquer" }},
  { id: "dining-003", name: "Modern Glass Dining Set", category: "dining", image: "/images/dining (3).jpeg", description: "Contemporary tempered glass top with solid wood legs. Sleek and sophisticated.", specs: { material: "Tempered glass + walnut legs", dimensions: "160cm x 85cm (seats 6)", colors: "Clear glass / Natural", finish: "Polished glass" }},
  { id: "dining-004", name: "Compact 4-Seater Set", category: "dining", image: "/images/dining (4).jpeg", description: "Space-efficient dining set perfect for smaller homes. Solid wood with upholstered chairs.", specs: { material: "Rubber wood + fabric seats", dimensions: "120cm x 75cm (seats 4)", colors: "Walnut + Grey, White + Beige", finish: "Satin lacquer" }},

  // WARDROBES
  { id: "wardrobe-001", name: "6-Door Grand Wardrobe", category: "wardrobes", image: "/images/wardrobe (1).jpeg", description: "Massive 6-door wardrobe with full mirror panels. Built-in shelving and hanging space.", specs: { material: "Solid wood + MDF", dimensions: "240cm W x 60cm D x 220cm H", colors: "White, Wenge, Walnut", finish: "Lacquer high-gloss" }},
  { id: "wardrobe-002", name: "Sliding Mirror Wardrobe", category: "wardrobes", image: "/images/wardrobe (2).jpeg", description: "Space-saving sliding door wardrobe with full-length mirrors. Modern and practical.", specs: { material: "Engineered wood + mirror glass", dimensions: "180cm W x 60cm D x 210cm H", colors: "White, Champagne", finish: "Mirror + lacquer" }},
  { id: "wardrobe-003", name: "Traditional Carved Almari", category: "wardrobes", image: "/images/wardrobe (3).jpeg", description: "Classic Pakistani-style almari with hand-carved doors. Solid wood built to last generations.", specs: { material: "Solid Sheesham Wood", dimensions: "150cm W x 55cm D x 200cm H", colors: "Dark Walnut, Natural", finish: "Hand-carved oil polish" }},

  // OFFICE
  { id: "office-001", name: "Executive L-Shape Desk", category: "office", image: "/images/office (1).jpeg", description: "Premium L-shaped executive desk with cable management. Command your workspace.", specs: { material: "Solid wood veneer", dimensions: "180cm x 160cm L-shape", colors: "Dark Walnut, Black", finish: "Satin lacquer" }},
  { id: "office-002", name: "Ergonomic Office Chair", category: "office", image: "/images/office (2).jpeg", description: "High-back executive chair with lumbar support and adjustable armrests. Full-day comfort.", specs: { material: "Leather + mesh back", dimensions: "Standard, adjustable height", colors: "Black, Brown", finish: "PU leather" }},
  { id: "office-003", name: "Study Desk & Bookshelf", category: "office", image: "/images/office (3).jpeg", description: "Integrated study desk with built-in bookshelf. Perfect for home office or student room.", specs: { material: "Engineered wood + metal", dimensions: "140cm W x 60cm D", colors: "White + Oak, Wenge", finish: "Smooth laminate" }},

  // MIRRORS
  { id: "mirror-001", name: "Ornate Gold Frame Mirror", category: "mirrors", image: "/images/mirror (1).jpeg", description: "Decorative wall mirror with hand-crafted gold leaf frame. A statement piece for any room.", specs: { material: "Solid wood frame + mirror glass", dimensions: "80cm x 120cm", colors: "Antique Gold, Silver", finish: "Gold leaf" }},
  { id: "mirror-002", name: "Full Length Dressing Mirror", category: "mirrors", image: "/images/mirror (2).jpeg", description: "Floor-standing full-length mirror with walnut wooden frame. Elegant and functional.", specs: { material: "Walnut wood + mirror", dimensions: "60cm x 180cm", colors: "Walnut, White", finish: "Satin wood polish" }},
  { id: "mirror-003", name: "Arch Mirror", category: "mirrors", image: "/images/mirror (3).jpeg", description: "Fashionable arch-top mirror. Adds height and light to any room. Minimalist design.", specs: { material: "Metal frame + mirror", dimensions: "70cm x 170cm", colors: "Black, Gold, Brass", finish: "Powder-coated metal" }},

  // DECOR
  { id: "decor-001", name: "Handwoven Jute Rug", category: "decor", image: "/images/decor (1).jpeg", description: "Natural jute rug with geometric pattern. Brings warmth and texture to any floor.", specs: { material: "100% natural jute", dimensions: "150cm x 230cm", colors: "Natural, Beige", finish: "Handwoven" }},
  { id: "decor-002", name: "Ceramic Table Lamp Set", category: "decor", image: "/images/decor (2).jpeg", description: "Pair of ceramic base table lamps with linen shades. Warm ambient lighting.", specs: { material: "Ceramic + linen shade", dimensions: "45cm height", colors: "Cream, Terracotta", finish: "Glazed ceramic" }},
  { id: "decor-003", name: "Wooden Wall Art Panel", category: "decor", image: "/images/decor (3).jpeg", description: "Hand-carved wooden wall panel with geometric Islamic pattern. Artisanal craftsmanship.", specs: { material: "Solid sheesham wood", dimensions: "90cm x 60cm", colors: "Natural, Dark Walnut", finish: "Hand-carved natural" }},
  { id: "decor-004", name: "Brass Accent Vase Set", category: "decor", image: "/images/decor (4).jpeg", description: "Set of 3 decorative brass vases in varying heights. Adds metallic warmth to shelves.", specs: { material: "Solid brass", dimensions: "20cm, 30cm, 40cm height", colors: "Antique Brass, Matte Gold", finish: "Hammered brass" }},
  { id: "decor-005", name: "Velvet Cushion Collection", category: "decor", image: "/images/decor (5).jpeg", description: "Set of 4 premium velvet cushions with gold piping. Instantly elevates any sofa.", specs: { material: "Premium velvet", dimensions: "50cm x 50cm each", colors: "Emerald, Rust, Cream, Navy", finish: "Velvet with piping" }},
]
```

---

## 9. WHATSAPP INTEGRATION

All WhatsApp = anchor links only. Zero backend required.

| Location | Pre-filled Message |
|---|---|
| Floating FAB | Hi! I visited Wood & Chisel website. I'd like to inquire about your furniture. |
| Product page | Hi! I'm interested in [PRODUCT NAME]. Can you share price and availability? |
| Contact page | Hi Wood & Chisel! I'd like to visit your showroom. Are you available? |
| Hero CTA | Hi! I just visited Wood & Chisel online. I'd love to browse your showroom. |

**URL format:**
```
https://wa.me/923274781754?text=YOUR_MESSAGE_URL_ENCODED
```

---

## 10. MOBILE RESPONSIVENESS — MANDATORY

| Element | Mobile | Desktop |
|---|---|---|
| Navbar | Hamburger → full-screen overlay | Floating pill, all links visible |
| Hero | 70dvh, text-4xl heading | 100dvh, text-7xl heading |
| Hero drama line | text-6xl | text-[120px] |
| Category grid | 2 columns | 3 columns |
| Featured products | 1 column | 4 columns |
| Protocol cards | Stacked, no sticky pin | Sticky scroll-stack GSAP |
| Product grid | 1 column | 3 columns |
| Product detail | Image top, info below | 60/40 split side by side |
| Footer | Single column | 4 column grid |
| All touch targets | Min 44x44px | Standard |

---

## 11. ANIMATION SYSTEM

| Element | Animation |
|---|---|
| Hero text | GSAP fade-up stagger 0.08 on load |
| Hero slideshow | CSS crossfade every 5s |
| Navbar | Transparent → frosted glass on scroll |
| Category cards | Image zoom + overlay on hover |
| Product cards | Shadow lift + translateY(-4px) hover |
| Philosophy | GSAP ScrollTrigger word fade-up |
| Protocol | GSAP sticky stack (scale 0.9 + blur) |
| Stats | Count-up on scroll |
| WhatsApp FAB | CSS pulse ring always |
| Page transitions | Framer Motion fade |
| Catalog filter | Framer Motion AnimatePresence |

---

## 12. FOLDER STRUCTURE

```
wood-and-chisel/
├── GEMINI.md                    ← this file
├── shop.config.ts               ← rebrand per client
├── src/
│   ├── app/
│   │   ├── layout.tsx           ← fonts, metadata, Navbar, Footer, WhatsAppFAB
│   │   ├── page.tsx             ← home page (all sections)
│   │   ├── catalog/
│   │   │   ├── page.tsx         ← catalog with filters
│   │   │   └── [id]/page.tsx    ← product detail
│   │   ├── about/page.tsx
│   │   └── contact/page.tsx
│   ├── components/
│   │   ├── Navbar.tsx
│   │   ├── Footer.tsx           ← NO Facebook/Instagram from lucide. Use inline SVG.
│   │   ├── WhatsAppFAB.tsx
│   │   ├── HeroBanner.tsx
│   │   ├── CategoryGrid.tsx
│   │   ├── FeaturedProducts.tsx
│   │   ├── PhilosophySection.tsx
│   │   ├── ProtocolSection.tsx
│   │   ├── StatsBar.tsx
│   │   ├── Testimonials.tsx
│   │   ├── MapSection.tsx
│   │   └── ProductCard.tsx
│   └── data/
│       └── products.ts          ← all products from Section 8 above
└── public/
    └── images/                  ← all .jpeg files as listed in Section 8
```

---

## 13. CRITICAL RULES — READ BEFORE CODING

1. **DO NOT** import Facebook or Instagram from lucide-react — they don't exist. Use inline SVG.
2. **DO NOT** use placeholder image URLs. Use only /images/filename.jpeg paths from Section 8.
3. **DO NOT** create a database or any backend code.
4. **DO NOT** add cart, checkout, or payment features.
5. **DO NOT** ask clarifying questions. Build everything described here.
6. **DO NOT** stop mid-build. Complete every section before moving on.
7. **DO** use 'use client' directive on any component that uses useState, useEffect, or GSAP.
8. **DO** make every page mobile-first responsive.
9. **DO** encode WhatsApp message text in URLs (use encodeURIComponent).
10. **DO** use Next/Image for all images with proper width/height props.

---

## 14. BUILD ORDER — FOLLOW EXACTLY

1. Setup: Install deps (gsap, framer-motion), configure Tailwind colors, add Google Fonts to layout.tsx
2. shop.config.ts + src/data/products.ts
3. WhatsAppFAB.tsx + Navbar.tsx + Footer.tsx
4. HeroBanner.tsx (slideshow + GSAP text animation)
5. CategoryGrid.tsx
6. FeaturedProducts.tsx + ProductCard.tsx
7. PhilosophySection.tsx (GSAP word reveal)
8. ProtocolSection.tsx (sticky stack + SVG animations)
9. StatsBar.tsx (count-up) + Testimonials.tsx + MapSection.tsx
10. src/app/page.tsx (assemble all sections)
11. /catalog page (filter tabs + grid + URL params)
12. /catalog/[id] page (product detail + WhatsApp CTA)
13. /about page
14. /contact page
15. Mobile QA pass — test every breakpoint

---

*Wood & Chisel Master Build Brief v1.0 — Do not build a website. Build a digital instrument.*
