// Cours complets (partie 4) : 16 themes
window.COURS = window.COURS || {};

window.COURS["formulaires"] = [
  { type: "marche", titre: "Comment ça marche", textes: [
    "Un formulaire, c'est une page avec des questions que d'autres personnes remplissent : une inscription, une demande de devis, un avis après une séance. Vous connaissez déjà Tally, puisque les témoignages Tabous Cathos arrivent par là.",
    "Claude peut être **relié à Tally**. Relié veut dire que Claude a votre autorisation pour travailler dans votre compte Tally, comme un assistant à qui vous auriez prêté la clé. Il peut alors créer un formulaire entier, écrire les questions, choisir le type de réponse (case à cocher, texte, note de 1 à 5), régler les couleurs et préparer la page de remerciement.",
    "Une fois les réponses arrivées, Claude sait aussi les lire : il compte, il regroupe les avis qui se ressemblent, il repère ce qui revient souvent et il vous fait un résumé clair. Vous n'avez plus à tout relire ligne par ligne.",
    "Claude ne publie pas le formulaire et ne l'envoie à personne sans votre accord. C'est vous qui décidez quand le lien part chez vos clients."
  ] },
  { type: "conversation", titre: "Un exemple pas à pas", textes: ["Anne veut savoir ce que ses clients pensent de leur séance photo."],
    echanges: [
      { qui: "vous", texte: "Crée-moi dans Tally un questionnaire de satisfaction à envoyer après chaque séance photo. Court, 2 minutes maximum." },
      { qui: "claude", texte: "Voici ce que je propose : 6 questions. Une note de 1 à 5 pour l'accueil, une pour le déroulé de la séance, une pour les photos livrées, une question « Qu'avez-vous préféré ? », une « Que pourrions-nous améliorer ? » et une case « J'accepte que mon avis soit cité ». Je le crée ?" },
      { qui: "vous", texte: "Oui, mets les couleurs du Studio de Malet et ajoute une question sur le délai de livraison." },
      { qui: "claude", texte: "C'est fait. Le formulaire « Votre séance au Studio de Malet » est créé en brouillon dans Tally, avec 7 questions. Il n'est pas encore publié. Voulez-vous le voir avant que je le publie ?" },
      { qui: "vous", texte: "Dans un mois : résume-moi les réponses reçues." },
      { qui: "claude", texte: "12 réponses. Note moyenne de l'accueil : 4,8. Le point fort cité le plus souvent : l'ambiance détendue. Le point à améliorer : 4 personnes trouvent le délai de livraison un peu long." }
    ] },
  { type: "etapes", titre: "Comment faire", textes: ["Tally est déjà relié chez vous. Voici le chemin complet."],
    etapes: [
      { titre: "Ouvrir une conversation", texte: "Dans l'appli Claude, sur l'ordinateur ou le téléphone, commencez une nouvelle conversation." },
      { titre: "Dire à quoi sert le formulaire", texte: "Écrivez qui va le remplir et ce que vous voulez apprendre. Exemple : « un formulaire d'inscription à un atelier photo de 8 places »." },
      { titre: "Relire les questions", texte: "Claude propose une liste. Retirez, ajoutez ou reformulez avec vos mots avant qu'il crée quoi que ce soit." },
      { titre: "Faire créer le formulaire", texte: "Dites « crée-le dans Tally ». Claude peut vous demander d'accepter son action : acceptez si c'est bien ce que vous voulez." },
      { titre: "Vérifier dans Tally", texte: "Ouvrez le lien que Claude vous donne et remplissez le formulaire une fois vous-même, pour tester." },
      { titre: "Publier et partager", texte: "Donnez votre accord pour la publication, puis envoyez le lien à vos clients." },
      { titre: "Demander l'analyse", texte: "Plus tard, écrivez « résume les réponses du formulaire X » pour obtenir le bilan." }
    ] },
  { type: "reels", titre: "Ils l'ont fait", textes: ["Le lien entre Claude et Tally existe vraiment, et vous l'utilisez déjà."],
    exemples: [
      { qui: "Tally", quoi: "L'outil de formulaires Tally propose officiellement un lien avec Claude : on peut créer, modifier et gérer ses formulaires depuis une conversation. Ce lien est gratuit pour les utilisateurs de Tally.", source: "tally.so" },
      { qui: "Anne", quoi: "Les témoignages Tabous Cathos arrivent par un formulaire Tally. Claude les lit, puis prépare les visuels dans Canva.", source: "Chez Anne" }
    ] },
  { type: "astuces", titre: "Les astuces des pros", textes: [], astuces: [
    "Moins de questions, plus de réponses : au-delà de 7 questions, beaucoup de gens abandonnent.",
    "Mettez une seule question ouverte (texte libre) : c'est souvent la plus riche.",
    "Demandez à Claude de tester le formulaire comme un client pressé, pour repérer les questions floues.",
    "Ajoutez toujours une case d'accord si vous voulez citer un avis publiquement."
  ] },
  { type: "limites", titre: "Ce qu'il faut savoir", textes: [
    "Claude prépare, mais c'est vous qui publiez : relisez toujours le formulaire avant d'envoyer le lien. Les réponses contiennent des données personnelles (nom, mail) : ne demandez que ce qui est utile, c'est aussi la règle en Europe (RGPD). Les résumés de Claude sont fiables pour dégager des tendances, mais pour un chiffre important, jetez un œil aux réponses brutes."
  ] },
  { type: "exercice", titre: "À vous de jouer", textes: ["Faites préparer votre questionnaire de satisfaction, sans le publier. Copiez cette phrase :"], phrase: "Propose-moi dans Tally un questionnaire de satisfaction de 6 questions maximum à envoyer après une séance photo au Studio de Malet. Crée-le en brouillon, ne le publie pas." }
];

window.COURS["reflechir"] = [
  { type: "marche", titre: "Comment ça marche", textes: [
    "D'habitude, Claude répond vite. Pour une question simple, c'est parfait. Mais pour une question difficile (un tarif, une stratégie, un planning plein de contraintes), une réponse rapide peut oublier un détail.",
    "Claude a une façon de **réfléchir plus longtemps** avant de répondre. Il se parle à lui-même, essaie plusieurs pistes, vérifie ses calculs, puis vous donne sa réponse. Dans l'appli, on peut souvent voir ce raisonnement en dépliant un petit bloc au-dessus de la réponse.",
    "Il y a deux façons de l'obtenir. La première : l'option de réflexion prolongée, quand elle est proposée dans les réglages de la conversation. La seconde, toujours possible : le demander avec des mots, par exemple « prends le temps de bien réfléchir, vérifie chaque étape ».",
    "La réponse arrive un peu plus lentement, mais elle est plus solide, et vous pouvez suivre le raisonnement pour vérifier qu'il tient la route."
  ] },
  { type: "conversation", titre: "Un exemple pas à pas", textes: ["Anne veut un tarif juste pour une journée de reportage."],
    echanges: [
      { qui: "vous", texte: "Prends le temps de bien réfléchir. Je veux un tarif juste pour une journée de reportage d'entreprise. Compte tous mes frais : matériel, déplacement, retouche, assurance, charges." },
      { qui: "claude", texte: "Pour bien calculer, il me manque trois chiffres : combien d'heures de retouche pour une journée, votre statut (micro-entreprise ou société) et combien de jours vous pouvez réellement facturer par an." },
      { qui: "vous", texte: "8 heures de retouche, micro-entreprise, environ 80 jours facturés par an." },
      { qui: "claude", texte: "Voici mon raisonnement, étape par étape : une journée sur place, c'est en réalité deux jours de travail avec la retouche. J'ai réparti l'usure du matériel sur 80 jours, puis ajouté les charges. Je vous montre chaque ligne pour que vous puissiez corriger un chiffre." },
      { qui: "vous", texte: "Et si je fais 100 jours par an ?" },
      { qui: "claude", texte: "Le prix plancher baisse, car le matériel est réparti sur plus de jours. Je vous mets les deux scénarios côte à côte." }
    ] },
  { type: "etapes", titre: "Comment faire", textes: ["Pour les questions qui méritent du temps :"],
    etapes: [
      { titre: "Choisir la bonne question", texte: "Gardez ce mode pour ce qui est compliqué : calcul, choix important, planning à contraintes. Pas pour un mail simple." },
      { titre: "Tout donner d'un coup", texte: "Mettez tous les éléments dans votre message : chiffres, contraintes, objectif. Plus c'est complet, meilleure est la réflexion." },
      { titre: "Activer la réflexion", texte: "Si l'option de réflexion prolongée apparaît près de la zone où vous écrivez, activez-la. Sinon, ajoutez simplement « prends le temps de bien réfléchir »." },
      { titre: "Demander le raisonnement", texte: "Écrivez « explique-moi ton raisonnement étape par étape » pour pouvoir vérifier." },
      { titre: "Lire la réflexion", texte: "Si un bloc de réflexion s'affiche au-dessus de la réponse, touchez-le pour le déplier et voir comment Claude a pensé." },
      { titre: "Tester des variantes", texte: "Changez un chiffre (« et si… ») pour voir comment la réponse évolue." }
    ] },
  { type: "astuces", titre: "Les astuces des pros", textes: [], astuces: [
    "Demandez à Claude de lister les informations qui lui manquent avant de répondre.",
    "Pour un choix, demandez « les avantages, les inconvénients et ta recommandation ».",
    "Demandez-lui de relire sa propre réponse en cherchant ses erreurs.",
    "Gardez le résultat final dans une note Obsidian pour le retrouver."
  ] },
  { type: "limites", titre: "Ce qu'il faut savoir", textes: [
    "Réfléchir longtemps réduit les erreurs, mais ne les supprime pas. Si un chiffre de départ est faux, le résultat le sera aussi : vérifiez les données que vous donnez. Pour une décision fiscale ou juridique, la réflexion de Claude est une bonne préparation, mais l'avis final revient à votre comptable ou à un professionnel. La réponse prend aussi plus de temps et compte davantage dans votre usage de Claude."
  ] },
  { type: "exercice", titre: "À vous de jouer", textes: ["Faites calculer votre vrai prix plancher. Copiez cette phrase :"], phrase: "Prends le temps de bien réfléchir : aide-moi à calculer un tarif juste pour une séance portrait au studio, en comptant tous mes frais. Pose-moi d'abord les questions dont tu as besoin, puis explique ton raisonnement étape par étape." }
];

