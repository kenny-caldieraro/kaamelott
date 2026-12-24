const quotes = require('./quotes');
const descriptions = require('../data/characters');

// En dessous de ce nombre de citations, la page n'est pas indexée (contenu trop mince)
const MIN_INDEXABLE = 3;

const ROMAN = {
  I: 1, II: 2, III: 3, IV: 4, V: 5, VI: 6, VII: 7,
};

const bookNumber = (season) => ROMAN[(season || '').replace(/^Livre\s+/i, '')] || 99;
// "livre II" -> "Livre II" ; null pour les pilotes et les saisons mal renseignées
const bookName = (season) => {
  const numeral = /^Livre\s+([IV]+)$/i.exec(season || '')?.[1].toUpperCase();
  return numeral ? `Livre ${numeral}` : null;
};
const episodeNumber = (episode) => parseInt(episode, 10) || 999;

// Le livre où le personnage a le plus de citations, s'il se détache vraiment
function topBook({ books, count }) {
  const [first, second] = [...books.entries()].sort((a, b) => b[1] - a[1]);
  if (!first || count < 5 || first[1] === count || (second && second[1] === first[1])) return null;
  return { name: first[0], count: first[1] };
}

let cache = null;
let cachedFrom = null;

async function list() {
  const all = await quotes.list();
  // La liste est recalculée seulement quand les citations ont été rechargées
  if (cache && cachedFrom === all) return cache;

  const bySlug = new Map();
  all.forEach(({ slug, json }) => {
    if (!slug) return;
    const entry = bySlug.get(slug) || {
      slug, name: json.characts, count: 0, actors: new Map(), books: new Map(),
    };
    entry.count += 1;
    if (json.actor) entry.actors.set(json.actor, (entry.actors.get(json.actor) || 0) + 1);
    const book = bookName(json.season);
    if (book) entry.books.set(book, (entry.books.get(book) || 0) + 1);
    bySlug.set(slug, entry);
  });

  cache = [...bySlug.values()]
    .map((entry) => ({
      slug: entry.slug,
      name: entry.name,
      count: entry.count,
      actor: [...entry.actors.entries()].sort((a, b) => b[1] - a[1])[0]?.[0] || null,
      topBook: topBook(entry),
      description: descriptions[entry.slug] || null,
      indexable: entry.count >= MIN_INDEXABLE,
    }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, 'fr'));
  cachedFrom = all;
  return cache;
}

async function find(slug) {
  return (await list()).find((character) => character.slug === slug) || null;
}

async function quotesOf(character) {
  return (await quotes.list())
    .filter((quote) => quote.slug === character.slug)
    .map(({ json, text, context }) => ({ ...json, text, context }))
    .sort((a, b) => bookNumber(a.season) - bookNumber(b.season)
      || episodeNumber(a.episode) - episodeNumber(b.episode)
      || a.id - b.id);
}

module.exports = { list, find, quotesOf };
