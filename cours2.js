window.COURS = window.COURS || {};

window.COURS["jeuderole"] = [
  { type: "marche", titre: "Ce que ça fait", textes: [
    "Claude joue une personne : client, journaliste, jury.",
    "Vous lui donnez son rôle, ce qu'elle veut et son niveau de difficulté. Vous lui répondez comme à la vraie personne.",
    "Vous pouvez recommencer autant de fois que vous voulez.",
    "Quand vous dites « stop », Claude sort du rôle et fait un retour : ce qui convainc, ce qui est faible, les phrases à garder.",
    "Sur le téléphone, le mode vocal de l'appli Claude permet de le faire à voix haute."
  ] },
  { type: "conversation", titre: "Exemple", textes: ["Une entreprise trouve le devis d'un reportage photo trop cher."],
    echanges: [
      { qui: "vous", texte: "Joue le rôle d'une responsable communication d'une PME. Tu veux un reportage photo de tes équipes, mais mon devis de 1 200 euros te paraît trop cher. Sois polie mais ferme. Ne sors pas du rôle avant que je dise « stop »." },
      { qui: "claude", texte: "Bonjour Anne. Nous avons reçu une autre proposition à 700 euros. Qu'est-ce qui justifie une telle différence ?" },
      { qui: "vous", texte: "Mon tarif comprend la préparation, une demi-journée sur place, la retouche de chaque photo et les droits d'utilisation pour vos réseaux et votre site." },
      { qui: "claude", texte: "Les droits, on ne les a jamais payés à part. Et la retouche, est-ce nécessaire pour des photos d'équipe ?" },
      { qui: "vous", texte: "Stop. Fais-moi un retour sur mes réponses." },
      { qui: "claude", texte: "Vous listez ce qui est inclus, c'est bien. Il manque le résultat pour elle : des photos qui donnent envie de travailler chez eux. Demandez aussi ce que comprend l'offre à 700 euros au lieu de vous justifier." }
    ] },
  { type: "etapes", titre: "Comment faire", textes: ["Durée : dix à vingt minutes."],
    etapes: [
      { titre: "Ouvrir une nouvelle conversation", texte: "Sur l'ordinateur ou le téléphone. Claude ne mélange pas avec autre chose." },
      { titre: "Décrire le rôle", texte: "Qui il joue, ce que cette personne veut, ce qui l'inquiète, son caractère : pressée, méfiante, sympathique." },
      { titre: "Donner le cadre", texte: "Rendez-vous, appel ou interview. Les vrais chiffres si besoin, comme votre tarif." },
      { titre: "Fixer la règle de sortie", texte: "Écrivez : « Reste dans ton rôle jusqu'à ce que je dise stop. » Sinon Claude commente trop tôt." },
      { titre: "Répondre comme en vrai", texte: "Écrivez ou dites vos réponses sans trop les préparer." },
      { titre: "Demander le retour", texte: "Dites « stop », puis demandez ce qui a marché, ce qui était faible et une meilleure formulation." },
      { titre: "Recommencer", texte: "Demandez de rejouer la scène plus difficile. Comparez vos réponses." }
    ] },
  { type: "reels", titre: "Ils l'ont fait", textes: [],
    exemples: [
      { qui: "Yoodli", quoi: "Plateforme d'entraînement : Claude joue des clients et des acheteurs pour faire répéter les commerciaux. Selon l'étude de cas, les vendeurs qui s'entraînent au moins trois fois par semaine signent 23 % de contrats en plus.", source: "claude.com" }
    ] },
  { type: "astuces", titre: "Astuces", textes: [], astuces: [
    "Demandez trois niveaux : facile, normal, très difficile.",
    "Donnez les vraies objections déjà entendues.",
    "À la fin, demandez une liste de phrases prêtes pour le vrai rendez-vous.",
    "Utilisez le mode vocal pour vous entraîner à parler."
  ] },
  { type: "limites", titre: "Limites", textes: [
    "Claude invente la réaction : un vrai client peut réagir autrement.",
    "Il est souvent trop gentil. Demandez-lui d'être plus dur."
  ] },
  { type: "exercice", titre: "À vous", textes: ["Votre prochaine discussion de tarif."], phrase: "Joue un client qui trouve mon tarif de reportage photo trop cher. Sois ferme. Reste dans ton rôle jusqu'à ce que je dise stop, puis fais-moi un retour." }
];

window.COURS["contradicteur"] = [
  { type: "marche", titre: "Ce que ça fait", textes: [
    "Claude cherche tout ce qui peut rater dans une idée : prix, public, temps, concurrence, risques juridiques.",
    "Par défaut il encourage. Il faut écrire : « Trouve tout ce qui peut rater. »",
    "Il peut prendre plusieurs points de vue : client méfiant, concurrent, banquier, comptable.",
    "Vous obtenez une liste de risques. Vous décidez lesquels sont sérieux."
  ] },
  { type: "conversation", titre: "Exemple", textes: ["Une formation en ligne pour l'École de Malet."],
    echanges: [
      { qui: "vous", texte: "J'ai envie de lancer une formation en ligne à 290 euros sur la lumière naturelle en portrait. Sois l'avocat du diable : trouve tout ce qui peut rater." },
      { qui: "claude", texte: "Un : beaucoup de vidéos gratuites existent sur ce sujet, qu'est-ce qui justifie 290 euros ? Deux : qui achète, débutants ou pros ? Trois : le temps de tournage et de montage. Quatre : comment les gens vont la découvrir." },
      { qui: "vous", texte: "Le point quatre m'inquiète. Que ferait un concurrent à ma place ?" },
      { qui: "claude", texte: "Un petit module gratuit pour récolter des adresses mail, puis la vente de la formation complète à ces personnes. Des avant-après d'élèves." },
      { qui: "vous", texte: "Maintenant classe les risques du plus grave au moins grave, avec une solution pour chacun." },
      { qui: "claude", texte: "1. Visibilité : une mini-formation gratuite. 2. Prix : ajouter une correction personnalisée de photos. 3. Temps : tourner un seul module pour tester." }
    ] },
  { type: "etapes", titre: "Comment faire", textes: ["Avant un projet, un prix ou une annonce."],
    etapes: [
      { titre: "Décrire le projet", texte: "Quoi, pour qui, à quel prix, quand." },
      { titre: "Demander l'attaque", texte: "« Sois l'avocat du diable. Ne sois pas gentil. Trouve tout ce qui peut rater. »" },
      { titre: "Changer de regard", texte: "« Et du point de vue d'un client ? d'un concurrent ? d'un comptable ? »" },
      { titre: "Faire trier", texte: "Classer les risques du plus grave au moins grave." },
      { titre: "Chercher les parades", texte: "Une solution simple pour chaque risque important." },
      { titre: "Décider", texte: "Gardez ce qui s'applique à votre métier." }
    ] },
  { type: "reels", titre: "Chez Anne", textes: [],
    exemples: [
      { qui: "Anne", quoi: "Pour ses applis Android, comme Polski ou Santé de Sabi, Anne fait vérifier par Claude ce qui ne marche pas. Même méthode pour une idée : la faire critiquer avant de la lancer.", source: "Chez Anne" }
    ] },
  { type: "astuces", titre: "Astuces", textes: [], astuces: [
    "Écrivez « ne me flatte pas ».",
    "Demandez « quelle est la question que je n'ai pas envie qu'on me pose ? ».",
    "Faites-le dans une conversation neuve.",
    "Demandez ensuite les trois meilleures raisons de le faire quand même."
  ] },
  { type: "limites", titre: "Limites", textes: [
    "Claude ne connaît pas votre clientèle. Certaines critiques ne s'appliquent pas.",
    "Il trouve des problèmes à tout. Regardez les deux ou trois risques les plus graves."
  ] },
  { type: "exercice", titre: "À vous", textes: ["Un projet en cours."], phrase: "Voici mon projet : [décrivez-le]. Sois l'avocat du diable, ne me flatte pas. Trouve tout ce qui peut rater, puis classe les risques du plus grave au moins grave." }
];

