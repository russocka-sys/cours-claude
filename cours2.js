window.COURS = window.COURS || {};

window.COURS["jeuderole"] = [
  { type: "marche", titre: "Comment ça marche", textes: [
    "Claude peut jouer un rôle : un client qui trouve vos prix trop élevés, un journaliste curieux, un jury exigeant. Vous lui dites qui il est, ce qu'il veut et à quel point il doit être difficile. Ensuite, vous discutez avec lui comme avec la vraie personne.",
    "L'intérêt, c'est de se tromper sans conséquence. Vous essayez une réponse, vous voyez comment elle est reçue, vous recommencez. Personne ne vous juge et vous pouvez répéter autant de fois que vous voulez.",
    "À la fin, Claude sort de son rôle et vous fait un retour : ce qui était convaincant, ce qui sonnait faible, les phrases à garder. C'est cette partie qui fait progresser.",
    "Sur le téléphone, vous pouvez même faire l'exercice à voix haute avec le mode vocal de l'appli Claude, ce qui ressemble davantage à une vraie conversation."
  ] },
  { type: "conversation", titre: "Un exemple pas à pas", textes: ["Anne prépare un rendez-vous avec une entreprise qui veut un reportage photo, mais qui trouve le devis cher."],
    echanges: [
      { qui: "vous", texte: "Joue le rôle d'une responsable communication d'une PME. Tu veux un reportage photo de tes équipes, mais mon devis de 1 200 euros te paraît trop cher. Sois polie mais ferme. Ne sors pas du rôle avant que je dise « stop »." },
      { qui: "claude", texte: "Bonjour Anne. J'ai bien reçu votre devis, il est très clair. Honnêtement, nous avons eu une autre proposition à 700 euros. Qu'est-ce qui justifie une telle différence ?" },
      { qui: "vous", texte: "Mon tarif comprend la préparation, une demi-journée sur place, la retouche de chaque photo et les droits d'utilisation pour vos réseaux et votre site." },
      { qui: "claude", texte: "D'accord, mais les droits, on ne les a jamais payés à part. Et la retouche, est-ce vraiment nécessaire pour des photos d'équipe ?" },
      { qui: "vous", texte: "Stop. Fais-moi un retour sur mes réponses." },
      { qui: "claude", texte: "Votre première réponse liste ce qui est inclus, c'est bien. Mais vous n'avez pas parlé du résultat pour elle : des photos qui donnent envie de travailler chez eux. Essayez aussi de demander ce que comprend l'offre à 700 euros, au lieu de vous justifier." }
    ] },
  { type: "etapes", titre: "Comment faire", textes: ["Une séance de répétition prend dix à vingt minutes."],
    etapes: [
      { titre: "Ouvrir une nouvelle conversation", texte: "Sur l'ordinateur ou le téléphone, commencez une conversation neuve pour que Claude ne mélange pas avec autre chose." },
      { titre: "Décrire le rôle", texte: "Dites qui il joue, ce que cette personne veut, ce qui l'inquiète et son caractère : pressée, méfiante, sympathique." },
      { titre: "Donner le cadre", texte: "Précisez la situation : un rendez-vous, un appel, une interview. Donnez les vrais chiffres si besoin, comme votre tarif." },
      { titre: "Fixer la règle de sortie", texte: "Écrivez : « Reste dans ton rôle jusqu'à ce que je dise stop. » Sinon Claude risque de commenter trop tôt." },
      { titre: "Répondre comme en vrai", texte: "Écrivez ou dites vos réponses comme vous le feriez face à la personne. Ne les préparez pas trop." },
      { titre: "Demander le retour", texte: "Dites « stop » puis demandez ce qui a marché, ce qui était faible et une meilleure formulation." },
      { titre: "Recommencer", texte: "Demandez de rejouer la scène en étant plus difficile, et comparez vos réponses." }
    ] },
  { type: "reels", titre: "Ils l'ont fait", textes: ["Des entreprises utilisent déjà Claude pour faire répéter leurs équipes."],
    exemples: [
      { qui: "Yoodli", quoi: "Cette plateforme d'entraînement fait jouer par Claude des clients et des acheteurs pour que les commerciaux répètent leurs rendez-vous importants. Selon l'étude de cas, les vendeurs qui s'entraînent au moins trois fois par semaine signent 23 % de contrats en plus.", source: "claude.com" }
    ] },
  { type: "astuces", titre: "Les astuces des pros", textes: [], astuces: [
    "Demandez trois niveaux de difficulté : facile, normal, très difficile.",
    "Donnez à Claude les vraies objections que vous avez déjà entendues.",
    "Demandez à la fin une liste de phrases prêtes à l'emploi pour le vrai rendez-vous.",
    "Utilisez le mode vocal du téléphone pour vous entraîner à parler, pas seulement à écrire."
  ] },
  { type: "limites", titre: "Ce qu'il faut savoir", textes: [
    "Claude imagine une personne : un vrai client peut réagir autrement. C'est un entraînement, pas une prédiction.",
    "Il a tendance à être gentil. Si c'est trop facile, demandez-lui clairement d'être plus dur."
  ] },
  { type: "exercice", titre: "À vous de jouer", textes: ["Préparez votre prochaine discussion de tarif avec un client."], phrase: "Joue un client qui trouve mon tarif de reportage photo trop cher. Sois ferme. Reste dans ton rôle jusqu'à ce que je dise stop, puis fais-moi un retour." }
];

window.COURS["contradicteur"] = [
  { type: "marche", titre: "Comment ça marche", textes: [
    "Quand on a une idée, on voit surtout ses qualités. Les autres, eux, voient tout de suite ses défauts. L'avocat du diable, c'est demander à Claude de jouer ces autres avant qu'ils n'existent.",
    "Par défaut, Claude est encourageant. Il faut donc lui demander clairement d'attaquer : « Trouve tout ce qui peut rater. » Il cherche alors les points faibles : le prix, le public, le temps nécessaire, la concurrence, les risques juridiques.",
    "Il peut aussi changer de point de vue : un client méfiant, un concurrent, un banquier, un comptable. Chacun voit des problèmes différents.",
    "Vous ne devez pas tout accepter. Le but est d'avoir la liste des dangers, puis de décider lesquels sont sérieux et comment y répondre."
  ] },
  { type: "conversation", titre: "Un exemple pas à pas", textes: ["Anne réfléchit à une nouvelle formation en ligne pour l'École de Malet."],
    echanges: [
      { qui: "vous", texte: "J'ai envie de lancer une formation en ligne à 290 euros sur la lumière naturelle en portrait. Sois l'avocat du diable : trouve tout ce qui peut rater." },
      { qui: "claude", texte: "Voici les points faibles. Un : il existe beaucoup de vidéos gratuites sur ce sujet, qu'est-ce qui justifie 290 euros ? Deux : qui va l'acheter, des débutants ou des pros ? Trois : le temps de tournage et de montage. Quatre : comment les gens vont la découvrir." },
      { qui: "vous", texte: "Le point quatre m'inquiète. Que ferait un concurrent à ma place ?" },
      { qui: "claude", texte: "Il offrirait probablement un petit module gratuit pour récolter des adresses mail, puis il vendrait la formation complète à ces personnes. Il montrerait aussi des avant-après d'élèves." },
      { qui: "vous", texte: "Maintenant classe les risques du plus grave au moins grave, avec une solution pour chacun." },
      { qui: "claude", texte: "Le plus grave est la visibilité : prévoyez une mini-formation gratuite. Ensuite le prix : ajoutez une correction personnalisée de photos. Enfin le temps : tournez d'abord un seul module pour tester." }
    ] },
  { type: "etapes", titre: "Comment faire", textes: ["À faire avant de vous lancer dans un projet, un prix ou une annonce."],
    etapes: [
      { titre: "Décrire le projet", texte: "Expliquez votre idée en quelques phrases : quoi, pour qui, à quel prix, quand." },
      { titre: "Demander l'attaque", texte: "Écrivez : « Sois l'avocat du diable. Ne sois pas gentil. Trouve tout ce qui peut rater. »" },
      { titre: "Changer de regard", texte: "Demandez : « Et du point de vue d'un client ? d'un concurrent ? d'un comptable ? »" },
      { titre: "Faire trier", texte: "Demandez de classer les risques du plus grave au moins grave." },
      { titre: "Chercher les parades", texte: "Pour chaque risque important, demandez une solution simple." },
      { titre: "Décider vous-même", texte: "Gardez ce qui vous semble juste. C'est vous qui connaissez votre métier." }
    ] },
  { type: "reels", titre: "Chez Anne", textes: ["Un usage proche de ce qu'Anne fait déjà."],
    exemples: [
      { qui: "Anne", quoi: "Pour ses applis Android, comme Polski ou Santé de Sabi, Anne demande à Claude de les modifier puis de vérifier ce qui ne marche pas. Le même réflexe s'applique à une idée : la faire critiquer avant de la lancer.", source: "Chez Anne" }
    ] },
  { type: "astuces", titre: "Les astuces des pros", textes: [], astuces: [
    "Dites explicitement « ne me flatte pas » : Claude sera plus franc.",
    "Demandez « quelle est la question que je n'ai pas envie qu'on me pose ? ».",
    "Faites l'exercice dans une conversation neuve, sans votre enthousiasme autour.",
    "Demandez ensuite l'inverse : les trois meilleures raisons de le faire quand même."
  ] },
  { type: "limites", titre: "Ce qu'il faut savoir", textes: [
    "Claude ne connaît pas votre clientèle comme vous. Certaines critiques ne s'appliquent pas à votre cas.",
    "Il peut trouver des problèmes à tout : une longue liste ne veut pas dire que l'idée est mauvaise. Regardez surtout les deux ou trois risques les plus graves."
  ] },
  { type: "exercice", titre: "À vous de jouer", textes: ["Prenez un projet qui vous tient à cœur en ce moment."], phrase: "Voici mon projet : [décrivez-le]. Sois l'avocat du diable, ne me flatte pas. Trouve tout ce qui peut rater, puis classe les risques du plus grave au moins grave." }
];

