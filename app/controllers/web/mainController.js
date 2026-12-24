const quotes = require('../../services/quotes');
const gameController = require('./gameController');
const { find: findSeat } = require('../../services/blasons');
const sounds = require('../../services/sounds');
const characters = require('../../services/characters');
const { siteUrl } = require('../../config');

// Évite de bloquer l'affichage de la page si la base de données est lente
const withTimeout = (promise, ms) => Promise.race([
  promise,
  new Promise((resolve) => { setTimeout(() => resolve(null), ms); }),
]);

// Réplique affichée au centre de la table à l'ouverture
const FALLBACK = { slug: 'perceval', id: 634, text: 'C\u2019est pas faux.' };

async function getInitialQuote() {
  try {
    const quote = await withTimeout(
      quotes.random((item) => findSeat(item.slug) && quotes.isPunchline(item)),
      1500,
    );
    return quote ? { slug: quote.slug, id: quote.json.id, text: quote.text } : FALLBACK;
  } catch {
    return FALLBACK;
  }
}

const mainController = {
  async mainUrl(_, res, next) {
    try {
      const [quote, soundList, pads, characterList] = await Promise.all([
        getInitialQuote(),
        sounds.library(),
        gameController.defaultPads(),
        withTimeout(characters.list(), 1500).catch(() => null),
      ]);
      res.render('index', {
        quote: { ...quote, seat: findSeat(quote.slug) },
        sounds: soundList,
        pads,
        quoteCount: (characterList || []).reduce((sum, character) => sum + character.count, 0),
        characters: (characterList || []).filter((character) => character.indexable),
        page: {
          title: 'Répliques de Kaamelott : extraits audio, citations et jeux',
          canonical: `${siteUrl}/`,
        },
      });
    } catch (error) {
      next(error);
    }
  },

  robots(_, res) {
    res.type('text/plain').send(`User-agent: *\nAllow: /\nDisallow: /api/\nDisallow: /table/\nDisallow: /qui-a-dit-ca/questions\n\nSitemap: ${siteUrl}/sitemap.xml\n`);
  },

  async sitemap(_, res) {
    let characterList = [];
    try {
      characterList = (await characters.list()).filter((character) => character.indexable);
    } catch {
      // La base est indisponible : on sert au moins la page d'accueil
    }
    const paths = [
      '/', '/personnages', '/citations-courtes', '/citations-latines',
      '/cul-de-chouette', '/qui-a-dit-ca', '/buzzer',
      ...characterList.map((character) => `/personnages/${character.slug}`),
    ];
    // La CSP bloque les styles du visualiseur XML des navigateurs
    res.removeHeader('Content-Security-Policy');
    res.type('application/xml').send(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map((url) => `  <url><loc>${siteUrl}${url}</loc></url>`).join('\n')}
</urlset>
`);
  },
};

module.exports = mainController;
