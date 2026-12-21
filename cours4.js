// Cours complets (partie 4) : 16 themes
window.COURS = window.COURS || {};

window.COURS["formulaires"] = [
  { type: "marche", titre: "Ce que ça fait", textes: [
    "Claude est relié à **Tally**. Il crée un formulaire complet : questions, type de réponse (case à cocher, texte, note de 1 à 5), couleurs, page de remerciement.",
    "Il lit les réponses reçues : il compte, regroupe les avis proches, repère ce qui revient et fait un résumé.",
    "Il ne publie pas le formulaire et ne l'envoie à personne sans votre accord."
  ] },
  { type: "conversation", titre: "Exemple", textes: ["Questionnaire de satisfaction après une séance photo."],
    echanges: [
      { qui: "vous", texte: "Crée-moi dans Tally un questionnaire de satisfaction à envoyer après chaque séance photo. Court, 2 minutes maximum." },
      { qui: "claude", texte: "6 questions : une note de 1 à 5 pour l'accueil, une pour le déroulé, une pour les photos livrées, « Qu'avez-vous préféré ? », « Que pourrions-nous améliorer ? » et une case « J'accepte que mon avis soit cité ». Je le crée ?" },
      { qui: "vous", texte: "Oui, mets les couleurs du Studio de Malet et ajoute une question sur le délai de livraison." },
      { qui: "claude", texte: "Formulaire « Votre séance au Studio de Malet » créé en brouillon, 7 questions. Non publié. Je vous l'ouvre pour relecture ?" },
      { qui: "vous", texte: "Dans un mois : résume-moi les réponses reçues." },
      { qui: "claude", texte: "12 réponses. Accueil : 4,8 sur 5. Point fort le plus cité : l'ambiance détendue. À améliorer : 4 personnes trouvent le délai de livraison long." }
    ] },
  { type: "etapes", titre: "Comment faire", textes: [],
    etapes: [
      { titre: "Ouvrir une conversation", texte: "Dans l'appli Claude, sur l'ordinateur ou le téléphone." },
      { titre: "Dire à quoi sert le formulaire", texte: "Qui le remplit et ce que vous voulez savoir. Exemple : « un formulaire d'inscription à un atelier photo de 8 places »." },
      { titre: "Relire les questions", texte: "Retirez, ajoutez ou reformulez avant la création." },
      { titre: "Faire créer le formulaire", texte: "Écrivez « crée-le dans Tally ». Acceptez l'action si Claude la demande." },
      { titre: "Tester", texte: "Ouvrez le lien donné par Claude et remplissez le formulaire une fois." },
      { titre: "Publier et partager", texte: "Donnez votre accord pour la publication, puis envoyez le lien." },
      { titre: "Demander l'analyse", texte: "Écrivez « résume les réponses du formulaire X »." }
    ] },
  { type: "reels", titre: "Ils l'ont fait", textes: [],
    exemples: [
      { qui: "Tally", quoi: "Tally propose officiellement un lien avec Claude : créer, modifier et gérer ses formulaires depuis une conversation. Gratuit pour les utilisateurs de Tally.", source: "tally.so" },
      { qui: "Anne", quoi: "Les témoignages Tabous Cathos arrivent par un formulaire Tally. Claude les lit, puis prépare les visuels dans Canva.", source: "Chez Anne" }
    ] },
  { type: "astuces", titre: "Astuces", textes: [], astuces: [
    "7 questions maximum : au-delà, beaucoup de gens abandonnent.",
    "Une seule question ouverte (texte libre).",
    "Demandez à Claude de tester le formulaire comme un client pressé pour repérer les questions floues.",
    "Ajoutez une case d'accord pour citer un avis publiquement."
  ] },
  { type: "limites", titre: "Limites", textes: [
    "Relisez le formulaire avant d'envoyer le lien. Les réponses contiennent des données personnelles : ne demandez que l'utile (RGPD). Pour un chiffre important, vérifiez dans les réponses brutes."
  ] },
  { type: "exercice", titre: "À vous", textes: [], phrase: "Propose-moi dans Tally un questionnaire de satisfaction de 6 questions maximum à envoyer après une séance photo au Studio de Malet. Crée-le en brouillon, ne le publie pas." }
];

window.COURS["reflechir"] = [
  { type: "marche", titre: "Ce que ça fait", textes: [
    "Claude peut **réfléchir plus longtemps** avant de répondre : il essaie plusieurs pistes, vérifie ses calculs, puis répond.",
    "À utiliser pour un tarif, une stratégie, un planning à contraintes. Inutile pour un mail simple.",
    "Deux façons : activer l'option de réflexion prolongée dans la conversation quand elle est proposée, ou écrire « prends le temps de bien réfléchir, vérifie chaque étape ».",
    "Le raisonnement s'affiche souvent dans un bloc à déplier au-dessus de la réponse. La réponse arrive plus lentement."
  ] },
  { type: "conversation", titre: "Exemple", textes: ["Tarif d'une journée de reportage."],
    echanges: [
      { qui: "vous", texte: "Prends le temps de bien réfléchir. Je veux un tarif juste pour une journée de reportage d'entreprise. Compte tous mes frais : matériel, déplacement, retouche, assurance, charges." },
      { qui: "claude", texte: "Il me manque trois chiffres : heures de retouche par journée, votre statut (micro-entreprise ou société), nombre de jours facturés par an." },
      { qui: "vous", texte: "8 heures de retouche, micro-entreprise, environ 80 jours facturés par an." },
      { qui: "claude", texte: "Une journée sur place = deux jours de travail avec la retouche. Usure du matériel répartie sur 80 jours, puis charges ajoutées. Chaque ligne est affichée pour que vous corrigiez un chiffre." },
      { qui: "vous", texte: "Et si je fais 100 jours par an ?" },
      { qui: "claude", texte: "Le prix plancher baisse : le matériel est réparti sur plus de jours. Les deux scénarios sont côte à côte." }
    ] },
  { type: "etapes", titre: "Comment faire", textes: [],
    etapes: [
      { titre: "Tout donner d'un coup", texte: "Chiffres, contraintes, objectif dans le même message." },
      { titre: "Activer la réflexion", texte: "Option de réflexion prolongée près de la zone de saisie si elle existe. Sinon : « prends le temps de bien réfléchir »." },
      { titre: "Demander le raisonnement", texte: "« Explique-moi ton raisonnement étape par étape »." },
      { titre: "Lire la réflexion", texte: "Touchez le bloc de réflexion au-dessus de la réponse pour le déplier." },
      { titre: "Tester des variantes", texte: "Changez un chiffre : « et si… »." }
    ] },
  { type: "astuces", titre: "Astuces", textes: [], astuces: [
    "Demandez la liste des informations manquantes avant la réponse.",
    "Pour un choix : « les avantages, les inconvénients et ta recommandation ».",
    "Demandez à Claude de relire sa réponse en cherchant ses erreurs.",
    "Gardez le résultat dans une note Obsidian."
  ] },
  { type: "limites", titre: "Limites", textes: [
    "Les erreurs diminuent mais ne disparaissent pas. Un chiffre de départ faux donne un résultat faux. Fiscal ou juridique : l'avis final revient au comptable ou à un professionnel. La réflexion prend plus de temps et compte davantage dans votre usage de Claude."
  ] },
  { type: "exercice", titre: "À vous", textes: [], phrase: "Prends le temps de bien réfléchir : aide-moi à calculer un tarif juste pour une séance portrait au studio, en comptant tous mes frais. Pose-moi d'abord les questions dont tu as besoin, puis explique ton raisonnement étape par étape." }
];