window.COURS["decider"] = [
  { type: "marche", titre: "Comment ça marche", textes: [
    "Une décision difficile tourne souvent en rond dans la tête. Claude aide à la poser à plat : quelles sont les options, ce que chacune coûte, ce qu'elle rapporte, ce qu'elle risque.",
    "Il peut faire un tableau simple avec des critères (argent, temps, plaisir, risque) et donner une note à chaque option. Il peut aussi calculer : combien de séances faut-il pour rembourser un achat ?",
    "Il pose aussi de bonnes questions : « Que choisiriez-vous si l'argent n'était pas un problème ? » ou « Laquelle regretteriez-vous dans un an ? ».",
    "La décision reste la vôtre. Claude rend seulement le choix plus clair."
  ] },
  { type: "conversation", titre: "Un exemple pas à pas", textes: ["Anne hésite à acheter un nouvel objectif photo."],
    echanges: [
      { qui: "vous", texte: "J'hésite entre acheter un objectif à 2 000 euros ou continuer à en louer un à 60 euros par jour quand j'en ai besoin. Je m'en sers environ deux jours par mois. Aide-moi à décider." },
      { qui: "claude", texte: "Avec deux jours par mois, la location coûte environ 1 440 euros par an. L'achat est donc remboursé en un peu moins d'un an et demi. Combien de temps pensez-vous garder cet objectif ?" },
      { qui: "vous", texte: "Au moins cinq ans. Mais j'ai peur d'avoir moins de clients." },
      { qui: "claude", texte: "Alors comparons trois cas : vous l'utilisez autant, deux fois moins, ou deux fois plus. Même deux fois moins, l'achat devient rentable en un peu moins de trois ans. Le vrai risque est donc la trésorerie au moment de l'achat." },
      { qui: "vous", texte: "Fais-moi un tableau récapitulatif." },
      { qui: "claude", texte: "Voici le tableau : coût sur cinq ans, souplesse, disponibilité le jour J, risque. L'achat gagne sur le coût et la disponibilité, la location sur la souplesse. Si votre trésorerie le permet, l'achat semble plus raisonnable." }
    ] },
  { type: "etapes", titre: "Comment faire", textes: ["Une méthode simple pour toutes les décisions."],
    etapes: [
      { titre: "Poser la question", texte: "Écrivez votre choix en une phrase : « J'hésite entre A et B. »" },
      { titre: "Donner les chiffres", texte: "Ajoutez les prix, les durées, les fréquences que vous connaissez. Plus c'est précis, plus le calcul est juste." },
      { titre: "Dire ce qui compte pour vous", texte: "Par exemple : gagner du temps, garder de la liberté, ne pas prendre de risque." },
      { titre: "Demander un tableau", texte: "Demandez un tableau avec les options en colonnes et vos critères en lignes." },
      { titre: "Tester des scénarios", texte: "Demandez : « Et si ça se passe moins bien que prévu ? » pour voir le pire cas." },
      { titre: "Choisir", texte: "Lisez, laissez reposer si besoin, et tranchez. Claude ne décide pas à votre place." }
    ] },
  { type: "astuces", titre: "Les astuces des pros", textes: [], astuces: [
    "Demandez à Claude de vous poser des questions avant de répondre.",
    "Ajoutez une option à laquelle vous n'aviez pas pensé : « Y a-t-il une troisième voie ? ».",
    "Demandez le pire cas et le meilleur cas pour chaque option.",
    "Notez la décision et ses raisons dans Obsidian pour vous en souvenir plus tard."
  ] },
  { type: "limites", titre: "Ce qu'il faut savoir", textes: [
    "Les calculs dépendent des chiffres que vous donnez. Un chiffre faux donne une conclusion fausse.",
    "Pour une décision juridique, fiscale ou médicale importante, Claude aide à préparer les questions, mais il faut l'avis d'un professionnel."
  ] },
  { type: "exercice", titre: "À vous de jouer", textes: ["Choisissez une décision que vous repoussez."], phrase: "J'hésite entre [option A] et [option B]. Pose-moi d'abord trois questions, puis fais-moi un tableau avec le pour, le contre et le coût de chaque option." }
];

