window.COURS = window.COURS || {};

window.COURS["evenement"] = [
  { type: "marche", titre: "Comment ça marche", textes: [
    "Organiser un événement, c'est surtout ne rien oublier. Claude part de la date de l'événement et remonte le temps : c'est ce qu'on appelle un **rétroplanning**, un calendrier construit à l'envers, de la date finale jusqu'à aujourd'hui.",
    "Vous lui décrivez l'événement en quelques phrases : quoi, où, pour qui, quand et avec quel budget. Claude découpe alors le travail en grandes étapes, puis en petites tâches datées. Il ajoute ce qu'on oublie souvent : les assurances, les autorisations, l'accessibilité du lieu, les relances aux invités.",
    "Il fabrique aussi les documents utiles : la liste de matériel, le budget dans un tableau, le texte de l'invitation, le programme, les panneaux. Comme Claude est relié à votre Google Agenda, il peut ensuite y inscrire chaque échéance, après votre accord.",
    "Le plan n'est pas figé. Si la date change ou si un prestataire se désiste, vous le dites et Claude recalcule tout le calendrier."
  ]},
  { type: "conversation", titre: "Un exemple pas à pas", textes: ["Anne prépare une exposition de ses photos."],
    echanges: [
      { qui: "vous", texte: "Je fais une expo de 20 tirages au Studio le 15 mars, vernissage le soir. Fais-moi le plan complet." },
      { qui: "claude", texte: "Voici un rétroplanning en 12 semaines. Semaine 1 : choix des photos. Semaine 3 : commande des tirages et des cadres au laboratoire. Semaine 6 : invitations envoyées. Semaine 10 : relance. Semaine 11 : accrochage. Voulez-vous aussi le budget ?" },
      { qui: "vous", texte: "Oui, avec 1 500 euros maximum." },
      { qui: "claude", texte: "Voici un tableau : tirages, cadres, boissons, impression des cartons, communication. Total estimé 1 380 euros, avec une marge de 120 euros pour les imprévus. Les prix sont à confirmer par vos devis." },
      { qui: "vous", texte: "Mets les étapes dans mon agenda." },
      { qui: "claude", texte: "Je vais créer 9 rappels dans Google Agenda, du 15 décembre au 15 mars. Je vous montre la liste avant de les ajouter." }
    ] },
  { type: "etapes", titre: "Comment faire", textes: ["Pour un premier événement, suivez ces étapes."],
    etapes: [
      { titre: "Ouvrir une nouvelle conversation", texte: "Dans l'appli Claude, sur l'ordinateur ou le téléphone, commencez une conversation dédiée à l'événement et donnez-lui son nom." },
      { titre: "Décrire l'événement", texte: "Écrivez en vrac : le type d'événement, la date, le lieu, le nombre d'invités, le budget, ce qui compte le plus pour vous." },
      { titre: "Demander le rétroplanning", texte: "Écrivez : « Fais-moi un rétroplanning semaine par semaine jusqu'à la date. »" },
      { titre: "Demander les listes", texte: "Demandez ensuite la liste du matériel, le budget en tableau et la liste des personnes à contacter." },
      { titre: "Faire rédiger les textes", texte: "Invitation, mail aux prestataires, programme : Claude les prépare, vous les relisez." },
      { titre: "Mettre les dates dans l'agenda", texte: "Demandez à Claude d'ajouter les échéances dans Google Agenda. Il vous montre la liste avant de les créer." }
    ] },
  { type: "astuces", titre: "Les astuces des pros", textes: [], astuces: [
    "Donnez toujours le budget maximum : Claude adapte ses propositions et prévoit une marge.",
    "Demandez « Qu'est-ce que j'oublie ? » à la fin : il repère souvent l'assurance, les autorisations ou le plan B en cas de pluie.",
    "Gardez une seule conversation par événement pour que Claude se souvienne de tout.",
    "Faites préparer un texte de relance à l'avance pour les invités qui n'ont pas répondu."
  ]},
  { type: "limites", titre: "Ce qu'il faut savoir", textes: [
    "Les prix donnés par Claude sont des estimations : seuls les devis des prestataires comptent.",
    "Claude n'envoie aucune invitation et ne réserve rien sans votre accord. Les paiements restent toujours entre vos mains.",
    "Pour les règles locales (autorisation de la mairie, sécurité d'un lieu public), vérifiez toujours auprès de l'organisme concerné."
  ]},
  { type: "exercice", titre: "À vous de jouer", textes: ["Choisissez un petit événement réel, un atelier photo par exemple, et copiez cette phrase."], phrase: "J'organise un atelier photo de 3 heures pour 8 personnes au Studio dans deux mois. Fais-moi le rétroplanning, la liste du matériel et le mail d'invitation." }
];

window.COURS["schemas"] = [
  { type: "marche", titre: "Comment ça marche", textes: [
    "Un schéma montre en un coup d'œil ce qu'une page de texte explique mal : qui fait quoi, dans quel ordre, et comment les idées sont liées.",
    "Vous racontez votre projet à Claude avec vos mots, même en désordre. Il repère les étapes, les personnes et les liens, puis il dessine. Il peut faire un **parcours** (des cases reliées par des flèches), une **carte d'idées** (une idée au centre et des branches autour) ou un **organigramme** (qui dépend de qui).",
    "Le dessin apparaît directement dans la conversation, sur l'ordinateur. Vous pouvez demander de renommer une case, d'en ajouter une, de changer les couleurs. Claude peut aussi l'enregistrer comme une image ou comme une page à partager.",
    "C'est très utile pour expliquer une organisation à un client, à une stagiaire, ou pour y voir clair soi-même."
  ]},
  { type: "conversation", titre: "Un exemple pas à pas", textes: ["Anne veut montrer le parcours d'un client du Studio."],
    echanges: [
      { qui: "vous", texte: "Un client m'écrit, je fais un devis, il signe, on fait la séance, je trie, je retouche, je livre une galerie. Fais-en un schéma." },
      { qui: "claude", texte: "Voici un parcours en 7 cases reliées par des flèches, de la première demande à la livraison. J'ai mis en couleur les étapes où le client agit." },
      { qui: "vous", texte: "Ajoute l'acompte après la signature." },
      { qui: "claude", texte: "C'est ajouté entre la signature et la séance. Voulez-vous aussi les délais sous chaque case ?" },
      { qui: "vous", texte: "Oui, et enregistre-le en image." },
      { qui: "claude", texte: "J'ai ajouté les délais habituels que vous m'avez donnés et je l'ai enregistré en image dans votre dossier." }
    ] },
  { type: "etapes", titre: "Comment faire", textes: ["Sur l'ordinateur, c'est là que les schémas s'affichent le mieux."],
    etapes: [
      { titre: "Ouvrir une conversation", texte: "Dans l'appli Claude sur l'ordinateur, commencez une nouvelle conversation." },
      { titre: "Raconter en vrac", texte: "Décrivez le projet comme vous le diriez à une amie, sans chercher à être organisée." },
      { titre: "Dire le type de schéma", texte: "Précisez : « un parcours avec des flèches », « une carte d'idées » ou « qui fait quoi »." },
      { titre: "Regarder le dessin", texte: "Le schéma s'affiche dans la conversation. Prenez le temps de le lire." },
      { titre: "Corriger", texte: "Demandez les changements : ajouter, renommer, déplacer, changer les couleurs." },
      { titre: "Enregistrer", texte: "Demandez à Claude de l'enregistrer en image ou en page à partager." }
    ] },
  { type: "astuces", titre: "Les astuces des pros", textes: [], astuces: [
    "Commencez simple : 5 à 8 cases. On ajoute les détails ensuite.",
    "Demandez les couleurs de votre marque pour un schéma à montrer aux clients.",
    "Pour un long projet, demandez un schéma par grande partie plutôt qu'un seul énorme dessin.",
    "Demandez « qu'est-ce qui manque dans ce parcours ? » : Claude repère souvent une étape oubliée."
  ]},
  { type: "limites", titre: "Ce qu'il faut savoir", textes: [
    "Sur le téléphone, les grands schémas sont petits et difficiles à lire : préférez l'ordinateur.",
    "Claude dessine ce que vous dites. Si une étape manque dans votre récit, elle manquera dans le schéma : relisez.",
    "Ce n'est pas un logiciel de dessin : pour un rendu très graphique, passez ensuite par Canva."
  ]},
  { type: "exercice", titre: "À vous de jouer", textes: ["Dessinez le parcours d'un client du Studio."], phrase: "Voici comment se passe une commande au Studio, de la première demande à la livraison des photos : [racontez]. Fais-en un schéma clair avec des flèches." }
];