window.COURS["pages"] = [
  { type: "marche", titre: "Comment ça marche", textes: [
    "Claude ne fait pas que du texte : il peut fabriquer une **page web** complète. Ce peut être un calculateur, une liste à cocher, un comparatif, une galerie, un petit questionnaire.",
    "Cette page s'affiche à côté de la conversation. Vous pouvez cliquer dedans, l'essayer, et demander des changements avec vos mots : « mets les boutons en doré », « ajoute une ligne pour le trépied ».",
    "Au départ, la page est privée : vous seule la voyez. Si vous le décidez, vous pouvez la partager par un lien, par exemple à un client ou à vos élèves. Certaines pages peuvent même garder des informations, comme les cases déjà cochées.",
    "Pas besoin de savoir coder : Claude écrit tout le code, vous ne voyez que le résultat."
  ] },
  { type: "conversation", titre: "Un exemple pas à pas", textes: ["Anne veut ne plus rien oublier avant un reportage."],
    echanges: [
      { qui: "vous", texte: "Fais-moi une page avec la liste du matériel à cocher avant chaque reportage : boîtiers, objectifs, batteries, cartes, flashs, trépied." },
      { qui: "claude", texte: "Voici la page « Avant le reportage ». Le matériel est rangé en 4 groupes, chaque ligne se coche, et un bouton « Tout décocher » remet la liste à zéro pour la fois suivante." },
      { qui: "vous", texte: "Ajoute une partie vidéo : micro, perche, gimbal. Et mets les couleurs du Studio." },
      { qui: "claude", texte: "C'est ajouté. La partie vidéo est séparée et les couleurs suivent celles de studiodemalet.fr." },
      { qui: "vous", texte: "Je peux l'ouvrir sur mon téléphone ?" },
      { qui: "claude", texte: "Oui, elle s'adapte à l'écran du téléphone. Vous la retrouvez dans vos créations dans l'appli Claude." }
    ] },
  { type: "etapes", titre: "Comment faire", textes: ["Créer sa première page :"],
    etapes: [
      { titre: "Décrire la page", texte: "Dites ce que la page doit faire et pour qui : « une page où un client calcule le prix de sa séance »." },
      { titre: "Regarder le résultat", texte: "La page apparaît à côté de la conversation sur l'ordinateur, ou s'ouvre en plein écran sur le téléphone." },
      { titre: "L'essayer", texte: "Cliquez, cochez, tapez des chiffres comme le ferait un client." },
      { titre: "Demander des changements", texte: "Écrivez ce qui ne va pas, une chose à la fois de préférence. Claude crée une nouvelle version." },
      { titre: "Garder la page", texte: "Elle reste dans vos créations : vous la retrouvez plus tard sans la refaire." },
      { titre: "Partager si vous voulez", texte: "Si la page est destinée à d'autres, utilisez l'option de partage pour obtenir un lien. Sans cela, elle reste privée." }
    ] },
  { type: "reels", titre: "Ils l'ont fait", textes: ["Les enseignants font partie des grands utilisateurs de ces pages."],
    exemples: [
      { qui: "Des enseignants étudiés par Anthropic", quoi: "Dans son rapport sur l'usage de Claude par les enseignants, Anthropic montre que beaucoup créent des pages interactives : des quiz qui corrigent tout seuls, des simulations, des supports de cours à manipuler.", source: "anthropic.com" },
      { qui: "Anne", quoi: "L'appli Cours Claude, celle que vous lisez, a d'abord été construite sous forme de pages par Claude.", source: "Chez Anne" }
    ] },
  { type: "astuces", titre: "Les astuces des pros", textes: [], astuces: [
    "Commencez simple, puis ajoutez une fonction à la fois.",
    "Donnez un exemple de site dont vous aimez le style.",
    "Demandez « rends-la lisible sur téléphone » si elle doit servir en reportage.",
    "Notez le nom de la page dans Obsidian pour la retrouver vite."
  ] },
  { type: "limites", titre: "Ce qu'il faut savoir", textes: [
    "Une page partagée peut être vue par toute personne qui a le lien : n'y mettez ni adresse, ni téléphone, ni photo de client sans accord. Ces pages sont faites pour des outils simples ; pour un vrai site avec paiement en ligne, il faut un hébergement et un site professionnel. Et une page n'est pas une appli Android installée : pour cela, voir le cours sur les applis."
  ] },
  { type: "exercice", titre: "À vous de jouer", textes: ["Créez votre liste de matériel. Copiez cette phrase :"], phrase: "Crée-moi une page avec la liste du matériel photo et vidéo à cocher avant chaque reportage, rangée par catégories, avec un bouton pour tout décocher, lisible sur téléphone." }
];

window.COURS["widget"] = [
  { type: "marche", titre: "Comment ça marche", textes: [
    "Un **widget**, c'est une petite fenêtre posée directement sur l'écran d'accueil du téléphone, comme la météo ou l'horloge. On voit l'information sans ouvrir aucune appli.",
    "Sur Android, Claude peut créer un widget pour vous dans l'appli Claude : vous décrivez ce que vous voulez voir, il le dessine et le prépare. Ce peut être un compte à rebours, les rendez-vous du jour, un rappel, un chiffre que vous suivez.",
    "Ensuite, vous le posez sur votre écran d'accueil comme n'importe quel widget de votre Samsung : un appui long sur un espace vide de l'écran, puis le choix du widget Claude.",
    "Le widget peut se mettre à jour : un compte à rebours diminue chaque jour, un agenda change selon vos rendez-vous."
  ] },
  { type: "conversation", titre: "Un exemple pas à pas", textes: ["Anne prépare une exposition et veut voir le temps qui reste."],
    echanges: [
      { qui: "vous", texte: "Fais-moi un widget avec un compte à rebours jusqu'au vernissage de mon expo, le 15 mars." },
      { qui: "claude", texte: "Voici le widget : le nombre de jours en grand, « avant le vernissage » en dessous, sur un fond crème avec un liseré doré. Je l'ai fait en format carré." },
      { qui: "vous", texte: "Ajoute une petite phrase qui change selon le temps restant." },
      { qui: "claude", texte: "C'est fait : plus de 30 jours « Tout va bien », moins de 30 jours « Tirages à lancer », moins de 7 jours « Dernière ligne droite »." },
      { qui: "vous", texte: "Comment je le mets sur mon écran ?" },
      { qui: "claude", texte: "Faites un appui long sur un espace vide de l'écran d'accueil, choisissez Widgets, cherchez Claude et faites glisser le widget à sa place." }
    ] },
  { type: "etapes", titre: "Comment faire", textes: ["Depuis votre Samsung :"],
    etapes: [
      { titre: "Ouvrir l'appli Claude sur le téléphone", texte: "Le widget se crée depuis l'appli Claude Android." },
      { titre: "Décrire le widget", texte: "Dites ce que vous voulez voir, et éventuellement la taille : petit carré ou bande large." },
      { titre: "Regarder l'aperçu", texte: "Claude montre à quoi il ressemble. Demandez les changements de couleurs ou de texte." },
      { titre: "Valider", texte: "Quand il vous plaît, dites-le à Claude pour qu'il le finalise." },
      { titre: "Le poser sur l'écran", texte: "Appui long sur un espace vide de l'écran d'accueil, puis Widgets, puis Claude, et faites glisser." },
      { titre: "Le modifier plus tard", texte: "Revenez dans la conversation et demandez le changement : le widget se met à jour." }
    ] },
  { type: "astuces", titre: "Les astuces des pros", textes: [], astuces: [
    "Une seule information par widget : il doit se lire en une seconde.",
    "Choisissez des couleurs qui s'accordent avec votre fond d'écran.",
    "Un compte à rebours motive plus qu'une date écrite.",
    "Plusieurs petits widgets valent mieux qu'un grand trop chargé."
  ] },
  { type: "limites", titre: "Ce qu'il faut savoir", textes: [
    "Les widgets Claude se font depuis l'appli Claude du téléphone. Ce qui s'affiche sur l'écran d'accueil est visible par toute personne qui voit votre téléphone : évitez les informations privées. Un widget montre l'essentiel, il ne remplace pas une appli complète. Si votre téléphone économise la batterie, la mise à jour peut parfois prendre un peu de retard."
  ] },
  { type: "exercice", titre: "À vous de jouer", textes: ["Depuis votre téléphone, copiez cette phrase :"], phrase: "Crée-moi un widget avec un compte à rebours jusqu'à ma prochaine échéance importante, aux couleurs crème et doré du Studio de Malet." }
];