window.COURS["pages"] = [
  { type: "marche", titre: "Ce que ça fait", textes: [
    "Claude fabrique une **page web** : calculateur, liste à cocher, comparatif, galerie, questionnaire. Il écrit tout le code.",
    "La page s'affiche à côté de la conversation. On l'essaie et on demande des changements : « mets les boutons en doré ».",
    "Elle est privée au départ. Vous pouvez la partager par un lien. Certaines pages gardent des informations, comme les cases cochées."
  ] },
  { type: "conversation", titre: "Exemple", textes: ["Liste du matériel avant un reportage."],
    echanges: [
      { qui: "vous", texte: "Fais-moi une page avec la liste du matériel à cocher avant chaque reportage : boîtiers, objectifs, batteries, cartes, flashs, trépied." },
      { qui: "claude", texte: "Page « Avant le reportage » : 4 groupes, chaque ligne se coche, un bouton « Tout décocher » remet à zéro." },
      { qui: "vous", texte: "Ajoute une partie vidéo : micro, perche, gimbal. Et mets les couleurs du Studio." },
      { qui: "claude", texte: "Partie vidéo ajoutée. Couleurs de studiodemalet.fr appliquées." },
      { qui: "vous", texte: "Je peux l'ouvrir sur mon téléphone ?" },
      { qui: "claude", texte: "Oui, elle s'adapte au téléphone. Elle est dans vos créations de l'appli Claude." }
    ] },
  { type: "etapes", titre: "Comment faire", textes: [],
    etapes: [
      { titre: "Décrire la page", texte: "Ce qu'elle fait et pour qui : « une page où un client calcule le prix de sa séance »." },
      { titre: "Regarder le résultat", texte: "À côté de la conversation sur l'ordinateur, en plein écran sur le téléphone." },
      { titre: "L'essayer", texte: "Cliquez, cochez, tapez des chiffres." },
      { titre: "Demander des changements", texte: "Une chose à la fois. Claude crée une nouvelle version." },
      { titre: "La retrouver", texte: "Elle reste dans vos créations." },
      { titre: "Partager si besoin", texte: "Option de partage pour obtenir un lien. Sinon elle reste privée." }
    ] },
  { type: "reels", titre: "Ils l'ont fait", textes: [],
    exemples: [
      { qui: "Des enseignants étudiés par Anthropic", quoi: "Le rapport d'Anthropic sur les enseignants montre que beaucoup créent des pages interactives : quiz qui se corrigent seuls, simulations, supports de cours à manipuler.", source: "anthropic.com" },
      { qui: "Anne", quoi: "L'appli Cours Claude a d'abord été construite sous forme de pages par Claude.", source: "Chez Anne" }
    ] },
  { type: "astuces", titre: "Astuces", textes: [], astuces: [
    "Commencez simple, ajoutez une fonction à la fois.",
    "Donnez un site dont vous aimez le style.",
    "Demandez « rends-la lisible sur téléphone » pour un usage en reportage.",
    "Notez le nom de la page dans Obsidian."
  ] },
  { type: "limites", titre: "Limites", textes: [
    "Une page partagée est visible par toute personne qui a le lien : ni adresse, ni téléphone, ni photo de client sans accord. Pas de paiement en ligne : il faut un vrai site hébergé. Une page n'est pas une appli Android installée (voir le cours sur les applis)."
  ] },
  { type: "exercice", titre: "À vous", textes: [], phrase: "Crée-moi une page avec la liste du matériel photo et vidéo à cocher avant chaque reportage, rangée par catégories, avec un bouton pour tout décocher, lisible sur téléphone." }
];

window.COURS["widget"] = [
  { type: "marche", titre: "Ce que ça fait", textes: [
    "Un **widget** est une petite fenêtre sur l'écran d'accueil du téléphone. L'information se lit sans ouvrir d'appli.",
    "Sur Android, Claude crée un widget depuis l'appli Claude : compte à rebours, rendez-vous du jour, rappel, chiffre suivi.",
    "Il se met à jour : le compte à rebours diminue, l'agenda change."
  ] },
  { type: "conversation", titre: "Exemple", textes: ["Compte à rebours avant un vernissage."],
    echanges: [
      { qui: "vous", texte: "Fais-moi un widget avec un compte à rebours jusqu'au vernissage de mon expo, le 15 mars." },
      { qui: "claude", texte: "Widget carré : nombre de jours en grand, « avant le vernissage » en dessous, fond crème, liseré doré." },
      { qui: "vous", texte: "Ajoute une petite phrase qui change selon le temps restant." },
      { qui: "claude", texte: "Plus de 30 jours : « Tout va bien ». Moins de 30 : « Tirages à lancer ». Moins de 7 : « Dernière ligne droite »." },
      { qui: "vous", texte: "Comment je le mets sur mon écran ?" },
      { qui: "claude", texte: "Appui long sur un espace vide de l'écran d'accueil, Widgets, Claude, puis faites glisser le widget." }
    ] },
  { type: "etapes", titre: "Comment faire", textes: [],
    etapes: [
      { titre: "Ouvrir l'appli Claude sur le téléphone", texte: "Le widget se crée depuis l'appli Claude Android." },
      { titre: "Décrire le widget", texte: "Contenu et taille : petit carré ou bande large." },
      { titre: "Regarder l'aperçu", texte: "Demandez les changements de couleurs ou de texte." },
      { titre: "Valider", texte: "Dites à Claude de le finaliser." },
      { titre: "Le poser sur l'écran", texte: "Appui long sur un espace vide, Widgets, Claude, faites glisser." },
      { titre: "Le modifier", texte: "Demandez le changement dans la conversation : le widget se met à jour." }
    ] },
  { type: "astuces", titre: "Astuces", textes: [], astuces: [
    "Une seule information par widget.",
    "Des couleurs assorties au fond d'écran.",
    "Plusieurs petits widgets plutôt qu'un grand chargé."
  ] },
  { type: "limites", titre: "Limites", textes: [
    "Création seulement depuis l'appli Claude du téléphone. L'écran d'accueil est visible par tous : pas d'informations privées. Avec l'économie de batterie, la mise à jour peut avoir du retard."
  ] },
  { type: "exercice", titre: "À vous", textes: ["Depuis le téléphone :"], phrase: "Crée-moi un widget avec un compte à rebours jusqu'à ma prochaine échéance importante, aux couleurs crème et doré du Studio de Malet." }
];