window.COURS["referencement"] = [
  { type: "marche", titre: "Comment ça marche", textes: [
    "Être bien placé sur Google, c'est ce qu'on appelle le **référencement**. Google lit les pages de votre site comme un robot : il regarde les titres, les descriptions, les textes et même les descriptions cachées des images.",
    "Claude peut lire votre site comme Google le fait. Il repère ce qui manque : une page sans titre clair, une photo sans description, un texte qui ne contient jamais les mots que vos clients tapent, comme « photographe mariage Bordeaux ».",
    "Il vous donne ensuite les corrections par ordre d'importance, avec le texte exact à mettre : le titre de chaque page, sa courte description, le texte de chaque image.",
    "Enfin, il propose des articles à écrire. Un article qui répond à une vraie question de vos futurs clients, par exemple « Combien coûte un photographe de mariage ? », attire des visites pendant des années."
  ]},
  { type: "conversation", titre: "Un exemple pas à pas", textes: ["Anne veut attirer plus de mariages."],
    echanges: [
      { qui: "vous", texte: "Regarde studiodemalet.fr. Je veux que les couples qui cherchent un photographe de mariage me trouvent." },
      { qui: "claude", texte: "J'ai lu le site. Trois points prioritaires : la page Mariage n'a pas de titre avec le mot « mariage » et la ville, 30 photos n'ont pas de description, et il n'y a aucun article." },
      { qui: "vous", texte: "Donne-moi le titre et la description de la page Mariage." },
      { qui: "claude", texte: "Titre : « Photographe de mariage en Gironde, Studio de Malet ». Description : « Reportage de mariage naturel et élégant, des préparatifs à la soirée. Devis gratuit. » À vous d'adapter la zone." },
      { qui: "vous", texte: "Et des idées d'articles ?" },
      { qui: "claude", texte: "Dix sujets, par exemple : « Les 10 plus beaux lieux de mariage de la région », « Le déroulé d'une journée de reportage », « Comment choisir son photographe »." }
    ] },
  { type: "etapes", titre: "Comment faire", textes: ["Une heure suffit pour un premier bilan."],
    etapes: [
      { titre: "Ouvrir une conversation", texte: "Dans l'appli Claude, sur l'ordinateur de préférence." },
      { titre: "Donner l'adresse du site", texte: "Écrivez l'adresse complète et demandez à Claude de lire les pages principales." },
      { titre: "Dire qui vous voulez attirer", texte: "Le type de clients, la ville ou la région, vos prestations phares." },
      { titre: "Demander le bilan", texte: "Écrivez : « Donne-moi les corrections par ordre d'importance. »" },
      { titre: "Demander les textes exacts", texte: "Pour chaque page : titre, description, textes des images." },
      { titre: "Mettre à jour le site", texte: "Collez les textes dans l'outil de votre site, ou demandez à Claude de le faire s'il y a accès." },
      { titre: "Planifier les articles", texte: "Choisissez deux ou trois sujets et faites-les écrire un par un, avec vos photos." }
    ] },
  { type: "astuces", titre: "Les astuces des pros", textes: [], astuces: [
    "Une page = un sujet principal et une ville. Ne mélangez pas mariage et portrait sur la même page.",
    "Les descriptions d'images servent à Google et aux personnes aveugles : faites d'une pierre deux coups.",
    "Un article personnel, avec vos vraies photos et votre avis, vaut mieux que dix textes généraux.",
    "Refaites le bilan tous les six mois."
  ]},
  { type: "limites", titre: "Ce qu'il faut savoir", textes: [
    "Personne ne peut garantir la première place sur Google, ni Claude ni une agence.",
    "Les résultats prennent des semaines, parfois des mois.",
    "Claude ne voit pas vos statistiques de visites sauf si vous les lui donnez. Relisez toujours les textes : ils doivent vous ressembler."
  ]},
  { type: "exercice", titre: "À vous de jouer", textes: ["Faites le premier bilan de votre site."], phrase: "Lis mon site studiodemalet.fr et dis-moi les 5 corrections les plus importantes pour que les couples qui cherchent un photographe de mariage dans ma région me trouvent sur Google." }
];

window.COURS["accessibilite"] = [
  { type: "marche", titre: "Comment ça marche", textes: [
    "Rendre un contenu accessible, c'est permettre à tout le monde d'en profiter : les personnes aveugles ou malvoyantes, les personnes sourdes, celles qui lisent difficilement le français.",
    "Les personnes aveugles utilisent un **lecteur d'écran** : un logiciel qui lit la page à voix haute. Devant une photo, il lit sa description cachée, qu'on appelle le **texte alternatif**. Sans elle, il dit seulement « image ».",
    "Claude regarde vos photos et écrit pour chacune une description courte et juste. Il peut aussi préparer les sous-titres d'une vidéo à partir de ce qui est dit, et réécrire un texte en version « facile à lire » : phrases courtes, mots simples.",
    "Pour une photographe, c'est un vrai plus : vos images existent aussi pour ceux qui ne les voient pas, et Google les comprend mieux."
  ]},
  { type: "conversation", titre: "Un exemple pas à pas", textes: ["Anne veut décrire les photos de sa page Portrait."],
    echanges: [
      { qui: "vous", texte: "Voici les 12 photos de ma page Portrait. Écris une description pour chacune." },
      { qui: "claude", texte: "Photo 1 : « Femme aux cheveux gris souriant près d'une fenêtre, lumière douce du matin. » Photo 2 : « Enfant riant aux éclats dans un champ de blé au coucher du soleil. » Et ainsi de suite pour les 12." },
      { qui: "vous", texte: "Ne dis pas l'âge des gens." },
      { qui: "claude", texte: "C'est corrigé : je décris la scène, la lumière et l'émotion, sans supposer l'âge." },
      { qui: "vous", texte: "Fais aussi une version facile à lire de ma page Tarifs." },
      { qui: "claude", texte: "Voici la version simple : une phrase par idée, les prix en premier, aucun mot compliqué." }
    ] },
  { type: "etapes", titre: "Comment faire", textes: ["Commencez par les photos de votre site."],
    etapes: [
      { titre: "Ouvrir une conversation", texte: "Dans l'appli Claude, sur l'ordinateur ou le téléphone." },
      { titre: "Ajouter les photos", texte: "Joignez les images à votre message avec le trombone, ou donnez l'adresse de la page." },
      { titre: "Demander les descriptions", texte: "Écrivez : « Écris une description courte pour chaque photo, pour une personne aveugle. »" },
      { titre: "Relire", texte: "Vérifiez que chaque description est juste et ne suppose rien sur les personnes." },
      { titre: "Les mettre sur le site", texte: "Collez chaque texte dans le champ prévu pour la description de l'image, ou demandez à Claude de le faire s'il a accès." },
      { titre: "Passer aux vidéos et textes", texte: "Demandez ensuite les sous-titres de vos vidéos et une version facile à lire de vos pages importantes." }
    ] },
  { type: "astuces", titre: "Les astuces des pros", textes: [], astuces: [
    "Une bonne description tient en une phrase : qui, quoi, où, quelle ambiance.",
    "Inutile d'écrire « photo de » : le lecteur d'écran le dit déjà.",
    "Sur Instagram, vous pouvez aussi ajouter un texte alternatif à chaque photo : demandez-le à Claude en même temps que la légende.",
    "Pour les sous-titres, une ligne courte à la fois est plus lisible."
  ]},
  { type: "limites", titre: "Ce qu'il faut savoir", textes: [
    "Claude peut se tromper sur ce qu'il voit, surtout pour les détails ou les personnes. Relisez toujours.",
    "Il ne doit pas deviner l'origine, la religion ou la santé d'une personne sur une photo.",
    "Pour un site public soumis à des obligations légales d'accessibilité, un audit par un spécialiste reste nécessaire."
  ]},
  { type: "exercice", titre: "À vous de jouer", textes: ["Prenez trois de vos photos préférées et joignez-les à votre message."], phrase: "Écris pour chacune de ces photos une description courte et juste, pour une personne aveugle qui visite mon site, sans supposer l'âge ni l'origine des personnes." }
];