window.COURS["decider"] = [
  { type: "marche", titre: "Ce que ça fait", textes: [
    "Claude liste les options, avec pour chacune le coût, le gain et le risque.",
    "Il fait un tableau avec vos critères (argent, temps, plaisir, risque) et note chaque option.",
    "Il calcule : par exemple, combien de séances pour rembourser un achat.",
    "Il pose des questions : « Laquelle regretteriez-vous dans un an ? »",
    "Vous décidez."
  ] },
  { type: "conversation", titre: "Exemple", textes: ["Acheter ou louer un objectif photo."],
    echanges: [
      { qui: "vous", texte: "J'hésite entre acheter un objectif à 2 000 euros ou continuer à en louer un à 60 euros par jour quand j'en ai besoin. Je m'en sers environ deux jours par mois. Aide-moi à décider." },
      { qui: "claude", texte: "La location coûte environ 1 440 euros par an. L'achat est remboursé en un peu moins d'un an et demi. Combien de temps comptez-vous le garder ?" },
      { qui: "vous", texte: "Au moins cinq ans. Mais j'ai peur d'avoir moins de clients." },
      { qui: "claude", texte: "Avec deux fois moins d'usage, l'achat est rentable en un peu moins de trois ans. Le vrai risque est la trésorerie au moment de l'achat." },
      { qui: "vous", texte: "Fais-moi un tableau récapitulatif." },
      { qui: "claude", texte: "Critères : coût sur cinq ans, souplesse, disponibilité le jour J, risque. L'achat gagne sur le coût et la disponibilité, la location sur la souplesse. Si la trésorerie le permet : achat." }
    ] },
  { type: "etapes", titre: "Comment faire", textes: [],
    etapes: [
      { titre: "Poser la question", texte: "En une phrase : « J'hésite entre A et B. »" },
      { titre: "Donner les chiffres", texte: "Prix, durées, fréquences. Plus c'est précis, plus le calcul est juste." },
      { titre: "Dire ce qui compte", texte: "Par exemple : gagner du temps, garder de la liberté, ne pas prendre de risque." },
      { titre: "Demander un tableau", texte: "Options en colonnes, critères en lignes." },
      { titre: "Tester le pire cas", texte: "« Et si ça se passe moins bien que prévu ? »" },
      { titre: "Choisir", texte: "Claude ne décide pas à votre place." }
    ] },
  { type: "astuces", titre: "Astuces", textes: [], astuces: [
    "Demandez à Claude de vous poser des questions avant de répondre.",
    "Demandez « Y a-t-il une troisième voie ? ».",
    "Demandez le pire et le meilleur cas pour chaque option.",
    "Notez la décision et ses raisons dans Obsidian."
  ] },
  { type: "limites", titre: "Limites", textes: [
    "Un chiffre faux donne une conclusion fausse.",
    "Décision juridique, fiscale ou médicale importante : Claude prépare les questions, un professionnel donne l'avis."
  ] },
  { type: "exercice", titre: "À vous", textes: ["Une décision que vous repoussez."], phrase: "J'hésite entre [option A] et [option B]. Pose-moi d'abord trois questions, puis fais-moi un tableau avec le pour, le contre et le coût de chaque option." }
];

window.COURS["idees"] = [
  { type: "marche", titre: "Ce que ça fait", textes: [
    "Claude propose beaucoup d'idées vite : noms, thèmes de séance, titres, cadeaux clients.",
    "Méthode en deux temps : demander 20 ou 30 idées, puis faire développer les trois meilleures.",
    "Sans contexte (style, public, budget), les idées sont banales."
  ] },
  { type: "conversation", titre: "Exemple", textes: ["Une nouvelle série de posts pour Tabous Cathos."],
    echanges: [
      { qui: "vous", texte: "Pour mon compte Instagram Tabous Cathos, qui publie des témoignages, donne-moi 20 idées de séries de posts en plus des témoignages. Mélange idées sages et idées osées." },
      { qui: "claude", texte: "Par exemple : « Ce qu'on m'a dit au catéchisme », questions-réponses avec un théologien, chiffres clés en grand format, « Un mot, une histoire », sondages en story…" },
      { qui: "vous", texte: "J'aime « Un mot, une histoire ». Développe-la." },
      { qui: "claude", texte: "Chaque post part d'un mot fort, comme « pureté » ou « péché ». Image 1 : le mot en grand. Images suivantes : un court extrait de témoignage. Dernière image : une question aux lecteurs." },
      { qui: "vous", texte: "Donne-moi les dix premiers mots." },
      { qui: "claude", texte: "Pureté, péché, honte, silence, pardon, obéissance, corps, secret, confession, liberté. Commencez par « silence »." }
    ] },
  { type: "etapes", titre: "Comment faire", textes: ["Durée : cinq minutes."],
    etapes: [
      { titre: "Donner le sujet", texte: "Un nom, un thème, un cadeau, un titre." },
      { titre: "Donner le contexte", texte: "Pour qui, votre style, votre budget, ce que vous n'aimez pas." },
      { titre: "Demander un nombre", texte: "20 ou 30 idées, sages et folles mélangées." },
      { titre: "Choisir", texte: "Deux ou trois idées qui plaisent, même à moitié." },
      { titre: "Creuser", texte: "Développer, mélanger deux idées, demander des variantes." },
      { titre: "Passer à l'action", texte: "Demander les premières étapes concrètes." }
    ] },
  { type: "reels", titre: "Chez Anne", textes: [],
    exemples: [
      { qui: "Anne", quoi: "Pour les visuels Tabous Cathos créés dans Canva à partir des témoignages Tally, Claude propose mises en page et titres. Anne choisit et fait ajuster.", source: "Chez Anne" }
    ] },
  { type: "astuces", titre: "Astuces", textes: [], astuces: [
    "Demandez des idées « que personne n'aurait osé proposer ».",
    "Dites ce que vous n'aimez pas.",
    "Demandez de mélanger deux idées.",
    "Gardez les idées non utilisées dans une note."
  ] },
  { type: "limites", titre: "Limites", textes: [
    "Les premières idées sont les plus évidentes. Demandez-en d'autres.",
    "Nom de marque : vérifiez qu'il n'est pas déjà pris ou déposé."
  ] },
  { type: "exercice", titre: "À vous", textes: ["Cadeaux clients de fin d'année."], phrase: "Je suis photographe. Donne-moi 20 idées de petits cadeaux pour remercier mes clients, budget 10 euros chacun, des sages et des originales." }
];

