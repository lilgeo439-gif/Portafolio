const sharp = require('sharp');
const path = require('path');

const shots = [
  'C:/Users/lilge/.gemini/antigravity/brain/e34a9c51-dd76-4c0d-9c10-d43266a1fd90/.user_uploaded/media_1796586990506_fcc659c1.png',
  'C:/Users/lilge/.gemini/antigravity/brain/e34a9c51-dd76-4c0d-9c10-d43266a1fd90/.user_uploaded/media_1796586990508_78ac8dba.png',
  'C:/Users/lilge/.gemini/antigravity/brain/e34a9c51-dd76-4c0d-9c10-d43266a1fd90/.user_uploaded/media_1796586990513_babe0594.png'
];

(async () => {
  const W = 1200, H = 750, phoneH = 670, phoneW = 335, gap = 42;
  const totalW = phoneW * 3 + gap * 2;
  const startX = Math.round((W - totalW) / 2);
  const topY = Math.round((H - phoneH) / 2);

  const composites = [];
  for (let i = 0; i < shots.length; i++) {
    const buf = await sharp(shots[i])
      .resize(phoneW, phoneH, { fit: 'contain', background: '#0a0a0a' })
      .toBuffer();
    composites.push({ input: buf, left: startX + i * (phoneW + gap), top: topY });
  }

  const outDir = path.join(__dirname, '..', 'assets', 'img', 'projects');
  const base = sharp({
    create: { width: W, height: H, channels: 3, background: '#0a0a0a' }
  }).composite(composites);

  await base.clone().webp({ quality: 84 }).toFile(path.join(outDir, 'agenda-maui-1200.webp'));
  await base.clone().resize(800, 500).webp({ quality: 82 }).toFile(path.join(outDir, 'agenda-maui-800.webp'));
  console.log('ok');
})();
