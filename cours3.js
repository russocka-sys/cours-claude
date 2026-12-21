window.COURS = window.COURS || {};

window.COURS["evenement"] = [
  { type: "marche", titre: "Ce que ça fait", textes: [
    "Claude construit un **rétroplanning** : un calendrier qui part de la date de l'événement et remonte jusqu'à aujourd'hui.",
    "Vous donnez : quoi, où, pour qui, quand, quel budget. Claude découpe en étapes, puis en tâches datées.",
    "Il ajoute les oublis fréquents : assurances, autorisations, accessibilité du lieu, relances aux invités.",
    "Il produit les documents : liste de matériel, budget en tableau, invitation, programme, panneaux.",
    "Il inscrit les échéances dans Google Agenda, après votre accord.",
    "Date changée ou prestataire absent : dites-le, il recalcule le calendrier."
  ]},
  { type: "conversation", titre: "Exemple", textes: ["Exposition photo d'Anne."],
    echanges: [
      { qui: "vous", texte: "Je fais une expo de 20 tirages au Studio le 15 mars, vernissage le soir. Fais-moi le plan complet." },
      { qui: "claude", texte: "Rétroplanning en 12 semaines. Semaine 1 : choix des photos. Semaine 3 : commande des tirages et des cadres. Semaine 6 : invitations. Semaine 10 : relance. Semaine 11 : accrochage. Je fais le budget ?" },
      { qui: "vous", texte: "Oui, avec 1 500 euros maximum." },
      { qui: "claude", texte: "Tableau : tirages, cadres, boissons, cartons, communication. Total estimé 1 380 euros, marge de 120 euros. Prix à confirmer par devis." },
      { qui: "vous", texte: "Mets les étapes dans mon agenda." },
      { qui: "claude", texte: "9 rappels dans Google Agenda, du 15 décembre au 15 mars. Voici la liste avant ajout." }
    ] },
  { type: "etapes", titre: "Comment faire", textes: [],
    etapes: [
      { titre: "Ouvrir une conversation", texte: "Dans l'appli Claude, une conversation au nom de l'événement." },
      { titre: "Décrire l'événement", texte: "Type, date, lieu, nombre d'invités, budget, priorités. En vrac." },
      { titre: "Demander le rétroplanning", texte: "« Fais-moi un rétroplanning semaine par semaine jusqu'à la date. »" },
      { titre: "Demander les listes", texte: "Matériel, budget en tableau, personnes à contacter." },
      { titre: "Faire rédiger les textes", texte: "Invitation, mail aux prestataires, programme. Vous relisez." },
      { titre: "Mettre les dates dans l'agenda", texte: "« Ajoute les échéances dans Google Agenda. » Claude montre la liste avant de créer." }
    ] },
  { type: "astuces", titre: "Astuces", textes: [], astuces: [
    "Donnez le budget maximum : Claude prévoit une marge.",
    "Demandez « Qu'est-ce que j'oublie ? » : assurance, autorisations, plan B pluie.",
    "Une seule conversation par événement : Claude garde tout en mémoire.",
    "Faites préparer à l'avance la relance des invités sans réponse."
  ]},
  { type: "limites", titre: "Limites", textes: [
    "Les prix sont des estimations. Seuls les devis comptent.",
    "Aucune invitation envoyée, aucune réservation sans votre accord. Les paiements restent à vous.",
    "Règles locales (mairie, sécurité d'un lieu public) : vérifiez auprès de l'organisme concerné."
  ]},
  { type: "exercice", titre: "À vous", textes: [], phrase: "J'organise un atelier photo de 3 heures pour 8 personnes au Studio dans deux mois. Fais-moi le rétroplanning, la liste du matériel et le mail d'invitation." }
];

window.COURS["schemas"] = [
  { type: "marche", titre: "Ce que ça fait", textes: [
    "Claude dessine un schéma à partir de votre description, même en désordre.",
    "Trois types : **parcours** (cases et flèches), **carte d'idées** (idée centrale et branches), **organigramme** (qui dépend de qui).",
    "Le dessin s'affiche dans la conversation, sur l'ordinateur.",
    "Modifications possibles : renommer, ajouter, déplacer une case, changer les couleurs.",
    "Enregistrement en image ou en page à partager."
  ]},
  { type: "conversation", titre: "Exemple", textes: ["Parcours d'un client du Studio."],
    echanges: [
      { qui: "vous", texte: "Un client m'écrit, je fais un devis, il signe, on fait la séance, je trie, je retouche, je livre une galerie. Fais-en un schéma." },
      { qui: "claude", texte: "Parcours en 7 cases avec flèches, de la demande à la livraison. Étapes où le client agit en couleur." },
      { qui: "vous", texte: "Ajoute l'acompte après la signature." },
      { qui: "claude", texte: "Ajouté entre signature et séance. J'ajoute les délais sous chaque case ?" },
      { qui: "vous", texte: "Oui, et enregistre-le en image." },
      { qui: "claude", texte: "Délais ajoutés d'après vos indications. Image enregistrée dans votre dossier." }
    ] },
  { type: "etapes", titre: "Comment faire", textes: [],
    etapes: [
      { titre: "Ouvrir une conversation", texte: "Dans l'appli Claude sur l'ordinateur." },
      { titre: "Décrire en vrac", texte: "Les étapes, les personnes, les liens." },
      { titre: "Dire le type de schéma", texte: "« un parcours avec des flèches », « une carte d'idées » ou « qui fait quoi »." },
      { titre: "Lire le dessin", texte: "Il s'affiche dans la conversation." },
      { titre: "Corriger", texte: "Ajouter, renommer, déplacer, changer les couleurs." },
      { titre: "Enregistrer", texte: "En image ou en page à partager." }
    ] },
  { type: "astuces", titre: "Astuces", textes: [], astuces: [
    "5 à 8 cases au départ. Détails ensuite.",
    "Pour un schéma client : demandez les couleurs de votre marque.",
    "Long projet : un schéma par partie.",
    "Demandez « qu'est-ce qui manque dans ce parcours ? »."
  ]},
  { type: "limites", titre: "Limites", textes: [
    "Sur téléphone, les grands schémas sont illisibles. Utilisez l'ordinateur.",
    "Une étape absente de votre description sera absente du schéma.",
    "Pas un logiciel de dessin : pour un rendu graphique, finir dans Canva."
  ]},
  { type: "exercice", titre: "À vous", textes: [], phrase: "Voici comment se passe une commande au Studio, de la première demande à la livraison des photos : [racontez]. Fais-en un schéma clair avec des flèches." }
];