window.COURS["style"] = [
  { type: "marche", titre: "Ce que ça fait", textes: [
    "Sans exemple, Claude écrit de façon neutre.",
    "Avec quelques-uns de vos textes (mails, légendes, article), il repère votre ton, votre humour, la longueur de vos phrases, vos mots.",
    "Deux façons : coller vos exemples au début de la conversation, ou créer un style personnalisé dans l'appli Claude et le choisir quand vous écrivez.",
    "Claude fait le brouillon. Vous relisez et ajustez."
  ] },
  { type: "conversation", titre: "Exemple", textes: ["Légendes Instagram."],
    echanges: [
      { qui: "vous", texte: "Voici cinq de mes légendes Instagram. Étudie mon style : ton, humour, longueur, titres." },
      { qui: "claude", texte: "Titre court en majuscules, autodérision, phrases courtes, chute drôle, pas d'identification d'autres comptes." },
      { qui: "vous", texte: "Écris une légende dans ce style pour une photo de mariage sous la pluie." },
      { qui: "claude", texte: "MARIÉS, MOUILLÉS. Ils voulaient du soleil. Ils ont eu mieux : un parapluie, un fou rire et zéro brushing. Le bonheur ne craint pas l'eau." },
      { qui: "vous", texte: "Bien, mais un peu moins poétique à la fin." },
      { qui: "claude", texte: "MARIÉS, MOUILLÉS. Ils voulaient du soleil. Ils ont eu un parapluie, un fou rire et zéro brushing. Le coiffeur pleure encore." }
    ] },
  { type: "etapes", titre: "Comment faire", textes: [],
    etapes: [
      { titre: "Rassembler vos textes", texte: "Trois à dix textes qui vous ressemblent." },
      { titre: "Les donner à Claude", texte: "Collez-les ou joignez-les en fichier." },
      { titre: "Demander l'analyse", texte: "« Décris mon style en quelques points. » Corrigez ce qui est faux." },
      { titre: "Enregistrer le style", texte: "Dans les réglages de style de l'appli, créez un style personnalisé avec ces exemples." },
      { titre: "Demander un texte", texte: "Donnez le sujet : mail, légende, présentation." },
      { titre: "Ajuster", texte: "« plus court », « moins sérieux », « sans ce mot »." }
    ] },
  { type: "reels", titre: "Ils l'ont fait", textes: [],
    exemples: [
      { qui: "Anthropic (fonction Styles)", quoi: "Depuis fin 2024, l'appli Claude permet de créer un style personnalisé à partir d'exemples de vos textes.", source: "anthropic.com" },
      { qui: "Anne", quoi: "Les légendes Instagram d'Anne suivent ses règles données à Claude : son humour, titres en majuscules, jamais d'identification d'autres comptes.", source: "Chez Anne" }
    ] },
  { type: "astuces", titre: "Astuces", textes: [], astuces: [
    "Donnez aussi un exemple de ce que vous ne voulez pas.",
    "Un style par usage : mails clients, Instagram.",
    "Demandez trois versions et combinez.",
    "Relisez à voix haute."
  ] },
  { type: "limites", titre: "Limites", textes: [
    "Claude peut exagérer vos tics d'écriture.",
    "Il peut se tromper sur un fait ou une date. Vérifiez avant de publier."
  ] },
  { type: "exercice", titre: "À vous", textes: ["Copiez trois de vos dernières légendes avant d'envoyer."], phrase: "Voici trois de mes légendes. Décris mon style en quelques points, puis écris une légende dans ce style pour une photo de portrait en studio." }
];