window.COURS["bureau"] = [
  { type: "marche", titre: "Ce que ça fait", textes: [
    "Claude transforme une page en **petite appli pour Windows**. Elle s'installe avec sa propre icône.",
    "Elle peut se placer près de l'horloge, en bas à droite, et s'ouvrir avec un raccourci clavier.",
    "Avec votre accord, elle lit et enregistre des fichiers sur l'ordinateur, ce qu'une page ne fait pas.",
    "Exemples : minuteur de séance, tableau des commandes, fenêtre de prise de notes rapide."
  ] },
  { type: "conversation", titre: "Exemple", textes: ["Suivi des commandes de tirages."],
    echanges: [
      { qui: "vous", texte: "Fais-moi un tableau de suivi des commandes clients : nom, type de tirage, date de commande, statut (à faire, au labo, livré)." },
      { qui: "claude", texte: "Une ligne par commande, statut modifiable d'un clic, commandes de plus de 10 jours en orange." },
      { qui: "vous", texte: "Parfait. Je veux l'avoir tout le temps sur mon ordinateur." },
      { qui: "claude", texte: "J'en fais une appli Windows avec une icône près de l'horloge. Raccourci clavier aussi ?" },
      { qui: "vous", texte: "Oui." },
      { qui: "claude", texte: "Prêt. Acceptez l'installation dans la fenêtre de Windows." }
    ] },
  { type: "etapes", titre: "Comment faire", textes: ["Sur l'ordinateur, dans l'appli Claude :"],
    etapes: [
      { titre: "Créer la page d'abord", texte: "Testez-la jusqu'à ce qu'elle convienne." },
      { titre: "Demander l'appli", texte: "« Fais-en une appli pour mon ordinateur Windows »." },
      { titre: "Choisir sa place", texte: "Près de l'horloge, raccourci clavier, ou fenêtre normale." },
      { titre: "Accepter l'installation", texte: "Lisez la fenêtre de Windows et acceptez si elle parle de votre appli." },
      { titre: "L'utiliser", texte: "Icône ou raccourci." },
      { titre: "La modifier", texte: "Demandez le changement dans la conversation." }
    ] },
  { type: "astuces", titre: "Astuces", textes: [], astuces: [
    "N'en faites une appli que si vous l'ouvrez tous les jours.",
    "Un raccourci de deux touches côte à côte.",
    "Faites enregistrer les données dans un fichier du Drive.",
    "Notez dans Obsidian les applis installées."
  ] },
  { type: "limites", titre: "Limites", textes: [
    "Ordinateur seulement, pas le téléphone (voir le cours sur les applis Android). Accès aux fichiers seulement avec votre accord. Pour une facturation légale, utilisez un logiciel prévu pour cela."
  ] },
  { type: "exercice", titre: "À vous", textes: [], phrase: "Crée-moi un tableau de suivi des commandes de tirages (client, tirage, date, statut), puis propose-moi d'en faire une petite appli Windows avec une icône près de l'horloge." }
];

window.COURS["comptabilite"] = [
  { type: "marche", titre: "Ce que ça fait", textes: [
    "Claude lit vos relevés bancaires (PDF ou tableur) et vos factures, puis les classe par mois et par type.",
    "Il fait le **rapprochement** : chaque paiement reçu relié à sa facture.",
    "Il liste ce qui manque : paiement sans facture, facture impayée, ticket de frais absent.",
    "Il prépare un tableau (Excel ou Google Sheets) pour le comptable. Les choix fiscaux et les déclarations restent au comptable."
  ] },
  { type: "conversation", titre: "Exemple", textes: ["Bilan de fin d'année."],
    echanges: [
      { qui: "vous", texte: "Voici mes relevés bancaires de l'année et le dossier Drive de mes factures. Fais-moi un tableau des factures pour le comptable." },
      { qui: "claude", texte: "64 factures, 71 paiements reçus. 60 correspondent. 11 lignes à vérifier." },
      { qui: "vous", texte: "Lesquelles ?" },
      { qui: "claude", texte: "7 paiements sans facture (le plus gros : 450 € en juin, libellé « Mairie ») et 4 factures sans paiement visible, dont 300 € en septembre." },
      { qui: "vous", texte: "La mairie, c'est le reportage du 14 juillet, la facture est dans mes mails." },
      { qui: "claude", texte: "Retrouvée dans Gmail et ajoutée. Tableau dans votre Drive, onglet « À vérifier » pour les 10 lignes restantes." }
    ] },
  { type: "etapes", titre: "Comment faire", textes: ["Chaque mois ou trimestre :"],
    etapes: [
      { titre: "Rassembler les documents", texte: "Relevés bancaires et factures dans un même dossier du Drive." },
      { titre: "Les donner à Claude", texte: "Joignez les fichiers ou indiquez le dossier." },
      { titre: "Dire ce que vous voulez", texte: "« Classe par mois, relie chaque paiement à sa facture, liste ce qui manque »." },
      { titre: "Répondre aux questions", texte: "Claude demande à quoi correspond un paiement inconnu." },
      { titre: "Relire le tableau", texte: "Les totaux et l'onglet des lignes à vérifier." },
      { titre: "Envoyer au comptable", texte: "Claude prépare le mail ; vous l'envoyez ou validez l'envoi." }
    ] },
  { type: "reels", titre: "Ils l'ont fait", textes: [],
    exemples: [
      { qui: "Campfire", quoi: "Ce logiciel de comptabilité utilise Claude pour automatiser le rapprochement bancaire. Ses clients clôturent leurs comptes mensuels 3 jours plus vite.", source: "claude.com" },
      { qui: "Armanino", quoi: "Ce cabinet américain d'expertise comptable utilise Claude pour réduire les tâches répétitives et annonce des milliers d'heures gagnées par an.", source: "anthropic.com" }
    ] },
  { type: "astuces", titre: "Astuces", textes: [], astuces: [
    "Chaque mois : 20 minutes au lieu d'une semaine en fin d'année.",
    "Nommez les factures toujours pareil : date, client, montant.",
    "Donnez à Claude le modèle de tableau de votre comptable.",
    "Gardez un onglet « À vérifier » au lieu de laisser Claude deviner."
  ] },
  { type: "limites", titre: "Limites", textes: [
    "Un relevé mal scanné peut être mal lu : vérifiez les totaux. Claude ne fait pas les déclarations officielles. Ne donnez jamais vos codes bancaires : il travaille seulement sur les fichiers fournis."
  ] },
  { type: "exercice", titre: "À vous", textes: [], phrase: "Voici mon relevé bancaire du mois dernier et mes factures du même mois. Relie chaque paiement à sa facture et fais-moi la liste de ce qui manque, dans un tableau." }
];