window.COURS["referencement"] = [
  { type: "marche", titre: "Ce que ça fait", textes: [
    "Le **référencement** : la place de votre site dans les résultats Google.",
    "Google lit les titres, descriptions, textes et descriptions cachées des images.",
    "Claude lit votre site de la même façon. Il repère : page sans titre clair, photo sans description, absence des mots tapés par vos clients (« photographe mariage Bordeaux »).",
    "Il donne les corrections par ordre d'importance, avec le texte exact : titre de page, description, texte de chaque image.",
    "Il propose des articles qui répondent aux questions de vos clients (« Combien coûte un photographe de mariage ? »)."
  ]},
  { type: "conversation", titre: "Exemple", textes: ["Attirer plus de mariages."],
    echanges: [
      { qui: "vous", texte: "Regarde studiodemalet.fr. Je veux que les couples qui cherchent un photographe de mariage me trouvent." },
      { qui: "claude", texte: "Trois priorités : la page Mariage n'a ni « mariage » ni la ville dans son titre, 30 photos sans description, aucun article." },
      { qui: "vous", texte: "Donne-moi le titre et la description de la page Mariage." },
      { qui: "claude", texte: "Titre : « Photographe de mariage en Gironde, Studio de Malet ». Description : « Reportage de mariage naturel et élégant, des préparatifs à la soirée. Devis gratuit. » Zone à adapter." },
      { qui: "vous", texte: "Et des idées d'articles ?" },
      { qui: "claude", texte: "Dix sujets, dont : « Les 10 plus beaux lieux de mariage de la région », « Le déroulé d'une journée de reportage », « Comment choisir son photographe »." }
    ] },
  { type: "etapes", titre: "Comment faire", textes: [],
    etapes: [
      { titre: "Ouvrir une conversation", texte: "Dans l'appli Claude, de préférence sur l'ordinateur." },
      { titre: "Donner l'adresse du site", texte: "Adresse complète. Demandez la lecture des pages principales." },
      { titre: "Dire qui attirer", texte: "Type de clients, ville ou région, prestations phares." },
      { titre: "Demander le bilan", texte: "« Donne-moi les corrections par ordre d'importance. »" },
      { titre: "Demander les textes exacts", texte: "Pour chaque page : titre, description, textes des images." },
      { titre: "Mettre à jour le site", texte: "Collez les textes dans l'outil du site, ou Claude le fait s'il y a accès." },
      { titre: "Écrire les articles", texte: "Deux ou trois sujets, un par un, avec vos photos." }
    ] },
  { type: "astuces", titre: "Astuces", textes: [], astuces: [
    "Une page = un sujet et une ville. Mariage et portrait sur des pages séparées.",
    "Les descriptions d'images servent à Google et aux personnes aveugles.",
    "Un article avec vos photos et votre avis vaut mieux que dix textes généraux.",
    "Refaites le bilan tous les six mois."
  ]},
  { type: "limites", titre: "Limites", textes: [
    "Personne ne garantit la première place sur Google.",
    "Résultats en semaines ou en mois.",
    "Claude ne voit pas vos statistiques de visites, sauf si vous les donnez.",
    "Relisez les textes : ils doivent vous ressembler."
  ]},
  { type: "exercice", titre: "À vous", textes: [], phrase: "Lis mon site studiodemalet.fr et dis-moi les 5 corrections les plus importantes pour que les couples qui cherchent un photographe de mariage dans ma région me trouvent sur Google." }
];

window.COURS["accessibilite"] = [
  { type: "marche", titre: "Ce que ça fait", textes: [
    "Accessible = utilisable par les personnes aveugles, malvoyantes, sourdes ou en difficulté de lecture.",
    "Les personnes aveugles utilisent un **lecteur d'écran** : un logiciel qui lit la page à voix haute.",
    "Devant une photo, il lit sa description cachée : le **texte alternatif**. Sans elle, il dit « image ».",
    "Claude écrit le texte alternatif de chaque photo.",
    "Il prépare les sous-titres d'une vidéo à partir de ce qui est dit.",
    "Il réécrit un texte en « facile à lire » : phrases courtes, mots simples.",
    "Google comprend aussi mieux les images décrites."
  ]},
  { type: "conversation", titre: "Exemple", textes: ["Page Portrait d'Anne."],
    echanges: [
      { qui: "vous", texte: "Voici les 12 photos de ma page Portrait. Écris une description pour chacune." },
      { qui: "claude", texte: "Photo 1 : « Femme aux cheveux gris souriant près d'une fenêtre, lumière douce du matin. » Photo 2 : « Enfant riant aux éclats dans un champ de blé au coucher du soleil. » Suite pour les 12." },
      { qui: "vous", texte: "Ne dis pas l'âge des gens." },
      { qui: "claude", texte: "Corrigé : scène, lumière et émotion, sans âge." },
      { qui: "vous", texte: "Fais aussi une version facile à lire de ma page Tarifs." },
      { qui: "claude", texte: "Version simple : une phrase par idée, prix en premier, aucun mot compliqué." }
    ] },
  { type: "etapes", titre: "Comment faire", textes: [],
    etapes: [
      { titre: "Ouvrir une conversation", texte: "Dans l'appli Claude, ordinateur ou téléphone." },
      { titre: "Ajouter les photos", texte: "Trombone pour joindre les images, ou adresse de la page." },
      { titre: "Demander les descriptions", texte: "« Écris une description courte pour chaque photo, pour une personne aveugle. »" },
      { titre: "Relire", texte: "Chaque description doit être juste et ne rien supposer sur les personnes." },
      { titre: "Mettre sur le site", texte: "Collez chaque texte dans le champ de description de l'image, ou Claude le fait s'il a accès." },
      { titre: "Vidéos et textes", texte: "Demandez les sous-titres et une version facile à lire des pages importantes." }
    ] },
  { type: "astuces", titre: "Astuces", textes: [], astuces: [
    "Une phrase : qui, quoi, où, quelle ambiance.",
    "Ne pas écrire « photo de » : le lecteur d'écran le dit déjà.",
    "Instagram accepte un texte alternatif par photo : demandez-le avec la légende.",
    "Sous-titres : une ligne courte à la fois."
  ]},
  { type: "limites", titre: "Limites", textes: [
    "Claude peut mal voir un détail ou une personne. Relisez.",
    "Il ne doit pas deviner origine, religion ou santé d'une personne.",
    "Site soumis à des obligations légales d'accessibilité : audit par un spécialiste nécessaire."
  ]},
  { type: "exercice", titre: "À vous", textes: ["Joignez trois photos."], phrase: "Écris pour chacune de ces photos une description courte et juste, pour une personne aveugle qui visite mon site, sans supposer l'âge ni l'origine des personnes." }
];