window.COURS["tableaux"] = [
  { type: "marche", titre: "Ce que ça fait", textes: [
    "Claude lit les fichiers de chiffres : export de banque, Excel, CSV, liste de ventes.",
    "Il calcule avec un petit programme qu'il lance lui-même : les résultats sont calculés, pas devinés.",
    "Il fait des graphiques et crée un vrai fichier Excel à télécharger.",
    "Il nettoie : doublons, catégories, dates mal écrites.",
    "Questions possibles : « Quel mois a le mieux marché ? », « Combien j'ai dépensé en matériel ? »"
  ] },
  { type: "conversation", titre: "Exemple", textes: ["Bilan d'une année au studio. Chiffres imaginaires."],
    echanges: [
      { qui: "vous", texte: "Voici l'export de mes factures 2026 en fichier Excel. Quels sont mes trois meilleurs mois ?" },
      { qui: "claude", texte: "142 factures lues. Juin, septembre, mai. Juin fait 16 % du chiffre d'affaires de l'année, surtout grâce aux mariages." },
      { qui: "vous", texte: "Fais un graphique par type de prestation." },
      { qui: "claude", texte: "Mariages 45 %, portraits 25 %, formations 20 %, entreprises 10 %." },
      { qui: "vous", texte: "Crée-moi un fichier Excel avec le détail par mois." },
      { qui: "claude", texte: "Fichier prêt : un onglet par trimestre et un onglet récapitulatif avec les formules de total." }
    ] },
  { type: "etapes", titre: "Comment faire", textes: [],
    etapes: [
      { titre: "Exporter vos chiffres", texte: "Depuis la banque ou le logiciel de factures : fichier Excel ou CSV." },
      { titre: "Joindre le fichier", texte: "Trombone ou bouton plus dans la conversation." },
      { titre: "Vérifier la lecture", texte: "« Résume ce que contient ce fichier. »" },
      { titre: "Poser vos questions", texte: "Une à la fois." },
      { titre: "Demander un graphique", texte: "« Fais un graphique. » Il s'affiche dans la conversation." },
      { titre: "Récupérer un fichier", texte: "« Crée-moi un fichier Excel. »" }
    ] },
  { type: "reels", titre: "Ils l'ont fait", textes: [],
    exemples: [
      { qui: "Anthropic (création de fichiers)", quoi: "Depuis 2025, Claude crée et modifie de vrais fichiers Excel, Word, PowerPoint et PDF, avec des formules qui fonctionnent.", source: "anthropic.com" }
    ] },
  { type: "astuces", titre: "Astuces", textes: [], astuces: [
    "Enlevez les informations inutiles ou sensibles avant d'envoyer.",
    "Demandez comment un chiffre a été calculé.",
    "Joignez deux fichiers pour comparer deux années.",
    "Demandez un modèle de devis avec vos tarifs."
  ] },
  { type: "limites", titre: "Limites", textes: [
    "Vérifiez un ou deux chiffres à la main, surtout avant de les donner au comptable.",
    "Déclaration d'impôts : Claude aide à préparer, ne remplace pas l'expert-comptable.",
    "Fichiers très gros ou mal rangés : lecture moins fiable. Commencez simple."
  ] },
  { type: "exercice", titre: "À vous", textes: ["Joignez un relevé de compte de trois mois."], phrase: "Voici mon relevé. Range mes dépenses par catégorie et dis-moi où je dépense le plus. Fais un graphique." }
];

window.COURS["formuler"] = [
  { type: "marche", titre: "Ce que ça fait", textes: [
    "Une information manquante, Claude la devine, souvent de façon trop générale.",
    "Une bonne demande dit : pour qui, pourquoi, avec quel exemple, sous quelle forme.",
    "Exemple : « Pour mes élèves débutants, pour qu'ils révisent, comme cette fiche, en une page. »",
    "Ajoutez : « Pose-moi d'abord les questions qui te manquent. »",
    "Résultat raté : dites ce qui ne va pas, Claude corrige. Inutile de tout recommencer."
  ] },
  { type: "conversation", titre: "Exemple", textes: ["La même demande, mal puis bien formulée."],
    echanges: [
      { qui: "vous", texte: "Écris un mail pour une cliente." },
      { qui: "claude", texte: "Bonjour Madame, je me permets de revenir vers vous… (mail général, sans rapport avec votre situation)." },
      { qui: "vous", texte: "Recommence. C'est pour une cliente de mariage qui n'a pas payé le solde de 600 euros depuis un mois. Ton aimable mais clair. Court. Pose-moi d'abord les questions qui te manquent." },
      { qui: "claude", texte: "Date du mariage ? Déjà relancée ? Faut-il rappeler que les photos en haute définition seront envoyées après le paiement ?" },
      { qui: "vous", texte: "Mariage le 12 octobre, pas encore relancé, et oui pour les photos." },
      { qui: "claude", texte: "Mail de cinq lignes : rappel du solde, moyens de paiement, envoi des photos dès réception." }
    ] },
  { type: "etapes", titre: "Comment faire", textes: [],
    etapes: [
      { titre: "Dire le but", texte: "Ce que vous voulez obtenir et pourquoi." },
      { titre: "Dire pour qui", texte: "Client, élèves, Instagram, vous-même." },
      { titre: "Donner un exemple", texte: "Un texte que vous aimez ou un fichier modèle." },
      { titre: "Préciser la forme", texte: "Longueur, liste ou texte, tableau, tu ou vous." },
      { titre: "Demander ses questions", texte: "« Pose-moi d'abord les questions qui te manquent. »" },
      { titre: "Corriger", texte: "« plus court », « moins formel »." }
    ] },
  { type: "reels", titre: "Chez Anne", textes: [],
    exemples: [
      { qui: "Anne", quoi: "Anne a écrit pour Claude des consignes durables : réponses courtes, mots simples, une seule question à la fois. Claude les lit au début de chaque conversation.", source: "Chez Anne" }
    ] },
  { type: "astuces", titre: "Astuces", textes: [], astuces: [
    "Dictez la demande : à l'oral, on donne plus de détails.",
    "Donnez un rôle : « Tu es un professeur de photo patient. »",
    "Gardez vos bonnes phrases dans une note.",
    "Demandez « reformule ma demande » pour vérifier qu'il a compris."
  ] },
  { type: "limites", titre: "Limites", textes: [
    "Même une demande parfaite peut donner une erreur. Relisez.",
    "Conversation très longue : Claude oublie des détails du début. Nouveau sujet, nouvelle conversation."
  ] },
  { type: "exercice", titre: "À vous", textes: ["Une demande que vous faites souvent."], phrase: "Je voudrais [votre demande]. Avant de commencer, pose-moi les questions qui te manquent pour faire un résultat parfait." }
];

