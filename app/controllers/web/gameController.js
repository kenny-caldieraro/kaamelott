const quotes = require('../../services/quotes');
const sounds = require('../../services/sounds');
const { seats, find: findSeat } = require('../../services/blasons');
const seo = require('../../services/seo');
const { siteUrl } = require('../../config');
const { slugify } = require('../../utils');

const QUESTIONS = 8;
const PADS = 8;

const DEFAULT_PADS = [
  'on-en-a-gros', 'cest-pas-faux1', 'le-gras-cest-la-vie', 'elle-est-ou-la-poulette',
  'votre-existence-est-merdique', 'bonjour-la-pedagogie', 'pays-de-galles-independant', 'cest-de-la-merde',
];

const shuffle = (items) => {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
};

const seatOf = (slug) => {
  const { name, blazon } = findSeat(slug);
  return { slug, name, blazon };
};

const gameJsonLd = (name, path, type = 'GameApplication') => seo.graph(
  {
    '@type': 'WebApplication',
    name,
    url: siteUrl + path,
    applicationCategory: type,
    operatingSystem: 'Tous',
    browserRequirements: 'JavaScript',
    isAccessibleForFree: true,
    inLanguage: 'fr-FR',
    isPartOf: { '@id': `${siteUrl}/#website` },
  },
  seo.breadcrumb(siteUrl, [name, path]),
);

const gameController = {
  // Une réplique pour la Table ronde : celle d'un personnage, ou de n'importe qui avec "hasard"
  async table(req, res, next) {
    try {
      const { slug } = req.params;
      if (slug !== 'hasard' && !findSeat(slug)) return next();
      const seat = slug === 'hasard' ? quotes.pick(seats) : findSeat(slug);
      const avoid = Number(req.query.sauf);
      const quote = await quotes.random((item) => item.slug === seat.slug
        && item.json.id !== avoid
        && quotes.isPunchline(item));
      if (!quote) return next();
      res.set('Cache-Control', 'no-store');
      return res.json({ ...seatOf(seat.slug), id: quote.json.id, text: quote.text });
    } catch (error) {
      return next(error);
    }
  },

  chouette(_, res) {
    res.render('chouette', {
      page: {
        title: 'Cul de chouette : règles et jeu en ligne | Kaamelott',
        description: 'Jouez au cul de chouette en ligne contre Karadoc et retrouvez les règles : chouette, velute, suite, points et probabilités de chaque lancer de dés.',
        canonical: `${siteUrl}/cul-de-chouette`,
        scripts: ['chouette'],
        jsonLd: gameJsonLd('Cul de chouette', '/cul-de-chouette'),
      },
    });
  },

  quiz(_, res) {
    res.render('quiz', {
      page: {
        title: 'Quiz Kaamelott : qui a dit ça ? 8 répliques à deviner',
        description: 'Testez-vous avec ce quiz Kaamelott gratuit : une réplique, quatre personnages, huit questions tirées au hasard. À la fin, un verdict sans pitié.',
        canonical: `${siteUrl}/qui-a-dit-ca`,
        scripts: ['quiz'],
        jsonLd: gameJsonLd('Quiz Kaamelott', '/qui-a-dit-ca'),
      },
    });
  },

  async quizQuestions(_, res, next) {
    try {
      const slugs = seats.map((seat) => seat.slug);
      const candidates = (await quotes.list()).filter((quote) => slugs.includes(quote.slug)
        && quotes.isPunchline(quote)
        && quote.text.length >= 15
        // La réponse ne doit pas être dans la question
        && !slugify(quote.text).split('-').includes(quote.slug));

      // On tire d'abord le personnage, sinon Arthur serait la réponse une fois sur quatre
      const used = new Set();
      const order = shuffle([...slugs, ...slugs]).slice(0, QUESTIONS);
      const questions = order.map((slug) => {
        const quote = quotes.pick(candidates.filter((item) => item.slug === slug && !used.has(item)));
        used.add(quote);
        const others = shuffle(slugs.filter((other) => other !== slug)).slice(0, 3);
        return {
          id: quote.json.id,
          text: quote.text,
          answer: slug,
          choices: shuffle([slug, ...others]).map(seatOf),
        };
      });
      res.set('Cache-Control', 'no-store');
      res.json(questions);
    } catch (error) {
      next(error);
    }
  },

  async buzzer(req, res, next) {
    try {
      const library = await sounds.library();
      const known = new Map(library.map((sound) => [sound.slug, sound]));
      const asked = typeof req.query.s === 'string'
        ? req.query.s.split(',').filter((slug) => known.has(slug)).slice(0, PADS)
        : [];
      const slugs = [...asked, ...DEFAULT_PADS.filter((slug) => !asked.includes(slug))].slice(0, PADS);
      res.render('buzzer', {
        pads: slugs.map((slug) => known.get(slug)),
        library: library.map(({ slug, title, path, searchable }) => ({
          slug, title, path, searchable,
        })),
        page: {
          title: 'Soundboard Kaamelott : composez votre buzzer de 8 sons',
          description: `Choisissez huit répliques parmi ${library.length} sons et composez votre soundboard Kaamelott : jouez-la au clavier ou au pouce, puis partagez le lien en un clic.`,
          canonical: `${siteUrl}/buzzer`,
          scripts: ['buzzer'],
          jsonLd: gameJsonLd('Soundboard Kaamelott', '/buzzer', 'EntertainmentApplication'),
        },
      });
    } catch (error) {
      next(error);
    }
  },

  async defaultPads() {
    return Promise.all(DEFAULT_PADS.map((slug) => sounds.find(slug)));
  },
};

module.exports = gameController;
