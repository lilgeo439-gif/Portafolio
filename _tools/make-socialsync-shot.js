const sharp = require('sharp');
const path = require('path');

const imgs = [
  'C:/Users/lilge/.gemini/antigravity/brain/0652e446-e09e-45b8-b4b6-9be574dde7f3/browser_sandbox/screenshots/step_4_shot_1.png',
  'C:/Users/lilge/.gemini/antigravity/brain/0652e446-e09e-45b8-b4b6-9be574dde7f3/browser_sandbox/screenshots/step_6_shot_1.png',
  'C:/Users/lilge/.gemini/antigravity/brain/0652e446-e09e-45b8-b4b6-9be574dde7f3/browser_sandbox/screenshots/step_8_shot_1.png',
  'C:/Users/lilge/.gemini/antigravity/brain/0652e446-e09e-45b8-b4b6-9be574dde7f3/browser_sandbox/screenshots/step_10_shot_1.png'
];

(async () => {
  const W = 1200, H = 750, pad = 20, gap = 16;
  const cellW = Math.floor((W - pad * 2 - gap) / 2);
  const cellH = Math.floor((H - pad * 2 - gap) / 2);

  const composites = [];
  for (let i = 0; i < imgs.length; i++) {
    const buf = await sharp(imgs[i])
      .resize(cellW, cellH, { fit: 'contain', background: '#0a0a0a' })
      .toBuffer();

    const col = i % 2;
    const row = Math.floor(i / 2);
    composites.push({
      input: buf,
      left: pad + col * (cellW + gap),
      top: pad + row * (cellH + gap)
    });
  }

  const outDir = path.join(__dirname, '..', 'assets', 'img', 'projects');
  await sharp({ create: { width: W, height: H, channels: 3, background: '#0a0a0a' } })
    .composite(composites)
    .webp({ quality: 84 })
    .toFile(path.join(outDir, 'socialsync-1200.webp'));

  await sharp(path.join(outDir, 'socialsync-1200.webp'))
    .resize(800, 500)
    .webp({ quality: 82 })
    .toFile(path.join(outDir, 'socialsync-800.webp'));

  console.log('ok');
})();
