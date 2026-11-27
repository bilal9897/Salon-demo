# Salon-demo

### Apsara Salon (Unisex) & Academy — Faridabad

Luxury digital platform for **Apsara Salon (Unisex) & Academy** (NIT 5, Faridabad, Since 1970).

## Features
- **Cinematic Interactive Hero**: Video scrub with kinetic typography ("WELCOME.") and quick WhatsApp booking.
- **Silver Luxury Aesthetic**: Polished silver metallic design system (`#d4d8de`) matching the authentic silver laurel wreath emblem and custom typography.
- **WhatsApp Direct Booking Engine**: Direct connection to WhatsApp (`+91 99110 11193`) with pre-formatted service, date, time, and custom preference booking summaries.
- **Google Client Reviews**: Auto-rotating Google client testimonials with 4.6★ rating and interactive review modal.
- **Studio Locator**: Theme-matched dark embedded Google Map with one-tap directions for Shop 5B/20, NIT 5, Faridabad.
- **Cloudflare Ready**: Native support for Cloudflare Pages with edge caching, `_headers`, and `_redirects`.

---

## Deploy to Cloudflare Pages

### Option 1: Git Integration (Recommended)
1. Push this repository to GitHub:
   ```bash
   git add .
   git commit -m "Apsara Salon complete website"
   git branch -M main
   git remote add origin https://github.com/bilal9897/Salon-demo.git
   git push -u origin main
   ```
2. Log in to [Cloudflare Dashboard](https://dash.cloudflare.com/) > **Compute (Workers & Pages)** > **Create** > **Pages** > **Connect to Git**.
3. Select `Salon-demo` and configure:
   - **Framework preset**: `None` or `Next.js (Static HTML Export)`
   - **Build command**: `npm run build && node build_dist.mjs`
   - **Build output directory**: `dist`
4. Click **Save and Deploy**.

### Option 2: Direct Wrangler CLI Deployment
```bash
npx wrangler pages deploy dist --project-name apsara-salon
```

---

## Local Development
```bash
# Install dependencies
npm install

# Start Next.js dev server
npm run dev

# Production build
npm run build

# Package static dist release
node build_dist.mjs
```