window.COURS["mails"] = [
  { type: "marche", titre: "Comment ça marche", textes: [
    "Claude est relié à votre Gmail. Cela veut dire qu'il peut lire vos mails, les chercher, les étiqueter et préparer des **brouillons** de réponse, c'est-à-dire des mails écrits mais pas envoyés.",
    "Chaque jour, vous pouvez lui demander de faire le tri : il classe les mails en urgents, à répondre, à lire plus tard et sans intérêt. Il vous fait un court résumé de ce qui compte.",
    "Pour les mails importants, il prépare une réponse dans votre ton. Elle reste dans vos brouillons. Vous la relisez, vous corrigez si besoin, et c'est vous qui envoyez.",
    "Il peut aussi repérer les factures et les pièces jointes, et les ranger dans le bon dossier de votre Google Drive."
  ]},
  { type: "conversation", titre: "Un exemple pas à pas", textes: ["Un matin, Anne fait trier ses mails."],
    echanges: [
      { qui: "vous", texte: "Trie mes mails d'aujourd'hui." },
      { qui: "claude", texte: "23 mails reçus. Urgent : une cliente demande à décaler sa séance de vendredi. À répondre : deux demandes de devis. À lire : 4 lettres d'information. Le reste est publicitaire." },
      { qui: "vous", texte: "Prépare les réponses aux devis." },
      { qui: "claude", texte: "Deux brouillons sont prêts dans Gmail, avec vos tarifs de séance portrait et une proposition de date. Je n'ai rien envoyé." },
      { qui: "vous", texte: "Et la cliente de vendredi ?" },
      { qui: "claude", texte: "J'ai préparé une réponse qui propose lundi ou mardi, selon vos créneaux libres dans l'agenda. Elle est dans vos brouillons." }
    ] },
  { type: "etapes", titre: "Comment faire", textes: ["La première fois prend cinq minutes, ensuite c'est quotidien."],
    etapes: [
      { titre: "Ouvrir une conversation", texte: "Dans l'appli Claude, sur l'ordinateur ou le téléphone." },
      { titre: "Demander le tri", texte: "Écrivez : « Trie mes mails d'aujourd'hui par urgence. »" },
      { titre: "Lire le résumé", texte: "Claude donne les mails classés, avec une phrase pour chacun." },
      { titre: "Demander les brouillons", texte: "Écrivez : « Prépare un brouillon pour chaque mail à répondre. »" },
      { titre: "Relire dans Gmail", texte: "Ouvrez Gmail, dossier Brouillons. Relisez et corrigez." },
      { titre: "Envoyer vous-même", texte: "Cliquez sur Envoyer pour ceux qui vous conviennent." }
    ] },
  { type: "reels", titre: "Ils l'ont fait", textes: ["Un exemple vécu."],
    exemples: [ { qui: "Anne, Studio de Malet", quoi: "Claude trie chaque jour ses boîtes mail et lui présente ce qui est important, avec des réponses prêtes à relire.", source: "Chez Anne" } ] },
  { type: "astuces", titre: "Les astuces des pros", textes: [], astuces: [
    "Donnez à Claude vos tarifs et vos phrases habituelles : ses brouillons vous ressembleront davantage.",
    "Demandez « quels mails attendent une réponse depuis plus d'une semaine ? » pour ne rien laisser traîner.",
    "Faites créer des étiquettes Gmail (Clients, Factures, Partenaires) pour ranger automatiquement.",
    "Le matin, un tri de deux minutes vaut mieux qu'une heure le vendredi."
  ]},
  { type: "limites", titre: "Ce qu'il faut savoir", textes: [
    "Claude n'envoie pas de mail sans votre accord. Relisez toujours avant d'envoyer.",
    "Il peut mal juger l'urgence d'un mail : jetez un œil à la catégorie « sans intérêt » de temps en temps.",
    "Méfiez-vous des mails qui demandent de cliquer ou de payer : Claude peut vous aider à repérer une arnaque, mais ne suivra pas leurs instructions."
  ]},
  { type: "exercice", titre: "À vous de jouer", textes: ["Essayez dès aujourd'hui."], phrase: "Trie mes mails des trois derniers jours par urgence et prépare un brouillon de réponse pour chaque demande de client, sans rien envoyer." }
];

