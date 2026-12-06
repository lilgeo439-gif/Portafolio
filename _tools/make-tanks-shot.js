const sharp = require('sharp');
const path = require('path');
const src = 'C:/Users/lilge/.gemini/antigravity/brain/e34a9c51-dd76-4c0d-9c10-d43266a1fd90/.user_uploaded/media_1796587402702_62dedb7e.jpg';

(async () => {
  const meta = await sharp(src).metadata();
  const topCrop = Math.round(meta.height * 0.17);
  const leftCrop = Math.round(meta.width * 0.01);
  const cropW = meta.width - leftCrop * 2;
  const cropH = meta.height - topCrop - Math.round(meta.height * 0.02);

  const outDir = path.join(__dirname, '..', 'assets', 'img', 'projects');
  await sharp(src)
    .extract({ left: leftCrop, top: topCrop, width: cropW, height: cropH })
    .resize(1200, 750, { fit: 'contain', background: '#0a0a0a' })
    .webp({ quality: 85 })
    .toFile(path.join(outDir, 'tanks-1200.webp'));

  await sharp(path.join(outDir, 'tanks-1200.webp'))
    .resize(800, 500)
    .webp({ quality: 83 })
    .toFile(path.join(outDir, 'tanks-800.webp'));

  console.log('ok');
})();
