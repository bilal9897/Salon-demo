# Production Distribution (dist)

Complete standalone distribution package for **APSARA SALON (UNISEX)**.

## Directory Structure
```
dist/
├── index.html                   # Next.js 16 + React 19 Apsara Salon Landing Page
├── services.html                # Dedicated SEO-optimized Services & Pricing Menu Page
├── services/
│   └── index.html               # Clean route /services/ with Schema.org OfferCatalog & Booking
├── gallery.html                 # Dedicated SEO-optimized Gallery & Lookbook Page
├── gallery/
│   └── index.html               # Clean route /gallery/ with Schema.org ImageGallery & Lightbox
├── barbershop-live.html         # Self-contained standalone live site with local assets
├── images/
│   ├── barbers/                 # Master barbers portraits (Alex, Jordan, Marcus)
│   └── gallery/                 # High-resolution gallery archive
├── videos/
│   ├── frames/                  # Cinematic scroll scrubber frames (241 WebP frames)
│   ├── posters/                 # Reel posters (salon-reel-1-poster through 9)
│   └── salon-reel-1.mp4..9.mp4  # 9 HD client transformations & salon reels
├── _next/static/                # Next.js client chunks & modern CSS
└── assets/                      # Production JS & CSS stylesheets
```

## Running Locally
Run any lightweight static server:
```bash
npx serve dist
# or
python -m http.server 3000 --directory dist
```
