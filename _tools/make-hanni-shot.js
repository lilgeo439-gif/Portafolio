const sharp = require('sharp');
const path = require('path');

const imgs = [
  'C:/Users/lilge/.gemini/antigravity/brain/e34a9c51-dd76-4c0d-9c10-d43266a1fd90/.user_uploaded/media_1796587104025_2ba28756.jpg',
  'C:/Users/lilge/.gemini/antigravity/brain/e34a9c51-dd76-4c0d-9c10-d43266a1fd90/.user_uploaded/media_1796587126645_87419f0c.jpg',
  'C:/Users/lilge/.gemini/antigravity/brain/e34a9c51-dd76-4c0d-9c10-d43266a1fd90/.user_uploaded/media_1796587196419_3027c111.jpg',
  'C:/Users/lilge/.gemini/antigravity/brain/e34a9c51-dd76-4c0d-9c10-d43266a1fd90/.user_uploaded/media_1796587227102_eeebca25.jpg'
];

(async () => {
  const W = 1200, H = 750, pad = 20, gap = 16;
  const cellW = Math.floor((W - pad * 2 - gap) / 2);
  const cellH = Math.floor((H - pad * 2 - gap) / 2);

  const composites = [];
  for (let i = 0; i < imgs.length; i++) {
    const meta = await sharp(imgs[i]).metadata();
    // Recortar barra de Edge superior (~17%) y borde inferior/lateral m�nimo
    const topCrop = Math.round(meta.height * 0.17);
    const leftCrop = Math.round(meta.width * 0.01);
    const cropW = meta.width - leftCrop * 2;
    const cropH = meta.height - topCrop - Math.round(meta.height * 0.02);

    const buf = await sharp(imgs[i])
      .extract({ left: leftCrop, top: topCrop, width: cropW, height: cropH })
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
    .toFile(path.join(outDir, 'hanni-fashion-1200.webp'));

  await sharp(path.join(outDir, 'hanni-fashion-1200.webp'))
    .resize(800, 500)
    .webp({ quality: 82 })
    .toFile(path.join(outDir, 'hanni-fashion-800.webp'));

  console.log('ok');
})();