window.COURS["semaine"] = [
  { type: "marche", titre: "Ce que ça fait", textes: [
    "Claude est relié à votre **Google Agenda** : il voit rendez-vous et créneaux libres.",
    "Vous donnez vos tâches avec leur durée. Il les place dans les créneaux libres, garde des pauses, regroupe ce qui se ressemble.",
    "Si la semaine est trop pleine, il le dit et propose ce qui peut glisser.",
    "Rien n'est ajouté à l'agenda sans votre accord."
  ] },
  { type: "conversation", titre: "Exemple", textes: ["Planning du lundi matin."],
    echanges: [
      { qui: "vous", texte: "Cette semaine j'ai : monter le film du mariage (6 h), retoucher la séance Dupont (3 h), 4 visuels Tabous Cathos (2 h), la compta du mois (1 h). Fais-moi un planning." },
      { qui: "claude", texte: "3 séances déjà prévues (mardi, jeudi, samedi). 14 heures libres. Montage mardi après-midi et mercredi matin, retouche jeudi après-midi, visuels vendredi matin, compta vendredi après-midi." },
      { qui: "vous", texte: "Mercredi matin je ne peux pas." },
      { qui: "claude", texte: "Deuxième bloc de montage déplacé vendredi matin, visuels lundi prochain. Vendredi : 5 heures de travail." },
      { qui: "vous", texte: "D'accord, mets-le dans l'agenda." },
      { qui: "claude", texte: "5 créneaux ajoutés dans Google Agenda, au nom de chaque tâche." }
    ] },
  { type: "etapes", titre: "Comment faire", textes: ["Le lundi ou le dimanche soir :"],
    etapes: [
      { titre: "Lister les tâches", texte: "Tout, en vrac, avec une durée estimée." },
      { titre: "Donner les règles", texte: "« Pas de travail après 19 h », « le montage le matin »." },
      { titre: "Demander le planning", texte: "« Regarde mon agenda et propose un planning »." },
      { titre: "Corriger", texte: "Créneau impossible, tâche urgente." },
      { titre: "Valider", texte: "Accord pour ajouter les créneaux à l'agenda." },
      { titre: "Refaire le point", texte: "En milieu de semaine, signalez les retards : Claude réorganise." }
    ] },
  { type: "astuces", titre: "Astuces", textes: [], astuces: [
    "Demandez 20 % de marge sur chaque durée.",
    "Tâches créatives aux heures où vous êtes en forme.",
    "Quand tout semble urgent : « qu'est-ce qui peut attendre ? ».",
    "Gardez la liste dans la note « To do » d'Obsidian."
  ] },
  { type: "limites", titre: "Limites", textes: [
    "Claude ne connaît que l'agenda et ce que vous lui dites : un rendez-vous noté ailleurs lui échappe. Les durées sont des estimations. Rien n'est créé dans l'agenda sans accord."
  ] },
  { type: "exercice", titre: "À vous", textes: [], phrase: "Voici mes tâches de la semaine avec leur durée : [vos tâches]. Regarde mon Google Agenda et propose-moi un planning réaliste, sans rien ajouter avant mon accord." }
];

window.COURS["annonces"] = [
  { type: "marche", titre: "Ce que ça fait", textes: [
    "Claude rédige une **annonce** (assistant, stagiaire, partenaire) à partir du poste, des missions, des horaires et de la rémunération. Il l'adapte au site de publication.",
    "Il compare les candidatures selon **vos** critères et fait un tableau.",
    "Il prépare les questions d'entretien. Le choix reste le vôtre."
  ] },
  { type: "conversation", titre: "Exemple", textes: ["Assistant photo pour les mariages."],
    echanges: [
      { qui: "vous", texte: "Rédige une annonce pour un assistant photo, les samedis de mai à septembre, pour des mariages. Il doit savoir porter le matériel, gérer la lumière et avoir le permis." },
      { qui: "claude", texte: "Titre « Assistant photo mariages, les samedis de mai à septembre », trois paragraphes (le Studio, les missions, le profil), modalités de candidature. Rémunération à indiquer ?" },
      { qui: "vous", texte: "Oui, mets « selon expérience ». Maintenant voici les 9 candidatures reçues." },
      { qui: "claude", texte: "4 candidats ont le permis et une expérience en mariage. 2 n'ont jamais utilisé de flash. Les 3 profils les plus complets sont en tête, avec leurs différences." },
      { qui: "vous", texte: "Prépare les questions d'entretien." },
      { qui: "claude", texte: "8 questions, dont 2 mises en situation : « La mariée arrive avec une heure de retard, que faites-vous ? »" }
    ] },
  { type: "etapes", titre: "Comment faire", textes: [],
    etapes: [
      { titre: "Décrire le poste", texte: "Missions, dates, lieu, rémunération, priorités." },
      { titre: "Relire l'annonce", texte: "Changez les mots qui ne vous ressemblent pas." },
      { titre: "La publier", texte: "Copiez-la sur le site choisi, ou donnez votre accord pour que Claude la publie." },
      { titre: "Rassembler les candidatures", texte: "Joignez les CV ou indiquez où ils sont (mails, Drive)." },
      { titre: "Donner vos critères", texte: "Indispensable et plus." },
      { titre: "Demander tableau et questions", texte: "Claude compare et prépare l'entretien. Vous décidez." }
    ] },
  { type: "reels", titre: "Ils l'ont fait", textes: [],
    exemples: [
      { qui: "Braintrust", quoi: "Cette plateforme de recrutement rédige les offres d'emploi avec un outil fait avec Claude. Ses clients reçoivent 25 % de candidatures en plus.", source: "anthropic.com" },
      { qui: "Anthropic", quoi: "Anthropic utilise Claude pour écrire ses offres d'emploi et préparer ses questions d'entretien.", source: "anthropic.com" }
    ] },
  { type: "astuces", titre: "Astuces", textes: [], astuces: [
    "Dates et rémunération dès le début : moins de candidatures hors sujet.",
    "Demandez une relecture « comme un candidat qui hésite ».",
    "Donnez vos critères avant les CV.",
    "Demandez des questions de mise en situation."
  ] },
  { type: "limites", titre: "Limites", textes: [
    "La loi interdit de choisir selon l'âge, le sexe, l'origine, la santé ou la vie privée : aucun critère de ce type, ni dans l'annonce. Les CV sont des données personnelles : ne les gardez que le temps nécessaire. L'entretien et le choix vous reviennent."
  ] },
  { type: "exercice", titre: "À vous", textes: [], phrase: "Rédige une annonce claire pour un assistant photo au Studio de Malet, les samedis de mai à septembre, pour des mariages, rémunération selon expérience." }
];