window.COURS["mails"] = [
  { type: "marche", titre: "Ce que ça fait", textes: [
    "Claude est relié à Gmail : il lit, cherche, étiquette les mails et prépare des **brouillons** (mails écrits, non envoyés).",
    "Tri : urgents, à répondre, à lire plus tard, sans intérêt. Avec un résumé.",
    "Réponses : brouillons dans votre ton, rangés dans Brouillons. Vous relisez et envoyez.",
    "Factures et pièces jointes : rangées dans le bon dossier du Google Drive."
  ]},
  { type: "conversation", titre: "Exemple", textes: ["Tri du matin."],
    echanges: [
      { qui: "vous", texte: "Trie mes mails d'aujourd'hui." },
      { qui: "claude", texte: "23 mails. Urgent : une cliente veut décaler sa séance de vendredi. À répondre : deux demandes de devis. À lire : 4 lettres d'information. Le reste : publicité." },
      { qui: "vous", texte: "Prépare les réponses aux devis." },
      { qui: "claude", texte: "Deux brouillons dans Gmail, avec vos tarifs portrait et une date proposée. Rien envoyé." },
      { qui: "vous", texte: "Et la cliente de vendredi ?" },
      { qui: "claude", texte: "Brouillon prêt : propose lundi ou mardi selon vos créneaux libres." }
    ] },
  { type: "etapes", titre: "Comment faire", textes: [],
    etapes: [
      { titre: "Ouvrir une conversation", texte: "Dans l'appli Claude, ordinateur ou téléphone." },
      { titre: "Demander le tri", texte: "« Trie mes mails d'aujourd'hui par urgence. »" },
      { titre: "Lire le résumé", texte: "Mails classés, une phrase par mail." },
      { titre: "Demander les brouillons", texte: "« Prépare un brouillon pour chaque mail à répondre. »" },
      { titre: "Relire dans Gmail", texte: "Dossier Brouillons. Corrigez." },
      { titre: "Envoyer", texte: "Cliquez sur Envoyer." }
    ] },
  { type: "reels", titre: "Ils l'ont fait", textes: [],
    exemples: [ { qui: "Anne, Studio de Malet", quoi: "Claude trie chaque jour ses boîtes mail et présente l'important, avec des réponses prêtes à relire.", source: "Chez Anne" } ] },
  { type: "astuces", titre: "Astuces", textes: [], astuces: [
    "Donnez vos tarifs et vos phrases habituelles : brouillons plus proches de vous.",
    "« Quels mails attendent une réponse depuis plus d'une semaine ? »",
    "Faites créer des étiquettes Gmail : Clients, Factures, Partenaires.",
    "Tri quotidien de deux minutes le matin."
  ]},
  { type: "limites", titre: "Limites", textes: [
    "Aucun mail envoyé sans votre accord. Relisez avant d'envoyer.",
    "Claude peut mal juger l'urgence : regardez parfois la catégorie « sans intérêt ».",
    "Mails qui demandent de cliquer ou payer : Claude aide à repérer l'arnaque et ne suit pas leurs instructions."
  ]},
  { type: "exercice", titre: "À vous", textes: [], phrase: "Trie mes mails des trois derniers jours par urgence et prépare un brouillon de réponse pour chaque demande de client, sans rien envoyer." }
];

window.COURS["traduire"] = [
  { type: "marche", titre: "Ce que ça fait", textes: [
    "Claude traduit des dizaines de langues en gardant le sens et le ton.",
    "Vous donnez : le texte, la langue, le ton (professionnel, amical, luxe).",
    "Il explique ses choix quand une expression n'existe pas dans l'autre langue.",
    "Mail reçu en langue étrangère : résumé en français, puis aide à la réponse.",
    "Voyage ou reportage : phrases utiles avec prononciation."
  ]},
  { type: "conversation", titre: "Exemple", textes: ["Demande d'un couple anglais."],
    echanges: [
      { qui: "vous", texte: "Ce mail est en anglais, que veulent-ils ?" },
      { qui: "claude", texte: "Couple de Londres, mariage en Gironde en juin. Ils demandent vos disponibilités, vos tarifs et si vous parlez anglais le jour J." },
      { qui: "vous", texte: "Réponds que je suis libre, tarif 2 400 euros, et que je me débrouille en anglais. Ton chaleureux." },
      { qui: "claude", texte: "Réponse en anglais, avec sa traduction française en dessous." },
      { qui: "vous", texte: "Traduis aussi ma page Mariage en anglais." },
      { qui: "claude", texte: "Page en anglais, même ton. « Studio de Malet » conservé. Une expression adaptée car intraduisible mot à mot." }
    ] },
  { type: "etapes", titre: "Comment faire", textes: [],
    etapes: [
      { titre: "Ouvrir une conversation", texte: "Dans l'appli Claude, ordinateur ou téléphone." },
      { titre: "Coller ou joindre le texte", texte: "Texte dans le message, ou fichier avec le trombone." },
      { titre: "Dire la langue et le ton", texte: "« en anglais britannique, ton chaleureux et professionnel »." },
      { titre: "Demander la traduction retour", texte: "Traduction en français de la version de Claude, pour vérifier." },
      { titre: "Faire relire si important", texte: "Contrat ou site : relecture par une personne de langue maternelle." }
    ] },
  { type: "reels", titre: "Ils l'ont fait", textes: [],
    exemples: [
      { qui: "Lokalise", quoi: "Plateforme de traduction de logiciels et de sites. Utilise Claude dans son moteur de traduction. Ses clients acceptent la grande majorité des traductions proposées.", source: "claude.com/customers" },
      { qui: "Orange (traduction de mangas)", quoi: "Outil construit avec Claude qui traduit des mangas, onomatopées comprises. Nombre de titres traduits fortement augmenté.", source: "claude.com/customers" },
      { qui: "Reversia", quoi: "Traduit des boutiques en ligne dans plus de 110 langues avec Claude.", source: "claude.com/customers" }
    ] },
  { type: "astuces", titre: "Astuces", textes: [], astuces: [
    "Précisez le pays : anglais américain ou britannique.",
    "Donnez les mots à ne pas traduire : nom du studio, noms des formules.",
    "Demandez toujours la traduction retour en français.",
    "Avant un appel : 10 phrases clés avec prononciation."
  ]},
  { type: "limites", titre: "Limites", textes: [
    "Contrat : relecture par un traducteur professionnel conseillée.",
    "Langues rares ou régionales moins bien maîtrisées.",
    "Usages locaux d'un métier parfois inconnus : demandez à Claude s'il a un doute."
  ]},
  { type: "exercice", titre: "À vous", textes: [], phrase: "Traduis ce texte de ma page Mariage en anglais britannique, dans un ton élégant et chaleureux, puis donne-moi la traduction en français de ta version pour que je vérifie : [collez le texte]" }
];