window.COURS["idees"] = [
  { type: "marche", titre: "Comment ça marche", textes: [
    "Claude peut proposer beaucoup d'idées très vite : des noms, des thèmes de séance photo, des titres, des cadeaux pour vos clients. Il ne se fatigue pas et ne se censure pas si vous lui demandez des idées folles.",
    "La bonne méthode se fait en deux temps. D'abord on demande la quantité : vingt ou trente idées. Ensuite on choisit les trois meilleures et on demande à Claude de les creuser.",
    "Plus vous donnez de contexte (votre style, votre public, votre budget), plus les idées vous ressemblent. Sans contexte, elles sont banales.",
    "Le but n'est pas de tout prendre. C'est de ne plus partir d'une page blanche."
  ] },
  { type: "conversation", titre: "Un exemple pas à pas", textes: ["Anne cherche une nouvelle série de posts pour Tabous Cathos."],
    echanges: [
      { qui: "vous", texte: "Pour mon compte Instagram Tabous Cathos, qui publie des témoignages, donne-moi 20 idées de séries de posts en plus des témoignages. Mélange idées sages et idées osées." },
      { qui: "claude", texte: "Voici 20 idées. Par exemple : « Ce qu'on m'a dit au catéchisme », une série de questions-réponses avec un théologien, des chiffres clés en grand format, « Un mot, une histoire », des sondages en story…" },
      { qui: "vous", texte: "J'aime « Un mot, une histoire ». Développe-la." },
      { qui: "claude", texte: "Chaque post part d'un mot fort, comme « pureté » ou « péché ». Première image : le mot en grand. Images suivantes : un court extrait de témoignage qui l'illustre. Dernière image : une question aux lecteurs." },
      { qui: "vous", texte: "Donne-moi les dix premiers mots." },
      { qui: "claude", texte: "Pureté, péché, honte, silence, pardon, obéissance, corps, secret, confession, liberté. Je vous conseille de commencer par « silence », qui résume bien le projet." }
    ] },
  { type: "etapes", titre: "Comment faire", textes: ["Une séance d'idées prend cinq minutes."],
    etapes: [
      { titre: "Donner le sujet", texte: "Dites ce que vous cherchez : un nom, un thème, un cadeau, un titre." },
      { titre: "Donner le contexte", texte: "Ajoutez pour qui c'est, votre style, votre budget, ce que vous n'aimez pas." },
      { titre: "Demander la quantité", texte: "Demandez un nombre précis, comme 20 ou 30 idées, en mélangeant sages et folles." },
      { titre: "Choisir", texte: "Repérez deux ou trois idées qui vous plaisent, même à moitié." },
      { titre: "Creuser", texte: "Demandez de développer, de mélanger deux idées ou d'en proposer des variantes." },
      { titre: "Passer à l'action", texte: "Demandez les premières étapes concrètes pour réaliser l'idée retenue." }
    ] },
  { type: "reels", titre: "Chez Anne", textes: ["Anne s'en sert déjà."],
    exemples: [
      { qui: "Anne", quoi: "Pour les visuels Tabous Cathos créés dans Canva à partir des témoignages reçus sur Tally, Claude propose des mises en page et des titres, qu'Anne choisit et fait ajuster.", source: "Chez Anne" }
    ] },
  { type: "astuces", titre: "Les astuces des pros", textes: [], astuces: [
    "Demandez des idées « que personne n'aurait osé proposer ».",
    "Dites ce que vous n'aimez pas : Claude évitera ce style.",
    "Demandez de mélanger deux idées pour en créer une troisième.",
    "Gardez une note des idées non utilisées : elles serviront plus tard."
  ] },
  { type: "limites", titre: "Ce qu'il faut savoir", textes: [
    "Les premières idées sont souvent les plus évidentes. Demandez-en d'autres pour aller plus loin.",
    "Pour un nom de marque, vérifiez toujours qu'il n'est pas déjà pris ou déposé avant de l'utiliser."
  ] },
  { type: "exercice", titre: "À vous de jouer", textes: ["Trouvez une idée de cadeau pour vos clients de fin d'année."], phrase: "Je suis photographe. Donne-moi 20 idées de petits cadeaux pour remercier mes clients, budget 10 euros chacun, des sages et des originales." }
];

window.COURS["style"] = [
  { type: "marche", titre: "Comment ça marche", textes: [
    "Sans indication, Claude écrit de façon correcte mais neutre. Pour qu'il écrive comme vous, il faut lui montrer comment vous écrivez.",
    "Vous lui donnez quelques-uns de vos textes : des mails, des légendes Instagram, un article. Il repère votre ton, votre humour, la longueur de vos phrases, les mots que vous aimez.",
    "Dans l'appli Claude, il existe une fonction de styles : on peut créer un style personnalisé à partir d'exemples de textes, puis le choisir quand on écrit. On peut aussi simplement coller ses exemples au début de la conversation.",
    "Claude prépare ensuite des brouillons. Vous relisez et ajustez : c'est plus rapide que d'écrire seule, et ça vous ressemble."
  ] },
  { type: "conversation", titre: "Un exemple pas à pas", textes: ["Anne veut des légendes Instagram avec son humour."],
    echanges: [
      { qui: "vous", texte: "Voici cinq de mes légendes Instagram. Étudie mon style : ton, humour, longueur, titres." },
      { qui: "claude", texte: "Votre style : un titre court en majuscules, de l'autodérision, des phrases courtes, une chute drôle à la fin, et pas d'identification d'autres comptes." },
      { qui: "vous", texte: "Écris une légende dans ce style pour une photo de mariage sous la pluie." },
      { qui: "claude", texte: "MARIÉS, MOUILLÉS. Ils voulaient du soleil. Ils ont eu mieux : un parapluie, un fou rire et zéro brushing. Le bonheur ne craint pas l'eau." },
      { qui: "vous", texte: "Bien, mais un peu moins poétique à la fin." },
      { qui: "claude", texte: "MARIÉS, MOUILLÉS. Ils voulaient du soleil. Ils ont eu un parapluie, un fou rire et zéro brushing. Le coiffeur pleure encore." }
    ] },
  { type: "etapes", titre: "Comment faire", textes: ["À préparer une fois, puis à réutiliser."],
    etapes: [
      { titre: "Rassembler vos textes", texte: "Choisissez trois à dix textes que vous aimez et qui vous ressemblent." },
      { titre: "Les donner à Claude", texte: "Collez-les dans la conversation ou joignez-les en fichier." },
      { titre: "Demander l'analyse", texte: "Demandez : « Décris mon style en quelques points. » Corrigez si quelque chose est faux." },
      { titre: "Enregistrer le style", texte: "Dans les réglages de style de l'appli, vous pouvez créer un style personnalisé avec ces exemples, pour ne plus les recoller." },
      { titre: "Demander un texte", texte: "Donnez le sujet : un mail, une légende, une présentation." },
      { titre: "Ajuster", texte: "Dites ce qui ne va pas : « plus court », « moins sérieux », « sans ce mot »." }
    ] },
  { type: "reels", titre: "Ils l'ont fait", textes: ["Une fonction officielle de Claude."],
    exemples: [
      { qui: "Anthropic (fonction Styles)", quoi: "Depuis fin 2024, l'appli Claude permet de créer un style personnalisé en lui donnant des exemples de vos propres textes. Claude reprend ensuite votre façon d'écrire dans ses réponses.", source: "anthropic.com" },
      { qui: "Anne", quoi: "Les légendes Instagram d'Anne suivent des règles qu'elle a données à Claude : son humour, des titres en majuscules, jamais d'identification d'autres comptes.", source: "Chez Anne" }
    ] },
  { type: "astuces", titre: "Les astuces des pros", textes: [], astuces: [
    "Donnez aussi un exemple de ce que vous ne voulez pas.",
    "Faites un style par usage : un pour les mails clients, un pour Instagram.",
    "Demandez trois versions et prenez le meilleur de chacune.",
    "Relisez toujours à voix haute : votre oreille repère ce qui ne sonne pas comme vous."
  ] },
  { type: "limites", titre: "Ce qu'il faut savoir", textes: [
    "Claude imite, mais il peut exagérer vos tics d'écriture. Relisez toujours.",
    "Il peut se tromper sur un fait ou une date. Vérifiez ce qui doit être exact avant de publier."
  ] },
  { type: "exercice", titre: "À vous de jouer", textes: ["Copiez trois de vos dernières légendes avant d'envoyer cette phrase."], phrase: "Voici trois de mes légendes. Décris mon style en quelques points, puis écris une légende dans ce style pour une photo de portrait en studio." }
];

