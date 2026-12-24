// Clés = slug du nom de fichier sans extension
module.exports = {
  // Fichiers identiques à un autre : absents de la sonothèque, mais toujours servis par l'API
  duplicates: {
    'bohort-arreter-devous-vexer-sans-arret-comme-une-grosse-dinde': 'bohort-arreter-de-vous-vexer-sans-arret-comme-une-grosse-dinde',
    'ha-cest-ca': 'ah-cest-ca',
  },
  // Jamais tirés au hasard : une insulte ne doit pas sortir sans qu'on l'ait cherchée
  notRandom: ['vous-etes-une-gigantesque-tarlouze'],
};