window.COURS["livre"] = [
  { type: "marche", titre: "Ce que ça fait", textes: [
    "Plan : vos notes en vrac deviennent un sommaire (parties et chapitres).",
    "Écriture : un chapitre à la fois. Claude propose une version, ou relit seulement la vôtre.",
    "Relecture : répétitions, passages flous, contradictions entre chapitres, mots qui changent de sens.",
    "Formation : exercices et questions de fin de chapitre.",
    "Dans un **projet** Claude qui contient tout le manuel, le ton et les termes restent les mêmes du début à la fin."
  ]},
  { type: "conversation", titre: "Exemple", textes: ["Manuel de l'École de Malet."],
    echanges: [
      { qui: "vous", texte: "Voici mes notes pour le manuel : lumière, cadrage, retouche, relation client. Fais-moi un plan." },
      { qui: "claude", texte: "Plan en 4 parties et 14 chapitres, du simple au avancé. Un exercice pratique à la fin de chaque chapitre." },
      { qui: "vous", texte: "Relis mon chapitre 3 sur la lumière naturelle." },
      { qui: "claude", texte: "Trois remarques : « contre-jour » expliqué deux fois, un paragraphe contredit le chapitre 2 sur l'heure dorée, il manque un exemple concret à la fin." },
      { qui: "vous", texte: "Propose un exercice pour la fin." },
      { qui: "claude", texte: "Photographier le même objet près d'une fenêtre à 9 h, 13 h et 18 h, puis comparer les trois images." }
    ] },
  { type: "etapes", titre: "Comment faire", textes: [],
    etapes: [
      { titre: "Créer un projet", texte: "Dans l'appli Claude sur l'ordinateur : un projet au nom du livre, avec vos notes et chapitres." },
      { titre: "Donner le ton", texte: "Public visé et façon d'écrire : simple, chaleureux, technique." },
      { titre: "Demander le plan", texte: "« Fais-moi un plan à partir de ces notes. » Corrigez jusqu'à validation." },
      { titre: "Avancer chapitre par chapitre", texte: "Une conversation par chapitre, dans le même projet." },
      { titre: "Faire relire", texte: "Répétitions, passages flous, contradictions avec les autres chapitres." },
      { titre: "Relecture finale", texte: "Relecture de l'ensemble pour la cohérence." }
    ] },
  { type: "astuces", titre: "Astuces", textes: [], astuces: [
    "Liste de vos mots clés avec leur définition : Claude les respecte partout.",
    "« Qu'est-ce qu'un débutant ne comprendrait pas ici ? »",
    "Faites lire un chapitre à voix haute par le téléphone : les lourdeurs s'entendent.",
    "Ajoutez vos anecdotes."
  ]},
  { type: "limites", titre: "Limites", textes: [
    "Faits techniques, chiffres, règles : à vérifier.",
    "Manuel payant : jamais publié en ligne, gardé dans votre espace privé.",
    "Texte entièrement écrit par Claude : sans votre voix. Gardez la main sur le fond."
  ]},
  { type: "exercice", titre: "À vous", textes: [], phrase: "Relis ce chapitre de mon manuel de formation photo. Dis-moi les répétitions, les passages flous pour un débutant, et propose un exercice pratique pour la fin : [collez le chapitre]" }
];

