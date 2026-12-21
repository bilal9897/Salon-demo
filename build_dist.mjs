import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';

const distDir = path.resolve('dist');

console.log('1. Cleaning and re-creating dist directory...');
if (fs.existsSync(distDir)) {
  fs.rmSync(distDir, { recursive: true, force: true });
}
fs.mkdirSync(distDir, { recursive: true });
fs.mkdirSync(path.join(distDir, 'assets'), { recursive: true });
fs.mkdirSync(path.join(distDir, 'gallery'), { recursive: true });
fs.mkdirSync(path.join(distDir, 'services'), { recursive: true });
fs.mkdirSync(path.join(distDir, 'meet-the-artist'), { recursive: true });
fs.mkdirSync(path.join(distDir, '_next'), { recursive: true });
fs.mkdirSync(path.join(distDir, 'images'), { recursive: true });
fs.mkdirSync(path.join(distDir, 'videos'), { recursive: true });

// 2. Copy all public assets (images, videos, favicon)
console.log('2. Copying public images, videos, and icons to dist...');
if (fs.existsSync('public/images')) {
  fs.cpSync('public/images', path.join(distDir, 'images'), { recursive: true });
  console.log('✓ Copied public/images -> dist/images');
}
if (fs.existsSync('public/videos')) {
  fs.cpSync('public/videos', path.join(distDir, 'videos'), { recursive: true });
  console.log('✓ Copied public/videos -> dist/videos');
}
if (fs.existsSync('public/favicon.ico')) {
  fs.copyFileSync('public/favicon.ico', path.join(distDir, 'favicon.ico'));
  console.log('✓ Copied public/favicon.ico -> dist/favicon.ico');
}
if (fs.existsSync('public/favicon.png')) {
  fs.copyFileSync('public/favicon.png', path.join(distDir, 'favicon.png'));
  console.log('✓ Copied public/favicon.png -> dist/favicon.png');
}
if (fs.existsSync('public/apple-touch-icon.png')) {
  fs.copyFileSync('public/apple-touch-icon.png', path.join(distDir, 'apple-touch-icon.png'));
  console.log('✓ Copied public/apple-touch-icon.png -> dist/apple-touch-icon.png');
}
if (fs.existsSync('public/_headers')) {
  fs.copyFileSync('public/_headers', path.join(distDir, '_headers'));
  console.log('✓ Copied public/_headers -> dist/_headers');
}
if (fs.existsSync('public/_redirects')) {
  fs.copyFileSync('public/_redirects', path.join(distDir, '_redirects'));
  console.log('✓ Copied public/_redirects -> dist/_redirects');
}
if (fs.existsSync('public/robots.txt')) {
  fs.copyFileSync('public/robots.txt', path.join(distDir, 'robots.txt'));
  console.log('✓ Copied public/robots.txt -> dist/robots.txt');
}
if (fs.existsSync('public/sitemap.xml')) {
  fs.copyFileSync('public/sitemap.xml', path.join(distDir, 'sitemap.xml'));
  console.log('✓ Copied public/sitemap.xml -> dist/sitemap.xml');
}
if (fs.existsSync('public/llms.txt')) {
  fs.copyFileSync('public/llms.txt', path.join(distDir, 'llms.txt'));
  console.log('✓ Copied public/llms.txt -> dist/llms.txt');
}

// 3. Copy Next.js prerendered production output recursively
console.log('3. Copying Next.js prerendered output...');
const sourceDir = fs.existsSync('out') ? 'out' : '.next/server/app';

const copyHtmlOutputs = (dir, rel = '') => {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const absPath = path.join(dir, entry.name);
    const relPath = rel ? path.join(rel, entry.name) : entry.name;
    if (entry.isDirectory()) {
      if (entry.name === '_next' || entry.name === 'images' || entry.name === 'videos') continue;
      copyHtmlOutputs(absPath, relPath);
    } else if (entry.name.endsWith('.html')) {
      const destFile = path.join(distDir, relPath);
      fs.mkdirSync(path.dirname(destFile), { recursive: true });
      fs.copyFileSync(absPath, destFile);
      console.log(`✓ Copied ${sourceDir}/${relPath} -> dist/${relPath}`);

      if (entry.name !== 'index.html' && entry.name !== '404.html' && entry.name !== '_not-found.html') {
        const slugDir = path.join(distDir, relPath.replace(/\.html$/, ''));
        fs.mkdirSync(slugDir, { recursive: true });
        fs.copyFileSync(absPath, path.join(slugDir, 'index.html'));
      }
    } else if (entry.name.endsWith('.txt')) {
      const destTxt = path.join(distDir, relPath);
      fs.mkdirSync(path.dirname(destTxt), { recursive: true });
      fs.copyFileSync(absPath, destTxt);
    }
  }
};

copyHtmlOutputs(sourceDir);

if (fs.existsSync(path.join(sourceDir, '404.html'))) {
  fs.copyFileSync(path.join(sourceDir, '404.html'), path.join(distDir, '404.html'));
} else if (fs.existsSync(path.join(sourceDir, '_not-found.html'))) {
  fs.copyFileSync(path.join(sourceDir, '_not-found.html'), path.join(distDir, '404.html'));
}