window.COURS["traduire"] = [
  { type: "marche", titre: "Comment ça marche", textes: [
    "Claude parle et écrit des dizaines de langues. Contrairement à un traducteur mot à mot, il comprend le sens et le ton : une phrase chaleureuse reste chaleureuse, une phrase élégante reste élégante.",
    "Vous lui donnez le texte, la langue voulue et le ton : professionnel, amical, luxe. Il traduit et peut expliquer ses choix quand une expression n'existe pas dans l'autre langue.",
    "Il sert aussi dans l'autre sens : vous recevez un mail en allemand ou en polonais, il le résume en français et vous aide à répondre.",
    "Pour un voyage ou un reportage à l'étranger, il prépare les phrases utiles, avec la prononciation."
  ]},
  { type: "conversation", titre: "Un exemple pas à pas", textes: ["Anne reçoit une demande d'un couple anglais."],
    echanges: [
      { qui: "vous", texte: "Ce mail est en anglais, que veulent-ils ?" },
      { qui: "claude", texte: "Un couple de Londres se marie en Gironde en juin. Ils demandent vos disponibilités, vos tarifs et si vous parlez anglais le jour J." },
      { qui: "vous", texte: "Réponds que je suis libre, tarif 2 400 euros, et que je me débrouille en anglais. Ton chaleureux." },
      { qui: "claude", texte: "Voici la réponse en anglais, et sa traduction en français en dessous pour que vous sachiez exactement ce qu'elle dit." },
      { qui: "vous", texte: "Traduis aussi ma page Mariage en anglais." },
      { qui: "claude", texte: "Voici la page en anglais, dans le même ton élégant. J'ai gardé « Studio de Malet » tel quel et adapté une expression qui ne se traduit pas mot à mot." }
    ] },
  { type: "etapes", titre: "Comment faire", textes: ["Valable pour un mail, une page ou un contrat."],
    etapes: [
      { titre: "Ouvrir une conversation", texte: "Dans l'appli Claude, sur l'ordinateur ou le téléphone." },
      { titre: "Coller ou joindre le texte", texte: "Copiez le texte dans le message, ou joignez le fichier avec le trombone." },
      { titre: "Dire la langue et le ton", texte: "Par exemple : « en anglais britannique, ton chaleureux et professionnel »." },
      { titre: "Demander la traduction retour", texte: "Pour vérifier, demandez la traduction en français de ce que Claude a écrit." },
      { titre: "Faire relire si c'est important", texte: "Pour un contrat ou un site, faites relire par une personne dont c'est la langue maternelle." }
    ] },
  { type: "reels", titre: "Ils l'ont fait", textes: ["Des entreprises qui traduisent avec Claude."],
    exemples: [
      { qui: "Lokalise", quoi: "Cette plateforme de traduction de logiciels et de sites utilise Claude dans son moteur de traduction. Ses clients acceptent la grande majorité des traductions proposées.", source: "claude.com/customers" },
      { qui: "Orange (traduction de mangas)", quoi: "L'entreprise a construit avec Claude un outil qui traduit des mangas, y compris les onomatopées, et a fortement augmenté le nombre de titres traduits.", source: "claude.com/customers" },
      { qui: "Reversia", quoi: "Ce service traduit des boutiques en ligne dans plus de 110 langues grâce à Claude.", source: "claude.com/customers" }
    ] },
  { type: "astuces", titre: "Les astuces des pros", textes: [], astuces: [
    "Précisez le pays : l'anglais des États-Unis et celui du Royaume-Uni ne sont pas les mêmes.",
    "Donnez une liste de mots à ne pas traduire : nom du studio, noms de vos formules.",
    "Demandez toujours la traduction retour en français pour être sûre du message.",
    "Pour un appel, faites préparer 10 phrases clés et leur prononciation."
  ]},
  { type: "limites", titre: "Ce qu'il faut savoir", textes: [
    "Pour un contrat, une erreur peut coûter cher : une relecture par un traducteur professionnel reste conseillée.",
    "Les langues rares ou régionales sont moins bien maîtrisées que l'anglais ou l'espagnol.",
    "Claude ne connaît pas toujours les usages locaux d'un métier : demandez-lui s'il a un doute."
  ]},
  { type: "exercice", titre: "À vous de jouer", textes: ["Traduisez une page de vos prestations."], phrase: "Traduis ce texte de ma page Mariage en anglais britannique, dans un ton élégant et chaleureux, puis donne-moi la traduction en français de ta version pour que je vérifie : [collez le texte]" }
];

window.COURS["livre"] = [
  { type: "marche", titre: "Comment ça marche", textes: [
    "Écrire un livre ou une formation est un long chemin. Claude vous accompagne à chaque étape, sans écrire à votre place si vous ne le voulez pas.",
    "Au début, il transforme vos notes en vrac en **plan** : un sommaire avec les grandes parties et les chapitres. Ensuite, vous avancez un chapitre à la fois. Il peut proposer une première version, ou seulement relire la vôtre.",
    "En relecture, il repère les répétitions, les passages flous, les contradictions entre deux chapitres, les mots qui changent de sens en cours de route. Pour une formation, il propose des exercices et des questions de fin de chapitre.",
    "Le plus utile : un espace de travail qui contient tout le manuel. Claude garde ainsi le même ton et les mêmes termes du début à la fin."
  ]},
  { type: "conversation", titre: "Un exemple pas à pas", textes: ["Anne travaille sur le manuel de l'École de Malet."],
    echanges: [
      { qui: "vous", texte: "Voici mes notes pour le manuel : lumière, cadrage, retouche, relation client. Fais-moi un plan." },
      { qui: "claude", texte: "Voici un plan en 4 parties et 14 chapitres, du plus simple au plus avancé. Chaque chapitre se termine par un exercice pratique." },
      { qui: "vous", texte: "Relis mon chapitre 3 sur la lumière naturelle." },
      { qui: "claude", texte: "Le chapitre est clair. Trois remarques : le mot « contre-jour » est expliqué deux fois, un paragraphe contredit le chapitre 2 sur l'heure dorée, et la fin manque d'un exemple concret." },
      { qui: "vous", texte: "Propose un exercice pour la fin." },
      { qui: "claude", texte: "Exercice : photographier le même objet près d'une fenêtre à 9 h, 13 h et 18 h, puis comparer les trois images." }
    ] },
  { type: "etapes", titre: "Comment faire", textes: ["Pour un long projet, organisez-vous dès le départ."],
    etapes: [
      { titre: "Créer un espace dédié", texte: "Dans l'appli Claude sur l'ordinateur, créez un projet au nom du livre et ajoutez-y vos notes et vos chapitres." },
      { titre: "Donner le ton", texte: "Écrivez à qui s'adresse le livre et comment vous voulez parler : simple, chaleureux, technique." },
      { titre: "Demander le plan", texte: "Écrivez : « Fais-moi un plan à partir de ces notes. » Corrigez-le jusqu'à ce qu'il vous plaise." },
      { titre: "Avancer chapitre par chapitre", texte: "Une conversation par chapitre, dans le même projet." },
      { titre: "Faire relire", texte: "Demandez : répétitions, passages flous, contradictions avec les autres chapitres." },
      { titre: "Relecture finale", texte: "À la fin, demandez une relecture de l'ensemble pour la cohérence." }
    ] },
  { type: "astuces", titre: "Les astuces des pros", textes: [], astuces: [
    "Gardez une liste de vos mots clés et de leur définition : Claude les respectera partout.",
    "Demandez « qu'est-ce qu'un débutant ne comprendrait pas ici ? ».",
    "Faites lire un chapitre à voix haute par le téléphone : les lourdeurs s'entendent.",
    "Ajoutez vos propres anecdotes : c'est ce qui rend un livre unique."
  ]},
  { type: "limites", titre: "Ce qu'il faut savoir", textes: [
    "Claude peut se tromper sur un fait technique : vérifiez tout ce qui est chiffré ou réglementaire.",
    "Votre manuel est payant : ne le publiez pas en ligne, et gardez-le dans votre espace privé.",
    "Un texte entièrement écrit par Claude manque souvent de votre voix : gardez la main sur le fond."
  ]},
  { type: "exercice", titre: "À vous de jouer", textes: ["Faites relire un chapitre du manuel."], phrase: "Relis ce chapitre de mon manuel de formation photo. Dis-moi les répétitions, les passages flous pour un débutant, et propose un exercice pratique pour la fin : [collez le chapitre]" }
];