window.COURS["tableaux"] = [
  { type: "marche", titre: "Comment ça marche", textes: [
    "Claude sait lire des fichiers de chiffres : un export de banque, un tableau Excel, une liste de ventes. Vous le joignez à la conversation et vous posez vos questions en français.",
    "Pour les calculs, Claude écrit et lance un petit programme en coulisses. Les résultats sont donc calculés, pas devinés. Il peut ensuite faire des graphiques et créer un vrai fichier Excel que vous téléchargez.",
    "Il sait aussi nettoyer : enlever les doublons, ranger par catégories, corriger des dates mal écrites.",
    "Vous pouvez poser des questions simples : « Quel mois a le mieux marché ? », « Combien j'ai dépensé en matériel ? », « Fais-moi un devis type »."
  ] },
  { type: "conversation", titre: "Un exemple pas à pas", textes: ["Anne veut comprendre son année au studio."],
    echanges: [
      { qui: "vous", texte: "Voici l'export de mes factures 2026 en fichier Excel. Quels sont mes trois meilleurs mois ?" },
      { qui: "claude", texte: "J'ai lu 142 factures. Vos trois meilleurs mois sont juin, septembre et mai. Juin représente à lui seul 16 % du chiffre d'affaires de l'année, surtout grâce aux mariages." },
      { qui: "vous", texte: "Fais un graphique par type de prestation." },
      { qui: "claude", texte: "Voici le graphique. Les mariages font 45 % du total, les portraits 25 %, les formations 20 % et les entreprises 10 %." },
      { qui: "vous", texte: "Crée-moi un fichier Excel avec le détail par mois." },
      { qui: "claude", texte: "Le fichier est prêt à télécharger. Il contient un onglet par trimestre et un onglet récapitulatif avec les formules de total." }
    ] },
  { type: "etapes", titre: "Comment faire", textes: ["Les chiffres de cet exemple sont imaginaires : ils dépendent de votre fichier."],
    etapes: [
      { titre: "Exporter vos chiffres", texte: "Depuis votre banque ou votre logiciel de factures, téléchargez un fichier Excel ou CSV." },
      { titre: "Joindre le fichier", texte: "Dans la conversation, utilisez le trombone ou le bouton plus pour ajouter le fichier." },
      { titre: "Vérifier la lecture", texte: "Demandez d'abord : « Résume ce que contient ce fichier. » Vous voyez s'il a bien compris." },
      { titre: "Poser vos questions", texte: "Une question à la fois, en mots simples." },
      { titre: "Demander un graphique", texte: "Demandez « fais un graphique » : il s'affiche dans la conversation." },
      { titre: "Récupérer un fichier", texte: "Demandez « crée-moi un fichier Excel » pour le télécharger et le garder." }
    ] },
  { type: "reels", titre: "Ils l'ont fait", textes: ["Une fonction officielle de Claude."],
    exemples: [
      { qui: "Anthropic (création de fichiers)", quoi: "Anthropic a annoncé en 2025 que Claude peut créer et modifier de vrais fichiers Excel, Word, PowerPoint et PDF, avec des formules qui fonctionnent, à partir de données que vous lui donnez.", source: "anthropic.com" }
    ] },
  { type: "astuces", titre: "Les astuces des pros", textes: [], astuces: [
    "Enlevez les informations inutiles ou sensibles avant d'envoyer le fichier.",
    "Demandez à Claude d'expliquer comment il a calculé un chiffre.",
    "Comparez deux années en joignant deux fichiers.",
    "Demandez un modèle de devis réutilisable avec vos tarifs."
  ] },
  { type: "limites", titre: "Ce qu'il faut savoir", textes: [
    "Vérifiez toujours un ou deux chiffres à la main, surtout avant de les donner à un comptable.",
    "Claude n'est pas un expert-comptable : pour la déclaration d'impôts, il aide à préparer, pas à remplacer.",
    "Les fichiers très gros ou mal rangés peuvent être mal lus. Commencez par un fichier simple."
  ] },
  { type: "exercice", titre: "À vous de jouer", textes: ["Exportez un relevé de compte de trois mois, puis joignez-le."], phrase: "Voici mon relevé. Range mes dépenses par catégorie et dis-moi où je dépense le plus. Fais un graphique." }
];

window.COURS["formuler"] = [
  { type: "marche", titre: "Comment ça marche", textes: [
    "Claude ne lit pas dans les pensées. S'il manque une information, il la devine, et il devine souvent de façon trop générale. Une demande précise donne un résultat précis.",
    "Une bonne demande contient quatre choses : pour qui, pourquoi, avec quel exemple, sous quelle forme. Par exemple : « Pour mes élèves débutants, pour qu'ils révisent, comme cette fiche, en une page. »",
    "Le meilleur réflexe : demander à Claude de vous poser des questions avant de commencer. Il repère lui-même ce qui manque.",
    "Et si le résultat ne convient pas, on ne recommence pas tout : on dit ce qui ne va pas, et il corrige."
  ] },
  { type: "conversation", titre: "Un exemple pas à pas", textes: ["La même demande, mal puis bien formulée."],
    echanges: [
      { qui: "vous", texte: "Écris un mail pour une cliente." },
      { qui: "claude", texte: "Bonjour Madame, je me permets de revenir vers vous… (un mail très général, sans rapport avec votre situation)." },
      { qui: "vous", texte: "Recommence. C'est pour une cliente de mariage qui n'a pas payé le solde de 600 euros depuis un mois. Ton aimable mais clair. Court. Pose-moi d'abord les questions qui te manquent." },
      { qui: "claude", texte: "Trois questions : quelle était la date du mariage ? Avez-vous déjà relancé ? Voulez-vous rappeler que les photos en haute définition seront envoyées après le paiement ?" },
      { qui: "vous", texte: "Mariage le 12 octobre, pas encore relancé, et oui pour les photos." },
      { qui: "claude", texte: "Voici un mail de cinq lignes : un rappel aimable du solde, les moyens de paiement, et l'envoi des photos dès réception." }
    ] },
  { type: "etapes", titre: "Comment faire", textes: ["Une méthode à garder en tête pour chaque demande."],
    etapes: [
      { titre: "Dire le but", texte: "Commencez par ce que vous voulez obtenir et pourquoi." },
      { titre: "Dire pour qui", texte: "Un client, des élèves, Instagram, vous-même : le ton change." },
      { titre: "Donner un exemple", texte: "Collez un texte que vous aimez ou joignez un fichier modèle." },
      { titre: "Préciser la forme", texte: "Longueur, liste ou texte, tableau, tutoiement ou vouvoiement." },
      { titre: "Demander des questions", texte: "Ajoutez : « Pose-moi d'abord les questions qui te manquent. »" },
      { titre: "Corriger au lieu de recommencer", texte: "Dites précisément ce qui ne va pas : « plus court », « moins formel »." }
    ] },
  { type: "reels", titre: "Chez Anne", textes: ["Anne le pratique déjà."],
    exemples: [
      { qui: "Anne", quoi: "Anne a écrit pour Claude des consignes durables : réponses courtes, mots simples, une seule question à la fois. Claude les lit au début de chaque conversation, ce qui évite de les répéter.", source: "Chez Anne" }
    ] },
  { type: "astuces", titre: "Les astuces des pros", textes: [], astuces: [
    "Dictez votre demande à voix haute : on donne naturellement plus de détails en parlant.",
    "Donnez à Claude un rôle : « Tu es un professeur de photo patient. »",
    "Pour les demandes répétées, gardez votre bonne phrase dans une note.",
    "Demandez « reformule ma demande » pour vérifier qu'il a compris."
  ] },
  { type: "limites", titre: "Ce qu'il faut savoir", textes: [
    "Même une demande parfaite peut donner une erreur. Relisez toujours ce qui compte.",
    "Une conversation très longue peut lui faire oublier des détails du début. Pour un nouveau sujet, ouvrez une nouvelle conversation."
  ] },
  { type: "exercice", titre: "À vous de jouer", textes: ["Prenez une demande que vous faites souvent."], phrase: "Je voudrais [votre demande]. Avant de commencer, pose-moi les questions qui te manquent pour faire un résultat parfait." }
];

