const { stripAccents } = require('../utils');

// Longueurs affichées en entier par Google
const TITLE = [50, 60];
const DESCRIPTION = [140, 155];

// Le premier texte dans la fourchette, sinon le plus long qui ne sera pas coupé
function fit(candidates, [min, max]) {
  const fitting = candidates.filter((text) => text.length <= max);
  return fitting.find((text) => text.length >= min)
    || fitting.sort((a, b) => b.length - a.length)[0]
    || `${candidates[0].slice(0, max - 1).replace(/\s+\S*$/, '')}…`;
}

// "Arthur" -> "d'Arthur", "Le Roi Burgonde" -> "du Roi Burgonde"
function of(name) {
  if (/^Le /.test(name)) return `du ${name.slice(3)}`;
  if (/^Père /.test(name)) return `du ${name}`;
  if (/^Les /.test(name)) return `des ${name.slice(4)}`;
  if (/^(La |L['’])/.test(name)) return `de ${name.charAt(0).toLowerCase()}${name.slice(1)}`;
  return /^[aeiouyh]/i.test(stripAccents(name)) ? `d'${name}` : `de ${name}`;
}

const CRUDE = /\b(cul|con|cons|conne|connard|merd|pute|salope|chier|pisse|pipi|bite|couilles|tarlouze|caca|porcs)/i;

const seo = {
  of,

  title: (...candidates) => fit(candidates, TITLE),

  character({ name, actor, count }, quotes) {
    const s = count > 1 ? 's' : '';
    const role = actor ? ` (${actor})` : '';
    const starts = [
      `${count} citation${s} ${of(name)}${role} dans Kaamelott, par livre et par épisode.`,
      `${count} citation${s} ${of(name)} dans Kaamelott, par livre et par épisode.`,
    ];
    const lines = quotes.map((quote) => quote.text.replace(/\s+/g, ' ')).filter((text) => !CRUDE.test(text));
    return {
      title: fit([
        `${name} dans Kaamelott : ${count} citation${s} et réplique${s} culte${s}`,
        `${name} dans Kaamelott : ${count} réplique${s} culte${s}`,
        `${name} dans Kaamelott : ses ${count} répliques cultes`,
        `${name} dans Kaamelott : ${count} citation${s}`,
        `${name} (Kaamelott) : ${count} citation${s}`,
      ], TITLE),
      description: fit(starts.flatMap((start) => [
        ...lines.map((line) => `${start} « ${line} »`),
        ...lines.map((line) => `${start} « ${line} » À lire et à partager.`),
        `${start} Lisez, copiez et partagez vos répliques préférées.`,
        `${start} Lisez, copiez et partagez vos répliques préférées en un clic.`,
        `${start} Lisez, copiez et partagez en un clic vos répliques préférées de la série.`,
        start,
      ]), DESCRIPTION),
    };
  },

  breadcrumb: (siteUrl, ...items) => ({
    '@type': 'BreadcrumbList',
    itemListElement: [['Accueil', '/'], ...items].map(([name, path], index) => ({
      '@type': 'ListItem', position: index + 1, name, item: siteUrl + path,
    })),
  }),

  graph: (...nodes) => ({ '@context': 'https://schema.org', '@graph': nodes }),
};

module.exports = seo;
