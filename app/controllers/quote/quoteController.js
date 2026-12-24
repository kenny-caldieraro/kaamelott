const quotes = require('../../services/quotes');

const handleError = (res, error) => {
  res.status(500).json({ error: error.message });
};

const quoteController = {
  async getQuotes(_, res) {
    try {
      const list = await quotes.list();
      res.json(list.map((quote) => quote.json));
    } catch (error) {
      handleError(res, error);
    }
  },

  async randomQuote(_, res) {
    try {
      const quote = await quotes.random();
      res.set('Cache-Control', 'no-store');
      res.json(quote ? quote.json : null);
    } catch (error) {
      handleError(res, error);
    }
  },

  async getQuote(req, res, next) {
    try {
      const quoteId = Number(req.params.id);
      if (!Number.isInteger(quoteId)) {
        return next();
      }
      const quote = await quotes.find(quoteId);
      if (!quote) {
        return next();
      }
      return res.json(quote.json);
    } catch (error) {
      return handleError(res, error);
    }
  },

  easterEgg(_, res) {
    res.status(418).json({ error: "I'm a teapot" });
  },
};

module.exports = quoteController;