window.COURS["bureau"] = [
  { type: "marche", titre: "Comment ça marche", textes: [
    "Vous avez vu que Claude crée des pages (calculateur, tableau, liste). Une page, on l'ouvre dans l'appli Claude. Mais certaines pages servent tous les jours : on aimerait les avoir **toujours sous la main sur l'ordinateur**.",
    "Claude peut transformer une page en **petite appli pour Windows**. Elle s'installe sur votre ordinateur, avec sa propre icône. Elle peut vivre près de l'horloge, en bas à droite de l'écran, et s'ouvrir avec un raccourci clavier.",
    "Une appli de bureau peut aussi, si vous l'acceptez, lire et enregistrer des fichiers sur votre ordinateur, ce que ne fait pas une simple page.",
    "Exemples : un minuteur pour les séances, un tableau des commandes clients, une fenêtre pour noter une idée en deux secondes."
  ] },
  { type: "conversation", titre: "Un exemple pas à pas", textes: ["Anne veut suivre ses commandes de tirages."],
    echanges: [
      { qui: "vous", texte: "Fais-moi un tableau de suivi des commandes clients : nom, type de tirage, date de commande, statut (à faire, au labo, livré)." },
      { qui: "claude", texte: "Voici la page. Chaque commande est une ligne, le statut change d'un clic, et les commandes en retard de plus de 10 jours passent en orange." },
      { qui: "vous", texte: "Parfait. Je veux l'avoir tout le temps sur mon ordinateur." },
      { qui: "claude", texte: "Je peux en faire une appli pour Windows. Elle aura une icône près de l'horloge. Voulez-vous aussi un raccourci clavier pour l'ouvrir ?" },
      { qui: "vous", texte: "Oui." },
      { qui: "claude", texte: "C'est prêt. Il vous reste à accepter l'installation quand la fenêtre de Windows vous le demande." }
    ] },
  { type: "etapes", titre: "Comment faire", textes: ["Sur l'ordinateur, dans l'appli Claude :"],
    etapes: [
      { titre: "Créer la page d'abord", texte: "Faites fabriquer l'outil sous forme de page et testez-le jusqu'à ce qu'il vous convienne." },
      { titre: "Demander l'appli Windows", texte: "Écrivez « fais-en une appli pour mon ordinateur Windows »." },
      { titre: "Choisir sa place", texte: "Dites si vous la voulez près de l'horloge, avec un raccourci clavier, ou comme une fenêtre normale." },
      { titre: "Accepter l'installation", texte: "Windows peut afficher une fenêtre de confirmation : lisez-la et acceptez si elle parle bien de votre appli." },
      { titre: "L'utiliser", texte: "Cliquez sur l'icône ou utilisez le raccourci." },
      { titre: "La faire évoluer", texte: "Pour un changement, revenez dans la conversation et demandez-le à Claude." }
    ] },
  { type: "astuces", titre: "Les astuces des pros", textes: [], astuces: [
    "Ne transformez en appli que ce que vous ouvrez tous les jours.",
    "Choisissez un raccourci facile, par exemple deux touches côte à côte.",
    "Demandez que les données soient enregistrées dans un fichier de votre Drive pour ne rien perdre.",
    "Notez dans Obsidian quelles applis vous avez installées."
  ] },
  { type: "limites", titre: "Ce qu'il faut savoir", textes: [
    "Ces applis fonctionnent sur votre ordinateur, pas sur le téléphone (pour le téléphone, voir le cours sur les applis Android). Si elles accèdent à vos fichiers, c'est seulement avec votre accord. Elles restent de petits outils : pour un logiciel de gestion complet avec facturation légale, mieux vaut un logiciel prévu pour cela."
  ] },
  { type: "exercice", titre: "À vous de jouer", textes: ["Sur l'ordinateur, copiez cette phrase :"], phrase: "Crée-moi un tableau de suivi des commandes de tirages (client, tirage, date, statut), puis propose-moi d'en faire une petite appli Windows avec une icône près de l'horloge." }
];

window.COURS["comptabilite"] = [
  { type: "marche", titre: "Comment ça marche", textes: [
    "La comptabilité d'une indépendante, c'est beaucoup de tri : des relevés bancaires, des factures clients, des tickets de frais. Claude est très bon pour ce travail de rangement.",
    "Vous lui donnez vos fichiers (relevés en PDF ou tableur, factures). Il les lit, les classe par mois et par type, et fait le **rapprochement** : relier chaque paiement reçu à la facture correspondante.",
    "Il repère aussi ce qui manque : un paiement sans facture, une facture jamais payée, un ticket de frais absent. Puis il prépare un tableau propre (Excel ou Google Sheets) pour votre comptable.",
    "Claude prépare, le comptable décide. Les choix fiscaux et les déclarations restent à votre comptable."
  ] },
  { type: "conversation", titre: "Un exemple pas à pas", textes: ["Anne prépare son bilan de fin d'année."],
    echanges: [
      { qui: "vous", texte: "Voici mes relevés bancaires de l'année et le dossier Drive de mes factures. Fais-moi un tableau des factures pour le comptable." },
      { qui: "claude", texte: "J'ai trouvé 64 factures et 71 paiements reçus. 60 correspondent parfaitement. Il reste 11 lignes à regarder ensemble." },
      { qui: "vous", texte: "Lesquelles ?" },
      { qui: "claude", texte: "7 paiements sans facture retrouvée (le plus gros : 450 € en juin, libellé « Mairie »), et 4 factures sans paiement visible, dont une de 300 € de septembre." },
      { qui: "vous", texte: "La mairie, c'est le reportage du 14 juillet, la facture est dans mes mails." },
      { qui: "claude", texte: "Je l'ai retrouvée dans Gmail et ajoutée. Le tableau est prêt dans votre Drive, avec un onglet « À vérifier » pour les 10 lignes restantes." }
    ] },
  { type: "etapes", titre: "Comment faire", textes: ["Une fois par mois ou par trimestre :"],
    etapes: [
      { titre: "Rassembler les documents", texte: "Téléchargez vos relevés bancaires et mettez vos factures dans un même dossier du Drive." },
      { titre: "Les donner à Claude", texte: "Joignez les fichiers dans la conversation, ou indiquez le dossier du Drive." },
      { titre: "Dire ce que vous voulez", texte: "Exemple : « classe par mois, relie chaque paiement à sa facture, liste ce qui manque »." },
      { titre: "Répondre aux questions", texte: "Claude vous demande ce qu'il ne peut pas deviner : à quoi correspond tel paiement." },
      { titre: "Relire le tableau", texte: "Vérifiez surtout les totaux et l'onglet des lignes à vérifier." },
      { titre: "Envoyer au comptable", texte: "Quand tout est bon, donnez votre accord pour que Claude prépare le mail ; c'est vous qui l'envoyez ou qui validez l'envoi." }
    ] },
  { type: "reels", titre: "Ils l'ont fait", textes: ["Des cabinets et des logiciels comptables utilisent Claude."],
    exemples: [
      { qui: "Campfire", quoi: "Ce logiciel de comptabilité utilise Claude pour automatiser des tâches comme le rapprochement bancaire. Ses clients ont réduit de 3 jours le temps de clôture de leurs comptes chaque mois.", source: "claude.com" },
      { qui: "Armanino", quoi: "Ce cabinet américain d'expertise comptable utilise Claude pour réduire les tâches répétitives et améliorer ses échanges avec les clients ; il annonce des milliers d'heures gagnées par an.", source: "anthropic.com" }
    ] },
  { type: "astuces", titre: "Les astuces des pros", textes: [], astuces: [
    "Faites-le chaque mois : 20 minutes valent mieux qu'une semaine en fin d'année.",
    "Nommez vos factures de la même façon (date, client, montant) : Claude ira plus vite.",
    "Demandez à votre comptable le modèle de tableau qu'il préfère, et donnez-le à Claude.",
    "Gardez un onglet « À vérifier » plutôt que de laisser Claude deviner."
  ] },
  { type: "limites", titre: "Ce qu'il faut savoir", textes: [
    "Claude peut se tromper en lisant un relevé mal scanné : vérifiez les totaux. Il ne remplace pas votre comptable et ne fait pas les déclarations officielles. Ne lui donnez jamais vos codes bancaires : il travaille seulement sur les fichiers que vous lui confiez."
  ] },
  { type: "exercice", titre: "À vous de jouer", textes: ["Commencez par un seul mois. Copiez cette phrase :"], phrase: "Voici mon relevé bancaire du mois dernier et mes factures du même mois. Relie chaque paiement à sa facture et fais-moi la liste de ce qui manque, dans un tableau." }
];

