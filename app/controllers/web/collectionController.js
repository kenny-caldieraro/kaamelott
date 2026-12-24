const quotes = require('../../services/quotes');
const seo = require('../../services/seo');
const { latin, short } = require('../../data/collections');
const { siteUrl } = require('../../config');

const jsonLd = (name, path, items) => seo.graph(
  {
    '@type': 'CollectionPage',
    name,
    url: siteUrl + path,
    inLanguage: 'fr-FR',
    isPartOf: { '@id': `${siteUrl}/#website` },
    hasPart: items.map(({ text, json }) => ({
      '@type': 'Quotation',
      text,
      spokenByCharacter: { '@type': 'Person', name: json.characts },
      isPartOf: { '@type': 'TVSeries', name: 'Kaamelott' },
    })),
  },
  seo.breadcrumb(siteUrl, [name, path]),
);

const collectionController = {
  async latin(_, res, next) {
    try {
      const all = await quotes.list();
      const items = latin
        .map((entry) => ({ ...entry, quote: all.find((quote) => quote.json.id === entry.id) }))
        .filter((entry) => entry.quote);
      const path = '/citations-latines';
      res.render('latin', {
        items,
        page: {
          title: 'Citations latines de Kaamelott : le faux latin de Loth',
          description: 'Mundi placet, Victoriae mundis, Tempora mori : retrouvez les citations latines du roi Loth dans Kaamelott, leur épisode et ce que chaque mot veut dire.',
          canonical: siteUrl + path,
          jsonLd: jsonLd('Citations latines de Kaamelott', path, items.map((entry) => entry.quote)),
        },
      });
    } catch (error) {
      next(error);
    }
  },

  async short(_, res, next) {
    try {
      const all = await quotes.list();
      const items = short.map((id) => all.find((quote) => quote.json.id === id)).filter(Boolean);
      const groups = new Map();
      items.forEach((quote) => {
        const group = groups.get(quote.slug) || { slug: quote.slug, name: quote.json.characts, quotes: [] };
        group.quotes.push(quote);
        groups.set(quote.slug, group);
      });
      const path = '/citations-courtes';
      res.render('short', {
        groups: [...groups.values()],
        count: items.length,
        page: {
          title: `Citations courtes de Kaamelott : ${items.length} répliques cultes`,
          description: `${items.length} citations courtes de Kaamelott à glisser dans une conversation, un message ou une carte : Perceval, Kadoc, Arthur, Bohort. Copiez et partagez-les.`,
          canonical: siteUrl + path,
          jsonLd: jsonLd('Citations courtes de Kaamelott', path, items),
        },
      });
    } catch (error) {
      next(error);
    }
  },
};

module.exports = collectionController;
