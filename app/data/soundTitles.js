// Titres corrigés (accents, apostrophes, ponctuation). Clé = slug du nom de fichier sans extension.
// Un son absent de cette liste reçoit un titre déduit de son nom de fichier.
const lines = `
2-3-poils-de-q|2-3 poils de Q
a-kadoc|À Kadoc !
a-la-volette1|À la volette
a-moi-a-lassassin|À moi, à l'assassin !
a-moi|À moi !
a-plus-tard|À plus tard
a-roulettes|À roulettes !
a-voui-vous-avez-raison|Ah voui, vous avez raison
ah-ah-mais-vous-etes-marteau-et-regardez-ca-ca-pisse-le-sang|Ah ! Ah mais vous êtes marteau ! Et regardez ça, ça pisse le sang !
ah-bah-alors-la-je-les-attends-les-mecs|Ah bah alors là, je les attends les mecs
ah-bravo-bah-vous-parlez-d-un-hero|Ah bravo ! Bah vous parlez d'un héros
ah-cest-ca|Ah, c'est ça
ah-le-printemps-on-crame-des-mecs|Ah, le printemps ! On crame des mecs
ah-mais-arretez-de-gueuler-comme-un-con|Ah mais arrêtez de gueuler comme un con !
ah-nan-mais-quand-on-est-pas-habitue-c-est-drolement-impressionnant-la-magie|Ah nan mais quand on est pas habitué, c'est drôlement impressionnant la magie
ah-non-ca-c-est-que-nous|Ah non, ça c'est que nous
ah-non-la-aujourd-hui-ca-passera-pas|Ah non, là, aujourd'hui, ça passera pas
ah-ouais-je-l-ai-fait-trop-fulgurant-la-ca-va|Ah ouais, je l'ai fait trop fulgurant là, ça va ?
ah-oui-bravo-une-belle-lecon-de-sport|Ah oui bravo, une belle leçon de sport
ah-parce-que-c-est-la-seule-alternative-que-vous-me-proposez|Ah parce que c'est la seule alternative que vous me proposez ?
ah-qu-est-ce-que-vous-voulez-mon-petit-bohort|Ah, qu'est-ce que vous voulez, mon petit Bohort
ah-si-moi-j-irai-me-recoucher-avant-de-prendre-un-pain|Ah si, moi j'irais me recoucher avant de prendre un pain
allez-boire-un-coup|Allez boire un coup
alors-ca-vient-ptite-bite|Alors, ça vient, p'tite bite ?
alors-des-qu-il-s-agit-d-aller-se-dorer-les-miches-en-armorique|Alors, dès qu'il s'agit d'aller se dorer les miches en Armorique…
alors-le-ratichon-on-a-un-ptit-creux|Alors, le ratichon, on a un p'tit creux ?
alors-si-j-ai-bien-resume-le-truc-vous-allez-creuser-trois-pieds-et-demi-sur-toute-la-bretagne|Alors, si j'ai bien résumé le truc, vous allez creuser trois pieds et demi sur toute la Bretagne
animaux-de-la-foret|Animaux de la forêt
apres-pour-le-detail-je-sais-pas|Après, pour le détail, je sais pas
arretez-de-parler-aux-gens|Arrêtez de parler aux gens
arretez-immediatement-de-me-prendre-pour-une-truite|Arrêtez immédiatement de me prendre pour une truite
arthour|Arthour !
assiette-fromage|Assiette, fromage
attendez-il-faut-que-ca-soit-vrai-tout-ce-qu-on-dit-la|Attendez, il faut que ça soit vrai, tout ce qu'on dit, là ?
attention-attention-a-un-moment-il-y-a-des-granges-qui-vont-se-mettre-a-flamber-il-faudra-pas-demander-d-ou-sa-vient|Attention, attention… À un moment, il y a des granges qui vont se mettre à flamber, il faudra pas demander d'où ça vient
au-gros-sel-qu-est-ce-que-c-est-ces-conneries-vous-me-prenez-pour-une-epaule-d-agneau|Au gros sel ? Qu'est-ce que c'est, ces conneries ? Vous me prenez pour une épaule d'agneau ?
ave-cesar|Ave César !
avec-sa-couille|Avec sa couille
avez-de-la-chance|Avez de la chance
bah-je-sais-pas-me-lacher-la-grappe-par-exemple|Bah je sais pas, me lâcher la grappe, par exemple
bah-si-il-n-y-avait-que-les-oiseaux-elle-est-a-moitie-givree-de-toute-facon-on-ne-peut-pas-tout-relever-non-plus|Bah, s'il n'y avait que les oiseaux… Elle est à moitié givrée. De toute façon, on ne peut pas tout relever non plus
bataille-de-fions|Bataille de fions
bien-manger-cest-important|Bien manger, c'est important
bohort-arreter-de-vous-vexer-sans-arret-comme-une-grosse-dinde|Bohort, arrêtez de vous vexer sans arrêt comme une grosse dinde
bon-bah-aller-on-demarre-et-ouvrez-les-echauguettes|Bon bah allez, on démarre et ouvrez les échauguettes
bon-bah-je-vais-voir-ce-que-je-peux-faire|Bon bah je vais voir ce que je peux faire
bon-ben-revolte|Bon ben, révolte !
bon-cassez-vous|Bon, cassez-vous
bonjour-la-pedagogie|Bonjour la pédagogie
bucher1|Bûcher (1)
bucher2|Bûcher (2)
bucher3|Bûcher (3)
buffet-a-vaisselle|Buffet à vaisselle
burgonde-ou-anglais|Burgonde ou Anglais
c-est-cotelette-que-vous-comprenez-pas|C'est côtelette que vous comprenez pas ?
c-est-maintenant-quil-faut-se-secouer|C'est maintenant qu'il faut se secouer
c-est-les-autres-qui-sont-cons|C'est les autres qui sont cons
ca-change-tout|Ça change tout
ca-me-fait-gerber|Ça me fait gerber
ca-me-plait-qu-a-moitie|Ça me plaît qu'à moitié
ca-va-encore-faire-des-discussions-a-rallonge|Ça va encore faire des discussions à rallonge
ca-va-oui-ca-va-vous-etes-content|Ça va ? Oui, ça va ? Vous êtes content ?
ca-va-un-peu-trop-vite-pour-moi|Ça va un peu trop vite pour moi
ca-vous-ennuie-si-je-vomis|Ça vous ennuie si je vomis ?
ca-vous-fait-pas-mal-a-la-tete-de-glandouiller|Ça vous fait pas mal à la tête de glandouiller ?
casuffit|Ça suffit !
catastrophe|C'est une catastrophe !
centurion-caius-camilus-lulululu|Centurion Caius Camillus, lulululu
cest-bien-fait|C'est bien fait
cest-bien-quon-reste-un-peu-dehors|C'est bien qu'on reste un peu dehors
cest-de-la-merde|C'est de la merde
cest-debile-cette-histoire|C'est débile, cette histoire
cest-dur|C'est dur
cest-facile-on-peut-jouer-soit-avec-des-haricots-soit-avec-des-lentilles|C'est facile, on peut jouer soit avec des haricots, soit avec des lentilles
cest-honteux|C'est honteux !
cest-le-rendez-vous-des-glandus-la-ou-quoi|C'est le rendez-vous des glandus, là, ou quoi ?
cest-moi-ou-il-y-a-une-ambiance-de-merde|C'est moi ou il y a une ambiance de merde ?
cest-pas-des-fleches|C'est pas des flèches
cest-pas-faux1|C'est pas faux
cest-pas-faux2|C'est pas faux (encore)
cest-pas-jo-le-rigolo|C'est pas Jo le Rigolo
cest-pas-une-sinecure|C'est pas une sinécure
cest-plus-filiforme|C'est plus filiforme
cest-prodigieux|C'est prodigieux
cest-que-cest-pas-une-blague|C'est que c'est pas une blague
cest-qui-tout-ces-cons|C'est qui, tous ces cons ?
cest-tellement-facile-que-je-vais-peut-etre-systematise-le-processus|C'est tellement facile que je vais peut-être systématiser le processus
cest-vrai-quelle-reste|C'est vrai qu'elle reste
chaque-fois-que-je-vais-a-un-balloche-je-picole-je-discute|Chaque fois que je vais à un balloche, je picole, je discute
charmant|Charmant
chui-un-marteau-moi|Chuis un marteau, moi !
commencez-pas-a-me-faire-chier|Commencez pas à me faire chier
comment|Comment ?
compote|Compote
coup-de-beche|Coup de bêche
coup-de-pied-aux-poules|Coup de pied aux poules
crame-famille|Crame famille
crame-ta-famille|Je te crame ta famille
cuillere-2|Cuillère (2)
cuillere|Cuillère
cuit-les-boules|Cuit les boules
de-tout-facon-on-dit-le-nord-selon-comment-on-est-tourne-ca-change-tout|De toute façon, on dit le nord… Selon comment on est tourné, ça change tout !
demi-journee-vous-attend|Demi-journée vous attend
des-pedales-ils-disent-sur-le-message|Des pédales, ils disent sur le message
des-vetements|Des vêtements
deux-trous-du-cul-soient-plus-efficaces-qu-un-seul|Deux trous du cul soient plus efficaces qu'un seul
difference-concrete-avec-des-briques|Différence concrète avec des briques
dis-donc-machine-si-tu-allais-voir-a-la-table-du-fond-si-on-y-ait|Dis donc, machine, si tu allais voir à la table du fond si on y est ?
dites-tirez-vous|Dites, tirez-vous
dites-tout-de-suite-que-j-ai-des-idees-de-tocard|Dites tout de suite que j'ai des idées de tocard !
ebaubir|Ébaubir
ecartez-vous|Écartez-vous !
elle-est-ou-la-poulette|Elle est où la poulette ?
en-garde-espece-de-vieille-pute-degarnie|En garde, espèce de vieille pute dégarnie !
en-garde-ma-mignone|En garde, ma mignonne !
enquille|Enquille
epique|Épique
est-ce-que-peut-servir-elan-pigeon|Est-ce que ça peut servir à donner de l'élan à un pigeon ?
est-ce-que-vous-pouvez-vous-barrer-maintenant|Est-ce que vous pouvez vous barrer, maintenant ?
et-a-un-moment-le-sorcier-s-est-mis-a-nous-menacer-avec-ses-parties-genitales|Et à un moment, le sorcier s'est mis à nous menacer avec ses parties génitales
et-alors-faut-un-permis|Et alors ? Faut un permis ?
et-cest-de-la-merde|Et c'est de la merde
et-puis-alors-mon-petit-pote-si-vous-en-tenez-une-qui-veux-se-marier-avec-vous|Et puis alors, mon petit pote, si vous en tenez une qui veut se marier avec vous…
et-puis-quoi-encore|Et puis quoi encore ?
et-si-vous-arretiez-de-gueuler|Et si vous arrêtiez de gueuler ?
et-vous-bande-de-cons|Et vous, bande de cons !
evidemment-quelquun|Évidemment, quelqu'un
exagerer-non|Exagérer ? Non
fagot-fagot-fagot|Fagot, fagot, fagot
faisons-table-en-marbre|Du passé faisons table en marbre
faites-gaffe-aux-pieges-a-loups|Faites gaffe aux pièges à loups
faut-ce-qui-faut|Faut ce qui faut
faut-que-je-retourne-a-la-ferme-de-mes-vieux|Faut que je retourne à la ferme de mes vieux
faut-y-aller-a-la-zob|Faut y aller à la zob
federer-mes-couilles|Fédérer mes couilles !
ferme-ta-gueule|Ferme ta gueule
fier-je-vais-l-envoyer-trois-mois-a-poil-dans-la-foret|Fier ? Je vais l'envoyer trois mois à poil dans la forêt
fils-d-unijambiste|Fils d'unijambiste !
fleur-en-bouquet|Fleur en bouquet
fort-en-pomme-1|Fort en pomme (1)
fort-en-pomme-2|Fort en pomme (2)
fournis-notice|Ça devrait être fourni avec une notice
gigoter-des-miches-ca-donne-faim|Gigoter des miches, ça donne faim
gras-du-cul|Gras du cul
he-les-connards-vous-pouvez-faire-griller-un-porcelet|Hé, les connards, vous pouvez faire griller un porcelet ?
hein-titi|Hein, Titi ?
honnetement-je-connais-pas-le-mot-la|Honnêtement, je connais pas le mot, là
ici-chez-les-salopards|Ici, chez les salopards
il-avait-une-touffe-de-cheveux-comme-ca-un-vieux-moisi-tout-gueze-a-poil-dans-la-neige|Il avait une touffe de cheveux comme ça, un vieux moisi tout guèze, à poil dans la neige
il-est-pas-beau-mon-graal|Il est pas beau, mon Graal ?
il-m-aura-fait-chier-jusqu-au-bout-celui-la|Il m'aura fait chier jusqu'au bout, celui-là
il-ne-comprennent-jamais-le-code|Ils ne comprennent jamais le code
il-nous-a-chie-dessus|Il nous a chié dessus
il-pue-il-pete|Il pue, il pète
il-ressemble-a-tatan|Il ressemble à Tatan !
il-trouverait-meme-pas-sa-bite-pour-pisser|Il trouverait même pas sa bite pour pisser
ils-se-barrent-en-mission-pendant-trois-mois-et-ils-reviennent-avec-une-anguille|Ils se barrent en mission pendant trois mois et ils reviennent avec une anguille
inattendu|Inattendu
incandescent|Incandescent
insipide|Insipide
interprete|Interprète
intro-comaque|Intro comaque
j-ai-fais-pile-comme-vous-avez-dis-tout-au-feu-de-bois|J'ai fait pile comme vous avez dit, tout au feu de bois
j-ai-le-droit-d-etre-4-jours-pas-chez-moi|J'ai le droit d'être 4 jours pas chez moi ?
j-ai-pas-eu-le-temps-d-enlever-mon-armure|J'ai pas eu le temps d'enlever mon armure
j-aimerais-bien-qu-on-commence-a-me-considerer-en-tant-que-tel|J'aimerais bien qu'on commence à me considérer en tant que tel
j-en-ai-rien-a-foutre|J'en ai rien à foutre
j-ai-cherche-la-merde|J'ai cherché la merde
j-ai-tout-entendu|J'ai tout entendu !
jai-pas-envie-de-voir-vos-tronches|J'ai pas envie de voir vos tronches
jai-toujours-ete-fascine-par-le-monde-paysan|J'ai toujours été fasciné par le monde paysan
je-connais-que-le-cri|Je connais que le cri
je-crois-pas-que-vous-soyez-le-symbole-de-la-nation-bretonne|Je crois pas que vous soyez le symbole de la nation bretonne
je-l-ai-perdu|Je l'ai perdu
je-ne-mange-pas-de-graines|Je ne mange pas de graines !
je-pourrais-gueuler-dans-le-cul-dun-poney|Je pourrais gueuler dans le cul d'un poney
je-refuse-daller-me-battre|Je refuse d'aller me battre
je-sens-que-ce-va-encore-etre-capital|Je sens que ça va encore être capital
je-trouve-qu-on-nous-prend-un-peu-trop-pour-des-cons|Je trouve qu'on nous prend un peu trop pour des cons
je-vais-vous-passer-le-gout-du-plein-air-moi|Je vais vous passer le goût du plein air, moi
je-vois-pas-le-rapport-avec-bretagne|Je vois pas le rapport avec Bretagne
je-vois-trouble|Je vois trouble
je-vois|Je vois
je-vous-disais-que-j-etais-victime-des-colifiches|Je vous disais que j'étais victime des colifichets
je-l-ai-pas-dit-fort|Je l'ai pas dit fort
joie-de-vivre|La joie de vivre
jpeux-pas-vous-dire|J'peux pas vous dire
jsais-pas-cqui-vous-faut|J'sais pas c'qui vous faut
jsuis-a-mon-poste-cest-pas-le-cas-de-tout-le-monde|J'suis à mon poste, c'est pas le cas de tout le monde
jvoudrais-pas-faire-ma-raclette|J'voudrais pas faire ma raclette
jvous-fait-confiance|J'vous fais confiance
jy-vais-javoine|J'y vais, j'avoine
la-bouffe-est-interdite|La bouffe est interdite
la-dedans-carbure|Là-dedans, ça carbure
la-gerbe|La gerbe
la-monstruosite|La monstruosité
la-vache-ca-daube-la-dedans-il-y-a-un-chat-qui-est-creve-ou-quoi|La vache, ça daube là-dedans ! Il y a un chat qui est crevé ou quoi ?
lache-une-caisse|Lâche une caisse
lair-idiote|L'air idiote
laissez-le-a-lair|Laissez-le à l'air
le-caca-des-pigeons-c-est-caca-faut-pas-manger|Le caca des pigeons, c'est caca, faut pas manger
le-graal-par-ci-le-graal-par-la|Le Graal par-ci, le Graal par-là
le-gras-cest-la-vie|Le gras, c'est la vie
le-pognon-ca-va-ca-vient|Le pognon, ça va, ça vient
le-poisson-le-petit-poisson|Le poisson, le petit poisson
le-prochain-qui-l-ouvre-galeres-trois-ans|Le prochain qui l'ouvre, galères, trois ans !
les-pattes-de-canard|Les pattes de canard !
les-premieres-oeillades|Les premières œillades
ma-femme-a-pas-de-moustache|Ma femme a pas de moustache !
madresse-pas-la-parole|M'adresse pas la parole
mais-allez-chier-dans-une-fiolle|Mais allez chier dans une fiole !
mais-arretez-de-discutailler-cinq-minutes|Mais arrêtez de discutailler cinq minutes !
mais-c-est-pas-possible-d-entendre-ca|Mais c'est pas possible d'entendre ça !
mais-c-est-une-honte-d-entendre-des-trucs-comme-ca|Mais c'est une honte d'entendre des trucs comme ça !
mais-faut-pas-deconner-ils-y-sont-pour-rien|Mais faut pas déconner, ils y sont pour rien !
mais-je-vous-ai-dis-que-c-etait-important|Mais je vous ai dit que c'était important !
mais-je-vous-emmerde-mon-ptit-pote|Mais je vous emmerde, mon p'tit pote !
mais-mariez-vous-avec-qui-vous-voulez-et-allez-crever|Mais mariez-vous avec qui vous voulez et allez crever !
mais-qu-est-ce-que-j-en-ai-a-foutre-vous-pourriez-bien-vous-marier-avec-une-chevre-si-ca-vous-chante|Mais qu'est-ce que j'en ai à foutre ? Vous pourriez bien vous marier avec une chèvre si ça vous chante !
mais-qu-est-ce-que-j-en-ai-a-foutre|Mais qu'est-ce que j'en ai à foutre ?
mais-qu-est-ce-que-vous-me-bavez-encore|Mais qu'est-ce que vous me bavez encore ?
mais-qu-est-ce-que-vous-voulez-que-ca-me-foute-vos-conneries|Mais qu'est-ce que vous voulez que ça me foute, vos conneries ?
mais-qu-est-ce-que-vous-voulez-que-ca-me-foute|Mais qu'est-ce que vous voulez que ça me foute ?
mais-qu-est-ce-qui-vous-prend-ca-va-pas-vous-etes-dingue|Mais qu'est-ce qui vous prend ? Ça va pas ? Vous êtes dingue !
mais-si-on-fait-marrer-tout-le-monde|Mais si, on fait marrer tout le monde !
mais-tout-a-fait|Mais tout à fait
mais-une-tenue-officielle-vous-n-avez-cas-considerer-que-je-suis-officiellement-cul-nue|Mais une tenue officielle… Vous n'avez qu'à considérer que je suis officiellement cul nu !
mais-ya-rien-a-developper-cest-de-la-merde-cest-tout|Mais y'a rien à développer ! C'est de la merde, c'est tout !
malademental|Malade mental !
mavez-lair-en-forme|M'avez l'air en forme
me-parler-a-cette-heure-ci-vous-voulez-mon-pied-au-cul|Me parler à cette heure-ci ? Vous voulez mon pied au cul ?
mecreant-2|Mécréants ! (2)
mecreant|Mécréants !
merci-de-rien|Merci, de rien
mes-endives|Mes endives
meteo|Météo
mettre-du-beurre-au-fond-du-plat|Mettre du beurre au fond du plat
mi-ours-mi-scorpion|Mi-ours, mi-scorpion
moi-depuis-ce-matin-je-me-fait-traiter-de-gonzesse|Moi, depuis ce matin, je me fais traiter de gonzesse
moi-il-faut-que-j-enleve-mon-armure|Moi, il faut que j'enlève mon armure
moi-jai-toujours-dit|Moi, j'ai toujours dit
moi-jai-toujours-dit2|Moi, j'ai toujours dit (2)
moi-je-serais-vous-je-vous-ecouterais|Moi, je serais vous, je vous écouterais
moi-non-plus-je-vois-rien|Moi non plus, je vois rien
mon-frere-y-peut-pas-aller-a-l-ecole|Mon frère, y peut pas aller à l'école
mordu|Mordu !
nan-la-sans-deconner-cest-zero|Nan, là, sans déconner, c'est zéro
nan-mais-c-est-pas-possible-elle-me-foutra-pas-la-paix|Nan mais c'est pas possible, elle me foutra pas la paix !
ni-vu-ni-connu|Ni vu ni connu
non-mais-je-sens-bien-que-vous-essayer-de-me-dire-quelque-chose|Non mais je sens bien que vous essayez de me dire quelque chose
non-psychologique-c-est-tout-ce-qui-est-a-la-campagne|Non, psychologique, c'est tout ce qui est à la campagne
non-taisez-vous|Non, taisez-vous !
nuo-pusso-volo|Non posso volo
oh-cest-la-vacherie-ca|Oh, c'est la vacherie, ça
oh-et-puis-j-en-ai-marre|Oh et puis j'en ai marre !
oh-la-vache|Oh la vache !
ok-on-va-arreter-le-tire-avec-les-defis|OK, on va arrêter le tir avec les défis
on-en-a-gros|On en a gros !
on-essaie-de-catapulter-un-danseur|On essaie de catapulter un danseur
on-est-forts|On est forts !
on-est-pas-sorti-du-sable|On est pas sortis du sable
on-plaisante-on-plaisante|On plaisante, on plaisante
oui-ben-non|Oui ben non
oui-enfin-je-me-comprends|Oui, enfin, je me comprends
oui-oh-ca-va-je-connais-le-couplet-on-est-fatigue-on-est-fatigue-vous-me-le-cancane-depuis-midi|Oui oh, ça va, je connais le couplet : on est fatigué, on est fatigué… Vous me le cancanez depuis midi !
parce-que-la-quite-a-se-faire-reperer-on-prendrait-moins-de-risque-a-faire-venir-un-orchestre|Parce que là, quitte à se faire repérer, on prendrait moins de risques à faire venir un orchestre
parfaitement-antipathique|Parfaitement antipathique
parle-de-travers-cureton|Parle de travers, cureton !
pas-dalcool|Pas d'alcool
pas-de-quoi-en-chier-une-galette|Pas de quoi en chier une galette
pas-du-tout-les-lapins-les-lapins-c-est-gentil|Pas du tout, les lapins ! Les lapins, c'est gentil
pas-envie-de-participer|Pas envie de participer
pas-foutu-de-savoir-son-nom|Pas foutu de savoir son nom
pauvre-conne|Pauvre conne !
pays-de-galles-independant|Pays de Galles indépendant !
peigne-zizi|Peigne-zizi
petit-ton-decale|Petit ton décalé
petite-corne|Petite corne
pfff-c-est-pour-ca-que-je-pane-rien-aux-livres-moi-ca-veut-pas-dire-ce-qu-il-y-a-marque|Pfff, c'est pour ça que je pane rien aux livres, moi : ça veut pas dire ce qu'il y a marqué !
pique-diagonale|Pique, diagonale
plait-il|Plaît-il ?
politique-de-l-autruche|La politique de l'autruche
pour-le-detail-je-sais-pas|Pour le détail, je sais pas
pour-savoir-si-il-va-y-avoir-du-vent|Pour savoir s'il va y avoir du vent
pourquoi-pas1|Pourquoi pas ?
pourquoi-pas2|Pourquoi pas ? (2)
pourquoi-qu-on-gueule|Pourquoi qu'on gueule ?
ptetre-une-connerie|P'têtre une connerie
ptite-pucelle|P'tite pucelle
putain-faut-vraiment-qu-on-se-groulle|Putain, faut vraiment qu'on se grouille
putain-il-est-fort-ce-con|Putain, il est fort, ce con !
qu-est-ce-que-vous-voulez-savoir-allez-vous-vous-magner-le-tronc-maintenant|Qu'est-ce que vous voulez savoir ? Allez-vous vous magner le tronc, maintenant ?
qu-est-ce-dire-que-ceci|Qu'est-ce à dire que ceci ?
quand-meme-raide|Quand même raide
quand-on-gueule-sans-savoir-pourquoi|Quand on gueule sans savoir pourquoi
quand-on-se-fache|Quand on se fâche
quequette|Quéquette
quest-ce-qui-est-petit-et-marron|Qu'est-ce qui est petit et marron ?
quies|Quiès
rangez-moi-ca-debile-la-table-ronde-c-est-pas-une-fete-de-l-artisanat|Rangez-moi ça, débile ! La Table ronde, c'est pas une fête de l'artisanat
regardez-moi-ce-petit-navet|Regardez-moi ce petit navet
regardez-moi-cette-meule|Regardez-moi cette meule
remonte-ton-slibard|Remonte ton slibard !
restez-pas-plante-la-comme-un-cepe|Restez pas planté là comme un cèpe
rien-a-carer|Rien à carrer
rien-a-carrer|Rien à carrer (2)
rooo-bon-alors-on-fait-venir-les-poulettes-ou-quoi|Rooo bon, alors, on fait venir les poulettes ou quoi ?
sans-blague-ya-pas-dla-gourdasse|Sans blague, y'a pas d'la gourdasse
sans-deconner|Sans déconner
sans-etre-totalement-repoussant-il-n-y-a-pas-de-quoi-bousculer-une-charette|Sans être totalement repoussant, il n'y a pas de quoi bousculer une charrette
scorpion-entoure-par-le-feu|Scorpion entouré par le feu
si-j-etais-tombe-sur-un-faisant|Si j'étais tombé sur un faisan
si-vous-etes-vendeur|Si vous êtes vendeur
signe-de-vouloir-discuter|Signe de vouloir discuter
sinon-ce-que-je-peux-vous-proposer-on-attache-le-condamne|Sinon, ce que je peux vous proposer : on attache le condamné…
sortez-vous-les-doigts-du-cul|Sortez-vous les doigts du cul !
soupcon-gros-nul|Soupçon, gros nul
sourire-comme-des-glands|Sourire comme des glands
stand-de-crepes|Stand de crêpes
sur-de-son-coup|Sûr de son coup
tais-toi-ta-gueule-tais-toi|Tais-toi ! Ta gueule ! Tais-toi !
tatan-elle-fait-des-flans|Tatan, elle fait des flans
toujours-se-plaindre-pequenauds|Toujours à se plaindre, ces péquenauds
tout-dans-le-furtif|Tout dans le furtif
tout-le-monde-s-en-branle-moi-le-premier|Tout le monde s'en branle, moi le premier
tres-bien|Très bien
tres-en-colere|Très en colère
tropgentil|Trop gentil
tsoin-tsoin|Tsoin-tsoin
tu-la-fermes-definitivement|Tu la fermes définitivement
un-bon-quart-dheure|Un bon quart d'heure
un-genre-cake|Un genre de cake
un-jour-je-vais-lui-fumer-sa-gueule-a-ce-connard|Un jour, je vais lui fumer sa gueule, à ce connard
un-plan-d-attaque-minute-au-poil-de-fion|Un plan d'attaque minuté au poil de fion
une-claque-dans-le-museau-vous-repondez|Une claque dans le museau, vous répondez ?
une-fois-a-une-execution-je-m-approche-d-une-fille|Une fois, à une exécution, je m'approche d'une fille
venir-foutre-votre-merde|Venir foutre votre merde
voila-cest-pro|Voilà, c'est pro
votre-existence-est-merdique|Votre existence est merdique
vous-admettrez-que-vous-etes-hors-normes|Vous admettrez que vous êtes hors normes
vous-allez-fermer-vos-mouilles-oui|Vous allez fermer vos mouilles, oui ?
vous-allez-me-foutre-le-camp-espece-de-con|Vous allez me foutre le camp, espèce de con !
vous-allez-pas-commencer-avec-vos-termes-pourris|Vous allez pas commencer avec vos termes pourris
vous-deconnez|Vous déconnez ?
vous-devriez-commencer-par-organiser-le-merdier-que-vous-avez-la-dedans|Vous devriez commencer par organiser le merdier que vous avez là-dedans
vous-etes-completement-con|Vous êtes complètement con
vous-etes-des-damnes|Vous êtes des damnés !
vous-la-crachez-votre-pastille|Vous la crachez, votre pastille ?
vous-nous-utilisez-bon-gre-mal-gre-pour-arriver-sur-la-fin|Vous nous utilisez bon gré mal gré pour arriver sur la fin
vous-rigolez-jespere|Vous rigolez, j'espère ?
vous-voulez-que-je-vous-degage-la-nuque-a-la-serpette|Vous voulez que je vous dégage la nuque à la serpette ?
vous-etes-une-gigantesque-tarlouze|Vous êtes une gigantesque tarlouze
vraiment-impressionnant|Vraiment impressionnant
wooouuuhouhouhou-c-est-mortel|Wooouuuhouhouhou, c'est mortel !
ya-pas-de-mal|Y'a pas de mal
zut-la|Zut, là !
`;

module.exports = new Map(lines.trim().split('\n').map((line) => {
  const separator = line.indexOf('|');
  return [line.slice(0, separator), line.slice(separator + 1)];
}));