window.COURS["semaine"] = [
  { type: "marche", titre: "Comment ça marche", textes: [
    "Une semaine de photographe mélange tout : séances, montage, retouche, mails, administratif. Il est difficile de savoir si tout tient.",
    "Claude est relié à votre **Google Agenda**. Il voit vos rendez-vous et vos créneaux libres. Vous lui donnez la liste de ce que vous avez à faire, avec à peu près le temps nécessaire.",
    "Il propose alors un **planning réaliste** : il place chaque tâche dans un trou, garde des pauses, regroupe ce qui se ressemble. Si la semaine est trop pleine, il vous le dit et propose ce qui peut glisser à la semaine suivante.",
    "Rien n'est ajouté à votre agenda sans votre accord : il vous montre d'abord le planning."
  ] },
  { type: "conversation", titre: "Un exemple pas à pas", textes: ["Lundi matin, Anne fait le point."],
    echanges: [
      { qui: "vous", texte: "Cette semaine j'ai : monter le film du mariage (6 h), retoucher la séance Dupont (3 h), 4 visuels Tabous Cathos (2 h), la compta du mois (1 h). Fais-moi un planning." },
      { qui: "claude", texte: "Votre agenda a déjà 3 séances (mardi, jeudi, samedi). Il reste 14 heures libres. Je propose le montage en deux blocs mardi après-midi et mercredi matin, la retouche jeudi après-midi, les visuels vendredi matin, la compta vendredi après-midi." },
      { qui: "vous", texte: "Mercredi matin je ne peux pas." },
      { qui: "claude", texte: "Je déplace le deuxième bloc de montage à vendredi matin et les visuels lundi prochain. Attention, vendredi devient chargé : 5 heures de travail." },
      { qui: "vous", texte: "D'accord, mets-le dans l'agenda." },
      { qui: "claude", texte: "C'est fait : 5 créneaux ajoutés dans votre Google Agenda, avec le nom de chaque tâche." }
    ] },
  { type: "etapes", titre: "Comment faire", textes: ["Chaque lundi, ou le dimanche soir :"],
    etapes: [
      { titre: "Lister les tâches", texte: "Écrivez tout ce qui est à faire, même en vrac, avec une durée estimée." },
      { titre: "Donner les règles", texte: "Exemple : « pas de travail après 19 h », « le montage le matin »." },
      { titre: "Demander le planning", texte: "Écrivez « regarde mon agenda et propose un planning »." },
      { titre: "Corriger", texte: "Dites ce qui ne va pas : un créneau impossible, une tâche urgente." },
      { titre: "Valider", texte: "Donnez votre accord pour que Claude ajoute les créneaux à l'agenda." },
      { titre: "Refaire le point", texte: "En milieu de semaine, dites ce qui a pris du retard : Claude réorganise la suite." }
    ] },
  { type: "astuces", titre: "Les astuces des pros", textes: [], astuces: [
    "Comptez large : demandez à Claude d'ajouter 20 % de marge à chaque durée.",
    "Mettez les tâches créatives aux heures où vous êtes la plus en forme.",
    "Demandez « qu'est-ce qui peut attendre ? » quand tout semble urgent.",
    "Gardez la liste des tâches dans votre note « To do » d'Obsidian."
  ] },
  { type: "limites", titre: "Ce qu'il faut savoir", textes: [
    "Claude ne connaît que ce qui est dans l'agenda et ce que vous lui dites : un rendez-vous noté ailleurs lui échappe. Les durées sont des estimations : c'est vous qui savez combien de temps prend vraiment un montage. Il ne crée rien dans l'agenda sans votre accord."
  ] },
  { type: "exercice", titre: "À vous de jouer", textes: ["Lundi prochain, copiez cette phrase avec vos tâches :"], phrase: "Voici mes tâches de la semaine avec leur durée : [vos tâches]. Regarde mon Google Agenda et propose-moi un planning réaliste, sans rien ajouter avant mon accord." }
];

window.COURS["annonces"] = [
  { type: "marche", titre: "Comment ça marche", textes: [
    "Quand on cherche un assistant, un stagiaire ou un partenaire, il faut une **annonce** claire : ce que l'on cherche, ce que l'on offre, comment postuler. Une bonne annonce attire les bonnes personnes.",
    "Claude rédige l'annonce à partir de quelques informations : le poste, les missions, les horaires, ce qui rend votre studio agréable. Il l'adapte au site où elle sera publiée.",
    "Quand les candidatures arrivent, vous pouvez les lui donner. Il les compare selon **vos** critères (expérience, matériel, disponibilité) et vous fait un tableau. Il prépare aussi les questions d'entretien.",
    "C'est vous qui choisissez. Claude aide à trier, il ne décide pas."
  ] },
  { type: "conversation", titre: "Un exemple pas à pas", textes: ["Anne cherche un assistant photo pour la saison des mariages."],
    echanges: [
      { qui: "vous", texte: "Rédige une annonce pour un assistant photo, les samedis de mai à septembre, pour des mariages. Il doit savoir porter le matériel, gérer la lumière et avoir le permis." },
      { qui: "claude", texte: "Voici l'annonce : un titre « Assistant photo mariages, les samedis de mai à septembre », trois paragraphes courts (le Studio, les missions, le profil) et la façon de postuler. Voulez-vous indiquer la rémunération ?" },
      { qui: "vous", texte: "Oui, mets « selon expérience ». Maintenant voici les 9 candidatures reçues." },
      { qui: "claude", texte: "Voici un tableau : 4 candidats ont le permis et une expérience en mariage. 2 n'ont jamais travaillé avec des flashs. Je vous mets en tête les 3 profils les plus complets, avec ce qui les distingue." },
      { qui: "vous", texte: "Prépare les questions d'entretien." },
      { qui: "claude", texte: "Voici 8 questions, dont 2 mises en situation : « La mariée arrive avec une heure de retard, que faites-vous ? »" }
    ] },
  { type: "etapes", titre: "Comment faire", textes: ["De l'annonce au choix :"],
    etapes: [
      { titre: "Décrire le poste", texte: "Missions, dates, lieu, rémunération, et ce qui compte le plus pour vous." },
      { titre: "Relire l'annonce", texte: "Changez les mots qui ne vous ressemblent pas." },
      { titre: "La publier vous-même", texte: "Copiez-la sur le site de votre choix, ou donnez votre accord pour que Claude la publie." },
      { titre: "Rassembler les candidatures", texte: "Joignez les CV ou dites à Claude où ils sont rangés (mails, Drive)." },
      { titre: "Donner vos critères", texte: "Écrivez ce qui est indispensable et ce qui est un plus." },
      { titre: "Demander le tableau et les questions", texte: "Claude compare et prépare l'entretien. Vous décidez." }
    ] },
  { type: "reels", titre: "Ils l'ont fait", textes: ["Le recrutement est un usage courant de Claude."],
    exemples: [
      { qui: "Braintrust", quoi: "Cette plateforme de recrutement propose un outil, fait avec Claude, qui rédige les offres d'emploi. Les clients qui l'utilisent ont reçu 25 % de candidatures en plus.", source: "anthropic.com" },
      { qui: "Anthropic", quoi: "L'entreprise qui fait Claude explique qu'elle l'utilise elle-même pour écrire ses offres d'emploi et préparer ses questions d'entretien.", source: "anthropic.com" }
    ] },
  { type: "astuces", titre: "Les astuces des pros", textes: [], astuces: [
    "Mettez les dates et la rémunération dès le début : vous recevrez moins de candidatures hors sujet.",
    "Demandez à Claude de relire l'annonce comme un candidat qui hésite.",
    "Donnez vos critères avant de montrer les CV, pas après.",
    "Demandez des questions de mise en situation, plus parlantes qu'un CV."
  ] },
  { type: "limites", titre: "Ce qu'il faut savoir", textes: [
    "La loi française interdit de choisir un candidat selon l'âge, le sexe, l'origine, la santé ou la vie privée : ne donnez jamais ce type de critère, et vérifiez que l'annonce n'en contient pas. Les CV sont des données personnelles : ne les gardez que le temps nécessaire. Claude trie, mais la rencontre et le choix final vous reviennent."
  ] },
  { type: "exercice", titre: "À vous de jouer", textes: ["Copiez cette phrase :"], phrase: "Rédige une annonce claire et chaleureuse pour un assistant photo au Studio de Malet, les samedis de mai à septembre, pour des mariages, rémunération selon expérience." }
];