window.COURS["demultiplier"] = [
  { type: "marche", titre: "Ce que ça fait", textes: [
    "Claude décline un gros contenu (vidéo, cours, interview) en plusieurs formats.",
    "Vous donnez le texte ou la transcription. Il en tire posts Instagram, newsletter, article de blog, citations, carrousel, sous-titres.",
    "Il adapte à chaque format : légende courte avec accroche, newsletter plus personnelle, article avec intertitres.",
    "Avec votre style en exemple, les textes vous ressemblent."
  ] },
  { type: "conversation", titre: "Exemple", textes: ["Un cours vidéo de l'École de Malet."],
    echanges: [
      { qui: "vous", texte: "Voici la transcription de mon cours vidéo de 20 minutes sur la lumière de fenêtre. Fais-en cinq posts Instagram, une newsletter et un article de blog." },
      { qui: "claude", texte: "Cinq posts : la direction de la lumière, le rideau comme diffuseur, le réflecteur maison, l'heure idéale, l'erreur la plus courante." },
      { qui: "vous", texte: "Le post sur le réflecteur, transforme-le en carrousel de six images." },
      { qui: "claude", texte: "Image 1 : « Un réflecteur à 2 euros ». Image 2 : visage à moitié dans l'ombre. Images 3 à 5 : la feuille blanche, où la placer, l'avant-après. Image 6 : « Essayez et montrez-moi »." },
      { qui: "vous", texte: "Et cinq citations courtes pour les stories." },
      { qui: "claude", texte: "Cinq phrases tirées de votre cours, à peine raccourcies." }
    ] },
  { type: "etapes", titre: "Comment faire", textes: [],
    etapes: [
      { titre: "Choisir le contenu", texte: "Vidéo, cours, interview, long texte." },
      { titre: "Obtenir le texte", texte: "Vidéo : transcription dans DaVinci Resolve, ou par Claude à partir du fichier sur l'ordinateur." },
      { titre: "Donner le texte à Claude", texte: "Collez-le ou joignez le fichier." },
      { titre: "Lister les formats", texte: "Par exemple : cinq posts, une newsletter, un article." },
      { titre: "Ajouter votre style", texte: "Titres en majuscules, humour, longueur." },
      { titre: "Faire les visuels", texte: "Claude prépare les textes des carrousels et les met en forme dans Canva." },
      { titre: "Programmer", texte: "Les posts validés se programment dans Buffer." }
    ] },
  { type: "reels", titre: "Ils l'ont fait", textes: [],
    exemples: [
      { qui: "Copy.ai", quoi: "Outil de rédaction marketing qui utilise Claude. Selon l'étude de cas, ses clients ont multiplié par quatre leur production de contenus et réduit de 75 % leurs coûts de création.", source: "claude.com" },
      { qui: "Anne", quoi: "Témoignages Tally transformés en visuels Canva, puis programmés sur Buffer pour Tabous Cathos.", source: "Chez Anne" }
    ] },
  { type: "astuces", titre: "Astuces", textes: [], astuces: [
    "Demandez un calendrier : un contenu par jour pendant deux semaines.",
    "Gardez les citations mot pour mot.",
    "Une accroche différente par réseau.",
    "Un cours peut aussi devenir un quiz."
  ] },
  { type: "limites", titre: "Limites", textes: [
    "Les textes en série se ressemblent. Variez.",
    "Relisez avant de publier : un raccourci peut changer le sens.",
    "Témoignages : gardez les mots exacts des personnes."
  ] },
  { type: "exercice", titre: "À vous", textes: ["Un texte déjà écrit, même court."], phrase: "Voici un de mes textes. Transforme-le en trois posts Instagram, une newsletter courte et cinq citations pour les stories, dans mon style." }
];

window.COURS["eleves"] = [
  { type: "marche", titre: "Ce que ça fait", textes: [
    "À partir de vos cours, Claude crée : quiz à choix multiples avec corrections, exercices pratiques, fiches de révision, cas concrets.",
    "Il propose des commentaires de correction : vous donnez la consigne et le travail de l'élève, vous relisez son retour.",
    "Il crée aussi des quiz interactifs à ouvrir dans le navigateur."
  ] },
  { type: "conversation", titre: "Exemple", textes: ["Un module de l'École de Malet."],
    echanges: [
      { qui: "vous", texte: "Voici mon cours sur l'exposition (ouverture, vitesse, ISO). Crée un quiz de 10 questions pour des débutants, avec la bonne réponse et une explication." },
      { qui: "claude", texte: "Question 1 : vous photographiez un enfant qui court et la photo est floue. Que changez-vous en premier ? A : l'ISO, B : la vitesse, C : l'ouverture. Réponse : B, car…" },
      { qui: "vous", texte: "Ajoute trois exercices pratiques à faire chez soi." },
      { qui: "claude", texte: "Un : un verre d'eau versé, à trois vitesses. Deux : un portrait à f/2 puis à f/8. Trois : la même pièce à 100, 800 et 3200 ISO." },
      { qui: "vous", texte: "Une élève m'envoie son portrait à f/8 avec ce commentaire. Propose un retour." },
      { qui: "claude", texte: "« Bravo pour la netteté du visage. Comparez avec votre photo à f/2 : le fond est-il plus doux ? Essayez aussi de vous rapprocher. »" }
    ] },
  { type: "etapes", titre: "Comment faire", textes: [],
    etapes: [
      { titre: "Donner le cours", texte: "Joignez le support (Word, PDF, texte) ou collez-le." },
      { titre: "Dire le niveau", texte: "Débutant, intermédiaire, avancé." },
      { titre: "Demander le quiz", texte: "Nombre de questions et corrections expliquées." },
      { titre: "Ajouter des exercices", texte: "Faisables avec le matériel des élèves." },
      { titre: "Faire une fiche", texte: "Une fiche de révision d'une page." },
      { titre: "Relire", texte: "Vérifiez chaque bonne réponse." }
    ] },
  { type: "reels", titre: "Ils l'ont fait", textes: [],
    exemples: [
      { qui: "MagicSchool", quoi: "Assistant pour enseignants qui utilise Claude : programmes de cours, quiz, commentaires de bulletins. Utilisé par des milliers d'écoles.", source: "claude.com" },
      { qui: "Dolly", quoi: "Outil pour professeurs qui utilise Claude pour corriger les quiz et faire un retour à chaque élève. Selon l'étude de cas, une correction d'une heure et demie pour une classe se fait presque immédiatement.", source: "claude.com" }
    ] },
  { type: "astuces", titre: "Astuces", textes: [], astuces: [
    "Demandez des mauvaises réponses crédibles.",
    "Demandez des questions sous forme de situations de prise de vue.",
    "Un quiz court en début de cours, un long à la fin.",
    "Pour corriger, donnez votre grille de critères."
  ] },
  { type: "limites", titre: "Limites", textes: [
    "Claude peut se tromper sur un détail technique.",
    "Il voit les photos mais ne remplace pas votre œil de photographe.",
    "Le manuel de formation est payant : ne le publiez pas avec les quiz."
  ] },
  { type: "exercice", titre: "À vous", textes: ["Joignez un de vos cours."], phrase: "Voici un de mes cours. Crée un quiz de 10 questions pour débutants, avec les bonnes réponses expliquées, et trois exercices pratiques." }
];

