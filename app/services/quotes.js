const Quote = require('../models/quotes');
const { characterByActor } = require('../data/quoteFixes');
const { slugify, clean } = require('../utils');

const CACHE_TTL = 60 * 60 * 1000;

let cache = null;
let cachedAt = 0;
let pending = null;

// La base vient d'un wiki : on retire son balisage ('' pour l'italique) et les espaces parasites
const cleanContent = (value) => clean(value)
  .replace(/\r\n?/g, '\n')
  .replace(/'{2,}/g, '')
  .replace(/\[\s*(?:\.{3}|…)\s*\]/g, '[…]')
  .replace(/([([])[ \t]+/g, '$1')
  .replace(/[ \t]+([)\]])/g, '$1')
  .replace(/[ \t]{2,}/g, ' ')
  .replace(/ *\n */g, '\n')
  .trim();

// Sépare la didascalie de tête de la réplique :
// "(À Perceval) Rangez-moi ça" -> { context: 'À Perceval', text: 'Rangez-moi ça' }
function splitContext(content) {
  const match = content.match(/^(?:\(([^()]+)\)|\[([^[\]]+)\])\s*:?\s*([\s\S]+)$/);
  const isDialogue = /\n\s*[[-]/.test(content);
  if (!match || isDialogue || match[2] === '…') return { context: null, text: content };
  const rest = match[3];
  // "[Le vieux] a essayé de…" : le crochet fait partie de la phrase
  if (!/^[\p{Lu}\d«"!?…]/u.test(rest)) return { context: null, text: content };
  return { context: (match[1] || match[2]).trim(), text: rest };
}

function toQuote(row) {
  const actor = clean(row.actor);
  const character = clean(row.characts) || characterByActor[actor] || '';
  const content = cleanContent(row.content);
  const { context, text } = splitContext(content);
  return {
    // Format historique de l'API
    json: {
      id: row.id,
      content,
      actor: actor || null,
      characts: character || null,
      author: clean(row.author) || null,
      season: clean(row.season) || null,
      episode: clean(row.episode).replace(/\s*:(\s*:)+\s*/, ' : ') || null,
    },
    slug: slugify(character),
    context,
    text,
  };
}

async function load() {
  const rows = await Quote.findAll({ raw: true });
  cache = rows.map(toQuote);
  cachedAt = Date.now();
  return cache;
}

async function list() {
  if (cache && Date.now() - cachedAt < CACHE_TTL) return cache;
  pending = pending || load().finally(() => { pending = null; });
  try {
    return await pending;
  } catch (error) {
    // Base indisponible : mieux vaut des citations d'il y a une heure que rien
    if (cache) return cache;
    throw error;
  }
}

const pick = (items) => items[Math.floor(Math.random() * items.length)] || null;

async function find(id) {
  return (await list()).find((quote) => quote.json.id === id) || null;
}

async function random(filter = () => true) {
  return pick((await list()).filter(filter));
}

// Réplique d'une seule voix et d'une longueur raisonnable : lisible sur la table et dans le quiz
const isPunchline = ({ text }) => text.length >= 8
  && text.length <= 140
  && !/[[\]\n]/.test(text)
  && !/^-/.test(text);

module.exports = {
  list, find, random, pick, isPunchline, cleanContent, splitContext,
};