window.COURS["logos"] = [
  { type: "marche", titre: "Comment ça marche", textes: [
    "Claude dessine en écrivant : il crée des images faites de formes, de traits et de couleurs (le format s'appelle SVG). Ces dessins restent **nets à toutes les tailles**, d'une petite icône jusqu'à une affiche.",
    "Il sait faire des logos simples, des icônes assorties, des pictogrammes, des illustrations épurées. Vous décrivez le style (élégant, artisanal, moderne), les couleurs et le message, il propose plusieurs pistes.",
    "Ensuite, on ajuste avec des mots : « plus fin », « l'appareil photo plus petit », « essaie en doré ». Chaque version est refaite en quelques secondes.",
    "Il ne fait pas de photo réaliste ni de dessin à la main très détaillé : son domaine, ce sont les dessins nets et simples."
  ] },
  { type: "conversation", titre: "Un exemple pas à pas", textes: ["Anne lance un nouvel atelier et veut des idées de logo."],
    echanges: [
      { qui: "vous", texte: "Propose-moi 5 pistes de logo pour un atelier « Lumière naturelle » de l'École de Malet. Élégant, pas enfantin, crème et doré." },
      { qui: "claude", texte: "Voici 5 pistes : un soleil fait de lignes fines, une fenêtre avec un rayon, un diaphragme d'objectif en forme de soleil, des initiales LN entrelacées, une feuille traversée par la lumière." },
      { qui: "vous", texte: "J'aime le diaphragme. Plus fin, et avec le nom en dessous." },
      { qui: "claude", texte: "Voici trois variantes du diaphragme, traits plus fins, avec « Lumière naturelle » en lettres espacées dessous." },
      { qui: "vous", texte: "La deuxième. Fais-moi une version pour Instagram." },
      { qui: "claude", texte: "Voici la version ronde pour la photo de profil, et une version sur fond foncé." }
    ] },
  { type: "etapes", titre: "Comment faire", textes: ["Pour un logo ou des icônes :"],
    etapes: [
      { titre: "Décrire le projet", texte: "Le nom, le public, l'ambiance, deux ou trois couleurs." },
      { titre: "Demander plusieurs pistes", texte: "Écrivez « propose 5 pistes différentes » pour avoir du choix." },
      { titre: "Choisir une piste", texte: "Dites laquelle vous plaît et pourquoi." },
      { titre: "Ajuster", texte: "Une remarque à la fois : épaisseur, taille, couleur, police." },
      { titre: "Décliner", texte: "Demandez les versions utiles : fond clair, fond foncé, rond pour les réseaux." },
      { titre: "Récupérer les fichiers", texte: "Demandez les fichiers à télécharger, ou l'envoi vers Canva." }
    ] },
  { type: "reels", titre: "Ils l'ont fait", textes: ["Vous l'avez sous les yeux."],
    exemples: [
      { qui: "Anne", quoi: "Les illustrations de cette appli Cours Claude ont été dessinées par Claude de cette façon.", source: "Chez Anne" }
    ] },
  { type: "astuces", titre: "Les astuces des pros", textes: [], astuces: [
    "Montrez un logo que vous aimez pour donner le style (sans le copier).",
    "Testez toujours le logo en tout petit : s'il reste lisible, il est bon.",
    "Limitez-vous à deux couleurs et une police.",
    "Gardez les pistes refusées : elles servent parfois pour un autre projet."
  ] },
  { type: "limites", titre: "Ce qu'il faut savoir", textes: [
    "Pour une identité complète et unique, un graphiste reste précieux : Claude est idéal pour chercher des pistes avant de le voir. Avant d'utiliser un logo, vérifiez qu'il ne ressemble pas trop à une marque existante, et pour une marque importante, pensez au dépôt à l'INPI."
  ] },
  { type: "exercice", titre: "À vous de jouer", textes: ["Copiez cette phrase :"], phrase: "Propose-moi 5 pistes de logo simples et élégantes pour un atelier photo « Lumière naturelle » de l'École de Malet, en crème et doré." }
];

window.COURS["cartes"] = [
  { type: "marche", titre: "Comment ça marche", textes: [
    "Claude peut créer une **carte interactive** : une vraie carte que l'on peut agrandir et déplacer, avec vos lieux marqués par des repères.",
    "Vous lui donnez une liste de lieux (adresses ou noms). Il place chaque repère et, quand on clique dessus, une petite fiche s'ouvre : vos notes, la meilleure heure de lumière, l'accès, une photo.",
    "Il peut aussi tracer un **itinéraire** : l'ordre des étapes d'un voyage photo, les distances, et les heures de lever et de coucher du soleil pour chaque lieu.",
    "La carte s'ouvre comme une page, sur l'ordinateur ou le téléphone, et peut être partagée par un lien si vous le décidez."
  ] },
  { type: "conversation", titre: "Un exemple pas à pas", textes: ["Anne veut garder ses lieux de prise de vue préférés."],
    echanges: [
      { qui: "vous", texte: "Fais-moi une carte de repérage avec mes lieux de séance en extérieur : le parc du château, le bord de la rivière, la vieille halle, le champ de lavande." },
      { qui: "claude", texte: "Voici la carte. Pour placer exactement les repères, pouvez-vous me donner la ville ou l'adresse de chaque lieu ?" },
      { qui: "vous", texte: "Tout est autour de Malet, je te donne les adresses." },
      { qui: "claude", texte: "Les 4 repères sont placés. Chaque fiche a une case « notes » et une case « meilleure lumière »." },
      { qui: "vous", texte: "Ajoute : lavande, fin juin au coucher du soleil ; halle, ombre l'après-midi." },
      { qui: "claude", texte: "C'est ajouté. J'ai aussi mis une couleur par saison idéale : vert pour le printemps, violet pour l'été." }
    ] },
  { type: "etapes", titre: "Comment faire", textes: ["Créer sa carte :"],
    etapes: [
      { titre: "Lister les lieux", texte: "Noms et adresses, même approximatives." },
      { titre: "Demander une carte", texte: "Écrivez « fais-moi une carte interactive avec ces lieux »." },
      { titre: "Vérifier les repères", texte: "Agrandissez la carte et vérifiez que chaque repère est au bon endroit." },
      { titre: "Ajouter vos notes", texte: "Lumière, accès, stationnement, autorisations." },
      { titre: "Ajouter un itinéraire si besoin", texte: "Écrivez l'ordre souhaité ou demandez le plus court." },
      { titre: "La garder ou la partager", texte: "Elle reste dans vos créations ; partagez le lien seulement si vous le voulez." }
    ] },
  { type: "astuces", titre: "Les astuces des pros", textes: [], astuces: [
    "Donnez des adresses précises : les noms seuls peuvent être confondus.",
    "Ajoutez la meilleure saison et l'heure de lumière pour chaque lieu.",
    "Une carte par usage : repérage, clients, voyage.",
    "Pour un voyage, demandez les heures du soleil à chaque étape."
  ] },
  { type: "limites", titre: "Ce qu'il faut savoir", textes: [
    "Un repère peut être mal placé si l'adresse est floue : vérifiez toujours. Les heures de soleil sont calculées, pas la météo du jour. Une carte partagée montre les lieux à tous ceux qui ont le lien : ne mettez pas l'adresse personnelle d'un client. Certains lieux demandent une autorisation de prise de vue : notez-le dans la fiche."
  ] },
  { type: "exercice", titre: "À vous de jouer", textes: ["Copiez cette phrase avec vos lieux :"], phrase: "Crée-moi une carte interactive de mes lieux de séance en extérieur, avec pour chacun une fiche « notes » et « meilleure lumière ». Voici les lieux : [vos lieux]." }
];