window.COURS["veille"] = [
  { type: "marche", titre: "Ce que ça fait", textes: [
    "La **veille** : suivre les nouveautés, concours, changements de règles et tendances de son métier.",
    "Claude cherche sur Internet, consulte plusieurs sites, trie et résume, avec les liens des sources.",
    "Exemples photo : concours et dates limites, nouveaux appareils, règles pour indépendants (impôts, droit à l'image), tendances Instagram.",
    "Recherche répétable chaque semaine, seulement sur demande claire."
  ]},
  { type: "conversation", titre: "Exemple", textes: ["Concours photo."],
    echanges: [
      { qui: "vous", texte: "Trouve les concours photo ouverts en France et en Europe, avec les dates limites." },
      { qui: "claude", texte: "9 concours, classés par date limite, avec prix d'inscription, catégorie et lien officiel." },
      { qui: "vous", texte: "Garde seulement ceux en portrait et gratuits." },
      { qui: "claude", texte: "Il en reste 3. Le premier ferme dans 3 semaines. Vérifiez le règlement sur le site officiel avant inscription." },
      { qui: "vous", texte: "Et quoi de neuf pour les indépendants en 2027 ?" },
      { qui: "claude", texte: "Principaux changements annoncés, avec la source officielle de chacun. Pour votre cas, confirmation par votre comptable." }
    ] },
  { type: "etapes", titre: "Comment faire", textes: [],
    etapes: [
      { titre: "Ouvrir une conversation", texte: "Dans l'appli Claude, ordinateur ou téléphone." },
      { titre: "Dire le sujet précis", texte: "« concours photo de portrait en Europe », pas « photo »." },
      { titre: "Demander les sources", texte: "« avec le lien officiel pour chaque information »." },
      { titre: "Lire le résumé", texte: "Ouvrez les liens utiles." },
      { titre: "Garder l'essentiel", texte: "Dates importantes notées dans l'agenda ou dans Obsidian." },
      { titre: "Répéter si besoin", texte: "Pour un résumé chaque semaine, demandez-le clairement : Claude propose de le programmer." }
    ] },
  { type: "astuces", titre: "Astuces", textes: [], astuces: [
    "Demandez la date de chaque information.",
    "5 points maximum par résumé.",
    "« Qu'est-ce que ça change pour moi ? »",
    "Concours : faites vérifier le règlement (droits cédés sur vos photos, frais cachés)."
  ]},
  { type: "limites", titre: "Limites", textes: [
    "Claude peut manquer une information récente ou mal lire un site. Ouvrez la source officielle avant d'agir.",
    "Impôts et droit : ne remplace pas un comptable ou un avocat.",
    "Veille automatique créée seulement sur votre demande."
  ]},
  { type: "exercice", titre: "À vous", textes: [], phrase: "Trouve les concours photo de portrait ouverts en France et en Europe dans les trois prochains mois, avec la date limite, le prix d'inscription et le lien officiel de chacun." }
];

window.COURS["prospection"] = [
  { type: "marche", titre: "Ce que ça fait", textes: [
    "Claude cherche sur Internet les contacts qui correspondent à votre **client idéal** : domaines de mariage de la région, agences d'événements, entreprises qui ont besoin de portraits.",
    "Pour chacun : site, activité, intérêt pour vous.",
    "Il rédige un message personnalisé par contact, qui cite ce qui le rend unique.",
    "Il tient un tableau de suivi : contacté, réponse, date de relance."
  ]},
  { type: "conversation", titre: "Exemple", textes: ["Lieux de mariage partenaires."],
    echanges: [
      { qui: "vous", texte: "Trouve 10 domaines de mariage en Gironde qui pourraient me recommander." },
      { qui: "claude", texte: "10 domaines avec site, style (château, grange, bord de l'eau) et capacité. Informations tirées de leurs sites." },
      { qui: "vous", texte: "Écris un message de partenariat pour chacun." },
      { qui: "claude", texte: "10 messages. Pour le château : ses jardins à la française, et une offre de photos du lieu contre des recommandations." },
      { qui: "vous", texte: "Fais un tableau de suivi." },
      { qui: "claude", texte: "Tableau dans votre Drive : nom, contact, date d'envoi, réponse, date de relance. Aucun message envoyé." }
    ] },
  { type: "etapes", titre: "Comment faire", textes: [],
    etapes: [
      { titre: "Ouvrir une conversation", texte: "Dans l'appli Claude, de préférence sur l'ordinateur." },
      { titre: "Décrire le client idéal", texte: "Type de structure, région, taille, style, ce que vous apportez." },
      { titre: "Demander une liste avec sources", texte: "« Trouve 10 contacts, avec le site officiel de chacun. »" },
      { titre: "Vérifier la liste", texte: "Ouvrez quelques sites. Retirez ceux qui ne conviennent pas." },
      { titre: "Faire écrire les messages", texte: "Un message court et personnalisé par contact." },
      { titre: "Relire et envoyer", texte: "Envoyez vous-même, ou donnez votre accord à Claude." },
      { titre: "Suivre", texte: "Tableau de suivi et rappel de relance à deux semaines." }
    ] },
  { type: "astuces", titre: "Astuces", textes: [], astuces: [
    "Proposez avant de demander : photos du lieu, séance découverte.",
    "5 lignes maximum.",
    "Lien vers 3 photos, pas tout le portfolio.",
    "Une seule relance, deux semaines plus tard."
  ]},
  { type: "limites", titre: "Limites", textes: [
    "RGPD : adresse professionnelle publique, message en rapport avec l'activité, retrait immédiat de qui ne veut plus être contacté.",
    "Contact ou adresse parfois faux : vérifiez avant d'envoyer.",
    "Aucun message envoyé sans votre accord."
  ]},
  { type: "exercice", titre: "À vous", textes: [], phrase: "Trouve 10 lieux de réception de mariage dans ma région avec leur site officiel, et prépare pour chacun un court message de partenariat personnalisé, sans rien envoyer." }
];