window.COURS["logos"] = [
  { type: "marche", titre: "Ce que ça fait", textes: [
    "Claude dessine en code (format **SVG**) : formes, traits, couleurs. Le dessin reste net à toutes les tailles.",
    "Il fait des logos simples, des icônes assorties, des pictogrammes, des illustrations épurées.",
    "Vous donnez style, couleurs et message ; il propose plusieurs pistes. Les ajustements se font avec des mots : « plus fin », « en doré ».",
    "Pas de photo réaliste ni de dessin à la main détaillé."
  ] },
  { type: "conversation", titre: "Exemple", textes: ["Logo d'un atelier de l'École de Malet."],
    echanges: [
      { qui: "vous", texte: "Propose-moi 5 pistes de logo pour un atelier « Lumière naturelle » de l'École de Malet. Élégant, pas enfantin, crème et doré." },
      { qui: "claude", texte: "5 pistes : soleil en lignes fines, fenêtre avec un rayon, diaphragme d'objectif en forme de soleil, initiales LN entrelacées, feuille traversée par la lumière." },
      { qui: "vous", texte: "J'aime le diaphragme. Plus fin, et avec le nom en dessous." },
      { qui: "claude", texte: "Trois variantes, traits plus fins, « Lumière naturelle » en lettres espacées dessous." },
      { qui: "vous", texte: "La deuxième. Fais-moi une version pour Instagram." },
      { qui: "claude", texte: "Version ronde pour la photo de profil et version sur fond foncé." }
    ] },
  { type: "etapes", titre: "Comment faire", textes: [],
    etapes: [
      { titre: "Décrire le projet", texte: "Nom, public, ambiance, deux ou trois couleurs." },
      { titre: "Demander plusieurs pistes", texte: "« Propose 5 pistes différentes »." },
      { titre: "Choisir une piste", texte: "Laquelle et pourquoi." },
      { titre: "Ajuster", texte: "Une remarque à la fois : épaisseur, taille, couleur, police." },
      { titre: "Décliner", texte: "Fond clair, fond foncé, rond pour les réseaux." },
      { titre: "Récupérer les fichiers", texte: "Fichiers à télécharger ou envoi vers Canva." }
    ] },
  { type: "reels", titre: "Ils l'ont fait", textes: [],
    exemples: [
      { qui: "Anne", quoi: "Les illustrations de l'appli Cours Claude ont été dessinées par Claude de cette façon.", source: "Chez Anne" }
    ] },
  { type: "astuces", titre: "Astuces", textes: [], astuces: [
    "Montrez un logo que vous aimez pour le style, sans le copier.",
    "Testez le logo en tout petit : il doit rester lisible.",
    "Deux couleurs et une police maximum.",
    "Gardez les pistes refusées."
  ] },
  { type: "limites", titre: "Limites", textes: [
    "Pour une identité complète, un graphiste reste utile. Vérifiez que le logo ne ressemble pas à une marque existante. Pour une marque importante : dépôt à l'INPI."
  ] },
  { type: "exercice", titre: "À vous", textes: [], phrase: "Propose-moi 5 pistes de logo simples et élégantes pour un atelier photo « Lumière naturelle » de l'École de Malet, en crème et doré." }
];

window.COURS["cartes"] = [
  { type: "marche", titre: "Ce que ça fait", textes: [
    "Claude crée une **carte interactive** : on l'agrandit, on la déplace, vos lieux sont marqués par des repères.",
    "Un clic sur un repère ouvre une fiche : notes, meilleure heure de lumière, accès, photo.",
    "Il trace un **itinéraire** : ordre des étapes, distances, heures de lever et de coucher du soleil.",
    "La carte s'ouvre comme une page, sur ordinateur ou téléphone. Partage par lien si vous le décidez."
  ] },
  { type: "conversation", titre: "Exemple", textes: ["Lieux de séance en extérieur."],
    echanges: [
      { qui: "vous", texte: "Fais-moi une carte de repérage avec mes lieux de séance en extérieur : le parc du château, le bord de la rivière, la vieille halle, le champ de lavande." },
      { qui: "claude", texte: "Il me faut la ville ou l'adresse de chaque lieu pour placer les repères." },
      { qui: "vous", texte: "Tout est autour de Malet, je te donne les adresses." },
      { qui: "claude", texte: "4 repères placés. Chaque fiche a une case « notes » et une case « meilleure lumière »." },
      { qui: "vous", texte: "Ajoute : lavande, fin juin au coucher du soleil ; halle, ombre l'après-midi." },
      { qui: "claude", texte: "Ajouté. Une couleur par saison idéale : vert printemps, violet été." }
    ] },
  { type: "etapes", titre: "Comment faire", textes: [],
    etapes: [
      { titre: "Lister les lieux", texte: "Noms et adresses." },
      { titre: "Demander la carte", texte: "« Fais-moi une carte interactive avec ces lieux »." },
      { titre: "Vérifier les repères", texte: "Agrandissez et contrôlez chaque position." },
      { titre: "Ajouter vos notes", texte: "Lumière, accès, stationnement, autorisations." },
      { titre: "Ajouter un itinéraire", texte: "Ordre souhaité ou trajet le plus court." },
      { titre: "La garder ou la partager", texte: "Elle reste dans vos créations ; lien de partage seulement si vous le voulez." }
    ] },
  { type: "astuces", titre: "Astuces", textes: [], astuces: [
    "Adresses précises : les noms seuls peuvent être confondus.",
    "Meilleure saison et heure de lumière pour chaque lieu.",
    "Une carte par usage : repérage, clients, voyage."
  ] },
  { type: "limites", titre: "Limites", textes: [
    "Adresse floue = repère mal placé : vérifiez. Les heures de soleil sont calculées ; la météo n'est pas incluse. Une carte partagée montre les lieux à tous : pas d'adresse personnelle de client. Certains lieux exigent une autorisation de prise de vue : notez-le."
  ] },
  { type: "exercice", titre: "À vous", textes: [], phrase: "Crée-moi une carte interactive de mes lieux de séance en extérieur, avec pour chacun une fiche « notes » et « meilleure lumière ». Voici les lieux : [vos lieux]." }
];