window.COURS["veille"] = [
  { type: "marche", titre: "Comment ça marche", textes: [
    "Faire de la **veille**, c'est surveiller ce qui se passe dans son métier : nouveautés, concours, changements de règles, tendances.",
    "Claude peut chercher sur Internet. Vous lui dites le sujet, il consulte plusieurs sites, trie ce qui est nouveau et important, et vous fait un résumé avec les liens vers les sources.",
    "Pour une photographe : les concours photo et leurs dates limites, les nouveaux appareils qui comptent vraiment, les changements pour les indépendants (impôts, droit à l'image), les tendances sur Instagram.",
    "Si c'est utile, la même recherche peut être refaite chaque semaine, à condition que vous le demandiez clairement."
  ]},
  { type: "conversation", titre: "Un exemple pas à pas", textes: ["Anne cherche des concours photo."],
    echanges: [
      { qui: "vous", texte: "Trouve les concours photo ouverts en France et en Europe, avec les dates limites." },
      { qui: "claude", texte: "J'ai trouvé 9 concours. Je les ai classés par date limite, avec le prix d'inscription, la catégorie et le lien officiel de chacun." },
      { qui: "vous", texte: "Garde seulement ceux en portrait et gratuits." },
      { qui: "claude", texte: "Il en reste 3. Le premier ferme dans 3 semaines. Je vous conseille de vérifier le règlement sur le site officiel avant de vous inscrire." },
      { qui: "vous", texte: "Et quoi de neuf pour les indépendants en 2027 ?" },
      { qui: "claude", texte: "Voici les principaux changements annoncés, avec la source officielle pour chacun. Pour votre situation précise, demandez confirmation à votre comptable." }
    ] },
  { type: "etapes", titre: "Comment faire", textes: ["Un résumé clair en quelques minutes."],
    etapes: [
      { titre: "Ouvrir une conversation", texte: "Dans l'appli Claude, sur l'ordinateur ou le téléphone." },
      { titre: "Dire le sujet", texte: "Soyez précise : « concours photo de portrait en Europe », pas seulement « photo »." },
      { titre: "Demander les sources", texte: "Ajoutez : « avec le lien officiel pour chaque information »." },
      { titre: "Lire le résumé", texte: "Claude classe les résultats. Ouvrez les liens qui vous intéressent." },
      { titre: "Garder l'essentiel", texte: "Demandez à Claude de noter les dates importantes dans votre agenda ou dans Obsidian." },
      { titre: "Répéter si besoin", texte: "Si vous voulez ce résumé chaque semaine, dites-le clairement : Claude vous proposera de le programmer." }
    ] },
  { type: "astuces", titre: "Les astuces des pros", textes: [], astuces: [
    "Demandez toujours la date de chaque information : une nouveauté d'il y a deux ans n'en est plus une.",
    "Limitez à 5 points par résumé : l'essentiel seulement.",
    "Demandez « qu'est-ce que ça change pour moi ? » après chaque résumé.",
    "Pour un concours, faites vérifier le règlement : droits cédés sur vos photos, frais cachés."
  ]},
  { type: "limites", titre: "Ce qu'il faut savoir", textes: [
    "Claude peut manquer une information récente ou mal lire un site : ouvrez toujours la source officielle avant d'agir.",
    "Pour les impôts et le droit, son résumé ne remplace pas un comptable ou un avocat.",
    "Une veille automatique chaque semaine n'est créée que si vous le demandez."
  ]},
  { type: "exercice", titre: "À vous de jouer", textes: ["Lancez votre première veille."], phrase: "Trouve les concours photo de portrait ouverts en France et en Europe dans les trois prochains mois, avec la date limite, le prix d'inscription et le lien officiel de chacun." }
];

window.COURS["prospection"] = [
  { type: "marche", titre: "Comment ça marche", textes: [
    "Trouver des clients, c'est d'abord trouver les bonnes personnes à contacter, puis leur écrire un message qui donne envie de répondre.",
    "Claude cherche sur Internet les contacts qui correspondent à votre **client idéal** : par exemple les domaines de mariage de votre région, les agences d'événements, les entreprises qui ont besoin de portraits pour leur équipe. Il note pour chacun le site, ce qu'ils font et pourquoi vous pourriez les intéresser.",
    "Ensuite, il prépare un message personnalisé pour chaque contact : il cite ce qui les rend uniques, au lieu d'un texte copié-collé que tout le monde ignore.",
    "Enfin, il peut tenir un tableau de suivi : qui a été contacté, qui a répondu, quand relancer."
  ]},
  { type: "conversation", titre: "Un exemple pas à pas", textes: ["Anne cherche des lieux de mariage partenaires."],
    echanges: [
      { qui: "vous", texte: "Trouve 10 domaines de mariage en Gironde qui pourraient me recommander." },
      { qui: "claude", texte: "Voici 10 domaines avec leur site, leur style (château, grange, bord de l'eau) et le nombre d'invités qu'ils accueillent. Les informations viennent de leurs sites." },
      { qui: "vous", texte: "Écris un message de partenariat pour chacun." },
      { qui: "claude", texte: "Voici 10 messages. Pour le château, je parle de ses jardins à la française et je propose de leur offrir des photos du lieu en échange de recommandations." },
      { qui: "vous", texte: "Fais un tableau de suivi." },
      { qui: "claude", texte: "Le tableau est prêt dans votre Drive : nom, contact, date d'envoi, réponse, date de relance. Je n'ai envoyé aucun message." }
    ] },
  { type: "etapes", titre: "Comment faire", textes: ["Commencez par 10 contacts, pas 100."],
    etapes: [
      { titre: "Ouvrir une conversation", texte: "Dans l'appli Claude, de préférence sur l'ordinateur." },
      { titre: "Décrire le client idéal", texte: "Type de structure, région, taille, style, ce que vous leur apportez." },
      { titre: "Demander une liste avec sources", texte: "Écrivez : « Trouve 10 contacts, avec le site officiel de chacun. »" },
      { titre: "Vérifier la liste", texte: "Ouvrez quelques sites pour vérifier. Retirez ceux qui ne vous plaisent pas." },
      { titre: "Faire écrire les messages", texte: "Demandez un message court et personnalisé pour chacun." },
      { titre: "Relire et envoyer vous-même", texte: "Relisez chaque message. Envoyez-le, ou donnez votre accord à Claude pour l'envoyer." },
      { titre: "Suivre", texte: "Demandez un tableau de suivi et un rappel de relance après deux semaines." }
    ] },
  { type: "astuces", titre: "Les astuces des pros", textes: [], astuces: [
    "Proposez quelque chose avant de demander : des photos du lieu, une séance découverte.",
    "Un message de 5 lignes est plus lu qu'une page.",
    "Joignez un lien vers 3 photos, pas tout votre portfolio.",
    "Une seule relance, polie, deux semaines plus tard."
  ]},
  { type: "limites", titre: "Ce qu'il faut savoir", textes: [
    "En Europe, envoyer des messages commerciaux est encadré par la loi (RGPD) : écrivez à l'adresse professionnelle publique d'une entreprise, avec un message en rapport avec son activité, et retirez immédiatement quiconque ne veut plus être contacté.",
    "Claude peut se tromper sur un contact ou une adresse : vérifiez avant d'envoyer.",
    "Il n'envoie aucun message sans votre accord."
  ]},
  { type: "exercice", titre: "À vous de jouer", textes: ["Cherchez vos premiers partenaires."], phrase: "Trouve 10 lieux de réception de mariage dans ma région avec leur site officiel, et prépare pour chacun un court message de partenariat personnalisé, sans rien envoyer." }
];

