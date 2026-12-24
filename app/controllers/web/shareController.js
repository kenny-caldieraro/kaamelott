const quotes = require('../../services/quotes');
const sounds = require('../../services/sounds');
const shareImage = require('../../services/shareImage');
const { siteUrl } = require('../../config');

const shorten = (text, max) => {
  const flat = text.replace(/\s+/g, ' ');
  return flat.length > max ? `${flat.slice(0, max).replace(/\s+\S*$/, '')}…` : flat;
};

const sendPng = (res, png) => {
  res.set('Cache-Control', 'public, max-age=604800');
  res.type('png').send(png);
};

const findQuote = (id) => (/^\d{1,9}$/.test(id) ? quotes.find(Number(id)) : null);

// Pages faites pour être envoyées à quelqu'un. Trop minces pour Google : non indexées.
const shareController = {
  async quote(req, res, next) {
    try {
      const quote = await findQuote(req.params.id);
      if (!quote) return next();
      const { json, text, slug, context } = quote;
      const name = json.characts || 'Kaamelott';
      return res.render('quote', {
        quote: { ...json, text, slug, context },
        page: {
          title: `${name} : « ${shorten(text, 50)} »`,
          description: shorten(`« ${text} » Une réplique de ${name} dans Kaamelott.`, 180),
          canonical: `${siteUrl}/citation/${json.id}`,
          image: `${siteUrl}/citation/${json.id}/image.png`,
          imageAlt: `« ${shorten(text, 200)} », ${name}`,
          noindex: true,
        },
      });
    } catch (error) {
      return next(error);
    }
  },

  async quoteImage(req, res, next) {
    try {
      const quote = await findQuote(req.params.id);
      if (!quote) return next();
      const { json, text, slug } = quote;
      return sendPng(res, shareImage.render({
        key: `citation-${json.id}`,
        text,
        signature: [json.characts, json.season].filter(Boolean).join(', ') || 'Kaamelott',
        slug: slug || 'kaamelott',
        name: json.characts || 'Kaamelott',
      }));
    } catch (error) {
      return next(error);
    }
  },

  async sound(req, res, next) {
    try {
      const sound = await sounds.find(req.params.slug);
      if (!sound) return next();
      return res.render('sound', {
        sound,
        page: {
          title: `${shorten(sound.title, 50)} (réplique audio)`,
          description: shorten(`Écoutez « ${sound.title} », réplique audio de Kaamelott à partager ou à télécharger en MP3.`, 180),
          canonical: `${siteUrl}/son/${sound.slug}`,
          image: `${siteUrl}/son/${sound.slug}/image.png`,
          imageAlt: sound.title,
          noindex: true,
        },
      });
    } catch (error) {
      return next(error);
    }
  },

  async soundImage(req, res, next) {
    try {
      const sound = await sounds.find(req.params.slug);
      if (!sound) return next();
      return sendPng(res, shareImage.render({
        key: `son-${sound.slug}`,
        text: sound.title,
        signature: 'Réplique audio à écouter',
        ground: '#a81f17',
      }));
    } catch (error) {
      return next(error);
    }
  },
};

module.exports = shareController;
