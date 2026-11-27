# Production Distribution (dist)

Complete standalone distribution package for **APSARA SALOON** and **TMV Designs Template Catalog**.

## Directory Structure
```
dist/
├── index.html                   # Next.js 16 + React 19 Apsara Saloon Landing Page (with 5-img swipe carousel & services carousel)
├── services.html                # Dedicated SEO-optimized Services & Pricing Menu Page
├── services/
│   └── index.html               # Clean route /services/ with Schema.org OfferCatalog & Booking
├── gallery.html                 # Dedicated SEO-optimized Gallery & Lookbook Page
├── gallery/
│   └── index.html               # Clean route /gallery/ with Schema.org ImageGallery & Lightbox
├── templates.html               # TMV Designs Templates Catalog
├── templates/
│   └── index.html               # Handles ?p=north-blade template drawer
├── barbershop-live.html         # Self-contained standalone live site with local assets
├── images/
│   ├── barbers/                 # Master barbers portraits (Alex, Jordan, Marcus)
│   ├── gallery/                 # High-resolution gallery archive
│   ├── templates/               # TMV templates preview thumbnails
│   ├── nightshift_poster.jpg    # Video scrub poster
│   └── og-image.png             # OpenGraph social card
├── videos/
│   ├── nightshift_hero_hd.mp4       # 1080p Desktop cinematic scroll video
│   └── nightshift_hero_portrait.mp4 # 9:16 Mobile portrait video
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