window.COURS["demultiplier"] = [
  { type: "marche", titre: "Comment ça marche", textes: [
    "Créer prend du temps. Une fois qu'un gros contenu existe (une vidéo, un cours, une interview), Claude peut le décliner en plusieurs formats.",
    "Vous lui donnez le texte, la transcription d'une vidéo ou un document. Il en tire des posts Instagram, une newsletter, un article de blog, des citations, un carrousel, des sous-titres.",
    "Chaque format a ses règles : une légende courte avec une accroche, une newsletter plus personnelle, un article avec des intertitres. Claude adapte le même message à chaque endroit.",
    "Si vous lui donnez votre style, tous ces textes vous ressembleront."
  ] },
  { type: "conversation", titre: "Un exemple pas à pas", textes: ["Anne a filmé un cours sur la lumière pour l'École de Malet."],
    echanges: [
      { qui: "vous", texte: "Voici la transcription de mon cours vidéo de 20 minutes sur la lumière de fenêtre. Fais-en cinq posts Instagram, une newsletter et un article de blog." },
      { qui: "claude", texte: "Voici les cinq posts, chacun sur une idée : la direction de la lumière, le rideau comme diffuseur, le réflecteur maison, l'heure idéale, l'erreur la plus courante." },
      { qui: "vous", texte: "Le post sur le réflecteur, transforme-le en carrousel de six images." },
      { qui: "claude", texte: "Image 1 : « Un réflecteur à 2 euros ». Image 2 : le problème, un visage à moitié dans l'ombre. Images 3 à 5 : la feuille blanche, où la placer, l'avant-après. Image 6 : « Essayez et montrez-moi »." },
      { qui: "vous", texte: "Et cinq citations courtes pour les stories." },
      { qui: "claude", texte: "Voici cinq phrases tirées de votre cours, à peine raccourcies, pour qu'on reconnaisse votre voix." }
    ] },
  { type: "etapes", titre: "Comment faire", textes: ["Un seul gros travail, beaucoup de petits contenus."],
    etapes: [
      { titre: "Choisir le contenu de départ", texte: "Une vidéo, un cours, une interview, un long texte." },
      { titre: "Obtenir le texte", texte: "Pour une vidéo, DaVinci Resolve peut créer une transcription ; sinon, Claude peut en faire une si vous lui donnez le fichier sur l'ordinateur." },
      { titre: "Donner le texte à Claude", texte: "Collez-le ou joignez le fichier." },
      { titre: "Lister les formats voulus", texte: "Par exemple : cinq posts, une newsletter, un article." },
      { titre: "Ajouter votre style", texte: "Rappelez vos règles : titres en majuscules, humour, longueur." },
      { titre: "Faire les visuels", texte: "Demandez à Claude de préparer les textes des carrousels, puis de les mettre en forme dans Canva." },
      { titre: "Programmer", texte: "Les posts validés peuvent être programmés dans Buffer." }
    ] },
  { type: "reels", titre: "Ils l'ont fait", textes: ["Des entreprises de contenu utilisent Claude ainsi."],
    exemples: [
      { qui: "Copy.ai", quoi: "Cet outil de rédaction pour les équipes marketing utilise Claude. Selon l'étude de cas, ses clients ont multiplié par quatre leur production de contenus et réduit de 75 % leurs coûts de création.", source: "claude.com" },
      { qui: "Anne", quoi: "Anne transforme déjà les témoignages reçus sur Tally en visuels Canva, puis en posts programmés sur Buffer pour Tabous Cathos.", source: "Chez Anne" }
    ] },
  { type: "astuces", titre: "Les astuces des pros", textes: [], astuces: [
    "Demandez un calendrier : un contenu par jour pendant deux semaines.",
    "Gardez les citations mot pour mot : elles sonnent plus vrai.",
    "Demandez une accroche différente pour chaque réseau.",
    "Un bon cours peut aussi devenir un quiz pour vos élèves."
  ] },
  { type: "limites", titre: "Ce qu'il faut savoir", textes: [
    "Les textes produits en série peuvent se ressembler. Relisez et variez.",
    "Ne publiez rien sans relire : un raccourci peut changer le sens d'une phrase.",
    "Pour des témoignages, gardez les mots exacts des personnes."
  ] },
  { type: "exercice", titre: "À vous de jouer", textes: ["Prenez un texte que vous avez déjà écrit, même court."], phrase: "Voici un de mes textes. Transforme-le en trois posts Instagram, une newsletter courte et cinq citations pour les stories, dans mon style." }
];

window.COURS["eleves"] = [
  { type: "marche", titre: "Comment ça marche", textes: [
    "Vous avez déjà le savoir : vos cours, vos supports, vos explications. Claude s'en sert pour fabriquer tout ce qui aide les élèves à retenir.",
    "Il peut créer des quiz à choix multiples avec les corrections, des exercices pratiques (« photographiez un objet avec une seule source de lumière »), des fiches de révision et des cas concrets.",
    "Il peut aussi aider à corriger : vous lui donnez la consigne et le travail d'un élève, il propose un commentaire bienveillant et précis, que vous relisez.",
    "Il peut même créer un quiz interactif à ouvrir dans le navigateur, où l'élève clique sur ses réponses."
  ] },
  { type: "conversation", titre: "Un exemple pas à pas", textes: ["Anne prépare un module de l'École de Malet."],
    echanges: [
      { qui: "vous", texte: "Voici mon cours sur l'exposition (ouverture, vitesse, ISO). Crée un quiz de 10 questions pour des débutants, avec la bonne réponse et une explication." },
      { qui: "claude", texte: "Voici le quiz. Question 1 : vous photographiez un enfant qui court et la photo est floue. Que changez-vous en premier ? A : l'ISO, B : la vitesse, C : l'ouverture. Réponse : B, car…" },
      { qui: "vous", texte: "Ajoute trois exercices pratiques à faire chez soi." },
      { qui: "claude", texte: "Un : photographier un verre d'eau versé à trois vitesses différentes. Deux : un portrait à f/2 puis à f/8. Trois : la même pièce à 100, 800 et 3200 ISO." },
      { qui: "vous", texte: "Une élève m'envoie son portrait à f/8 avec ce commentaire. Propose un retour." },
      { qui: "claude", texte: "Proposition : « Bravo pour la netteté du visage. Comparez avec votre photo à f/2 : le fond est-il plus doux ? Essayez aussi de vous rapprocher. » À ajuster avec votre propre regard sur la photo." }
    ] },
  { type: "etapes", titre: "Comment faire", textes: ["Pour un cours existant."],
    etapes: [
      { titre: "Donner le cours", texte: "Joignez votre support (Word, PDF, texte) ou collez-le." },
      { titre: "Dire le niveau", texte: "Débutant, intermédiaire, avancé : les questions changent." },
      { titre: "Demander le quiz", texte: "Précisez le nombre de questions et demandez les corrections expliquées." },
      { titre: "Ajouter des exercices", texte: "Demandez des exercices pratiques, faisables avec le matériel des élèves." },
      { titre: "Faire une fiche", texte: "Demandez une fiche de révision d'une page." },
      { titre: "Relire", texte: "Vérifiez chaque bonne réponse : c'est votre nom qui est sur le cours." }
    ] },
  { type: "reels", titre: "Ils l'ont fait", textes: ["Des outils pour enseignants fonctionnent avec Claude."],
    exemples: [
      { qui: "MagicSchool", quoi: "Cet assistant pour enseignants, qui utilise Claude, fabrique des programmes de cours, des quiz et des commentaires de bulletins. Il est utilisé par des milliers d'écoles.", source: "claude.com" },
      { qui: "Dolly", quoi: "Cet outil pour professeurs utilise Claude pour corriger les quiz et donner un retour détaillé à chaque élève. Selon l'étude de cas, une correction qui prenait une heure et demie pour une classe se fait presque immédiatement.", source: "claude.com" }
    ] },
  { type: "astuces", titre: "Les astuces des pros", textes: [], astuces: [
    "Demandez des mauvaises réponses crédibles : un quiz trop facile n'apprend rien.",
    "Demandez des questions sous forme de situations réelles de prise de vue.",
    "Faites une version courte du quiz pour le début du cours, et une longue pour la fin.",
    "Pour corriger, donnez à Claude votre grille de critères."
  ] },
  { type: "limites", titre: "Ce qu'il faut savoir", textes: [
    "Claude peut se tromper sur un détail technique. Relisez toujours les réponses.",
    "Pour corriger une photo, il voit l'image mais ne remplace pas votre œil de photographe.",
    "Votre manuel de formation est payant : ne le publiez pas en ligne en même temps que les quiz."
  ] },
  { type: "exercice", titre: "À vous de jouer", textes: ["Joignez un de vos cours avant d'envoyer la phrase."], phrase: "Voici un de mes cours. Crée un quiz de 10 questions pour débutants, avec les bonnes réponses expliquées, et trois exercices pratiques." }
];