window.COURS["jeux"] = [
  { type: "marche", titre: "Ce que ça fait", textes: [
    "Claude crée de **petits jeux** qui s'ouvrent comme une page : quiz, mémoire, devinettes, cartes à retourner.",
    "Il écrit questions, réponses et explications, et fabrique boutons, score et couleurs.",
    "Le jeu se teste tout de suite et se partage par un lien."
  ] },
  { type: "conversation", titre: "Exemple", textes: ["Quiz pour les élèves de l'École."],
    echanges: [
      { qui: "vous", texte: "Crée un quiz « Devine le réglage » pour les élèves de l'École : on décrit une photo, il faut trouver l'ouverture, la vitesse ou l'ISO." },
      { qui: "claude", texte: "10 questions. Exemple : « Un portrait avec le fond très flou » : f/1.8, f/8 ou f/16 ? Une explication courte après chaque réponse." },
      { qui: "vous", texte: "Ajoute un score et un niveau à la fin." },
      { qui: "claude", texte: "0 à 4 : « Apprenti ». 5 à 7 : « Photographe ». 8 à 10 : « Maître de la lumière »." },
      { qui: "vous", texte: "Mets les couleurs de l'École." },
      { qui: "claude", texte: "Couleurs de l'École de Malet, ombres douces, boutons arrondis. Prêt à tester." }
    ] },
  { type: "etapes", titre: "Comment faire", textes: [],
    etapes: [
      { titre: "Dire le but", texte: "Pour qui, pour apprendre quoi, combien de temps." },
      { titre: "Choisir le type", texte: "Quiz, mémoire, vrai ou faux, cartes à retourner." },
      { titre: "Vérifier le contenu", texte: "Chaque question et chaque réponse." },
      { titre: "Tester", texte: "Jouez une partie entière." },
      { titre: "Ajuster", texte: "Difficulté, nombre de questions, messages, couleurs." },
      { titre: "Partager", texte: "Lien de partage envoyé aux élèves." }
    ] },
  { type: "reels", titre: "Ils l'ont fait", textes: [],
    exemples: [
      { qui: "Super Teacher", quoi: "Cette entreprise de soutien scolaire utilise Claude pour écrire la base de ses jeux éducatifs, ensuite vérifiés par ses ingénieurs.", source: "anthropic.com" },
      { qui: "Des enseignants étudiés par Anthropic", quoi: "Le rapport d'Anthropic sur les enseignants décrit des quiz interactifs à correction automatique créés avec Claude.", source: "anthropic.com" }
    ] },
  { type: "astuces", titre: "Astuces", textes: [], astuces: [
    "Une explication après chaque réponse.",
    "10 questions par jeu ; plusieurs petits jeux plutôt qu'un long.",
    "Mélangez facile et difficile.",
    "Ordre des questions aléatoire à chaque partie."
  ] },
  { type: "limites", titre: "Limites", textes: [
    "Claude peut se tromper sur un détail technique : relisez avant de partager. Jeux simples seulement. Formation payante : ne mettez pas tout son contenu dans un jeu public."
  ] },
  { type: "exercice", titre: "À vous", textes: [], phrase: "Crée un quiz de 10 questions « Devine le réglage » pour les élèves de l'École de Malet, avec une explication après chaque réponse et un score à la fin." }
];

window.COURS["modeles"] = [
  { type: "marche", titre: "Ce que ça fait", textes: [
    "Claude rédige des **modèles** de documents : conditions générales de vente, charte d'utilisation des photos, procédure, contrat type.",
    "Il part de vos règles : délais, tarifs, droits sur les photos. Texte en articles, français simple.",
    "Pour le juridique, c'est un brouillon à faire vérifier par un professionnel du droit.",
    "Il produit le document en Word ou en PDF."
  ] },
  { type: "conversation", titre: "Exemple", textes: ["Charte d'utilisation des photos."],
    echanges: [
      { qui: "vous", texte: "Écris une charte d'utilisation des photos livrées à mes clients particuliers. Ils peuvent les mettre sur les réseaux avec mon nom, mais pas les modifier avec des filtres ni les vendre." },
      { qui: "claude", texte: "Charte en 6 points : usages permis, mention « Studio de Malet », interdits, tirages, durée, contact." },
      { qui: "vous", texte: "Et si une entreprise veut utiliser une photo pour sa publicité ?" },
      { qui: "claude", texte: "Article ajouté : usage commercial = accord écrit et cession de droits séparée. Point à faire relire par un juriste." },
      { qui: "vous", texte: "Fais-en un PDF." },
      { qui: "claude", texte: "PDF prêt : logo en haut, date de mise à jour en bas." }
    ] },
  { type: "etapes", titre: "Comment faire", textes: [],
    etapes: [
      { titre: "Dire le document voulu", texte: "Conditions de vente, charte, procédure, contrat type." },
      { titre: "Donner vos règles", texte: "Délais, acompte, annulation, droits." },
      { titre: "Lire le brouillon", texte: "Chaque règle doit être la vôtre." },
      { titre: "Demander les oublis", texte: "« Qu'est-ce qui manque dans ce document ? »." },
      { titre: "Faire valider", texte: "Avocat ou organisation professionnelle pour le juridique." },
      { titre: "Produire le fichier", texte: "Version Word ou PDF finale." }
    ] },
  { type: "reels", titre: "Ils l'ont fait", textes: [],
    exemples: [
      { qui: "Spellbook", quoi: "Cet outil pour avocats utilise Claude pour rédiger et relire des contrats dans Word. Il annonce un travail environ 10 fois plus rapide.", source: "claude.com" },
      { qui: "L'équipe juridique d'Anthropic", quoi: "Elle utilise Claude pour annoter des contrats et relire des contenus ; les relectures sont passées de plusieurs jours à quelques heures.", source: "claude.com" }
    ] },
  { type: "astuces", titre: "Astuces", textes: [], astuces: [
    "Donnez vos règles réelles.",
    "Une version courte pour le client, une complète pour vous.",
    "Datez chaque version.",
    "Donnez un document dont vous aimez le ton."
  ] },
  { type: "limites", titre: "Limites", textes: [
    "Claude n'est pas avocat et peut ignorer un changement récent de la loi. Conditions de vente, contrats, droits d'auteur : validation par un professionnel. Ne copiez pas les conditions d'un concurrent : elles sont protégées."
  ] },
  { type: "exercice", titre: "À vous", textes: [], phrase: "Écris un brouillon de charte claire sur l'utilisation des photos livrées aux clients particuliers du Studio de Malet, puis dis-moi quels points je dois faire vérifier par un juriste." }
];

