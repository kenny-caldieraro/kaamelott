const path = require('node:path');
const { Resvg } = require('@resvg/resvg-js');
const { siteUrl } = require('../config');
const { shapes } = require('./blasons');

const FONTS = path.join(__dirname, '../assets/fonts');
const MAX_CACHED = 200;
const cache = new Map();

const escapeXml = (text) => text
  .replace(/&/g, '&amp;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;');

function wrap(text, perLine) {
  const lines = [];
  let line = '';
  // Les signes doubles restent collés au mot qui les précède
  text.replace(/\s+([!?:;»])/g, '\u00a0$1').replace(/«\s+/g, '«\u00a0').split(/[ \n]+/)
    .forEach((word) => {
      if (line && line.length + word.length + 1 > perLine) {
        lines.push(line);
        line = word;
      } else {
        line = line ? `${line} ${word}` : word;
      }
    });
  if (line) lines.push(line);
  return lines;
}

// Plus grande taille qui tient dans le bloc de texte
function fit(text) {
  const width = 710;
  const height = 400;
  const sizes = [104, 88, 74, 62, 54, 46, 40];
  for (const size of sizes) {
    const lines = wrap(text, Math.floor(width / (size * 0.42)));
    const longestWord = Math.max(...lines.map((line) => line.length)) * size * 0.42;
    if (lines.length * size * 1.04 <= height && longestWord <= width) return { size, lines };
  }
  const size = sizes[sizes.length - 1];
  const lines = wrap(text, Math.floor(width / (size * 0.42))).slice(0, 9);
  lines[lines.length - 1] = `${lines[lines.length - 1].replace(/[\s.,;:!?…]+$/, '')}…`;
  return { size, lines };
}

// Image 1200 × 630 pour les réseaux sociaux
function render({
  key, text, signature, slug = null, name = '', ground = '#0f3d2e',
}) {
  if (cache.has(key)) return cache.get(key);

  const { size, lines } = fit(text);
  const lineHeight = size * 1.04;
  const top = 268 - (lines.length * lineHeight) / 2 + size * 0.8;
  const tspans = lines
    .map((line, index) => `<text x="64" y="${top + index * lineHeight}" font-family="Grenze Gotisch" font-weight="700" font-size="${size}" fill="#f1f3ee">${escapeXml(line)}</text>`)
    .join('');
  // Haut-parleur pour un son, blason pour un personnage
  const emblem = slug
    ? `<g transform="translate(838 116) scale(2.98)">${shapes(slug, name)}</g>`
    : '<circle cx="985" cy="290" r="150" fill="#f4b81c" stroke="#14171a" stroke-width="14"/><path d="M940 215V365L1065 290Z" fill="#14171a"/>';
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
<rect width="1200" height="630" fill="${ground}"/>
${tspans}
<rect y="536" width="1200" height="94" fill="#14171a"/>
<text x="64" y="595" font-family="Grenze" font-weight="600" font-size="36" fill="#f4b81c">${escapeXml(signature)}</text>
<text x="1136" y="595" text-anchor="end" font-family="Grenze" font-weight="600" font-size="32" fill="#f1f3ee">${escapeXml(new URL(siteUrl).host)}</text>
${emblem}
</svg>`;

  const png = new Resvg(svg, {
    font: {
      loadSystemFonts: false,
      fontFiles: [path.join(FONTS, 'grenze-600.ttf'), path.join(FONTS, 'grenze-gotisch-700.ttf')],
      defaultFontFamily: 'Grenze',
    },
  }).render().asPng();

  if (cache.size >= MAX_CACHED) cache.delete(cache.keys().next().value);
  cache.set(key, png);
  return png;
}

module.exports = { render };
