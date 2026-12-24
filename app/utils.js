const stripAccents = (text) => text.normalize('NFD').replace(/[̀-ͯ]/g, '');

// "Le Maître d'Armes" -> "le-maitre-d-armes"
const slugify = (text) => stripAccents(String(text))
  .toLowerCase()
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/^-+|-+$/g, '');

const clean = (value) => (value || '').trim();

// Espaces insécables : un « ? » ou un guillemet ne se retrouve jamais seul à la ligne
const typo = (text) => text.replace(/ +([?!:;»])/g, '\u00a0$1').replace(/« +/g, '«\u00a0');

module.exports = {
  stripAccents, slugify, clean, typo,
};