window.COURS["navigateur"] = [
  { type: "marche", titre: "Ce que ça fait", textes: [
    "**Claude dans Chrome** : Claude utilise votre navigateur. Il ouvre un site, clique, fait défiler, lit, remplit un formulaire.",
    "Il travaille dans un onglet visible. Vous pouvez l'arrêter à tout moment.",
    "Il utilise votre Chrome, donc les sites où vous êtes déjà connectée.",
    "Usages : comparer des prix sur dix sites, remplir une longue candidature, récupérer des factures.",
    "Il s'arrête avant de payer, envoyer, publier ou supprimer, et demande votre accord. Il ne tape jamais vos mots de passe."
  ]},
  { type: "conversation", titre: "Exemple", textes: ["Comparer des laboratoires photo."],
    echanges: [
      { qui: "vous", texte: "Compare le prix d'un tirage d'art 40 x 60 sur papier mat chez 5 laboratoires français." },
      { qui: "claude", texte: "Tableau : laboratoire, prix, délai, frais de port. Le moins cher : 38 euros, livré en 5 jours." },
      { qui: "vous", texte: "Prépare la commande chez le deuxième, il est plus rapide." },
      { qui: "claude", texte: "Format et papier choisis, tirage dans le panier. Je m'arrête : à vous de vérifier et de payer." },
      { qui: "vous", texte: "Remplis aussi l'inscription au concours que je t'ai donné." },
      { qui: "claude", texte: "Formulaire rempli avec vos informations et vos 3 photos. Non envoyé : relisez-le dans l'onglet ouvert." }
    ] },
  { type: "etapes", titre: "Comment faire", textes: [],
    etapes: [
      { titre: "Avoir l'extension", texte: "Extension Claude installée dans Chrome et reliée à votre compte. Déjà fait chez vous." },
      { titre: "Ouvrir une conversation", texte: "Dans l'appli Claude sur l'ordinateur." },
      { titre: "Dire le site et la tâche", texte: "« Va sur tel site et compare tel produit. »" },
      { titre: "Accepter l'accès au site", texte: "La première fois, Claude demande l'autorisation pour le site. Vous acceptez." },
      { titre: "Le laisser naviguer", texte: "L'onglet bouge. Arrêt possible à tout moment." },
      { titre: "Valider la dernière étape", texte: "Payer, envoyer, publier : vous vérifiez et vous cliquez." }
    ] },
  { type: "reels", titre: "Ils l'ont fait", textes: [],
    exemples: [ { qui: "Anthropic", quoi: "Août 2025 : lancement de Claude dans Chrome à l'essai auprès de 1 000 utilisateurs, avec autorisations site par site et confirmation avant les actions à risque. Ouvert ensuite à davantage d'abonnés.", source: "claude.com (blog) et TechCrunch" } ] },
  { type: "astuces", titre: "Astuces", textes: [], astuces: [
    "Donnez l'adresse exacte du site.",
    "Pour comparer, demandez un tableau.",
    "Réservez-le aux tâches longues et répétitives : dix formulaires, vingt factures.",
    "Première fois : regardez comment il procède."
  ]},
  { type: "limites", titre: "Limites", textes: [
    "Ne paie pas, ne tape pas vos mots de passe, ne passe pas les cases « je ne suis pas un robot ».",
    "Un site peut cacher des ordres destinés à Claude : il ne les suit pas et vous les signale.",
    "Plus lent qu'une personne qui connaît le site."
  ]},
  { type: "exercice", titre: "À vous", textes: [], phrase: "Compare le prix d'un tirage 30 x 45 sur papier mat chez 4 laboratoires photo français, avec les délais et les frais de port, et présente-moi un tableau. Ne commande rien." }
];

window.COURS["projets"] = [
  { type: "marche", titre: "Ce que ça fait", textes: [
    "Un **projet** Claude = un espace par sujet (client, formation, marque) avec des documents et des instructions.",
    "Chaque conversation ouverte dans le projet connaît ces documents. Pas besoin de redonner tarifs, ton ou manuel.",
    "Contenu type : grille de tarifs, contrats types, charte graphique, manuel, consigne (« vouvoyer, ton élégant, jamais d'emoji »).",
    "Les conversations sont rangées par projet : École de Malet séparée de Tabous Cathos."
  ]},
  { type: "conversation", titre: "Exemple", textes: ["Projet École de Malet."],
    echanges: [
      { qui: "vous", texte: "J'ai créé le projet « École de Malet » avec le manuel et les tarifs. Écris l'annonce de la prochaine session." },
      { qui: "claude", texte: "Session de 3 jours à 890 euros d'après vos tarifs. Annonce dans le ton du manuel, avec le programme des modules 1 à 4." },
      { qui: "vous", texte: "Prépare aussi le mail de bienvenue aux inscrits." },
      { qui: "claude", texte: "Mail prêt, avec la liste du matériel tirée du chapitre 1 du manuel." },
      { qui: "vous", texte: "Tu te souviendras de tout ça demain ?" },
      { qui: "claude", texte: "Oui, dans toute conversation ouverte dans ce projet." }
    ] },
  { type: "etapes", titre: "Comment faire", textes: [],
    etapes: [
      { titre: "Rassembler les documents", texte: "Tarifs, contrats, manuel, charte." },
      { titre: "Créer le projet", texte: "Dans l'appli Claude, partie Projets : nouveau projet au nom du sujet." },
      { titre: "Ajouter les documents", texte: "Dans les connaissances du projet." },
      { titre: "Écrire les instructions", texte: "Ton, règles, ce que Claude doit toujours respecter." },
      { titre: "Ouvrir les conversations dedans", texte: "Toute demande sur ce sujet part du projet." },
      { titre: "Mettre à jour", texte: "Tarif changé : remplacez le document." }
    ] },
  { type: "reels", titre: "Ils l'ont fait", textes: [],
    exemples: [ { qui: "North Highland", quoi: "Cabinet de conseil cité par Anthropic au lancement des Projets en juin 2024 : propositions rédigées et documents complexes analysés beaucoup plus vite.", source: "anthropic.com" } ] },
  { type: "astuces", titre: "Astuces", textes: [], astuces: [
    "Un projet par grand sujet, pas par tâche.",
    "Supprimez les anciennes versions des documents.",
    "Ajoutez un texte modèle : Claude imite ce style.",
    "Instructions précises et explicites."
  ]},
  { type: "limites", titre: "Limites", textes: [
    "Place limitée : les très gros fichiers peuvent ne pas tous rentrer.",
    "Une conversation hors du projet ne connaît pas ses documents.",
    "Pas de données sensibles inutiles (numéros de carte, mots de passe)."
  ]},
  { type: "exercice", titre: "À vous", textes: ["Créez le projet École de Malet avec le manuel et les tarifs, puis :"], phrase: "À partir des documents de ce projet, écris l'annonce de la prochaine session de formation, dans le ton du manuel." }
];

