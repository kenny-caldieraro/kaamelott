const characters = require('../../services/characters');
const seo = require('../../services/seo');
const { siteUrl } = require('../../config');

const characterController = {
  async index(_, res, next) {
    try {
      const list = await characters.list();
      res.render('characters', {
        characters: list,
        page: {
          title: 'Personnages de Kaamelott : la liste et leurs citations',
          description: `Retrouvez ${list.length} personnages de Kaamelott, leur interprète et leurs citations cultes : Arthur, Perceval, Léodagan, Karadoc, Loth, Guenièvre ou Merlin.`,
          canonical: `${siteUrl}/personnages`,
        },
      });
    } catch (error) {
      next(error);
    }
  },

  async show(req, res, next) {
    try {
      const character = await characters.find(req.params.slug);
      if (!character) return next();

      const [quotes, list] = await Promise.all([characters.quotesOf(character), characters.list()]);
      const others = list.filter((other) => other.slug !== character.slug && other.indexable).slice(0, 12);

      return res.render('character', {
        character,
        quotes,
        others,
        ofName: seo.of(character.name),
        page: {
          ...seo.character(character, quotes),
          canonical: `${siteUrl}/personnages/${character.slug}`,
          noindex: !character.indexable,
        },
      });
    } catch (error) {
      return next(error);
    }
  },
};

module.exports = characterController;
