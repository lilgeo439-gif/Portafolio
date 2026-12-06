// Genera capturas provisionales (wireframes rojo/negro) en WebP, 800w y 1200w.
// Cuando existan capturas reales, reemplazar con: node make-images.js <carpeta-con-pngs>
const sharp = require('sharp');
const fs = require('fs');
const path = require('path');
const out = path.join(__dirname, '..', 'assets', 'img', 'projects');

const items = [
  { id: 'hanni-fashion', title: 'Hanni Fashion Clothing', sub: 'ASP.NET Core · React · SQL Server', layout: 'store' },
  { id: 'socialsync', title: 'SocialSync (SGAI)', sub: 'PHP 8 MVC · MySQL · Bootstrap 5', layout: 'dash' },
  { id: 'agenda-maui', title: 'Agenda Móvil', sub: '.NET MAUI · SQLite', layout: 'phone' },
  { id: 'tanks', title: 'TANKS! Multijugador', sub: 'Node.js · WebSockets · Cloudflare Workers', layout: 'game' },
];

const R = '#ed1c24', B = '#0a0a0a', C = '#f3ead8';

function body(layout) {
  if (layout === 'store') {
    let s = '';
    for (let i = 0; i < 4; i++) {
      const x = 90 + i * 255;
      s += `<rect x="${x}" y="250" width="225" height="300" fill="none" stroke="${C}" stroke-opacity=".5"/>
      <path d="M${x} 250l225 300M${x + 225} 250L${x} 550" stroke="${R}" stroke-opacity=".35"/>
      <rect x="${x}" y="570" width="140" height="10" fill="${C}" fill-opacity=".7"/>
      <rect x="${x}" y="592" width="70" height="10" fill="${R}"/>`;
    }
    return s;
  }
  if (layout === 'dash') {
    let s = `<rect x="90" y="240" width="320" height="150" fill="none" stroke="${R}"/>
    <rect x="440" y="240" width="320" height="150" fill="none" stroke="${C}" stroke-opacity=".5"/>
    <rect x="790" y="240" width="320" height="150" fill="none" stroke="${C}" stroke-opacity=".5"/>`;
    for (let i = 0; i < 9; i++) {
      const h = 40 + ((i * 53) % 100);
      s += `<rect x="${118 + i * 32}" y="${380 - h}" width="20" height="${h}" fill="${R}" fill-opacity=".85"/>`;
    }
    for (let r = 0; r < 5; r++) s += `<rect x="90" y="${430 + r * 40}" width="1020" height="24" fill="none" stroke="${C}" stroke-opacity=".3"/>`;
    return s;
  }
  if (layout === 'phone') {
    let s = '';
    for (let i = 0; i < 2; i++) {
      const x = 330 + i * 300;
      s += `<rect x="${x}" y="230" width="240" height="440" rx="26" fill="none" stroke="${C}" stroke-opacity=".7" stroke-width="2"/>`;
      for (let r = 0; r < 5; r++) s += `<circle cx="${x + 40}" cy="${290 + r * 68}" r="16" fill="none" stroke="${R}"/><rect x="${x + 70}" y="${280 + r * 68}" width="120" height="9" fill="${C}" fill-opacity=".7"/><rect x="${x + 70}" y="${298 + r * 68}" width="70" height="7" fill="${C}" fill-opacity=".3"/>`;
    }
    return s;
  }
  if (layout === 'game') {
    let s = '';
    for (let r = 0; r < 5; r++) for (let c = 0; c < 12; c++) if ((r * 7 + c * 3) % 5 === 0) s += `<rect x="${90 + c * 85}" y="${250 + r * 85}" width="70" height="70" fill="none" stroke="${C}" stroke-opacity=".45"/>`;
    [[250, 330, R], [700, 500, C], [950, 300, C]].forEach(function (t) {
      s += `<rect x="${t[0] - 28}" y="${t[1] - 22}" width="56" height="44" fill="${B}" stroke="${t[2]}" stroke-width="3"/><rect x="${t[0]}" y="${t[1] - 5}" width="50" height="10" fill="${t[2]}"/>`;
    });
    return s;
  }
  // net
  const nodes = [[600, 300], [330, 480], [600, 520], [870, 480]];
  let s = nodes.slice(1).map(n => `<path d="M600 300L${n[0]} ${n[1]}" stroke="${R}" stroke-width="2"/>`).join('');
  s += nodes.map((n, i) => `<rect x="${n[0] - 55}" y="${n[1] - 35}" width="110" height="70" fill="${B}" stroke="${i ? C : R}" stroke-width="2"/><rect x="${n[0] - 40}" y="${n[1] - 12}" width="80" height="6" fill="${C}" fill-opacity=".6"/><rect x="${n[0] - 40}" y="${n[1] + 4}" width="50" height="6" fill="${C}" fill-opacity=".3"/>`).join('');
  return s;
}

function svg(it) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="750" viewBox="0 0 1200 750">
  <rect width="1200" height="750" fill="${B}"/>
  <rect x="40" y="40" width="1120" height="670" fill="none" stroke="${R}" stroke-width="2"/>
  <path d="M40 100h1120" stroke="${R}" stroke-width="2"/>
  <circle cx="75" cy="70" r="8" fill="${R}"/><circle cx="105" cy="70" r="8" fill="none" stroke="${C}"/><circle cx="135" cy="70" r="8" fill="none" stroke="${C}"/>
  <text x="90" y="170" font-family="Times New Roman, serif" font-style="italic" font-size="54" fill="${C}">${it.title}</text>
  <text x="90" y="212" font-family="Times New Roman, serif" font-style="italic" font-size="26" fill="${R}">${it.sub}</text>
  ${body(it.layout)}
  <text x="1130" y="696" text-anchor="end" font-family="Times New Roman, serif" font-style="italic" font-size="20" fill="${C}" fill-opacity=".55">captura provisional</text>
</svg>`;
}

(async () => {
  fs.mkdirSync(out, { recursive: true });
  for (const it of items) {
    const buf = Buffer.from(svg(it));
    await sharp(buf).resize(1200).webp({ quality: 80 }).toFile(path.join(out, `${it.id}-1200.webp`));
    await sharp(buf).resize(800).webp({ quality: 78 }).toFile(path.join(out, `${it.id}-800.webp`));
  }
  console.log('ok');
})();