window.COURS["audio"] = [
  { type: "marche", titre: "Ce que ça fait", textes: [
    "À partir d'un enregistrement (réunion, interview, cours), Claude produit un **texte**, un **résumé** et la **liste des actions** (qui fait quoi).",
    "La **transcription** (voix en texte) est faite par l'enregistreur du téléphone, l'outil de visio ou Claude. Sur l'ordinateur, Claude peut travailler directement sur un fichier son ou vidéo.",
    "Depuis le texte : résumé, décisions, citations exactes, fiche de cours, sous-titres pour DaVinci."
  ] },
  { type: "conversation", titre: "Exemple", textes: ["Interview pour un film d'entreprise."],
    echanges: [
      { qui: "vous", texte: "Voici l'interview du directeur, 25 minutes. Fais-moi la transcription complète." },
      { qui: "claude", texte: "Texte complet avec l'heure de chaque phrase. [inaudible] à deux endroits où le son était couvert." },
      { qui: "vous", texte: "Trouve-moi les 5 meilleures phrases pour le film, moins de 15 secondes chacune." },
      { qui: "claude", texte: "5 extraits avec heures de début et de fin pour DaVinci. Le plus fort : 12 min 40." },
      { qui: "vous", texte: "Prépare les sous-titres de ces extraits." },
      { qui: "claude", texte: "Fichier de sous-titres, lignes de 2 secondes, prêt à importer dans DaVinci." }
    ] },
  { type: "etapes", titre: "Comment faire", textes: [],
    etapes: [
      { titre: "Enregistrer", texte: "Téléphone, caméra ou visio. Prévenez les personnes enregistrées." },
      { titre: "Donner le fichier", texte: "Joignez le fichier ou sa transcription, ou indiquez son emplacement sur l'ordinateur." },
      { titre: "Demander le texte", texte: "« Transcris en entier, avec les heures »." },
      { titre: "Demander ce qui sert", texte: "Résumé, décisions, citations, fiche de cours ou sous-titres." },
      { titre: "Vérifier les noms", texte: "Noms propres et chiffres sont souvent mal entendus." },
      { titre: "Ranger", texte: "Faites enregistrer le résultat dans le Drive ou Obsidian." }
    ] },
  { type: "reels", titre: "Ils l'ont fait", textes: [],
    exemples: [
      { qui: "Otter", quoi: "Cet outil de notes de réunion utilise Claude, qui lit de très longues transcriptions d'un coup.", source: "anthropic.com" },
      { qui: "Zoom", quoi: "L'assistant de Zoom utilise Claude, avec d'autres modèles, pour résumer les réunions. Zoom annonce des résumés 14 % plus justes selon ses tests.", source: "anthropic.com" },
      { qui: "tl;dv", quoi: "Cet outil d'enregistrement de réunions produit avec Claude des résumés deux fois plus vite.", source: "anthropic.com" }
    ] },
  { type: "astuces", titre: "Astuces", textes: [], astuces: [
    "Un bon micro près de la personne.",
    "Donnez la liste des noms propres avant la transcription.",
    "Demandez les heures de chaque phrase pour le montage.",
    "Réunion : « qui fait quoi, pour quand »."
  ] },
  { type: "limites", titre: "Limites", textes: [
    "En France, il faut prévenir avant d'enregistrer. Une transcription n'est jamais parfaite : vérifiez noms, chiffres et citations avant publication. Rangez les enregistrements en lieu sûr."
  ] },
  { type: "exercice", titre: "À vous", textes: [], phrase: "Voici l'enregistrement de mon interview. Transcris-la en entier avec les heures, puis propose-moi les 5 meilleurs extraits de moins de 15 secondes pour le montage." }
];

window.COURS["securite"] = [
  { type: "marche", titre: "Ce que ça fait", textes: [
    "Trois choses à protéger : **comptes** (mails, réseaux, banque), **fichiers** (photos des clients), **argent** (arnaques).",
    "Claude analyse un mail douteux et signale les signes d'arnaque : adresse étrange, urgence, lien trompeur.",
    "Il repère les risques de votre installation et propose un plan.",
    "Il explique comment activer la double vérification (code en plus du mot de passe) sur chaque compte.",
    "**Claude ne touche pas à vos mots de passe.** Vous faites ces réglages vous-même."
  ] },
  { type: "conversation", titre: "Exemple", textes: ["Sauvegarde des séances."],
    echanges: [
      { qui: "vous", texte: "Mes photos sont sur les cartes, puis sur mon ordinateur, puis sur un disque dur. Est-ce que c'est sûr ?" },
      { qui: "claude", texte: "Non : le disque et l'ordinateur sont au même endroit. Un vol ou un dégât des eaux fait tout perdre. Règle « 3-2-1 » : 3 copies, 2 supports différents, 1 ailleurs." },
      { qui: "vous", texte: "Concrètement, je fais quoi ?" },
      { qui: "claude", texte: "Après chaque séance : 1. garder les cartes sans les effacer jusqu'à la livraison ; 2. copier sur l'ordinateur et le disque ; 3. envoyer une copie dans un stockage en ligne. Je fais la liste à cocher ?" },
      { qui: "vous", texte: "Et ce mail qui dit que mon compte Instagram va être fermé ?" },
      { qui: "claude", texte: "Arnaque : l'adresse ne vient pas d'Instagram, le ton est pressant, le lien mène à un autre site. Ne cliquez pas, supprimez-le." }
    ] },
  { type: "etapes", titre: "Comment faire", textes: [],
    etapes: [
      { titre: "Décrire votre installation", texte: "Où sont les photos, quels comptes, qui a accès à quoi." },
      { titre: "Demander les risques", texte: "« Qu'est-ce qui pourrait mal tourner ? Classe du plus grave au moins grave »." },
      { titre: "Obtenir un plan", texte: "Des actions simples, une par une." },
      { titre: "Faire les réglages vous-même", texte: "Mots de passe et double vérification : Claude indique où aller." },
      { titre: "Vérifier les mails douteux", texte: "Copiez le mail à Claude avant de cliquer." },
      { titre: "Refaire le point", texte: "Une fois par an." }
    ] },
  { type: "reels", titre: "Ils l'ont fait", textes: [],
    exemples: [
      { qui: "Doppel", quoi: "Cette entreprise protège contre l'hameçonnage (faux mails et faux sites). Elle s'appuie sur Claude ; plus de 300 entreprises sont clientes.", source: "claude.com" },
      { qui: "Stairwell", quoi: "Cette société de cybersécurité utilise Claude pour repérer et comprendre des menaces informatiques sophistiquées.", source: "claude.com" }
    ] },
  { type: "astuces", titre: "Astuces", textes: [], astuces: [
    "Double vérification d'abord sur la boîte mail : elle donne accès aux autres comptes.",
    "Un vrai service ne demande jamais le mot de passe par mail.",
    "Vérifiez de temps en temps qu'une sauvegarde se relit.",
    "Mail douteux : ne cliquez pas, demandez à Claude."
  ] },
  { type: "limites", titre: "Limites", textes: [
    "N'écrivez jamais vos mots de passe dans une conversation. En cas de piratage réel : le service concerné ou cybermalveillance.gouv.fr. L'analyse d'un mail est un avis : dans le doute, abstenez-vous."
  ] },
  { type: "exercice", titre: "À vous", textes: [], phrase: "Voici comment je garde mes photos aujourd'hui : [votre façon de faire]. Repère les risques et propose-moi un plan de sauvegarde simple pour ne jamais perdre une séance." }
];