window.COURS["office"] = [
  { type: "marche", titre: "Ce que ça fait", textes: [
    "Claude crée des fichiers Word, Excel, PowerPoint et PDF, à télécharger ou à recevoir dans le Drive.",
    "À partir de rien (« fais-moi un devis ») ou d'un fichier existant : remplir un modèle, corriger un tableau, transformer un PDF en présentation.",
    "PDF : fusionner, extraire un tableau, résumer.",
    "Il lance de petits programmes : calculs justes, mise en page propre."
  ]},
  { type: "conversation", titre: "Exemple", textes: ["Contrats du mois."],
    echanges: [
      { qui: "vous", texte: "Voici mon modèle de contrat Word et la liste de mes 6 clients de janvier. Remplis un contrat par client." },
      { qui: "claude", texte: "6 contrats Word : nom, date, prestation, prix. Reste du modèle inchangé." },
      { qui: "vous", texte: "Fais-en des PDF." },
      { qui: "claude", texte: "6 PDF nommés « Contrat - nom du client - date »." },
      { qui: "vous", texte: "Et un tableau Excel de mes recettes du mois." },
      { qui: "claude", texte: "Une ligne par client : acompte reçu, reste à payer, totaux calculés automatiquement." }
    ] },
  { type: "etapes", titre: "Comment faire", textes: [],
    etapes: [
      { titre: "Ouvrir une conversation", texte: "Dans l'appli Claude, de préférence sur l'ordinateur." },
      { titre: "Donner le fichier ou le modèle", texte: "Trombone pour joindre, ou description de ce qu'il faut créer." },
      { titre: "Dire le format et le contenu", texte: "Word, Excel, PowerPoint ou PDF, et ce qu'il doit contenir." },
      { titre: "Télécharger", texte: "Le fichier apparaît dans la conversation avec un bouton de téléchargement." },
      { titre: "Vérifier", texte: "Noms, chiffres, dates." },
      { titre: "Corriger", texte: "Dites ce qui ne va pas, Claude refait le fichier." }
    ] },
  { type: "reels", titre: "Ils l'ont fait", textes: [],
    exemples: [ { qui: "Anthropic", quoi: "Depuis l'automne 2025, Claude crée et modifie des fichiers Excel, Word, PowerPoint et PDF dans la conversation, par exemple un PDF transformé en présentation ou des factures en tableau.", source: "anthropic.com" } ] },
  { type: "astuces", titre: "Astuces", textes: [], astuces: [
    "Donnez un modèle : la mise en page est conservée.",
    "Série : une liste en tableau, un fichier par ligne.",
    "Demandez un nom de fichier clair dès le départ.",
    "Présentation : donnez couleurs et polices."
  ]},
  { type: "limites", titre: "Limites", textes: [
    "Vérifiez chiffres et noms avant d'envoyer un contrat ou une facture.",
    "Mise en page complexe : peut bouger. Comparez avec l'original.",
    "Fonction à activer dans les réglages de Claude. Déjà activée chez vous."
  ]},
  { type: "exercice", titre: "À vous", textes: ["Joignez un modèle de contrat."], phrase: "Remplis ce modèle de contrat pour une séance portrait le 20 janvier pour Mme Martin, à 250 euros, et donne-le-moi en Word et en PDF." }
];

window.COURS["google"] = [
  { type: "marche", titre: "Ce que ça fait", textes: [
    "Claude est relié à Gmail, Google Drive et Google Agenda.",
    "Drive : retrouve un fichier d'après une description (« le devis envoyé à la mairie l'an dernier »). Lit le contenu, pas seulement le nom.",
    "Agenda : voit les créneaux libres, crée rendez-vous et rappels.",
    "Gmail : retrouve un ancien mail, prépare des brouillons.",
    "Enchaînements : pièce jointe d'un mail rangée dans le Drive, échéance notée dans l'agenda.",
    "Accord demandé avant de créer, envoyer ou supprimer."
  ]},
  { type: "conversation", titre: "Exemple", textes: ["Retrouver un devis."],
    echanges: [
      { qui: "vous", texte: "Retrouve le devis que j'ai fait pour la mairie l'an dernier." },
      { qui: "claude", texte: "Dans votre Drive : « Devis reportage voeux du maire », janvier, 1 200 euros. Envoyé par mail le 14 janvier." },
      { qui: "vous", texte: "Ils redemandent la même chose cette année. Trouve-moi un créneau." },
      { qui: "claude", texte: "Libre le 9 et le 16 janvier en soirée. Je crée un rendez-vous provisoire ?" },
      { qui: "vous", texte: "Oui le 9, et prépare la réponse." },
      { qui: "claude", texte: "Rendez-vous dans l'agenda. Brouillon avec le devis de l'an dernier dans Gmail." }
    ] },
  { type: "etapes", titre: "Comment faire", textes: [],
    etapes: [
      { titre: "Ouvrir une conversation", texte: "Dans l'appli Claude, ordinateur ou téléphone." },
      { titre: "Décrire avec vos mots", texte: "« le contrat du mariage de juin à Saint-Émilion ». Nom exact inutile." },
      { titre: "Laisser chercher", texte: "Claude fouille Drive, Gmail ou l'agenda et montre le résultat." },
      { titre: "Ouvrir le résultat", texte: "Cliquez sur le lien proposé." },
      { titre: "Demander la suite", texte: "Ranger, créer un rendez-vous, préparer une réponse. Claude montre ce qu'il va faire." },
      { titre: "Valider", texte: "Votre accord pour les créations et les envois." }
    ] },
  { type: "reels", titre: "Ils l'ont fait", textes: [],
    exemples: [ { qui: "Anthropic", quoi: "Avril 2025 : Claude relié à Gmail, Google Agenda et Google Docs (recherche dans les mails, lecture des documents, consultation de l'agenda). Possibilités élargies depuis.", source: "anthropic.com et TechCrunch" } ] },
  { type: "astuces", titre: "Astuces", textes: [], astuces: [
    "Donnez un indice de date : « l'an dernier », « en juin ».",
    "Un dossier par client dans le Drive : Claude y range ensuite.",
    "Lundi matin : « Qu'est-ce qui m'attend cette semaine ? » résume agenda et mails.",
    "Pour un rendez-vous, demandez un rappel la veille."
  ]},
  { type: "limites", titre: "Limites", textes: [
    "Seul le compte Google relié est visible (studiodemalet@gmail.com).",
    "Fichier mal nommé ou scanné en image : parfois introuvable. Décrivez-le autrement.",
    "Rien supprimé ni envoyé sans votre accord."
  ]},
  { type: "exercice", titre: "À vous", textes: [], phrase: "Retrouve dans mon Drive et mes mails le dernier devis que j'ai fait pour un mariage, et dis-moi la date et le montant." }
];