window.COURS["navigateur"] = [
  { type: "marche", titre: "Comment ça marche", textes: [
    "Avec **Claude dans Chrome**, Claude peut utiliser votre navigateur Internet comme vous : ouvrir un site, cliquer, faire défiler, lire, remplir un formulaire.",
    "Il travaille dans un onglet que vous voyez. Vous pouvez le regarder faire et l'arrêter à tout moment. Il se sert de votre Chrome, donc des sites où vous êtes déjà connectée.",
    "Il est idéal pour les corvées répétitives : comparer le prix d'un tirage sur dix laboratoires, remplir une longue candidature, récupérer des factures sur un site.",
    "Pour votre sécurité, Claude s'arrête avant les actions importantes : payer, envoyer, publier, supprimer. Il vous demande votre accord, et ne tape jamais vos mots de passe."
  ]},
  { type: "conversation", titre: "Un exemple pas à pas", textes: ["Anne compare des laboratoires photo."],
    echanges: [
      { qui: "vous", texte: "Compare le prix d'un tirage d'art 40 x 60 sur papier mat chez 5 laboratoires français." },
      { qui: "claude", texte: "J'ouvre les sites un par un dans Chrome. Voici le tableau : laboratoire, prix, délai, frais de port. Le moins cher est à 38 euros, livré en 5 jours." },
      { qui: "vous", texte: "Prépare la commande chez le deuxième, il est plus rapide." },
      { qui: "claude", texte: "J'ai choisi le format et le papier, et ajouté le tirage au panier. Je m'arrête ici : à vous de vérifier et de payer." },
      { qui: "vous", texte: "Remplis aussi l'inscription au concours que je t'ai donné." },
      { qui: "claude", texte: "Le formulaire est rempli avec vos informations et vos 3 photos. Je ne l'ai pas envoyé : relisez-le dans l'onglet ouvert." }
    ] },
  { type: "etapes", titre: "Comment faire", textes: ["Sur l'ordinateur, avec Chrome."],
    etapes: [
      { titre: "Avoir l'extension", texte: "L'extension Claude doit être installée dans Chrome et reliée à votre compte. C'est déjà fait chez vous." },
      { titre: "Ouvrir une conversation", texte: "Dans l'appli Claude sur l'ordinateur." },
      { titre: "Dire le site et la tâche", texte: "Par exemple : « Va sur tel site et compare tel produit. »" },
      { titre: "Accepter l'accès au site", texte: "La première fois, Claude peut demander l'autorisation d'utiliser un site. C'est vous qui acceptez." },
      { titre: "Le laisser naviguer", texte: "Vous voyez l'onglet bouger. Vous pouvez l'arrêter à tout moment." },
      { titre: "Valider la dernière étape", texte: "Payer, envoyer, publier : c'est toujours vous qui vérifiez et qui cliquez." }
    ] },
  { type: "reels", titre: "Ils l'ont fait", textes: ["Une fonction lancée récemment."],
    exemples: [ { qui: "Anthropic", quoi: "En août 2025, Anthropic a lancé Claude dans Chrome à l'essai auprès de 1 000 utilisateurs, avec des autorisations site par site et des demandes de confirmation avant les actions à risque, puis l'a ouvert à davantage d'abonnés.", source: "claude.com (blog) et TechCrunch" } ] },
  { type: "astuces", titre: "Les astuces des pros", textes: [], astuces: [
    "Donnez l'adresse exacte du site : Claude va plus vite et évite les sites douteux.",
    "Pour comparer, demandez directement un tableau.",
    "Les longues tâches répétitives sont les plus rentables : dix formulaires identiques, vingt factures.",
    "Restez à côté la première fois pour voir comment il s'y prend."
  ]},
  { type: "limites", titre: "Ce qu'il faut savoir", textes: [
    "Claude ne paie pas, ne tape pas vos mots de passe et ne passe pas les cases « je ne suis pas un robot ».",
    "Un site peut contenir des pièges qui tentent de donner des ordres à Claude : il ne les suit pas, et vous les signale.",
    "C'est plus lent qu'une personne qui connaît bien le site : réservez-le aux tâches longues ou répétitives."
  ]},
  { type: "exercice", titre: "À vous de jouer", textes: ["Une comparaison simple pour commencer."], phrase: "Compare le prix d'un tirage 30 x 45 sur papier mat chez 4 laboratoires photo français, avec les délais et les frais de port, et présente-moi un tableau. Ne commande rien." }
];

window.COURS["projets"] = [
  { type: "marche", titre: "Comment ça marche", textes: [
    "Un **projet** dans Claude est un espace de travail par sujet : un client, une formation, une marque. On y range les documents de référence et des instructions.",
    "Chaque conversation ouverte dans ce projet profite de tout ce qui y est rangé. Plus besoin de redonner vos tarifs, votre ton ou votre manuel à chaque fois : Claude les connaît déjà.",
    "On y met par exemple : la grille de tarifs, les contrats types, la charte graphique, le manuel, et une consigne comme « vouvoyer, ton élégant, jamais d'emoji ».",
    "Les conversations restent rangées dans leur projet. Vous retrouvez facilement tout ce qui concerne l'École de Malet, sans le mélanger avec Tabous Cathos."
  ]},
  { type: "conversation", titre: "Un exemple pas à pas", textes: ["Anne crée un espace pour l'École de Malet."],
    echanges: [
      { qui: "vous", texte: "J'ai créé le projet « École de Malet » avec le manuel et les tarifs. Écris l'annonce de la prochaine session." },
      { qui: "claude", texte: "D'après vos tarifs, la session de 3 jours est à 890 euros. Voici une annonce dans le ton du manuel, avec le programme des modules 1 à 4." },
      { qui: "vous", texte: "Prépare aussi le mail de bienvenue aux inscrits." },
      { qui: "claude", texte: "Voici le mail, avec la liste du matériel à apporter tirée du chapitre 1 du manuel." },
      { qui: "vous", texte: "Tu te souviendras de tout ça demain ?" },
      { qui: "claude", texte: "Oui, tant que vous ouvrez la conversation dans ce projet : le manuel, les tarifs et vos consignes y restent disponibles." }
    ] },
  { type: "etapes", titre: "Comment faire", textes: ["Sur l'ordinateur, c'est plus confortable."],
    etapes: [
      { titre: "Rassembler les documents", texte: "Regroupez les fichiers de référence : tarifs, contrats, manuel, charte." },
      { titre: "Créer le projet", texte: "Dans l'appli Claude, ouvrez la partie Projets et créez-en un nouveau au nom du sujet." },
      { titre: "Ajouter les documents", texte: "Ajoutez vos fichiers dans les connaissances du projet." },
      { titre: "Écrire les instructions", texte: "Notez le ton, les règles et ce que Claude doit toujours respecter." },
      { titre: "Ouvrir les conversations dedans", texte: "Pour toute demande liée à ce sujet, ouvrez la conversation depuis le projet." },
      { titre: "Mettre à jour", texte: "Quand un tarif change, remplacez le document : toutes les conversations suivantes en profitent." }
    ] },
  { type: "reels", titre: "Ils l'ont fait", textes: ["Un exemple publié au lancement."],
    exemples: [ { qui: "North Highland", quoi: "Ce cabinet de conseil a été cité par Anthropic au lancement des Projets en juin 2024 : ses équipes s'en servent pour rédiger des propositions et analyser des documents complexes, beaucoup plus vite qu'avant.", source: "anthropic.com" } ] },
  { type: "astuces", titre: "Les astuces des pros", textes: [], astuces: [
    "Un projet par grand sujet, pas par petite tâche.",
    "Des documents à jour valent mieux que beaucoup de documents : supprimez les anciennes versions.",
    "Mettez un exemple de texte que vous aimez : Claude imitera ce style.",
    "Écrivez les instructions comme à une assistante qui débute."
  ]},
  { type: "limites", titre: "Ce qu'il faut savoir", textes: [
    "La place est limitée : les très gros fichiers peuvent ne pas tous rentrer.",
    "Claude ne retient que ce qui est dans le projet : une conversation ouverte en dehors ne le connaît pas.",
    "Ne mettez pas de données sensibles inutiles (numéros de carte, mots de passe)."
  ]},
  { type: "exercice", titre: "À vous de jouer", textes: ["Créez votre premier projet École de Malet, ajoutez le manuel et les tarifs, puis demandez :"], phrase: "À partir des documents de ce projet, écris l'annonce de la prochaine session de formation, dans le ton du manuel." }
];

