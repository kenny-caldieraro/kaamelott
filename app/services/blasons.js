const seats = require('../data/blasons');
const { stripAccents } = require('../utils');

const SABLE = '#14171a';
const SHIELD = 'M6 6H94V62C94 92 71 108 50 116C29 108 6 92 6 62Z';

// Un personnage sans blason dessiné reçoit un écu à son initiale, toujours de la même couleur
const FALLBACKS = [
  ['#1f4fa3', '#f4b81c'], ['#c8281e', '#f1f3ee'], ['#1d7a4c', '#f4b81c'],
  ['#f4b81c', '#14171a'], ['#6b2c78', '#f1f3ee'], ['#f1f3ee', '#c8281e'],
];

const bySlug = new Map(seats.map((seat) => [seat.slug, seat]));

const initialOf = (name) => stripAccents(name)
  .replace(/^(Le |La |Les |L')/i, '')
  .replace(/[^a-z0-9]/gi, '')
  .charAt(0)
  .toUpperCase();

// Contenu SVG d'un écu, dans un repère de 100 × 120
function shapes(slug, name = '') {
  const seat = bySlug.get(slug);
  const hash = [...slug].reduce((sum, char) => sum + char.charCodeAt(0), 0);
  const [field, charge] = seat ? [seat.field, seat.charge] : FALLBACKS[hash % FALLBACKS.length];
  const inner = seat
    ? `<path d="${seat.path}" fill="${charge}" fill-rule="evenodd"/>`
    : `<text x="50" y="79" text-anchor="middle" font-family="Grenze Gotisch" font-weight="700" font-size="68" fill="${charge}">${initialOf(name)}</text>`;
  return `<path d="${SHIELD}" fill="${field}" stroke="${SABLE}" stroke-width="5"/>${inner}`;
}

const svg = (slug, name) => `<svg class="blason" viewBox="0 0 100 120" aria-hidden="true">${shapes(slug, name)}</svg>`;

// Planche de symboles pour les pages qui affichent les blasons en JavaScript
const sprite = () => `<svg class="sprite" aria-hidden="true">${seats
  .map((seat) => `<symbol id="blason-${seat.slug}" viewBox="0 0 100 120">${shapes(seat.slug)}</symbol>`)
  .join('')}</svg>`;

module.exports = {
  seats, shapes, svg, sprite, find: (slug) => bySlug.get(slug) || null,
};