window.COURS["jeux"] = [
  { type: "marche", titre: "Comment ça marche", textes: [
    "On apprend mieux en jouant. Claude peut créer de **petits jeux** qui s'ouvrent comme une page : quiz, jeu de mémoire, devinettes, cartes à retourner.",
    "Vous donnez le sujet et le but : faire réviser des élèves, animer votre communauté, présenter votre métier. Claude écrit les questions, les réponses, les explications, et fabrique le jeu avec les boutons, le score et les couleurs.",
    "Le jeu se teste tout de suite. Vous demandez des changements : plus difficile, plus de questions, un message de fin personnalisé.",
    "Ensuite, vous pouvez le partager par un lien, par exemple aux élèves de l'École de Malet."
  ] },
  { type: "conversation", titre: "Un exemple pas à pas", textes: ["Anne veut faire réviser ses élèves."],
    echanges: [
      { qui: "vous", texte: "Crée un quiz « Devine le réglage » pour les élèves de l'École : on décrit une photo, il faut trouver l'ouverture, la vitesse ou l'ISO." },
      { qui: "claude", texte: "Voici un quiz de 10 questions. Exemple : « Un portrait avec le fond très flou » : f/1.8, f/8 ou f/16 ? Après chaque réponse, une explication courte s'affiche." },
      { qui: "vous", texte: "Ajoute un score et un niveau à la fin." },
      { qui: "claude", texte: "C'est fait : de 0 à 4 « Apprenti », de 5 à 7 « Photographe », de 8 à 10 « Maître de la lumière »." },
      { qui: "vous", texte: "Mets les couleurs de l'École." },
      { qui: "claude", texte: "Le quiz est aux couleurs de l'École de Malet, avec des ombres douces et des boutons arrondis. Il est prêt à être testé." }
    ] },
  { type: "etapes", titre: "Comment faire", textes: ["Créer un jeu :"],
    etapes: [
      { titre: "Dire le but", texte: "Pour qui, pour apprendre quoi, combien de temps." },
      { titre: "Choisir le type", texte: "Quiz, mémoire, vrai ou faux, cartes à retourner." },
      { titre: "Vérifier le contenu", texte: "Lisez chaque question et chaque réponse : vous êtes l'experte." },
      { titre: "Tester", texte: "Jouez une partie entière vous-même." },
      { titre: "Ajuster", texte: "Difficulté, nombre de questions, messages, couleurs." },
      { titre: "Partager", texte: "Obtenez un lien de partage et envoyez-le à vos élèves." }
    ] },
  { type: "reels", titre: "Ils l'ont fait", textes: ["Les jeux éducatifs sont un usage réel de Claude."],
    exemples: [
      { qui: "Super Teacher", quoi: "Cette entreprise de soutien scolaire utilise Claude pour écrire la base de ses jeux éducatifs et de ses éléments interactifs, ensuite vérifiés par ses ingénieurs.", source: "anthropic.com" },
      { qui: "Des enseignants étudiés par Anthropic", quoi: "Le rapport d'Anthropic sur les enseignants décrit des quiz interactifs qui corrigent automatiquement, créés avec Claude.", source: "anthropic.com" }
    ] },
  { type: "astuces", titre: "Les astuces des pros", textes: [], astuces: [
    "Une explication après chaque réponse : c'est là qu'on apprend.",
    "10 questions suffisent ; mieux vaut plusieurs petits jeux qu'un long.",
    "Mélangez facile et difficile pour garder la motivation.",
    "Demandez que l'ordre des questions change à chaque partie."
  ] },
  { type: "limites", titre: "Ce qu'il faut savoir", textes: [
    "Claude peut se tromper sur un détail technique : relisez toujours les réponses avant de partager. Ces jeux sont simples ; un jeu vidéo complet demande un vrai studio. Si votre formation est payante, ne mettez pas tout son contenu dans un jeu public."
  ] },
  { type: "exercice", titre: "À vous de jouer", textes: ["Copiez cette phrase :"], phrase: "Crée un quiz de 10 questions « Devine le réglage » pour les élèves de l'École de Malet, avec une explication après chaque réponse et un score à la fin." }
];

window.COURS["modeles"] = [
  { type: "marche", titre: "Comment ça marche", textes: [
    "Toute entreprise a besoin de documents de base : conditions générales de vente, charte d'utilisation des photos, procédure pour une assistante. On les écrit une fois, on s'en sert des centaines de fois.",
    "Claude rédige ces **modèles** à partir de vos règles à vous : vos délais, vos tarifs, ce que le client peut faire des photos. Il organise le texte en articles clairs et écrit dans un français simple.",
    "Pour tout ce qui est juridique, Claude prépare un **bon brouillon**, que vous faites ensuite vérifier par un professionnel du droit. Vous gagnez du temps, et l'avocat relit au lieu de tout écrire.",
    "Il peut ensuite produire le document en Word ou en PDF, prêt à envoyer."
  ] },
  { type: "conversation", titre: "Un exemple pas à pas", textes: ["Anne veut clarifier ce que ses clients peuvent faire des photos."],
    echanges: [
      { qui: "vous", texte: "Écris une charte d'utilisation des photos livrées à mes clients particuliers. Ils peuvent les mettre sur les réseaux avec mon nom, mais pas les modifier avec des filtres ni les vendre." },
      { qui: "claude", texte: "Voici une charte en 6 points : ce qui est permis, la mention « Studio de Malet » à indiquer, ce qui est interdit, les tirages, la durée, et le contact en cas de question. Le ton est clair et aimable." },
      { qui: "vous", texte: "Et si une entreprise veut utiliser une photo pour sa publicité ?" },
      { qui: "claude", texte: "J'ajoute un article : tout usage commercial demande un accord écrit et une cession de droits à part. Je vous conseille de faire relire ce point par un juriste." },
      { qui: "vous", texte: "Fais-en un PDF." },
      { qui: "claude", texte: "Le PDF est prêt, avec votre logo en haut et la date de mise à jour en bas." }
    ] },
  { type: "etapes", titre: "Comment faire", textes: ["Pour un document de base :"],
    etapes: [
      { titre: "Dire le document voulu", texte: "Conditions de vente, charte, procédure, contrat type." },
      { titre: "Donner vos règles", texte: "Délais, acompte, annulation, droits : tout ce que vous faites déjà." },
      { titre: "Lire le brouillon", texte: "Vérifiez que chaque règle est bien la vôtre." },
      { titre: "Demander les oublis", texte: "Écrivez « qu'est-ce qui manque dans ce document ? »." },
      { titre: "Faire valider si c'est juridique", texte: "Envoyez le texte à un avocat ou à votre organisation professionnelle." },
      { titre: "Produire le fichier", texte: "Demandez la version Word ou PDF finale." }
    ] },
  { type: "reels", titre: "Ils l'ont fait", textes: ["Les juristes eux-mêmes s'en servent."],
    exemples: [
      { qui: "Spellbook", quoi: "Cet outil pour avocats utilise Claude pour rédiger et relire des contrats directement dans Word. Il annonce un travail sur un contrat environ 10 fois plus rapide.", source: "claude.com" },
      { qui: "L'équipe juridique d'Anthropic", quoi: "Les juristes de l'entreprise qui fait Claude l'utilisent pour annoter des contrats et relire des contenus ; les relectures sont passées de plusieurs jours à quelques heures.", source: "claude.com" }
    ] },
  { type: "astuces", titre: "Les astuces des pros", textes: [], astuces: [
    "Donnez vos règles réelles, pas des règles idéales que vous n'appliquerez pas.",
    "Demandez une version courte pour le client et une complète pour vous.",
    "Datez chaque version pour savoir laquelle est en vigueur.",
    "Donnez à Claude un document que vous aimez comme exemple de ton."
  ] },
  { type: "limites", titre: "Ce qu'il faut savoir", textes: [
    "Claude n'est pas avocat : il peut ignorer un changement récent de la loi. Pour les conditions de vente, les contrats et les droits d'auteur, faites toujours valider par un professionnel. Ne copiez pas les conditions d'un concurrent : elles sont protégées."
  ] },
  { type: "exercice", titre: "À vous de jouer", textes: ["Copiez cette phrase :"], phrase: "Écris un brouillon de charte claire sur l'utilisation des photos livrées aux clients particuliers du Studio de Malet, puis dis-moi quels points je dois faire vérifier par un juriste." }
];