window.COURS["office"] = [
  { type: "marche", titre: "Comment ça marche", textes: [
    "Claude fabrique de vrais fichiers : documents Word, tableaux Excel, présentations PowerPoint et PDF. Vous les téléchargez ou les recevez dans votre Drive, prêts à envoyer.",
    "Il peut partir de rien (« fais-moi un devis ») ou d'un fichier existant que vous lui donnez : remplir un modèle de contrat, corriger un tableau, transformer un PDF en présentation.",
    "Pour les PDF, il sait en fusionner plusieurs, en extraire un tableau, ou en résumer le contenu.",
    "Il travaille avec des petits programmes qu'il lance lui-même, ce qui lui permet de faire des calculs justes dans un tableau et une mise en page propre."
  ]},
  { type: "conversation", titre: "Un exemple pas à pas", textes: ["Anne prépare les contrats du mois."],
    echanges: [
      { qui: "vous", texte: "Voici mon modèle de contrat Word et la liste de mes 6 clients de janvier. Remplis un contrat par client." },
      { qui: "claude", texte: "Voici 6 contrats Word, chacun avec le nom, la date, la prestation et le prix du client. Le reste du modèle n'a pas bougé." },
      { qui: "vous", texte: "Fais-en des PDF." },
      { qui: "claude", texte: "Voici les 6 PDF, nommés « Contrat - nom du client - date »." },
      { qui: "vous", texte: "Et un tableau Excel de mes recettes du mois." },
      { qui: "claude", texte: "Le tableau est prêt : une ligne par client, l'acompte reçu, le reste à payer et les totaux calculés automatiquement." }
    ] },
  { type: "etapes", titre: "Comment faire", textes: ["Pour un fichier prêt à envoyer."],
    etapes: [
      { titre: "Ouvrir une conversation", texte: "Dans l'appli Claude, sur l'ordinateur de préférence." },
      { titre: "Donner le fichier ou le modèle", texte: "Joignez le fichier avec le trombone, ou décrivez ce qu'il faut créer." },
      { titre: "Dire ce qu'il faut produire", texte: "Le type de fichier (Word, Excel, PowerPoint, PDF) et ce qu'il doit contenir." },
      { titre: "Attendre le fichier", texte: "Claude le prépare et l'affiche dans la conversation avec un bouton pour le télécharger." },
      { titre: "Ouvrir pour vérifier", texte: "Ouvrez toujours le fichier : noms, chiffres, dates." },
      { titre: "Demander les corrections", texte: "Écrivez ce qui ne va pas, Claude refait le fichier." }
    ] },
  { type: "reels", titre: "Ils l'ont fait", textes: ["Une fonction officielle."],
    exemples: [ { qui: "Anthropic", quoi: "Depuis l'automne 2025, Claude crée et modifie des fichiers Excel, Word, PowerPoint et PDF directement dans la conversation, par exemple pour transformer un PDF en présentation ou des factures en tableau.", source: "anthropic.com" } ] },
  { type: "astuces", titre: "Les astuces des pros", textes: [], astuces: [
    "Donnez un modèle que vous aimez : le résultat gardera votre mise en page.",
    "Pour une série, donnez la liste dans un tableau : un fichier par ligne.",
    "Demandez un nom de fichier clair dès le départ.",
    "Pour une présentation, donnez vos couleurs et vos polices."
  ]},
  { type: "limites", titre: "Ce qu'il faut savoir", textes: [
    "Vérifiez toujours les chiffres et les noms avant d'envoyer un contrat ou une facture.",
    "Une mise en page très complexe peut bouger un peu : comparez avec l'original.",
    "Cette fonction doit être activée dans les réglages de Claude ; chez vous, elle l'est déjà."
  ]},
  { type: "exercice", titre: "À vous de jouer", textes: ["Joignez un de vos modèles de contrat."], phrase: "Remplis ce modèle de contrat pour une séance portrait le 20 janvier pour Mme Martin, à 250 euros, et donne-le-moi en Word et en PDF." }
];

window.COURS["google"] = [
  { type: "marche", titre: "Comment ça marche", textes: [
    "Claude est relié à vos outils Google : Gmail, Google Drive et Google Agenda. Il peut y chercher, lire et préparer, sans que vous ouvriez chaque outil.",
    "Dans le Drive, il retrouve un fichier à partir d'une description : « le devis envoyé à la mairie l'an dernier ». Il lit aussi le contenu des documents, pas seulement leur nom.",
    "Dans l'Agenda, il regarde vos créneaux libres, crée des rendez-vous et des rappels. Dans Gmail, il retrouve un vieux mail et prépare des brouillons.",
    "Il peut enchaîner : trouver la pièce jointe d'un mail, la ranger dans le bon dossier du Drive, puis noter l'échéance dans l'agenda. Il demande votre accord avant de créer, envoyer ou supprimer."
  ]},
  { type: "conversation", titre: "Un exemple pas à pas", textes: ["Anne cherche un ancien devis."],
    echanges: [
      { qui: "vous", texte: "Retrouve le devis que j'ai fait pour la mairie l'an dernier." },
      { qui: "claude", texte: "Je l'ai trouvé dans votre Drive : « Devis reportage voeux du maire », de janvier, 1 200 euros. Il a été envoyé par mail le 14 janvier." },
      { qui: "vous", texte: "Ils redemandent la même chose cette année. Trouve-moi un créneau." },
      { qui: "claude", texte: "Vous êtes libre le 9 et le 16 janvier en soirée. Voulez-vous que je crée un rendez-vous provisoire ?" },
      { qui: "vous", texte: "Oui le 9, et prépare la réponse." },
      { qui: "claude", texte: "Le rendez-vous est dans votre agenda, et un brouillon de réponse avec le devis de l'an dernier est dans Gmail, prêt à relire." }
    ] },
  { type: "etapes", titre: "Comment faire", textes: ["Vos outils Google sont déjà reliés."],
    etapes: [
      { titre: "Ouvrir une conversation", texte: "Dans l'appli Claude, sur l'ordinateur ou le téléphone." },
      { titre: "Décrire avec vos mots", texte: "Pas besoin du nom exact : « le contrat du mariage de juin à Saint-Émilion »." },
      { titre: "Laisser Claude chercher", texte: "Il fouille le Drive, Gmail ou l'agenda et vous montre ce qu'il a trouvé." },
      { titre: "Ouvrir le résultat", texte: "Cliquez sur le lien proposé pour ouvrir le fichier." },
      { titre: "Demander la suite", texte: "Ranger, créer un rendez-vous, préparer une réponse : Claude vous montre ce qu'il va faire." },
      { titre: "Valider", texte: "Donnez votre accord pour les créations et les envois." }
    ] },
  { type: "reels", titre: "Ils l'ont fait", textes: ["Une fonction officielle."],
    exemples: [ { qui: "Anthropic", quoi: "En avril 2025, Anthropic a relié Claude à Gmail, Google Agenda et Google Docs : il peut chercher dans les mails, lire les documents et voir l'agenda. Les possibilités se sont élargies depuis.", source: "anthropic.com et TechCrunch" } ] },
  { type: "astuces", titre: "Les astuces des pros", textes: [], astuces: [
    "Donnez un indice de date : « l'an dernier », « en juin » : la recherche est plus rapide.",
    "Demandez un dossier par client dans le Drive : Claude rangera ensuite tout seul.",
    "Le lundi matin : « Qu'est-ce qui m'attend cette semaine ? » résume agenda et mails.",
    "Pour un rendez-vous, demandez aussi un rappel la veille."
  ]},
  { type: "limites", titre: "Ce qu'il faut savoir", textes: [
    "Claude ne voit que le compte Google relié (studiodemalet@gmail.com).",
    "Il peut ne pas trouver un fichier mal nommé ou scanné en image : décrivez-le autrement.",
    "Il ne supprime rien et n'envoie rien sans votre accord."
  ]},
  { type: "exercice", titre: "À vous de jouer", textes: ["Testez la recherche."], phrase: "Retrouve dans mon Drive et mes mails le dernier devis que j'ai fait pour un mariage, et dis-moi la date et le montant." }
];