if (fs.existsSync(path.join(sourceDir, '_next'))) {
  fs.cpSync(path.join(sourceDir, '_next'), path.join(distDir, '_next'), { recursive: true });
  console.log(`✓ Copied ${sourceDir}/_next -> dist/_next`);
} else if (fs.existsSync('.next/static')) {
  fs.cpSync('.next/static', path.join(distDir, '_next', 'static'), { recursive: true });
  console.log('✓ Copied .next/static -> dist/_next/static');
}

// 4. Copy JS and CSS bundles into dist/assets
console.log('4. Copying scripts and stylesheets into dist/assets...');
const assetFiles = [
  { src: 'barbershop_index-Dhp1Kipm.js', dest: 'assets/index-Dhp1Kipm.js' },
  { src: 'barbershop_styles-DX3AOP2I.css', dest: 'assets/styles-DX3AOP2I.css' },
  { src: 'barbershop_events.1851fa895e86309c.js', dest: 'assets/events.1851fa895e86309c.js' },
  { src: 'index.js', dest: 'assets/index-BYOyIjk8.js' },
  { src: 'index.css', dest: 'assets/index-BZxfZx2h.css' },
  { src: 'manifest.json', dest: 'manifest.json' }
];

for (const f of assetFiles) {
  if (fs.existsSync(f.src)) {
    fs.copyFileSync(f.src, path.join(distDir, f.dest));
    console.log(`✓ Copied ${f.src} -> dist/${f.dest}`);
  }
}

// 5. Offline-ready standalone reproduction
if (fs.existsSync('barbershop_clean.html')) {
  let html = fs.readFileSync('barbershop_clean.html', 'utf8');
  // Rewrite video and image sources to local public paths
  html = html.replace(/\/__l5e\/assets-v1\/1409bebd-91e7-4603-b3f3-726fe911b84e\/nightshift_hero_hd\.mp4/g, '/videos/nightshift_hero_hd.mp4');
  html = html.replace(/\/__l5e\/assets-v1\/ad82c0ff-93d1-4bf4-8491-24a687db08a0\/nightshift_hero_portrait\.mp4/g, '/videos/nightshift_hero_portrait.mp4');
  html = html.replace(/\/__l5e\/assets-v1\/c1cc1ca7-e6d2-4231-a8fe-9594e221688b\/nightshift_poster\.jpg/g, '/images/nightshift_poster.jpg');
  html = html.replace(/\/assets\/barber-alex-CaT2zscF\.jpg/g, '/images/barbers/barber-alex.jpg');
  html = html.replace(/\/assets\/barber-jordan-vcx07X-G\.jpg/g, '/images/barbers/barber-jordan.jpg');
  html = html.replace(/\/assets\/barber-marcus-2CFD2qIe\.jpg/g, '/images/barbers/barber-marcus.jpg');
  html = html.replace(/\/assets\/gallery-fade-C8FSXGBd\.jpg/g, '/images/gallery/gallery-fade.jpg');
  html = html.replace(/\/assets\/gallery-chair-D8qrwgFH\.jpg/g, '/images/gallery/gallery-chair.jpg');
  html = html.replace(/\/assets\/gallery-scissors-Blo9GY_W\.jpg/g, '/images/gallery/gallery-scissors.jpg');
  html = html.replace(/\/assets\/gallery-beard-BkrpttLP\.jpg/g, '/images/gallery/gallery-beard.jpg');
  html = html.replace(/\/assets\/gallery-tools-BFi6xHW_\.jpg/g, '/images/gallery/gallery-tools.jpg');
  html = html.replace(/\/assets\/gallery-clippers-C7FMzexG\.jpg/g, '/images/gallery/gallery-clippers.jpg');

  fs.writeFileSync(path.join(distDir, 'barbershop-live.html'), html, 'utf8');
  console.log('✓ Created dist/barbershop-live.html with local asset bindings');
}

// 6. Write README.md in dist
const readmeContent = `# Production Distribution (dist)

Complete standalone distribution package for **APSARA SALON (UNISEX)**.

## Directory Structure
\`\`\`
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
\`\`\`

## Running Locally
Run any lightweight static server:
\`\`\`bash
npx serve dist
# or
python -m http.server 3000 --directory dist
\`\`\`
`;

fs.writeFileSync(path.join(distDir, 'README.md'), readmeContent, 'utf8');

// 7. Generate dist.zip
console.log('5. Generating dist.zip archive...');
try {
  if (fs.existsSync('dist.zip')) {
    fs.unlinkSync('dist.zip');
  }
  execSync('powershell.exe -Command "$ProgressPreference = \'SilentlyContinue\'; Compress-Archive -Path dist/* -DestinationPath dist.zip -Force"', { stdio: 'inherit' });
  const zipStats = fs.statSync('dist.zip');
  console.log(`✓ Successfully created dist.zip (${(zipStats.size / (1024 * 1024)).toFixed(2)} MB)`);
} catch (e) {
  console.error('Error generating dist.zip:', e.message);
}