window.COURS["audio"] = [
  { type: "marche", titre: "Comment ça marche", textes: [
    "Une réunion, une interview, un cours : tout cela peut être enregistré. Ensuite, Claude peut en faire un **texte**, puis un **résumé**, puis la **liste des actions** (qui doit faire quoi).",
    "La première étape est la **transcription** : transformer la voix en texte écrit. Selon l'outil, c'est l'enregistreur du téléphone, l'outil de visio ou Claude lui-même qui le fait. Sur l'ordinateur, Claude peut aussi travailler directement sur un fichier son ou vidéo de votre projet.",
    "À partir du texte, Claude fait ce que vous voulez : un résumé en 5 lignes, les décisions prises, les citations exactes d'une interview, une fiche de cours pour les élèves, ou des sous-titres pour une vidéo.",
    "Pour vos films DaVinci, une transcription propre sert directement à faire les sous-titres."
  ] },
  { type: "conversation", titre: "Un exemple pas à pas", textes: ["Anne a filmé une interview pour un film d'entreprise."],
    echanges: [
      { qui: "vous", texte: "Voici l'interview du directeur, 25 minutes. Fais-moi la transcription complète." },
      { qui: "claude", texte: "Voici le texte complet, avec l'heure de chaque phrase. J'ai marqué [inaudible] à deux endroits où le son était couvert." },
      { qui: "vous", texte: "Trouve-moi les 5 meilleures phrases pour le film, moins de 15 secondes chacune." },
      { qui: "claude", texte: "Voici 5 extraits, avec l'heure de début et de fin pour les retrouver dans DaVinci. Le plus fort : à 12 min 40." },
      { qui: "vous", texte: "Prépare les sous-titres de ces extraits." },
      { qui: "claude", texte: "Voici le fichier de sous-titres, des lignes courtes de 2 secondes, prêt à importer dans DaVinci." }
    ] },
  { type: "etapes", titre: "Comment faire", textes: ["De l'enregistrement au résumé :"],
    etapes: [
      { titre: "Enregistrer", texte: "Avec votre téléphone, votre caméra ou votre outil de visio. Prévenez les personnes enregistrées." },
      { titre: "Donner le fichier", texte: "Joignez le fichier ou sa transcription à la conversation, ou indiquez où il se trouve sur l'ordinateur." },
      { titre: "Demander le texte", texte: "« Transcris en entier, avec les heures »." },
      { titre: "Demander ce qui vous sert", texte: "Résumé, décisions, citations, fiche de cours ou sous-titres." },
      { titre: "Vérifier les noms", texte: "Les noms propres et les chiffres sont souvent mal entendus : relisez-les." },
      { titre: "Ranger", texte: "Demandez à Claude d'enregistrer le résultat dans le Drive ou dans Obsidian." }
    ] },
  { type: "reels", titre: "Ils l'ont fait", textes: ["Des outils de réunion très connus utilisent Claude."],
    exemples: [
      { qui: "Otter", quoi: "Cet outil de prise de notes de réunion utilise Claude, qui peut lire de très longues transcriptions d'un coup.", source: "anthropic.com" },
      { qui: "Zoom", quoi: "L'assistant de Zoom utilise Claude, avec d'autres modèles, pour résumer les réunions. Zoom annonce des résumés 14 % plus justes d'après ses propres tests.", source: "anthropic.com" },
      { qui: "tl;dv", quoi: "Cet outil d'enregistrement de réunions produit avec Claude des résumés deux fois plus vite.", source: "anthropic.com" }
    ] },
  { type: "astuces", titre: "Les astuces des pros", textes: [], astuces: [
    "Un bon micro près de la personne vaut mieux que tout traitement après.",
    "Donnez à Claude la liste des noms propres avant la transcription.",
    "Demandez les heures de chaque phrase pour retrouver vite un passage au montage.",
    "Pour une réunion, demandez toujours « qui fait quoi, pour quand »."
  ] },
  { type: "limites", titre: "Ce qu'il faut savoir", textes: [
    "En France, il faut prévenir les personnes avant de les enregistrer. Une transcription n'est jamais parfaite : vérifiez les noms, les chiffres et les citations avant de les publier. Les enregistrements contiennent souvent des informations privées : rangez-les en lieu sûr."
  ] },
  { type: "exercice", titre: "À vous de jouer", textes: ["Avec votre prochaine interview, copiez cette phrase :"], phrase: "Voici l'enregistrement de mon interview. Transcris-la en entier avec les heures, puis propose-moi les 5 meilleurs extraits de moins de 15 secondes pour le montage." }
];

window.COURS["securite"] = [
  { type: "marche", titre: "Comment ça marche", textes: [
    "La sécurité, c'est protéger trois choses : vos **comptes** (mails, réseaux, banque), vos **fichiers** (les photos des clients) et votre **argent** (les arnaques).",
    "Claude peut vous aider à y voir clair. Vous lui montrez un mail qui vous semble bizarre : il vous explique les signes d'arnaque (adresse étrange, urgence, lien trompeur). Vous lui décrivez votre installation : il repère les risques et propose un plan simple.",
    "Il peut faire la liste de vos comptes importants et vous dire, pour chacun, comment activer la double vérification (un code reçu en plus du mot de passe).",
    "Une règle ne change jamais : **Claude ne touche pas à vos mots de passe**. Il explique, vous faites ces réglages vous-même."
  ] },
  { type: "conversation", titre: "Un exemple pas à pas", textes: ["Anne a peur de perdre une séance."],
    echanges: [
      { qui: "vous", texte: "Mes photos sont sur les cartes, puis sur mon ordinateur, puis sur un disque dur. Est-ce que c'est sûr ?" },
      { qui: "claude", texte: "C'est un bon début, mais le disque et l'ordinateur sont au même endroit : un vol ou un dégât des eaux ferait tout perdre. La règle des pros est « 3-2-1 » : 3 copies, sur 2 supports différents, dont 1 ailleurs." },
      { qui: "vous", texte: "Concrètement, je fais quoi ?" },
      { qui: "claude", texte: "Après chaque séance : 1. garder les cartes sans les effacer jusqu'à la livraison ; 2. copier sur l'ordinateur et le disque ; 3. envoyer une copie dans un stockage en ligne. Je peux vous faire une liste à cocher." },
      { qui: "vous", texte: "Et ce mail qui dit que mon compte Instagram va être fermé ?" },
      { qui: "claude", texte: "Plusieurs signes d'arnaque : l'adresse ne vient pas d'Instagram, le ton est très pressant et le lien mène à un autre site. Ne cliquez pas et supprimez-le." }
    ] },
  { type: "etapes", titre: "Comment faire", textes: ["Mettre de l'ordre dans sa sécurité :"],
    etapes: [
      { titre: "Décrire votre installation", texte: "Où sont vos photos, vos comptes importants, qui a accès à quoi." },
      { titre: "Demander les risques", texte: "« Qu'est-ce qui pourrait mal tourner ? Classe du plus grave au moins grave »." },
      { titre: "Obtenir un plan", texte: "Demandez des actions simples, une par une." },
      { titre: "Faire les réglages vous-même", texte: "Mots de passe et double vérification : Claude vous explique où aller, vous faites." },
      { titre: "Vérifier les mails douteux", texte: "Copiez le mail à Claude avant de cliquer sur quoi que ce soit." },
      { titre: "Refaire le point", texte: "Une fois par an, redemandez une vérification de votre plan." }
    ] },
  { type: "reels", titre: "Ils l'ont fait", textes: ["Des entreprises de sécurité utilisent Claude pour protéger leurs clients."],
    exemples: [
      { qui: "Doppel", quoi: "Cette entreprise protège contre l'hameçonnage (les faux mails et faux sites qui volent des informations). Elle s'appuie sur Claude, et plus de 300 entreprises lui font confiance.", source: "claude.com" },
      { qui: "Stairwell", quoi: "Cette société de cybersécurité utilise Claude pour aider à repérer et comprendre des menaces informatiques sophistiquées.", source: "claude.com" }
    ] },
  { type: "astuces", titre: "Les astuces des pros", textes: [], astuces: [
    "Activez la double vérification d'abord sur votre boîte mail : c'est la clé de tous les autres comptes.",
    "Un vrai service ne vous demande jamais votre mot de passe par mail.",
    "Testez de temps en temps qu'une sauvegarde se relit bien.",
    "En cas de doute sur un mail, ne cliquez pas : demandez d'abord à Claude."
  ] },
  { type: "limites", titre: "Ce qu'il faut savoir", textes: [
    "Claude ne saisit jamais vos mots de passe et ne doit pas les connaître : ne les écrivez pas dans une conversation. Il donne des conseils, mais en cas de piratage réel, contactez le service concerné ou le site officiel cybermalveillance.gouv.fr. Son analyse d'un mail est un avis : dans le doute, abstenez-vous."
  ] },
  { type: "exercice", titre: "À vous de jouer", textes: ["Copiez cette phrase :"], phrase: "Voici comment je garde mes photos aujourd'hui : [votre façon de faire]. Repère les risques et propose-moi un plan de sauvegarde simple pour ne jamais perdre une séance." }
];