window.COURS["apprendre"] = [
  { type: "marche", titre: "Comment ça marche", textes: [
    "Claude peut vous expliquer presque n'importe quel sujet : le droit à l'image, la TVA, le marketing, un logiciel. Il commence simple et va plus loin si vous le demandez.",
    "Le secret : lui dire votre niveau et ce que vous savez déjà. Il part de là, avec des exemples tirés de votre métier.",
    "Il peut aussi vous interroger pour vérifier que vous avez compris. C'est ce qui fait la différence entre lire et apprendre.",
    "Il peut faire des schémas, des tableaux ou des petites pages illustrées pour rendre un sujet plus clair."
  ] },
  { type: "conversation", titre: "Un exemple pas à pas", textes: ["Anne veut comprendre le droit à l'image."],
    echanges: [
      { qui: "vous", texte: "Explique-moi le droit à l'image en France, comme à une photographe qui n'a jamais fait de droit. Avec des exemples de mon métier." },
      { qui: "claude", texte: "Le principe : toute personne peut s'opposer à la diffusion de son image si elle est reconnaissable. Exemple : un portrait de cliente sur votre site, il faut son accord écrit. Un passant flou au loin dans un paysage, en général non." },
      { qui: "vous", texte: "Et pour les invités d'un mariage ?" },
      { qui: "claude", texte: "Pour livrer les photos aux mariés, pas de problème. Pour les publier sur votre Instagram, c'est différent : un invité reconnaissable peut demander le retrait. Beaucoup de photographes prévoient une clause dans le contrat et demandent l'accord des personnes bien visibles." },
      { qui: "vous", texte: "Pose-moi trois questions pour voir si j'ai compris." },
      { qui: "claude", texte: "Question 1 : vous voulez mettre un portrait d'enfant sur votre site. De qui avez-vous besoin de l'accord ?" }
    ] },
  { type: "etapes", titre: "Comment faire", textes: ["Pour apprendre un sujet en quelques séances."],
    etapes: [
      { titre: "Dire le sujet et votre niveau", texte: "Par exemple : « Je débute complètement. »" },
      { titre: "Demander des exemples de votre métier", texte: "Les exemples concrets se retiennent mieux." },
      { titre: "Avancer pas à pas", texte: "Demandez une seule partie à la fois, puis « suite »." },
      { titre: "Poser vos questions", texte: "Aucune question n'est bête : demandez de réexpliquer autrement." },
      { titre: "Se faire interroger", texte: "Demandez : « Pose-moi des questions pour vérifier. »" },
      { titre: "Garder une fiche", texte: "Demandez un résumé à garder dans vos notes Obsidian." }
    ] },
  { type: "reels", titre: "Ils l'ont fait", textes: ["Des universités l'ont adopté."],
    exemples: [
      { qui: "Northeastern University, London School of Economics, Champlain College", quoi: "En avril 2025, Anthropic a lancé Claude pour l'éducation avec un mode d'apprentissage : au lieu de donner directement la réponse, Claude pose des questions pour faire réfléchir l'étudiant. Ces universités l'ont proposé à leurs étudiants.", source: "anthropic.com" }
    ] },
  { type: "astuces", titre: "Les astuces des pros", textes: [], astuces: [
    "Demandez « explique-le comme à une enfant de dix ans », puis « maintenant comme à une pro ».",
    "Demandez un schéma ou une page illustrée pour les sujets compliqués.",
    "Demandez les trois erreurs les plus fréquentes sur ce sujet.",
    "Pour les lois, demandez les sources officielles, comme le site Légifrance."
  ] },
  { type: "limites", titre: "Ce qu'il faut savoir", textes: [
    "Claude peut se tromper ou ne pas connaître une loi récente. Pour un sujet juridique ou fiscal, vérifiez sur un site officiel ou auprès d'un professionnel.",
    "Il explique, mais il ne remplace pas un avocat, un comptable ou un médecin pour un cas précis."
  ] },
  { type: "exercice", titre: "À vous de jouer", textes: ["Choisissez un sujet qui vous fait peur."], phrase: "Explique-moi [le sujet] comme à une débutante, avec des exemples de photographe, une partie à la fois. Puis pose-moi trois questions pour vérifier." }
];

window.COURS["administratif"] = [
  { type: "marche", titre: "Comment ça marche", textes: [
    "Un courrier des impôts, de l'URSSAF ou d'une assurance est souvent écrit dans une langue compliquée. Claude le traduit en mots simples.",
    "Vous prenez le courrier en photo ou vous joignez le PDF. Claude explique : qui écrit, ce qui est demandé, avant quelle date, et ce qui arrive si on ne répond pas.",
    "Il peut ensuite préparer la réponse : un courrier, un mail, une réclamation, une demande de délai. Vous relisez, vous complétez, vous envoyez.",
    "Il peut aussi faire une liste des papiers à rassembler."
  ] },
  { type: "conversation", titre: "Un exemple pas à pas", textes: ["Anne reçoit un courrier qu'elle ne comprend pas."],
    echanges: [
      { qui: "vous", texte: "Voici la photo d'un courrier de l'URSSAF. Je ne comprends rien. Explique-moi simplement." },
      { qui: "claude", texte: "C'est un avis de régularisation : vos cotisations ont été recalculées avec votre revenu réel. On vous demande un complément. La date limite de paiement est indiquée en haut à droite." },
      { qui: "vous", texte: "Je ne peux pas tout payer d'un coup. Que faire ?" },
      { qui: "claude", texte: "Vous pouvez demander un échéancier, c'est-à-dire un paiement en plusieurs fois. Cela se fait en général depuis votre espace en ligne, par la messagerie. Il vaut mieux le demander avant la date limite." },
      { qui: "vous", texte: "Écris-moi le message." },
      { qui: "claude", texte: "Voici un message court et poli qui cite la référence du courrier, explique votre situation et propose un paiement en trois fois. Complétez les montants avant de l'envoyer." }
    ] },
  { type: "etapes", titre: "Comment faire", textes: ["Pour tout courrier officiel."],
    etapes: [
      { titre: "Photographier le courrier", texte: "Sur le téléphone, joignez la photo dans la conversation. Prenez toutes les pages, bien à plat." },
      { titre: "Demander l'explication", texte: "« Explique-moi ce courrier simplement : qui, quoi, quelle date limite. »" },
      { titre: "Demander les options", texte: "« Quelles sont mes possibilités ? »" },
      { titre: "Préparer la réponse", texte: "Demandez un courrier ou un message, avec la référence du dossier." },
      { titre: "Vérifier", texte: "Relisez les montants, les dates et les références avant d'envoyer." },
      { titre: "Noter la date", texte: "Demandez à Claude d'ajouter la date limite dans votre Google Agenda." }
    ] },
  { type: "reels", titre: "Chez Anne", textes: ["Un usage proche de ce qu'Anne fait déjà."],
    exemples: [
      { qui: "Anne", quoi: "Claude trie chaque jour les mails d'Anne. Les courriers administratifs repérés dans ce tri peuvent ensuite être expliqués et préparés de la même façon.", source: "Chez Anne" }
    ] },
  { type: "astuces", titre: "Les astuces des pros", textes: [], astuces: [
    "Cachez votre numéro de sécurité sociale ou fiscal sur la photo si ce n'est pas utile.",
    "Demandez toujours « quelle est la date limite ? ».",
    "Demandez un ton poli et factuel : c'est le plus efficace avec l'administration.",
    "Gardez une copie de chaque réponse envoyée."
  ] },
  { type: "limites", titre: "Ce qu'il faut savoir", textes: [
    "Claude peut mal lire un chiffre sur une photo floue. Vérifiez les montants.",
    "Les règles changent souvent. Pour une somme importante ou un litige, demandez confirmation à votre comptable ou à l'organisme.",
    "Claude n'envoie rien sans votre accord."
  ] },
  { type: "exercice", titre: "À vous de jouer", textes: ["Prenez le dernier courrier officiel reçu, même sans souci."], phrase: "Voici un courrier que j'ai reçu. Explique-le simplement : qui l'envoie, ce qui est demandé, la date limite, et ce que je dois faire." }
];

