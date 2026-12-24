// Les fausses citations latines du roi Loth : id de la citation, formule, mot à mot
const latin = [
  { id: 581, phrase: 'Mundi placet et spiritus minima', words: 'mundi, « du monde » ; placet, « il plaît » ; spiritus, « le souffle, l\'esprit » ; minima, « la plus petite ».' },
  { id: 541, phrase: 'Tempora mori, tempora mundis recorda', words: 'tempora, « les temps » ; mori, « mourir » ; mundis, « aux mondes » ; recorda évoque recordari, « se souvenir ».' },
  { id: 551, phrase: 'Victoriae mundis et mundis lacrima', words: 'victoriae, « les victoires » ; mundis, « aux mondes » ; lacrima, « la larme ».' },
  { id: 576, phrase: 'Deus minimi placet', words: 'deus, « dieu », au singulier ; minimi, « du plus petit » ; placet, « il plaît ». Les dieux n\'y décident donc de rien.' },
  { id: 555, phrase: 'Misa brevis et spiritus maxima', words: 'missa brevis, « messe brève », existe vraiment : c\'est un genre de musique sacrée ; spiritus maxima, « l\'esprit » et « la plus grande », ne s\'accordent pas.' },
  { id: 567, phrase: 'Timeo libri rex agitur', words: 'timeo, « je crains » ; libri, « les livres » ; rex, « le roi » ; agitur, « il s\'agit ».' },
  { id: 540, phrase: 'Ave Cesar, rosae rosam, et spiritus rex', words: 'ave, « salut » ; rosae et rosam sont deux formes de rosa, « la rose », le premier mot qu\'on apprend à décliner ; rex, « le roi ».' },
];

// Répliques courtes, choisies pour se comprendre sans leur contexte
const short = [
  270, 191, 190, 219, 260, 269, 634, 647, 655, 653, 658, 394, 401, 399, 404, 405, 409, 410,
  453, 440, 500, 525, 514, 286, 289, 293, 295, 300, 616, 621, 586, 755, 738, 729, 765, 773,
  309, 312, 318, 319, 787, 788, 789, 364, 371, 171, 119, 77, 760, 775,
];

module.exports = { latin, short };