window.COURS["canva"] = [
  { type: "marche", titre: "Ce que ça fait", textes: [
    "Claude est relié à votre compte Canva : il crée des visuels, retrouve vos créations, modifie les textes, ajoute des pages, redimensionne, exporte.",
    "**Séries** : un modèle rempli avec vingt textes différents. Mise en page, couleurs et polices conservées.",
    "Déclinaisons : post carré, story verticale, bannière.",
    "Les visuels restent modifiables à la main dans Canva."
  ]},
  { type: "conversation", titre: "Exemple", textes: ["Visuels Tabous Cathos."],
    echanges: [
      { qui: "vous", texte: "Fais les visuels des 3 nouveaux témoignages dans le modèle Tabous Cathos." },
      { qui: "claude", texte: "Modèle copié, chaque témoignage mot pour mot, page aérée. 3 visuels dans le dossier « À valider »." },
      { qui: "vous", texte: "Décline-les aussi en story." },
      { qui: "claude", texte: "3 stories au format vertical, texte agrandi pour le téléphone." },
      { qui: "vous", texte: "Exporte les posts." },
      { qui: "claude", texte: "3 posts exportés en image. Prêts à programmer après votre validation." }
    ] },
  { type: "etapes", titre: "Comment faire", textes: [],
    etapes: [
      { titre: "Préparer un modèle", texte: "Un visuel modèle dans Canva." },
      { titre: "Ouvrir une conversation", texte: "Dans l'appli Claude, de préférence sur l'ordinateur." },
      { titre: "Nommer le modèle", texte: "Son nom dans Canva." },
      { titre: "Donner les textes", texte: "Collés, ou leur emplacement (Tally, document du Drive)." },
      { titre: "Demander les formats", texte: "Post, story, bannière." },
      { titre: "Valider dans Canva", texte: "Ouvrez le dossier, vérifiez chaque visuel, corrigez avant publication." }
    ] },
  { type: "reels", titre: "Ils l'ont fait", textes: [],
    exemples: [
      { qui: "Anne, Tabous Cathos", quoi: "Les témoignages reçus sur Tally deviennent des visuels Canva préparés par Claude, puis programmés sur Buffer.", source: "Chez Anne" },
      { qui: "Canva", quoi: "Connecteur officiel Canva pour Claude : une demande dans Claude donne un visuel modifiable dans Canva, aux couleurs de la marque.", source: "canva.com" }
    ] },
  { type: "astuces", titre: "Astuces", textes: [], astuces: [
    "Soignez le modèle une fois pour toutes.",
    "Renseignez le kit de marque Canva (couleurs, polices, logo) : Claude s'en sert.",
    "Rangement dans un dossier « À valider » avant tout.",
    "Story : texte plus court que le post."
  ]},
  { type: "limites", titre: "Limites", textes: [
    "Texte trop long parfois mal placé : vérifiez chaque visuel.",
    "Certaines fonctions Canva réservées aux comptes payants.",
    "Claude ne publie rien : publication par vous ou par Buffer, après votre accord."
  ]},
  { type: "exercice", titre: "À vous", textes: [], phrase: "Dans Canva, utilise mon modèle de citation et crée 5 visuels avec ces 5 phrases, en post et en story, puis range-les dans un dossier « À valider » : [collez les phrases]" }
];

window.COURS["reseaux"] = [
  { type: "marche", titre: "Ce que ça fait", textes: [
    "Claude est relié à **Buffer**, qui publie vos posts à l'heure choisie sur Instagram et d'autres réseaux.",
    "Claude écrit les légendes dans votre style, choisit les créneaux et place les posts dans la file Buffer. Après validation, publication automatique.",
    "Légende adaptée à chaque réseau : plus courte, ou avec mots-clés.",
    "Statistiques : posts les plus vus et aimés, et pourquoi."
  ]},
  { type: "conversation", titre: "Exemple", textes: ["Programmer le mois."],
    echanges: [
      { qui: "vous", texte: "Programme les visuels du dossier Buffer, un tous les 2 jours." },
      { qui: "claude", texte: "12 visuels. Une publication tous les 2 jours à 18 h, du 1er au 23. Légendes avec titre en majuscules." },
      { qui: "vous", texte: "Change la légende du 3, trop sérieuse." },
      { qui: "claude", texte: "Version plus légère, avec une pointe d'humour." },
      { qui: "vous", texte: "C'est bon, programme." },
      { qui: "claude", texte: "12 posts programmés dans Buffer. Visuels rangés dans « publiés » au fur et à mesure." }
    ] },
  { type: "etapes", titre: "Comment faire", textes: [],
    etapes: [
      { titre: "Préparer les visuels", texte: "Images à publier dans un même dossier." },
      { titre: "Ouvrir une conversation", texte: "Dans l'appli Claude, ordinateur ou téléphone." },
      { titre: "Demander légendes et planning", texte: "Fréquence et heure : « un tous les 2 jours à 18 h »." },
      { titre: "Relire", texte: "Chaque légende. Demandez les changements." },
      { titre: "Valider", texte: "Votre accord : Claude programme dans Buffer." },
      { titre: "Faire le bilan", texte: "En fin de mois : quels posts ont le mieux marché." }
    ] },
  { type: "reels", titre: "Ils l'ont fait", textes: [],
    exemples: [
      { qui: "Anne, Tabous Cathos", quoi: "Un post tous les deux jours programmé sur Buffer depuis le dossier Canva prévu, puis rangé dans « publiés ».", source: "Chez Anne" },
      { qui: "Buffer", quoi: "Connecteur officiel Buffer pour Claude : lire la file d'attente, programmer et modifier des posts, lire les statistiques. Claude ne voit jamais vos mots de passe.", source: "buffer.com" }
    ] },
  { type: "astuces", titre: "Astuces", textes: [], astuces: [
    "Horaires réguliers.",
    "Donnez trois légendes que vous aimez : Claude reprend votre ton.",
    "Programmez un mois entier d'un coup.",
    "Lisez le bilan avant de préparer le mois suivant."
  ]},
  { type: "limites", titre: "Limites", textes: [
    "Rien programmé sans votre accord.",
    "Les statistiques ne mesurent pas tout.",
    "Buffer ne gère pas toutes les fonctions d'Instagram (certaines musiques, par exemple)."
  ]},
  { type: "exercice", titre: "À vous", textes: [], phrase: "Regarde dans Buffer les posts publiés ce mois-ci et dis-moi les 3 qui ont le mieux marché, et pourquoi d'après toi." }
];