window.COURS["avis"] = [
  { type: "marche", titre: "Comment ça marche", textes: [
    "Lire cent avis un par un, c'est long, et on retient surtout le plus gentil ou le plus méchant. Claude peut tout lire d'un coup et faire ressortir ce qui revient souvent.",
    "Vous lui donnez vos avis Google, les mails de vos clients, ou les réponses à un questionnaire Tally. Il classe : ce qui plaît, ce qui déçoit, les demandes répétées.",
    "Il peut compter combien de personnes parlent de chaque sujet, et citer des phrases exactes comme preuve.",
    "Ensuite, il aide à agir : modifier une offre, répondre aux avis, écrire une page de questions fréquentes."
  ] },
  { type: "conversation", titre: "Un exemple pas à pas", textes: ["Anne a envoyé un questionnaire de satisfaction aux élèves de l'École de Malet."],
    echanges: [
      { qui: "vous", texte: "Voici les réponses à mon questionnaire Tally. Qu'est-ce qui plaît et qu'est-ce qui déçoit ?" },
      { qui: "claude", texte: "Ce qui plaît le plus : les exercices pratiques et votre disponibilité. Ce qui déçoit : le manque de supports écrits à garder, cité plusieurs fois." },
      { qui: "vous", texte: "Donne-moi les phrases exactes sur les supports." },
      { qui: "claude", texte: "Voici les citations exactes des élèves concernés, avec la date de leur réponse." },
      { qui: "vous", texte: "Que me proposes-tu ?" },
      { qui: "claude", texte: "Une fiche résumé à la fin de chaque module. C'est peu de travail : je peux les préparer à partir de vos cours, et vous les relisez." }
    ] },
  { type: "etapes", titre: "Comment faire", textes: ["Les chiffres et citations viennent toujours de vos vraies réponses."],
    etapes: [
      { titre: "Rassembler les avis", texte: "Copiez vos avis, exportez les réponses Tally ou demandez à Claude de les récupérer avec l'outil Tally relié." },
      { titre: "Les donner à Claude", texte: "Collez le texte ou joignez le fichier." },
      { titre: "Demander les grandes tendances", texte: "« Qu'est-ce qui plaît, déçoit, revient le plus ? »" },
      { titre: "Demander des preuves", texte: "« Cite les phrases exactes. » Ainsi vous vérifiez." },
      { titre: "Passer à l'action", texte: "Demandez trois améliorations simples." },
      { titre: "Répondre", texte: "Demandez des brouillons de réponse aux avis, à relire avant de publier." }
    ] },
  { type: "reels", titre: "Ils l'ont fait", textes: ["Une entreprise qui analyse des avis avec Claude."],
    exemples: [
      { qui: "Local Falcon", quoi: "Cette entreprise aide les commerces à mieux apparaître sur Google. Elle utilise Claude pour analyser les avis clients en masse. Selon l'étude de cas, ses clients gagnent plus de 20 heures par mois sur ce travail.", source: "anthropic.com" }
    ] },
  { type: "astuces", titre: "Les astuces des pros", textes: [], astuces: [
    "Demandez aussi ce que personne ne dit mais qu'on aurait pu attendre.",
    "Comparez les avis de cette année avec ceux de l'an dernier.",
    "Demandez un tableau : sujet, nombre de mentions, exemple.",
    "Remerciez les avis positifs avec une réponse personnalisée, pas un modèle."
  ] },
  { type: "limites", titre: "Ce qu'il faut savoir", textes: [
    "Avec peu d'avis, les tendances ne veulent pas dire grand-chose.",
    "Claude peut mal comprendre l'ironie. Vérifiez avec les citations.",
    "Les avis contiennent des données personnelles : ne les publiez pas sans accord."
  ] },
  { type: "exercice", titre: "À vous de jouer", textes: ["Copiez vos dix derniers avis Google ou messages de clients."], phrase: "Voici des avis de mes clients. Dis-moi ce qui plaît, ce qui déçoit et ce qui revient le plus, avec les phrases exactes." }
];

window.COURS["petitsoutils"] = [
  { type: "marche", titre: "Comment ça marche", textes: [
    "Certaines tâches sont longues et répétitives : renommer 300 photos, les réduire pour le web, créer les mêmes dossiers pour chaque client. Claude peut écrire un petit programme qui le fait en un clic.",
    "Vous n'avez pas besoin de savoir programmer. Vous décrivez ce que vous voulez en français. Avec Claude Code dans l'appli de bureau, Claude peut même créer le programme sur votre ordinateur et le lancer.",
    "Un programme, c'est simplement une liste d'instructions que l'ordinateur suit. Une fois créé, il resservira chaque fois.",
    "On peut aller plus loin : de vraies applis pour le téléphone."
  ] },
  { type: "conversation", titre: "Un exemple pas à pas", textes: ["Anne rentre d'un mariage avec 800 photos."],
    echanges: [
      { qui: "vous", texte: "Dans le dossier Mariage Dupont, renomme toutes les photos avec la date et un numéro, par exemple 2026-10-12_001.jpg." },
      { qui: "claude", texte: "Je vois 812 photos. Je lis la date de prise de vue dans chaque photo. Avant de renommer, voici les cinq premiers noms. Je continue ?" },
      { qui: "vous", texte: "Oui. Et fais aussi une copie de chaque photo en petit pour le web." },
      { qui: "claude", texte: "C'est fait : les originaux sont renommés, et un dossier « web » contient les copies réduites à 2 000 pixels de large." },
      { qui: "vous", texte: "Garde ce programme pour les prochains mariages." },
      { qui: "claude", texte: "Je l'ai enregistré. La prochaine fois, dites simplement « prépare le dossier du mariage » et je le relance." }
    ] },
  { type: "etapes", titre: "Comment faire", textes: ["Sur l'ordinateur, avec l'appli Claude de bureau."],
    etapes: [
      { titre: "Repérer une tâche répétitive", texte: "Pensez à ce que vous faites souvent, à la main, de la même façon." },
      { titre: "Ouvrir Claude Code", texte: "Dans l'appli Claude de bureau, ouvrez une session de code sur le dossier concerné." },
      { titre: "Décrire le résultat", texte: "Dites ce que vous voulez obtenir, avec un exemple." },
      { titre: "Demander un essai", texte: "Demandez d'abord un test sur quelques fichiers seulement." },
      { titre: "Vérifier", texte: "Regardez le résultat avant de lancer sur tout le dossier." },
      { titre: "Garder l'outil", texte: "Demandez d'enregistrer le programme pour la prochaine fois." }
    ] },
  { type: "reels", titre: "Chez Anne", textes: ["Anne l'a déjà fait, en grand."],
    exemples: [
      { qui: "Anne", quoi: "Sans savoir programmer, Anne a fait créer par Claude plusieurs applis Android : Polski pour apprendre le polonais, Santé de Sabi, École de Malet et cette appli Cours Claude.", source: "Chez Anne" }
    ] },
  { type: "astuces", titre: "Les astuces des pros", textes: [], astuces: [
    "Travaillez toujours sur une copie la première fois.",
    "Demandez à Claude d'expliquer en une phrase ce que fait l'outil.",
    "Donnez un nom clair à chaque outil pour le retrouver.",
    "Notez vos outils dans Obsidian avec la phrase pour les relancer."
  ] },
  { type: "limites", titre: "Ce qu'il faut savoir", textes: [
    "Un programme peut faire une erreur sur beaucoup de fichiers à la fois. Gardez une sauvegarde.",
    "Claude demande votre accord avant les actions importantes : lisez avant d'accepter.",
    "Sur le téléphone seul, Claude ne peut pas toucher aux fichiers de votre ordinateur."
  ] },
  { type: "exercice", titre: "À vous de jouer", textes: ["Sur l'ordinateur, dans l'appli Claude de bureau."], phrase: "Crée-moi un outil qui fabrique, pour chaque nouveau client, un dossier avec les sous-dossiers Bruts, Retouches, Web et Factures." }
];