window.COURS["connecteursplus"] = [
  { type: "marche", titre: "Comment ça marche", textes: [
    "Chez vous, Claude est déjà relié à Gmail, Drive, Agenda, Canva, Buffer et Tally. Chaque lien s'appelle un **connecteur** : une autorisation que vous donnez pour que Claude travaille dans un outil.",
    "Il en existe des centaines : facturation, gestion de projets, boutiques en ligne, banques d'images, galeries pour clients. Anthropic les rassemble dans un **annuaire des connecteurs**, que l'on parcourt depuis les réglages de l'appli Claude.",
    "Pour en ajouter un, on le choisit, puis l'outil vous demande de vous connecter et d'accepter l'autorisation. C'est votre seule action. Ensuite, Claude peut y travailler pour vous.",
    "Chaque nouvel outil relié ouvre de nouvelles tâches : suivre les commandes de tirages, créer des factures, mettre à jour un projet."
  ] },
  { type: "conversation", titre: "Un exemple pas à pas", textes: ["Anne se demande si son outil de factures peut être relié."],
    echanges: [
      { qui: "vous", texte: "J'utilise un logiciel pour mes factures. Est-ce que tu peux t'y relier ?" },
      { qui: "claude", texte: "Je vais chercher dans l'annuaire des connecteurs. Quel est le nom du logiciel ?" },
      { qui: "vous", texte: "Je te le donne." },
      { qui: "claude", texte: "Il existe un connecteur pour ce logiciel. Une fois relié, je pourrai lire vos factures, préparer les nouvelles et vous signaler celles qui ne sont pas payées. Il vous restera une seule étape : accepter l'autorisation quand la fenêtre s'ouvrira." },
      { qui: "vous", texte: "C'est accepté." },
      { qui: "claude", texte: "Le lien fonctionne. Vous avez 3 factures en attente de paiement depuis plus de 30 jours. Voulez-vous que je prépare les relances en brouillon ?" }
    ] },
  { type: "etapes", titre: "Comment faire", textes: ["Relier un nouvel outil :"],
    etapes: [
      { titre: "Nommer l'outil", texte: "Dites à Claude le nom de l'outil que vous utilisez." },
      { titre: "Laisser Claude chercher", texte: "Il regarde si un connecteur existe dans l'annuaire." },
      { titre: "Ouvrir les réglages si besoin", texte: "Dans l'appli Claude, la partie des connecteurs se trouve dans les réglages ; Claude peut vous indiquer le chemin." },
      { titre: "Accepter l'autorisation", texte: "Une fenêtre de l'outil s'ouvre : connectez-vous et acceptez. C'est la seule étape pour vous." },
      { titre: "Faire un premier essai", texte: "Demandez une tâche simple, comme « liste mes 5 dernières factures »." },
      { titre: "Retirer si besoin", texte: "Un connecteur peut être débranché à tout moment depuis les réglages." }
    ] },
  { type: "reels", titre: "Ils l'ont fait", textes: ["L'annuaire existe et grandit."],
    exemples: [
      { qui: "Anthropic", quoi: "En juillet 2025, Anthropic a lancé l'annuaire des connecteurs, avec des outils comme Notion, Canva et Stripe (paiements), reliables en quelques clics.", source: "anthropic.com" },
      { qui: "Anne", quoi: "Gmail, Drive, Agenda, Canva, Buffer et Tally sont déjà reliés : c'est ainsi que Claude trie vos mails et prépare les visuels Tabous Cathos.", source: "Chez Anne" }
    ] },
  { type: "astuces", titre: "Les astuces des pros", textes: [], astuces: [
    "Ne reliez que les outils que vous utilisez vraiment.",
    "Commencez toujours par une tâche qui ne fait que lire, pas modifier.",
    "Si un outil n'a pas de connecteur, demandez à Claude une autre solution.",
    "Faites le ménage une fois par an dans les connecteurs inutiles."
  ] },
  { type: "limites", titre: "Ce qu'il faut savoir", textes: [
    "Certains connecteurs sont réservés aux abonnements payants de Claude. Un connecteur donne accès à vos données : n'acceptez que ceux des outils que vous connaissez. Claude demande votre accord avant toute action importante (envoyer, publier, payer), et il ne fait jamais de paiement à votre place."
  ] },
  { type: "exercice", titre: "À vous de jouer", textes: ["Copiez cette phrase :"], phrase: "J'utilise [nom de l'outil] pour mon travail. Cherche s'il existe un connecteur pour le relier à toi, et dis-moi ce que tu pourrais faire pour moi avec." }
];

window.COURS["relecture"] = [
  { type: "marche", titre: "Comment ça marche", textes: [
    "Avant d'envoyer un devis, un mail délicat ou un texte public, une dernière relecture évite bien des soucis. Claude relit en quelques secondes.",
    "Il cherche les **fautes** d'orthographe et de grammaire, les **phrases maladroites**, un **ton** trop sec ou trop familier, et les **oublis** : une pièce jointe annoncée mais absente, une date qui ne correspond pas au jour, un total faux.",
    "Il ne réécrit pas tout : il vous montre chaque correction, et vous acceptez ou refusez. Vous pouvez aussi lui demander de seulement corriger l'orthographe, sans toucher au style.",
    "Le plus utile : dites-lui **à qui** le texte est destiné. Un mail à une mairie et une légende Instagram ne se relisent pas de la même façon."
  ] },
  { type: "conversation", titre: "Un exemple pas à pas", textes: ["Anne doit répondre à un client mécontent."],
    echanges: [
      { qui: "vous", texte: "Relis ce mail avant que je l'envoie à un client qui se plaint du délai de livraison. Je veux rester ferme mais aimable." },
      { qui: "claude", texte: "3 fautes corrigées. Une phrase peut sembler sèche : « Je vous avais prévenu du délai ». Je propose : « Comme indiqué lors de la réservation, le délai est de trois semaines »." },
      { qui: "vous", texte: "D'accord. Autre chose ?" },
      { qui: "claude", texte: "Vous écrivez « vous trouverez ci-joint la galerie », mais il n'y a pas de lien dans le mail. Et vous dites « livraison jeudi 12 », or le 12 est un vendredi." },
      { qui: "vous", texte: "Bien vu, c'est vendredi. Corrige." },
      { qui: "claude", texte: "Voici la version finale. Le brouillon est prêt dans Gmail ; c'est vous qui l'envoyez." }
    ] },
  { type: "etapes", titre: "Comment faire", textes: ["Avant chaque envoi important :"],
    etapes: [
      { titre: "Donner le texte", texte: "Collez-le dans la conversation, joignez le fichier, ou indiquez le brouillon Gmail." },
      { titre: "Dire à qui il est destiné", texte: "Client, mairie, élèves, abonnés Instagram." },
      { titre: "Dire ce que vous voulez", texte: "Seulement les fautes, ou aussi le ton, la clarté, les chiffres." },
      { titre: "Lire chaque correction", texte: "Acceptez ou refusez une par une." },
      { titre: "Vérifier les chiffres", texte: "Pour un devis, demandez de recalculer les totaux et de vérifier les dates." },
      { titre: "Envoyer vous-même", texte: "Ou donnez votre accord pour l'envoi." }
    ] },
  { type: "reels", titre: "Ils l'ont fait", textes: ["La relecture est un usage quotidien, jusque chez les juristes."],
    exemples: [
      { qui: "L'équipe juridique d'Anthropic", quoi: "Elle fait relire par Claude les contenus marketing avant publication pour repérer les problèmes ; les relectures sont passées de plusieurs jours à quelques heures.", source: "claude.com" },
      { qui: "Anne", quoi: "Pour les témoignages Tabous Cathos, Claude corrige seulement l'orthographe, sans changer un seul mot du témoignage.", source: "Chez Anne" }
    ] },
  { type: "astuces", titre: "Les astuces des pros", textes: [], astuces: [
    "Pour un texte qui doit rester mot pour mot, écrivez « corrige uniquement l'orthographe ».",
    "Demandez « lis-le comme le client qui le reçoit » pour sentir le ton.",
    "Pour un devis, demandez toujours de vérifier les totaux et les dates.",
    "Relisez à tête reposée un mail écrit sous le coup de l'énervement, avec l'aide de Claude."
  ] },
  { type: "limites", titre: "Ce qu'il faut savoir", textes: [
    "Claude peut parfois corriger une chose juste, surtout un nom propre ou un terme de métier : vous gardez le dernier mot. Il vérifie la cohérence, pas la vérité : si un prix est faux mais bien calculé, il ne peut pas le savoir. Il n'envoie rien sans votre accord."
  ] },
  { type: "exercice", titre: "À vous de jouer", textes: ["Avant votre prochain envoi, copiez cette phrase :"], phrase: "Relis ce texte avant envoi. Il est destiné à [destinataire]. Corrige les fautes, signale les phrases trop sèches et vérifie les dates et les chiffres. Montre-moi chaque correction." }
];