window.COURS["canva"] = [
  { type: "marche", titre: "Comment ça marche", textes: [
    "Claude est relié à votre compte Canva. Il peut y créer des visuels, retrouver vos créations, modifier des textes, ajouter des pages, redimensionner et exporter.",
    "Le plus utile, ce sont les **séries** : vous avez un modèle, Claude le remplit avec vingt textes différents. Chaque visuel garde votre mise en page, vos couleurs et vos polices.",
    "Il sait aussi décliner : un même visuel en post carré, en story verticale et en bannière, aux bons formats pour chaque réseau.",
    "Les visuels restent modifiables dans Canva : vous pouvez toujours retoucher à la main."
  ]},
  { type: "conversation", titre: "Un exemple pas à pas", textes: ["Anne prépare des visuels Tabous Cathos."],
    echanges: [
      { qui: "vous", texte: "Fais les visuels des 3 nouveaux témoignages dans le modèle Tabous Cathos." },
      { qui: "claude", texte: "J'ai copié le modèle et mis chaque témoignage mot pour mot, avec une page aérée. Les 3 visuels sont dans le dossier « À valider »." },
      { qui: "vous", texte: "Décline-les aussi en story." },
      { qui: "claude", texte: "Voici les 3 stories au format vertical. J'ai agrandi le texte pour qu'il reste lisible sur téléphone." },
      { qui: "vous", texte: "Exporte les posts." },
      { qui: "claude", texte: "Les 3 posts sont exportés en image. Ils sont prêts pour la programmation, après votre validation." }
    ] },
  { type: "etapes", titre: "Comment faire", textes: ["Canva est déjà relié chez vous."],
    etapes: [
      { titre: "Préparer un modèle", texte: "Dans Canva, gardez un visuel modèle que vous aimez." },
      { titre: "Ouvrir une conversation", texte: "Dans l'appli Claude, sur l'ordinateur de préférence." },
      { titre: "Nommer le modèle", texte: "Dites à Claude quel modèle utiliser, par son nom dans Canva." },
      { titre: "Donner les textes", texte: "Collez les textes, ou dites où les trouver (Tally, un document du Drive)." },
      { titre: "Demander les formats", texte: "Post, story, bannière : précisez ce dont vous avez besoin." },
      { titre: "Valider dans Canva", texte: "Ouvrez le dossier, regardez chaque visuel, corrigez si besoin avant de publier." }
    ] },
  { type: "reels", titre: "Ils l'ont fait", textes: ["Des exemples vérifiés."],
    exemples: [
      { qui: "Anne, Tabous Cathos", quoi: "Les témoignages reçus sur Tally deviennent des visuels Canva préparés par Claude, puis programmés sur Buffer.", source: "Chez Anne" },
      { qui: "Canva", quoi: "Canva propose officiellement un connecteur pour Claude : on part d'une demande dans Claude et on obtient un visuel modifiable dans Canva, aux couleurs de sa marque.", source: "canva.com" }
    ] },
  { type: "astuces", titre: "Les astuces des pros", textes: [], astuces: [
    "Un bon modèle fait 80 % du travail : soignez-le une fois pour toutes.",
    "Renseignez votre kit de marque dans Canva (couleurs, polices, logo) : Claude s'en sert.",
    "Faites ranger les visuels dans un dossier « À valider » avant tout.",
    "Pour la story, demandez un texte plus court que pour le post."
  ]},
  { type: "limites", titre: "Ce qu'il faut savoir", textes: [
    "Claude peut mal placer un texte trop long : regardez chaque visuel.",
    "Certaines fonctions de Canva sont réservées aux comptes payants.",
    "Il ne publie rien : la publication passe par vous ou par Buffer, après votre accord."
  ]},
  { type: "exercice", titre: "À vous de jouer", textes: ["Faites une petite série."], phrase: "Dans Canva, utilise mon modèle de citation et crée 5 visuels avec ces 5 phrases, en post et en story, puis range-les dans un dossier « À valider » : [collez les phrases]" }
];

window.COURS["reseaux"] = [
  { type: "marche", titre: "Comment ça marche", textes: [
    "Claude est relié à **Buffer**, un outil qui publie vos posts à l'heure choisie sur Instagram et d'autres réseaux.",
    "Vous préparez les visuels, Claude écrit les légendes dans votre style, choisit les créneaux et met les posts dans la file d'attente de Buffer. Une fois validé, tout part tout seul, même quand vous êtes en séance photo.",
    "Il peut adapter une légende à chaque réseau : plus courte ici, avec des mots-clés là.",
    "Il lit aussi les statistiques : quels posts ont été le plus vus et aimés, et pourquoi. Vous savez ainsi quoi refaire."
  ]},
  { type: "conversation", titre: "Un exemple pas à pas", textes: ["Anne programme son mois."],
    echanges: [
      { qui: "vous", texte: "Programme les visuels du dossier Buffer, un tous les 2 jours." },
      { qui: "claude", texte: "Il y a 12 visuels. Je propose une publication tous les 2 jours à 18 h, du 1er au 23. Voici les légendes, avec un titre en majuscules comme vous les aimez." },
      { qui: "vous", texte: "Change la légende du 3, trop sérieuse." },
      { qui: "claude", texte: "Voici une version plus légère, avec une pointe d'humour." },
      { qui: "vous", texte: "C'est bon, programme." },
      { qui: "claude", texte: "Les 12 posts sont programmés dans Buffer. Je range les visuels dans le dossier « publiés » au fur et à mesure." }
    ] },
  { type: "etapes", titre: "Comment faire", textes: ["Buffer est déjà relié chez vous."],
    etapes: [
      { titre: "Préparer les visuels", texte: "Rangez les images à publier dans un même dossier." },
      { titre: "Ouvrir une conversation", texte: "Dans l'appli Claude, sur l'ordinateur ou le téléphone." },
      { titre: "Demander légendes et planning", texte: "Écrivez la fréquence voulue et l'heure : « un tous les 2 jours à 18 h »." },
      { titre: "Relire", texte: "Lisez chaque légende. Demandez les changements." },
      { titre: "Valider", texte: "Donnez votre accord : Claude programme dans Buffer." },
      { titre: "Faire le bilan", texte: "En fin de mois, demandez quels posts ont le mieux marché." }
    ] },
  { type: "reels", titre: "Ils l'ont fait", textes: ["Des exemples vérifiés."],
    exemples: [
      { qui: "Anne, Tabous Cathos", quoi: "Un post tous les deux jours est programmé sur Buffer à partir du dossier Canva prévu, puis rangé dans « publiés ».", source: "Chez Anne" },
      { qui: "Buffer", quoi: "Buffer a publié son propre connecteur pour Claude : Claude peut lire la file d'attente, programmer et modifier des posts et lire les statistiques, sans jamais voir vos mots de passe.", source: "buffer.com" }
    ] },
  { type: "astuces", titre: "Les astuces des pros", textes: [], astuces: [
    "Gardez des horaires réguliers : votre public prend l'habitude.",
    "Donnez à Claude trois légendes que vous aimez : il retrouvera votre ton.",
    "Programmez par mois entier, puis libérez votre esprit.",
    "Regardez le bilan avant de préparer le mois suivant."
  ]},
  { type: "limites", titre: "Ce qu'il faut savoir", textes: [
    "Rien n'est programmé sans votre accord.",
    "Les statistiques ne disent pas tout : un post peu vu peut avoir beaucoup compté pour une personne.",
    "Buffer ne gère pas toutes les fonctions d'Instagram (certaines musiques, par exemple)."
  ]},
  { type: "exercice", titre: "À vous de jouer", textes: ["Faites votre premier bilan."], phrase: "Regarde dans Buffer les posts publiés ce mois-ci et dis-moi les 3 qui ont le mieux marché, et pourquoi d'après toi." }
];
