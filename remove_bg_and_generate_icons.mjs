import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

const inputPath = 'C:/Users/ASUS/.gemini/antigravity/brain/5895c82c-bba5-4fbd-9720-39914482d330/.user_uploaded/media_1795778895767_7e161265.jpg';
const outputDir = path.resolve('public/images');
const appDir = path.resolve('app');
const publicDir = path.resolve('public');

if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

async function processLogo() {
  console.log('1. Loading input image...');
  const { data, info } = await sharp(inputPath).raw().toBuffer({ resolveWithObject: true });
  const { width, height, channels } = info;
  console.log(`Dimensions: ${width}x${height}, channels: ${channels}`);

  // Create RGBA buffer
  const rgba = Buffer.alloc(width * height * 4);

  // We detect the subtext area (bottom ~15% of image) where "UNISEX & ACADEMY" is located.
  // In the original, that text is subtle dark silver. We can give it a gentle brightness boost
  // so it remains legible and metallic on transparent/dark backgrounds.
  const subtextYStart = Math.floor(height * 0.88);

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const srcIdx = (y * width + x) * channels;
      const dstIdx = (y * width + x) * 4;

      let r = data[srcIdx];
      let g = data[srcIdx + 1];
      let b = data[srcIdx + 2];

      const maxVal = Math.max(r, g, b);

      if (maxVal <= 6) {
        // Pure black / JPEG noise
        rgba[dstIdx] = 0;
        rgba[dstIdx + 1] = 0;
        rgba[dstIdx + 2] = 0;
        rgba[dstIdx + 3] = 0;
      } else {
        // Smooth alpha ramp between 6 and 26
        const t = Math.min(1, Math.max(0, (maxVal - 6) / (26 - 6)));
        const smoothT = t * t * (3 - 2 * t);
        const alpha = Math.round(smoothT * 255);

        // Enhance subtext if in subtext zone
        if (y >= subtextYStart && maxVal > 15) {
          const boost = 1.35;
          r = Math.min(255, Math.round(r * boost));
          g = Math.min(255, Math.round(g * boost));
          b = Math.min(255, Math.round(b * boost));
        }

        // Unmultiply black to prevent dark fringing on transparent background
        const unmult = Math.max(1, 1 / (smoothT + 0.08));
        rgba[dstIdx] = Math.min(255, Math.round(r * unmult));
        rgba[dstIdx + 1] = Math.min(255, Math.round(g * unmult));
        rgba[dstIdx + 2] = Math.min(255, Math.round(b * unmult));
        rgba[dstIdx + 3] = alpha;
      }
    }
  }

  console.log('2. Creating transparent PNG...');
  const transparentLogo = sharp(rgba, {
    raw: {
      width,
      height,
      channels: 4,
    },
  });

  // Trim transparent borders
  const trimmedBuffer = await transparentLogo.trim().png().toBuffer();
  const trimmedMeta = await sharp(trimmedBuffer).metadata();
  console.log(`Trimmed full logo: ${trimmedMeta.width}x${trimmedMeta.height}`);

  // Save full transparent logo
  const fullLogoPath = path.join(outputDir, 'apsara-logo-full.png');
  await sharp(trimmedBuffer).png().toFile(fullLogoPath);
  console.log(`Saved: ${fullLogoPath}`);

  // 3. Extract the emblem (Laurel Wreath + Letter 'A') for favicon and compact logo
  // From the original, the emblem is in the upper ~80%
  // Let's crop the emblem precisely
  const emblemCrop = await sharp(trimmedBuffer)
    .extract({
      left: 0,
      top: 0,
      width: trimmedMeta.width,
      height: Math.floor(trimmedMeta.height * 0.81),
    })
    .trim()
    .toBuffer();

  const emblemMeta = await sharp(emblemCrop).metadata();
  console.log(`Emblem size: ${emblemMeta.width}x${emblemMeta.height}`);

  // Make emblem a perfect square with equal padding
  const maxDim = Math.max(emblemMeta.width, emblemMeta.height);
  const padH = Math.floor((maxDim - emblemMeta.width) / 2);
  const padV = Math.floor((maxDim - emblemMeta.height) / 2);

  const squareEmblem = await sharp(emblemCrop)
    .extend({
      top: padV + 10,
      bottom: maxDim - emblemMeta.height - padV + 10,
      left: padH + 10,
      right: maxDim - emblemMeta.width - padH + 10,
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    })
    .png()
    .toBuffer();

  // Save emblem icon
  const iconPath = path.join(outputDir, 'apsara-logo-icon.png');
  await sharp(squareEmblem).png().toFile(iconPath);
  console.log(`Saved emblem: ${iconPath}`);

  // 4. Generate Favicon & App Icons
  // app/icon.png (Next.js 13+ App router auto-detects this as favicon)
  const appIconPath = path.join(appDir, 'icon.png');
  await sharp(squareEmblem).resize(512, 512).png().toFile(appIconPath);
  console.log(`Saved Next.js app icon: ${appIconPath}`);

  // app/apple-icon.png
  const appAppleIconPath = path.join(appDir, 'apple-icon.png');
  await sharp(squareEmblem).resize(180, 180).png().toFile(appAppleIconPath);
  console.log(`Saved Next.js apple icon: ${appAppleIconPath}`);

  // public/favicon.png (32x32)
  const favicon32Path = path.join(publicDir, 'favicon.png');
  await sharp(squareEmblem).resize(32, 32).png().toFile(favicon32Path);
  console.log(`Saved public/favicon.png: ${favicon32Path}`);

  // public/apple-touch-icon.png (180x180)
  const appleTouchPath = path.join(publicDir, 'apple-touch-icon.png');
  await sharp(squareEmblem).resize(180, 180).png().toFile(appleTouchPath);
  console.log(`Saved public/apple-touch-icon.png: ${appleTouchPath}`);

  // public/favicon.ico (Multi-size ICO)
  // Sharp can output directly as ico or png-based ico
  // A standard 48x48 or 32x32 PNG renamed or packaged as .ico works across modern browsers
  const faviconIcoPath = path.join(publicDir, 'favicon.ico');
  const ico32Buffer = await sharp(squareEmblem).resize(32, 32).png().toBuffer();
  fs.writeFileSync(faviconIcoPath, ico32Buffer);
  console.log(`Saved public/favicon.ico: ${faviconIcoPath}`);

  console.log('All logo and favicon assets created successfully!');
}

processLogo().catch(console.error);