window.COURS["distance"] = [
  { type: "marche", titre: "Comment ça marche", textes: [
    "Certains travaux sont longs : préparer cinquante visuels, trier des centaines de fichiers, créer une appli. Vous pouvez les lancer sur l'ordinateur et partir.",
    "Claude continue seul sur l'ordinateur, qui doit rester allumé. Depuis l'appli Claude du téléphone, vous voyez où il en est, vous répondez à ses questions ou vous donnez une nouvelle consigne.",
    "Anthropic a ajouté une fonction de contrôle à distance pour Claude Code : la session tourne sur l'ordinateur, et on la pilote depuis le téléphone.",
    "Plusieurs conversations peuvent travailler en même temps, chacune sur son projet."
  ] },
  { type: "conversation", titre: "Un exemple pas à pas", textes: ["Anne lance un travail avant un shooting."],
    echanges: [
      { qui: "vous", texte: "Prépare les visuels Canva des dix derniers témoignages Tally pendant que je suis en shooting. Pose-moi tes questions, je répondrai du téléphone." },
      { qui: "claude", texte: "Je commence. J'ai trouvé dix témoignages. Je vous préviens quand il y aura quelque chose à valider." },
      { qui: "claude", texte: "Question depuis l'ordinateur : un témoignage est très long. Je le coupe en deux visuels ou je garde une seule image avec un texte plus petit ?" },
      { qui: "vous", texte: "Coupe en deux." },
      { qui: "claude", texte: "C'est fait. Les dix visuels sont prêts dans Canva, dans le dossier à valider. Rien n'est publié." }
    ] },
  { type: "etapes", titre: "Comment faire", textes: ["L'ordinateur doit rester allumé et connecté à internet."],
    etapes: [
      { titre: "Lancer sur l'ordinateur", texte: "Ouvrez une conversation dans l'appli Claude de bureau et décrivez tout le travail." },
      { titre: "Donner tout ce qu'il faut", texte: "Fichiers, consignes, ce qu'il peut faire seul et ce qui demande votre accord." },
      { titre: "Activer la suite sur téléphone", texte: "Pour Claude Code, la fonction de contrôle à distance permet de retrouver la session dans l'appli du téléphone." },
      { titre: "Laisser l'ordinateur allumé", texte: "Empêchez la mise en veille pendant le travail." },
      { titre: "Suivre depuis le téléphone", texte: "Ouvrez l'appli Claude et retrouvez la conversation dans la liste." },
      { titre: "Vérifier au retour", texte: "Regardez le résultat sur grand écran avant de valider." }
    ] },
  { type: "reels", titre: "Ils l'ont fait", textes: ["Une fonction officielle, et l'usage d'Anne."],
    exemples: [
      { qui: "Anthropic (Remote Control)", quoi: "Anthropic a lancé en 2026 une fonction qui permet de piloter depuis le téléphone une session Claude Code qui tourne sur l'ordinateur. Les fichiers restent sur l'ordinateur.", source: "code.claude.com" },
      { qui: "Anne", quoi: "Anne fait déjà travailler plusieurs conversations Claude en parallèle sur ses projets, et utilise l'appli Claude sur son Samsung.", source: "Chez Anne" }
    ] },
  { type: "astuces", titre: "Les astuces des pros", textes: [], astuces: [
    "Dites clairement ce qui doit attendre votre accord : publier, envoyer, supprimer.",
    "Demandez un résumé à la fin du travail.",
    "Donnez une seule grosse tâche par conversation.",
    "Branchez l'ordinateur portable sur secteur."
  ] },
  { type: "limites", titre: "Ce qu'il faut savoir", textes: [
    "Si l'ordinateur s'éteint ou perd internet, le travail s'arrête.",
    "Claude peut rester bloqué en attendant votre réponse : jetez un œil au téléphone de temps en temps.",
    "Certaines actions demandent toujours votre accord, même à distance."
  ] },
  { type: "exercice", titre: "À vous de jouer", textes: ["Sur l'ordinateur, avant de partir."], phrase: "Pendant mon absence, fais [le travail]. Ne publie et n'envoie rien. Pose-moi tes questions, je répondrai depuis le téléphone, et fais-moi un résumé à la fin." }
];

window.COURS["verifier"] = [
  { type: "marche", titre: "Comment ça marche", textes: [
    "Une information circule, une offre semble trop belle, un mail paraît bizarre. Claude peut vous aider à savoir si c'est fiable.",
    "Avec la recherche web, Claude cherche sur internet et donne les sources de ce qu'il dit. Vous pouvez cliquer pour vérifier vous-même.",
    "Pour un mail ou un message suspect, il repère les signes d'arnaque : adresse d'envoi étrange, urgence, demande de mot de passe ou de paiement, fautes, lien qui ne mène pas au bon site.",
    "Il distingue ce qui est sûr, ce qui est probable et ce qui est inconnu."
  ] },
  { type: "conversation", titre: "Un exemple pas à pas", textes: ["Anne reçoit un mail inquiétant."],
    echanges: [
      { qui: "vous", texte: "J'ai reçu ce mail qui dit que mon compte Instagram sera supprimé dans 24 heures si je ne clique pas sur le lien. C'est vrai ?" },
      { qui: "claude", texte: "C'est très probablement une arnaque. Signes : l'urgence, l'adresse d'envoi qui n'est pas un domaine officiel de Meta, et un lien vers un site au nom étrange. Ne cliquez pas." },
      { qui: "vous", texte: "Comment vérifier pour être sûre ?" },
      { qui: "claude", texte: "Ouvrez l'appli Instagram directement, sans passer par le mail. Dans les paramètres, Instagram montre les mails qu'il vous a vraiment envoyés récemment. Si ce mail n'y est pas, c'est faux." },
      { qui: "vous", texte: "Et cette info : un photographe dit qu'on n'a plus le droit de photographier dans la rue." },
      { qui: "claude", texte: "J'ai cherché : je ne trouve aucune loi récente de ce type. Voici les sources. Ce qui existe, c'est le droit à l'image pour la diffusion, pas l'interdiction de photographier." }
    ] },
  { type: "etapes", titre: "Comment faire", textes: ["À faire avant de cliquer, payer ou partager."],
    etapes: [
      { titre: "Ne pas cliquer", texte: "Ne cliquez sur aucun lien et ne répondez pas avant de vérifier." },
      { titre: "Montrer le message à Claude", texte: "Faites une capture d'écran ou copiez le texte, avec l'adresse de l'expéditeur." },
      { titre: "Demander l'avis", texte: "« Est-ce fiable ? Quels sont les signes ? »" },
      { titre: "Demander les sources", texte: "Pour une information, demandez « cherche sur internet et donne tes sources »." },
      { titre: "Vérifier vous-même", texte: "Ouvrez une ou deux sources pour voir si elles disent bien ça." },
      { titre: "Agir", texte: "Supprimez, signalez, ou passez par le site officiel." }
    ] },
  { type: "reels", titre: "Ils l'ont fait", textes: ["Une fonction officielle de Claude."],
    exemples: [
      { qui: "Anthropic (recherche web)", quoi: "Depuis 2025, Claude peut chercher sur internet et cite directement ses sources, pour qu'on puisse vérifier les informations soi-même. La fonction est disponible dans tous les forfaits.", source: "anthropic.com" }
    ] },
  { type: "astuces", titre: "Les astuces des pros", textes: [], astuces: [
    "Demandez « quel est ton degré de certitude ? ».",
    "Préférez les sources officielles : sites en .gouv.fr, organismes, journaux reconnus.",
    "Pour une offre, demandez de chercher le nom de l'entreprise avec le mot « arnaque ».",
    "Ne donnez jamais vos mots de passe ou codes, même si un message le demande."
  ] },
  { type: "limites", titre: "Ce qu'il faut savoir", textes: [
    "Claude peut se tromper ou mal résumer une source. Ouvrez les liens importants.",
    "Une arnaque très bien faite peut lui échapper. Dans le doute, passez toujours par le site ou l'appli officielle.",
    "Pour une information très récente, il peut ne rien trouver encore."
  ] },
  { type: "exercice", titre: "À vous de jouer", textes: ["Prenez le dernier mail ou message un peu étrange que vous avez reçu."], phrase: "Voici un message que j'ai reçu. Est-ce fiable ? Liste les signes d'arnaque éventuels et dis-moi comment vérifier." }
];