window.COURS["connecteursplus"] = [
  { type: "marche", titre: "Ce que ça fait", textes: [
    "Un **connecteur** est une autorisation qui permet à Claude de travailler dans un outil. Déjà reliés chez vous : Gmail, Drive, Agenda, Canva, Buffer, Tally.",
    "Il en existe des centaines (facturation, gestion de projets, boutiques en ligne, galeries clients), réunis dans l'**annuaire des connecteurs**, dans les réglages de l'appli Claude.",
    "Pour en ajouter un : le choisir, se connecter à l'outil, accepter l'autorisation."
  ] },
  { type: "conversation", titre: "Exemple", textes: ["Relier un logiciel de factures."],
    echanges: [
      { qui: "vous", texte: "J'utilise un logiciel pour mes factures. Est-ce que tu peux t'y relier ?" },
      { qui: "claude", texte: "Quel est son nom ? Je cherche dans l'annuaire des connecteurs." },
      { qui: "vous", texte: "Je te le donne." },
      { qui: "claude", texte: "Un connecteur existe. Relié, je pourrai lire vos factures, préparer les nouvelles et signaler les impayées. Étape pour vous : accepter l'autorisation dans la fenêtre." },
      { qui: "vous", texte: "C'est accepté." },
      { qui: "claude", texte: "Lien actif. 3 factures impayées depuis plus de 30 jours. Je prépare les relances en brouillon ?" }
    ] },
  { type: "etapes", titre: "Comment faire", textes: [],
    etapes: [
      { titre: "Nommer l'outil", texte: "Donnez à Claude le nom de l'outil." },
      { titre: "Laisser Claude chercher", texte: "Il vérifie si un connecteur existe." },
      { titre: "Ouvrir les réglages si besoin", texte: "Partie connecteurs des réglages de l'appli Claude." },
      { titre: "Accepter l'autorisation", texte: "Connectez-vous à l'outil et acceptez." },
      { titre: "Faire un essai", texte: "« Liste mes 5 dernières factures »." },
      { titre: "Retirer si besoin", texte: "Débranchez le connecteur dans les réglages." }
    ] },
  { type: "reels", titre: "Ils l'ont fait", textes: [],
    exemples: [
      { qui: "Anthropic", quoi: "En juillet 2025, Anthropic a lancé l'annuaire des connecteurs, avec Notion, Canva et Stripe (paiements), reliables en quelques clics.", source: "anthropic.com" },
      { qui: "Anne", quoi: "Gmail, Drive, Agenda, Canva, Buffer et Tally sont reliés : Claude trie vos mails et prépare les visuels Tabous Cathos.", source: "Chez Anne" }
    ] },
  { type: "astuces", titre: "Astuces", textes: [], astuces: [
    "Ne reliez que les outils utilisés.",
    "Premier essai : une tâche qui lit, sans modifier.",
    "Sans connecteur, demandez une autre solution à Claude.",
    "Retirez une fois par an les connecteurs inutiles."
  ] },
  { type: "limites", titre: "Limites", textes: [
    "Certains connecteurs sont réservés aux abonnements payants. Un connecteur donne accès à vos données : n'acceptez que des outils connus. Claude demande votre accord avant d'envoyer, publier ou payer, et ne paie jamais à votre place."
  ] },
  { type: "exercice", titre: "À vous", textes: [], phrase: "J'utilise [nom de l'outil] pour mon travail. Cherche s'il existe un connecteur pour le relier à toi, et dis-moi ce que tu pourrais faire pour moi avec." }
];

window.COURS["relecture"] = [
  { type: "marche", titre: "Ce que ça fait", textes: [
    "Claude relit un texte avant envoi : devis, mail délicat, texte public.",
    "Il cherche les **fautes**, les **phrases maladroites**, le **ton** (trop sec, trop familier) et les **oublis** : pièce jointe annoncée absente, date qui ne correspond pas au jour, total faux.",
    "Il montre chaque correction ; vous acceptez ou refusez. Option : orthographe seule, style intact.",
    "Indiquez le destinataire : la relecture s'y adapte."
  ] },
  { type: "conversation", titre: "Exemple", textes: ["Réponse à un client mécontent."],
    echanges: [
      { qui: "vous", texte: "Relis ce mail avant que je l'envoie à un client qui se plaint du délai de livraison. Je veux rester ferme mais aimable." },
      { qui: "claude", texte: "3 fautes corrigées. Phrase sèche : « Je vous avais prévenu du délai ». Proposition : « Comme indiqué lors de la réservation, le délai est de trois semaines »." },
      { qui: "vous", texte: "D'accord. Autre chose ?" },
      { qui: "claude", texte: "« Vous trouverez ci-joint la galerie » : aucun lien dans le mail. « Livraison jeudi 12 » : le 12 est un vendredi." },
      { qui: "vous", texte: "Bien vu, c'est vendredi. Corrige." },
      { qui: "claude", texte: "Version finale en brouillon dans Gmail. Vous l'envoyez." }
    ] },
  { type: "etapes", titre: "Comment faire", textes: [],
    etapes: [
      { titre: "Donner le texte", texte: "Collez-le, joignez le fichier ou indiquez le brouillon Gmail." },
      { titre: "Dire le destinataire", texte: "Client, mairie, élèves, abonnés Instagram." },
      { titre: "Dire ce que vous voulez", texte: "Fautes seules, ou aussi ton, clarté, chiffres." },
      { titre: "Lire chaque correction", texte: "Acceptez ou refusez une par une." },
      { titre: "Vérifier les chiffres", texte: "Devis : recalcul des totaux et vérification des dates." },
      { titre: "Envoyer", texte: "Vous-même, ou avec votre accord." }
    ] },
  { type: "reels", titre: "Ils l'ont fait", textes: [],
    exemples: [
      { qui: "L'équipe juridique d'Anthropic", quoi: "Elle fait relire par Claude les contenus marketing avant publication ; les relectures sont passées de plusieurs jours à quelques heures.", source: "claude.com" },
      { qui: "Anne", quoi: "Témoignages Tabous Cathos : Claude corrige seulement l'orthographe, sans changer un mot.", source: "Chez Anne" }
    ] },
  { type: "astuces", titre: "Astuces", textes: [], astuces: [
    "Texte à garder mot pour mot : « corrige uniquement l'orthographe ».",
    "« Lis-le comme le client qui le reçoit » pour juger le ton.",
    "Devis : toujours vérifier totaux et dates.",
    "Mail écrit sous l'énervement : faites-le relire avant envoi."
  ] },
  { type: "limites", titre: "Limites", textes: [
    "Claude peut « corriger » un nom propre ou un terme de métier juste : vous gardez le dernier mot. Il vérifie la cohérence, pas la vérité : un prix faux bien calculé passe. Rien n'est envoyé sans votre accord."
  ] },
  { type: "exercice", titre: "À vous", textes: [], phrase: "Relis ce texte avant envoi. Il est destiné à [destinataire]. Corrige les fautes, signale les phrases trop sèches et vérifie les dates et les chiffres. Montre-moi chaque correction." }
];