window.COURS["apprendre"] = [
  { type: "marche", titre: "Ce que ça fait", textes: [
    "Claude explique un sujet (droit à l'image, TVA, marketing, logiciel) du plus simple au plus poussé.",
    "Donnez votre niveau et ce que vous savez. Il part de là, avec des exemples de votre métier.",
    "Il vous interroge pour vérifier que vous avez compris.",
    "Il fait des schémas, tableaux et pages illustrées."
  ] },
  { type: "conversation", titre: "Exemple", textes: ["Le droit à l'image."],
    echanges: [
      { qui: "vous", texte: "Explique-moi le droit à l'image en France, comme à une photographe qui n'a jamais fait de droit. Avec des exemples de mon métier." },
      { qui: "claude", texte: "Toute personne reconnaissable peut s'opposer à la diffusion de son image. Portrait de cliente sur votre site : accord écrit. Passant flou au loin dans un paysage : en général non." },
      { qui: "vous", texte: "Et pour les invités d'un mariage ?" },
      { qui: "claude", texte: "Livrer les photos aux mariés : pas de problème. Publier sur Instagram : un invité reconnaissable peut demander le retrait. Beaucoup de photographes prévoient une clause au contrat et demandent l'accord des personnes bien visibles." },
      { qui: "vous", texte: "Pose-moi trois questions pour voir si j'ai compris." },
      { qui: "claude", texte: "Question 1 : vous voulez mettre un portrait d'enfant sur votre site. De qui faut-il l'accord ?" }
    ] },
  { type: "etapes", titre: "Comment faire", textes: [],
    etapes: [
      { titre: "Dire le sujet et votre niveau", texte: "Par exemple : « Je débute complètement. »" },
      { titre: "Demander des exemples de votre métier", texte: "Ils se retiennent mieux." },
      { titre: "Avancer pas à pas", texte: "Une partie à la fois, puis « suite »." },
      { titre: "Poser vos questions", texte: "Demandez de réexpliquer autrement." },
      { titre: "Se faire interroger", texte: "« Pose-moi des questions pour vérifier. »" },
      { titre: "Garder une fiche", texte: "Un résumé à ranger dans Obsidian." }
    ] },
  { type: "reels", titre: "Ils l'ont fait", textes: [],
    exemples: [
      { qui: "Northeastern University, London School of Economics, Champlain College", quoi: "En avril 2025, Anthropic a lancé Claude pour l'éducation avec un mode d'apprentissage : Claude pose des questions au lieu de donner la réponse. Ces universités l'ont proposé à leurs étudiants.", source: "anthropic.com" }
    ] },
  { type: "astuces", titre: "Astuces", textes: [], astuces: [
    "« Explique-le comme à une enfant de dix ans », puis « comme à une pro ».",
    "Demandez un schéma pour les sujets compliqués.",
    "Demandez les trois erreurs les plus fréquentes.",
    "Pour les lois, demandez les sources officielles, comme Légifrance."
  ] },
  { type: "limites", titre: "Limites", textes: [
    "Claude peut se tromper ou ignorer une loi récente. Vérifiez sur un site officiel.",
    "Il ne remplace pas un avocat, un comptable ou un médecin pour un cas précis."
  ] },
  { type: "exercice", titre: "À vous", textes: ["Un sujet qui vous fait peur."], phrase: "Explique-moi [le sujet] comme à une débutante, avec des exemples de photographe, une partie à la fois. Puis pose-moi trois questions pour vérifier." }
];

window.COURS["administratif"] = [
  { type: "marche", titre: "Ce que ça fait", textes: [
    "Claude traduit en mots simples un courrier des impôts, de l'URSSAF ou d'une assurance.",
    "Photo ou PDF du courrier. Il dit : qui écrit, ce qui est demandé, la date limite, ce qui arrive sans réponse.",
    "Il prépare la réponse : courrier, mail, réclamation, demande de délai.",
    "Il liste les papiers à rassembler."
  ] },
  { type: "conversation", titre: "Exemple", textes: ["Un courrier de l'URSSAF."],
    echanges: [
      { qui: "vous", texte: "Voici la photo d'un courrier de l'URSSAF. Je ne comprends rien. Explique-moi simplement." },
      { qui: "claude", texte: "Avis de régularisation : vos cotisations ont été recalculées avec votre revenu réel. Un complément est demandé. Date limite en haut à droite." },
      { qui: "vous", texte: "Je ne peux pas tout payer d'un coup. Que faire ?" },
      { qui: "claude", texte: "Demandez un échéancier (paiement en plusieurs fois), en général par la messagerie de votre espace en ligne, avant la date limite." },
      { qui: "vous", texte: "Écris-moi le message." },
      { qui: "claude", texte: "Message court : référence du courrier, votre situation, proposition de paiement en trois fois. Complétez les montants avant d'envoyer." }
    ] },
  { type: "etapes", titre: "Comment faire", textes: [],
    etapes: [
      { titre: "Photographier le courrier", texte: "Toutes les pages, bien à plat. Joignez les photos à la conversation." },
      { titre: "Demander l'explication", texte: "« Explique-moi ce courrier simplement : qui, quoi, quelle date limite. »" },
      { titre: "Demander les options", texte: "« Quelles sont mes possibilités ? »" },
      { titre: "Préparer la réponse", texte: "Courrier ou message, avec la référence du dossier." },
      { titre: "Vérifier", texte: "Montants, dates et références avant d'envoyer." },
      { titre: "Noter la date", texte: "Demandez à Claude de l'ajouter dans Google Agenda." }
    ] },
  { type: "reels", titre: "Chez Anne", textes: [],
    exemples: [
      { qui: "Anne", quoi: "Claude trie chaque jour les mails d'Anne. Les courriers administratifs repérés peuvent être expliqués et préparés de la même façon.", source: "Chez Anne" }
    ] },
  { type: "astuces", titre: "Astuces", textes: [], astuces: [
    "Cachez le numéro de sécurité sociale ou fiscal s'il n'est pas utile.",
    "Demandez toujours la date limite.",
    "Demandez un ton poli et factuel.",
    "Gardez une copie de chaque réponse envoyée."
  ] },
  { type: "limites", titre: "Limites", textes: [
    "Photo floue : un chiffre peut être mal lu. Vérifiez les montants.",
    "Somme importante ou litige : confirmez avec le comptable ou l'organisme.",
    "Claude n'envoie rien sans votre accord."
  ] },
  { type: "exercice", titre: "À vous", textes: ["Le dernier courrier officiel reçu."], phrase: "Voici un courrier que j'ai reçu. Explique-le simplement : qui l'envoie, ce qui est demandé, la date limite, et ce que je dois faire." }
];

