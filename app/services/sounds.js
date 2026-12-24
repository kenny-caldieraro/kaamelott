const fs = require('node:fs/promises');
const path = require('node:path');
const { apiUrl } = require('../config');
const titles = require('../data/soundTitles');
const { duplicates, notRandom } = require('../data/soundRules');
const { slugify, stripAccents } = require('../utils');

const SOUNDS_DIR = path.join(__dirname, '../../public/sounds');

let cache = null;

const normalize = (text) => stripAccents(text)
  .toLowerCase()
  .replace(/[^a-z0-9]+/g, ' ')
  .trim();

const toTitle = (file) => {
  const label = file
    .replace(/\.mp3$/i, '')
    .replace(/[_-]+/g, ' ')
    .replace(/\s*\d+$/, '')
    .trim();
  return label.charAt(0).toUpperCase() + label.slice(1);
};

const toSound = (file) => {
  const stem = file.replace(/\.mp3$/i, '');
  const slug = slugify(stem);
  const title = titles.get(slug) || toTitle(file);
  const keywords = normalize(stem);
  return {
    name: file,
    slug,
    title,
    path: `${apiUrl}sounds/${encodeURIComponent(file)}`,
    keywords,
    // Recherche sur le site : le nom du fichier et le titre corrigé
    searchable: `${keywords} ${normalize(title)}`,
  };
};

// Tous les fichiers, doublons compris : c'est ce que renvoie l'API
async function list() {
  if (!cache) {
    const files = await fs.readdir(SOUNDS_DIR);
    cache = files
      .filter((file) => file.toLowerCase().endsWith('.mp3'))
      .sort((a, b) => a.localeCompare(b, 'fr'))
      .map(toSound);
  }
  return cache;
}

// La sonothèque du site, sans les doublons
async function library() {
  return (await list()).filter((sound) => !duplicates[sound.slug]);
}

async function find(slug) {
  const wanted = duplicates[slug] || slug;
  return (await list()).find((sound) => sound.slug === wanted) || null;
}

async function random() {
  const sounds = (await library()).filter((sound) => !notRandom.includes(sound.slug));
  return sounds[Math.floor(Math.random() * sounds.length)];
}

// Retourne le son dont le nom correspond le mieux aux mots recherchés
async function search(query) {
  const sounds = await list();
  const words = normalize(query).split(' ').filter(Boolean);
  if (!words.length) return null;

  const exact = sounds.find((sound) => sound.keywords === words.join(' '));
  if (exact) return exact;

  let best = null;
  let bestScore = 0;
  sounds.forEach((sound) => {
    const score = words.filter((word) => sound.keywords.includes(word)).length;
    if (score > bestScore) {
      best = sound;
      bestScore = score;
    }
  });
  return best;
}

// Format historique de l'API : { name, path }
const toJSON = ({ name, path: soundPath }) => ({ name, path: soundPath });

module.exports = {
  list, library, find, random, search, toJSON,
};
