const express = require('express');
const mainController = require('../../controllers/web/mainController');
const characterController = require('../../controllers/web/characterController');
const gameController = require('../../controllers/web/gameController');
const collectionController = require('../../controllers/web/collectionController');
const shareController = require('../../controllers/web/shareController');
const error = require('../../controllers/web/errorController');

const router = express.Router();

router.get('/', mainController.mainUrl);
router.get('/personnages', characterController.index);
router.get('/personnages/:slug', characterController.show);

router.get('/citations-courtes', collectionController.short);
router.get('/citations-latines', collectionController.latin);

router.get('/table/:slug', gameController.table);
router.get('/cul-de-chouette', gameController.chouette);
router.get('/qui-a-dit-ca', gameController.quiz);
router.get('/qui-a-dit-ca/questions', gameController.quizQuestions);
router.get('/buzzer', gameController.buzzer);

router.get('/citation/:id', shareController.quote);
router.get('/citation/:id/image.png', shareController.quoteImage);
router.get('/son/:slug', shareController.sound);
router.get('/son/:slug/image.png', shareController.soundImage);

router.get('/robots.txt', mainController.robots);
router.get('/sitemap.xml', mainController.sitemap);

router.use(error.error404);

module.exports = router;