window.COURS["avis"] = [
  { type: "marche", titre: "Ce que ça fait", textes: [
    "Claude lit tous les avis d'un coup et fait ressortir ce qui revient.",
    "Sources : avis Google, mails de clients, réponses Tally.",
    "Il classe : ce qui plaît, ce qui déçoit, les demandes répétées. Il compte les mentions et cite les phrases exactes.",
    "Il propose des actions : modifier une offre, répondre aux avis, écrire une page de questions fréquentes."
  ] },
  { type: "conversation", titre: "Exemple", textes: ["Questionnaire de satisfaction de l'École de Malet."],
    echanges: [
      { qui: "vous", texte: "Voici les réponses à mon questionnaire Tally. Qu'est-ce qui plaît et qu'est-ce qui déçoit ?" },
      { qui: "claude", texte: "Plaît : les exercices pratiques, votre disponibilité. Déçoit : pas assez de supports écrits à garder, cité plusieurs fois." },
      { qui: "vous", texte: "Donne-moi les phrases exactes sur les supports." },
      { qui: "claude", texte: "Les citations exactes des élèves concernés, avec la date de leur réponse." },
      { qui: "vous", texte: "Que me proposes-tu ?" },
      { qui: "claude", texte: "Une fiche résumé à la fin de chaque module. Je les prépare à partir de vos cours, vous relisez." }
    ] },
  { type: "etapes", titre: "Comment faire", textes: [],
    etapes: [
      { titre: "Rassembler les avis", texte: "Copiez-les, exportez les réponses Tally, ou demandez à Claude de les récupérer avec l'outil Tally relié." },
      { titre: "Les donner à Claude", texte: "Collez le texte ou joignez le fichier." },
      { titre: "Demander les tendances", texte: "« Qu'est-ce qui plaît, déçoit, revient le plus ? »" },
      { titre: "Demander des preuves", texte: "« Cite les phrases exactes. »" },
      { titre: "Passer à l'action", texte: "Trois améliorations simples." },
      { titre: "Répondre", texte: "Brouillons de réponse aux avis, à relire avant de publier." }
    ] },
  { type: "reels", titre: "Ils l'ont fait", textes: [],
    exemples: [
      { qui: "Local Falcon", quoi: "Entreprise qui aide les commerces à mieux apparaître sur Google. Elle analyse les avis clients en masse avec Claude. Selon l'étude de cas, ses clients gagnent plus de 20 heures par mois.", source: "anthropic.com" }
    ] },
  { type: "astuces", titre: "Astuces", textes: [], astuces: [
    "Demandez ce que personne ne dit mais qu'on aurait pu attendre.",
    "Comparez avec les avis de l'an dernier.",
    "Demandez un tableau : sujet, nombre de mentions, exemple.",
    "Répondez aux avis positifs de façon personnalisée."
  ] },
  { type: "limites", titre: "Limites", textes: [
    "Peu d'avis : tendances peu fiables.",
    "Claude peut mal comprendre l'ironie. Vérifiez avec les citations.",
    "Les avis contiennent des données personnelles : pas de publication sans accord."
  ] },
  { type: "exercice", titre: "À vous", textes: ["Copiez vos dix derniers avis ou messages de clients."], phrase: "Voici des avis de mes clients. Dis-moi ce qui plaît, ce qui déçoit et ce qui revient le plus, avec les phrases exactes." }
];

window.COURS["petitsoutils"] = [
  { type: "marche", titre: "Ce que ça fait", textes: [
    "Claude écrit un petit programme pour les tâches répétitives : renommer 300 photos, les réduire pour le web, créer les mêmes dossiers pour chaque client.",
    "Vous décrivez le résultat en français. Pas besoin de savoir programmer.",
    "Avec Claude Code dans l'appli de bureau, Claude crée le programme sur l'ordinateur et le lance.",
    "Le programme se garde et se relance.",
    "Claude peut aussi créer des applis pour le téléphone."
  ] },
  { type: "conversation", titre: "Exemple", textes: ["800 photos de mariage à renommer."],
    echanges: [
      { qui: "vous", texte: "Dans le dossier Mariage Dupont, renomme toutes les photos avec la date et un numéro, par exemple 2026-10-12_001.jpg." },
      { qui: "claude", texte: "812 photos. Je lis la date de prise de vue de chacune. Voici les cinq premiers noms. Je continue ?" },
      { qui: "vous", texte: "Oui. Et fais aussi une copie de chaque photo en petit pour le web." },
      { qui: "claude", texte: "Fait : originaux renommés, dossier « web » avec les copies à 2 000 pixels de large." },
      { qui: "vous", texte: "Garde ce programme pour les prochains mariages." },
      { qui: "claude", texte: "Enregistré. La prochaine fois, dites « prépare le dossier du mariage »." }
    ] },
  { type: "etapes", titre: "Comment faire", textes: ["Sur l'ordinateur, avec l'appli Claude de bureau."],
    etapes: [
      { titre: "Repérer une tâche répétitive", texte: "Ce que vous faites souvent, à la main, de la même façon." },
      { titre: "Ouvrir Claude Code", texte: "Dans l'appli de bureau, ouvrez une session de code sur le dossier concerné." },
      { titre: "Décrire le résultat", texte: "Avec un exemple." },
      { titre: "Demander un essai", texte: "Sur quelques fichiers seulement." },
      { titre: "Vérifier", texte: "Avant de lancer sur tout le dossier." },
      { titre: "Garder l'outil", texte: "Demandez d'enregistrer le programme." }
    ] },
  { type: "reels", titre: "Chez Anne", textes: [],
    exemples: [
      { qui: "Anne", quoi: "Sans savoir programmer, Anne a fait créer par Claude plusieurs applis Android : Polski, Santé de Sabi, École de Malet et Cours Claude.", source: "Chez Anne" }
    ] },
  { type: "astuces", titre: "Astuces", textes: [], astuces: [
    "Première fois : travaillez sur une copie.",
    "Demandez ce que fait l'outil en une phrase.",
    "Donnez un nom clair à chaque outil.",
    "Notez vos outils dans Obsidian avec la phrase pour les relancer."
  ] },
  { type: "limites", titre: "Limites", textes: [
    "Une erreur touche beaucoup de fichiers à la fois. Gardez une sauvegarde.",
    "Claude demande votre accord avant les actions importantes : lisez avant d'accepter.",
    "Depuis le téléphone seul, Claude n'a pas accès aux fichiers de l'ordinateur."
  ] },
  { type: "exercice", titre: "À vous", textes: ["Sur l'ordinateur, dans l'appli Claude de bureau."], phrase: "Crée-moi un outil qui fabrique, pour chaque nouveau client, un dossier avec les sous-dossiers Bruts, Retouches, Web et Factures." }
];

window.COURS["distance"] = [
  { type: "marche", titre: "Ce que ça fait", textes: [
    "Vous lancez un long travail sur l'ordinateur et vous partez : visuels, tri de fichiers, création d'appli.",
    "Claude continue seul. L'ordinateur doit rester allumé et connecté.",
    "Depuis l'appli Claude du téléphone : vous suivez l'avancement, répondez à ses questions, donnez de nouvelles consignes.",
    "Pour Claude Code, la fonction de contrôle à distance (Remote Control) relie la session de l'ordinateur au téléphone.",
    "Plusieurs conversations peuvent travailler en même temps, une par projet."
  ] },
  { type: "conversation", titre: "Exemple", textes: ["Un travail lancé avant un shooting."],
    echanges: [
      { qui: "vous", texte: "Prépare les visuels Canva des dix derniers témoignages Tally pendant que je suis en shooting. Pose-moi tes questions, je répondrai du téléphone." },
      { qui: "claude", texte: "Dix témoignages trouvés. Je vous préviens quand il y a quelque chose à valider." },
      { qui: "claude", texte: "Un témoignage est très long. Deux visuels, ou une seule image avec un texte plus petit ?" },
      { qui: "vous", texte: "Coupe en deux." },
      { qui: "claude", texte: "Les dix visuels sont dans Canva, dossier à valider. Rien n'est publié." }
    ] },
  { type: "etapes", titre: "Comment faire", textes: [],
    etapes: [
      { titre: "Lancer sur l'ordinateur", texte: "Conversation dans l'appli Claude de bureau, avec tout le travail décrit." },
      { titre: "Tout donner", texte: "Fichiers, consignes, ce qu'il peut faire seul, ce qui demande votre accord." },
      { titre: "Activer le contrôle à distance", texte: "Pour Claude Code, la session se retrouve alors dans l'appli du téléphone." },
      { titre: "Empêcher la veille", texte: "L'ordinateur reste allumé, sur secteur." },
      { titre: "Suivre depuis le téléphone", texte: "Appli Claude, conversation dans la liste." },
      { titre: "Vérifier au retour", texte: "Sur grand écran, avant de valider." }
    ] },
  { type: "reels", titre: "Ils l'ont fait", textes: [],
    exemples: [
      { qui: "Anthropic (Remote Control)", quoi: "Depuis 2026, une session Claude Code qui tourne sur l'ordinateur se pilote depuis le téléphone. Les fichiers restent sur l'ordinateur.", source: "code.claude.com" },
      { qui: "Anne", quoi: "Anne fait travailler plusieurs conversations Claude en parallèle et suit depuis l'appli Claude sur son Samsung.", source: "Chez Anne" }
    ] },
  { type: "astuces", titre: "Astuces", textes: [], astuces: [
    "Dites ce qui attend votre accord : publier, envoyer, supprimer.",
    "Demandez un résumé à la fin.",
    "Une grosse tâche par conversation.",
    "Ordinateur portable sur secteur."
  ] },
  { type: "limites", titre: "Limites", textes: [
    "Ordinateur éteint ou sans internet : le travail s'arrête.",
    "Claude attend vos réponses : regardez le téléphone de temps en temps.",
    "Certaines actions demandent toujours votre accord."
  ] },
  { type: "exercice", titre: "À vous", textes: ["Sur l'ordinateur, avant de partir."], phrase: "Pendant mon absence, fais [le travail]. Ne publie et n'envoie rien. Pose-moi tes questions, je répondrai depuis le téléphone, et fais-moi un résumé à la fin." }
];

window.COURS["verifier"] = [
  { type: "marche", titre: "Ce que ça fait", textes: [
    "Claude dit si une information, une offre ou un mail est fiable.",
    "Avec la recherche web, il cherche sur internet et donne ses sources, à ouvrir pour vérifier.",
    "Signes d'arnaque qu'il repère : adresse d'envoi étrange, urgence, demande de mot de passe ou de paiement, fautes, lien vers un faux site.",
    "Il distingue ce qui est sûr, probable ou inconnu."
  ] },
  { type: "conversation", titre: "Exemple", textes: ["Un mail inquiétant."],
    echanges: [
      { qui: "vous", texte: "J'ai reçu ce mail qui dit que mon compte Instagram sera supprimé dans 24 heures si je ne clique pas sur le lien. C'est vrai ?" },
      { qui: "claude", texte: "Très probablement une arnaque : urgence, adresse d'envoi hors des domaines officiels de Meta, lien vers un site au nom étrange. Ne cliquez pas." },
      { qui: "vous", texte: "Comment vérifier pour être sûre ?" },
      { qui: "claude", texte: "Ouvrez l'appli Instagram directement. Dans les paramètres, Instagram montre les mails qu'il vous a vraiment envoyés. Si celui-ci n'y est pas, il est faux." },
      { qui: "vous", texte: "Et cette info : un photographe dit qu'on n'a plus le droit de photographier dans la rue." },
      { qui: "claude", texte: "Aucune loi récente de ce type trouvée. Sources ci-dessous. Ce qui existe : le droit à l'image pour la diffusion, pas une interdiction de photographier." }
    ] },
  { type: "etapes", titre: "Comment faire", textes: ["Avant de cliquer, payer ou partager."],
    etapes: [
      { titre: "Ne pas cliquer", texte: "Aucun lien, aucune réponse avant vérification." },
      { titre: "Montrer le message", texte: "Capture d'écran ou texte copié, avec l'adresse de l'expéditeur." },
      { titre: "Demander l'avis", texte: "« Est-ce fiable ? Quels sont les signes ? »" },
      { titre: "Demander les sources", texte: "« Cherche sur internet et donne tes sources. »" },
      { titre: "Vérifier vous-même", texte: "Ouvrez une ou deux sources." },
      { titre: "Agir", texte: "Supprimer, signaler, ou passer par le site officiel." }
    ] },
  { type: "reels", titre: "Ils l'ont fait", textes: [],
    exemples: [
      { qui: "Anthropic (recherche web)", quoi: "Depuis 2025, Claude cherche sur internet et cite ses sources. Disponible dans tous les forfaits.", source: "anthropic.com" }
    ] },
  { type: "astuces", titre: "Astuces", textes: [], astuces: [
    "Demandez « quel est ton degré de certitude ? ».",
    "Préférez les sources officielles : .gouv.fr, organismes, journaux reconnus.",
    "Pour une offre, faites chercher le nom de l'entreprise avec le mot « arnaque ».",
    "Ne donnez jamais mots de passe ni codes, même sur demande d'un message."
  ] },
  { type: "limites", titre: "Limites", textes: [
    "Claude peut mal résumer une source. Ouvrez les liens importants.",
    "Une arnaque bien faite peut lui échapper. Dans le doute, passez par le site ou l'appli officielle.",
    "Information très récente : il peut ne rien trouver."
  ] },
  { type: "exercice", titre: "À vous", textes: ["Le dernier message un peu étrange reçu."], phrase: "Voici un message que j'ai reçu. Est-ce fiable ? Liste les signes d'arnaque éventuels et dis-moi comment vérifier." }
];
