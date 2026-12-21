window.COURS = window.COURS || {};

window.COURS["applis"] = [
  { type: "marche", titre: "Ce que ça fait", textes: [
    "Vous décrivez l'appli avec vos mots. Claude écrit tous les fichiers de code.",
    "Claude rassemble ces fichiers en un seul fichier .apk. Le Samsung l'installe.",
    "Vous essayez, vous dites ce qui ne va pas, Claude corrige et refait le .apk.",
    "Il faut **Claude Code**, dans l'appli Claude de bureau : il écrit les fichiers sur l'ordinateur. Sur le téléphone seul, Claude ne peut pas fabriquer l'appli."
  ]},
  { type: "conversation", titre: "Exemple", textes: ["Appli de préparation des séances photo."],
    echanges: [
      { qui: "vous", texte: "Je veux une appli pour mon téléphone qui me sert de liste avant une séance photo : le matériel à emporter, l'adresse du client et l'heure." },
      { qui: "claude", texte: "Trois écrans : liste des séances, fiche d'une séance, matériel à cocher. Couleurs du Studio de Malet. Je commence ?" },
      { qui: "vous", texte: "Oui, et ajoute un bouton pour ouvrir l'adresse dans Google Maps." },
      { qui: "claude", texte: "Fait. Le fichier .apk est dans la conversation. Touchez-le sur le téléphone pour l'installer." },
      { qui: "vous", texte: "La case à cocher est trop petite pour mon pouce." },
      { qui: "claude", texte: "Case agrandie. Nouvelle version jointe." }
    ]},
  { type: "etapes", titre: "Comment faire", textes: [],
    etapes: [
      { titre: "Ouvrir Claude Code", texte: "Sur l'ordinateur, appli Claude de bureau. Choisir Claude Code et un dossier de travail. Nommer la conversation comme l'appli." },
      { titre: "Décrire l'appli", texte: "À quoi elle sert, pour qui, quels écrans. Exemple : « une page avec la liste, une page avec le détail »." },
      { titre: "Donner l'allure", texte: "Couleurs, sujet, ambiance." },
      { titre: "Laisser Claude travailler", texte: "Il écrit les fichiers et fabrique le .apk. Plusieurs minutes. Accepter les autorisations qui concernent ce dossier." },
      { titre: "Installer", texte: "Ouvrir la conversation sur le téléphone. Toucher le fichier .apk. Autoriser l'installation depuis une source inconnue si Android le demande." },
      { titre: "Corriger", texte: "Dire ce qui gêne. Claude refait une version à chaque demande." }
    ]},
  { type: "reels", titre: "Ils l'ont fait", textes: [],
    exemples: [
      { qui: "Lovable", quoi: "Service suédois de création de sites et d'applis par conversation. Claude est son moteur principal pour écrire le code, choisi après comparaison avec d'autres IA.", source: "claude.com (étude de cas Lovable)" },
      { qui: "Rakuten", quoi: "Un ingénieur a confié un gros chantier de code à Claude Code. Claude a travaillé seul sept heures d'affilée. L'ingénieur n'a écrit aucune ligne.", source: "claude.com (étude de cas Rakuten)" }
    ]},
  { type: "astuces", titre: "Astuces", textes: [], astuces: [
    "Commencer par une appli qui fait une seule chose, puis ajouter.",
    "Une conversation par appli : Claude garde les décisions.",
    "Envoyer une capture d'écran d'une appli qui plaît : Claude reprend l'allure.",
    "Mises à jour fréquentes : demander de mettre l'appli en ligne sur GitHub, pour ne pas réinstaller à chaque fois."
  ]},
  { type: "limites", titre: "Limites", textes: [
    "Claude peut se tromper : tester chaque fonction. L'appli n'est pas sur le Play Store. Données sensibles (santé, clients) : demander où elles sont stockées. Une appli vendue au public demande plus de vérifications."
  ]},
  { type: "exercice", titre: "À vous", textes: ["À copier dans une conversation Claude Code."],
    phrase: "Fais-moi une petite appli Android pour noter mes idées de séances photo, avec un titre, une photo et une date, dans les couleurs du Studio de Malet." }
];

window.COURS["routines"] = [
  { type: "marche", titre: "Ce que ça fait", textes: [
    "Claude refait une tâche seul à heure fixe. Chaque jour, chaque lundi ou une seule fois.",
    "C'est une **tâche planifiée** : une consigne enregistrée avec une heure et une fréquence. Elle se crée dans l'appli de bureau.",
    "Une tâche qui tourne sur l'ordinateur demande qu'il reste allumé.",
    "Claude utilise les outils reliés : Gmail, Agenda, Drive.",
    "Le compte rendu arrive dans une conversation. On peut y répondre pour demander une suite."
  ]},
  { type: "conversation", titre: "Exemple", textes: ["Point mails chaque matin."],
    echanges: [
      { qui: "vous", texte: "Chaque matin à 8 h, regarde mes mails de la nuit et dis-moi ce qui est important." },
      { qui: "claude", texte: "Trois groupes : à répondre aujourd'hui, à lire, à ignorer. Je n'envoie rien. Je crée la tâche ?" },
      { qui: "vous", texte: "Oui. Ajoute aussi mes rendez-vous de la journée." },
      { qui: "claude", texte: "Tâche créée. Premier passage demain à 8 h, dans une conversation à son nom." },
      { qui: "vous", texte: "Le lendemain : pour le mail du client Dupont, prépare une réponse." },
      { qui: "claude", texte: "Brouillon prêt dans Gmail. Non envoyé." }
    ]},
  { type: "etapes", titre: "Comment faire", textes: [],
    etapes: [
      { titre: "Choisir la tâche", texte: "Une tâche qui revient à l'identique : mails, factures, veille." },
      { titre: "Vérifier les outils", texte: "Gmail, Agenda ou Drive doivent être connectés." },
      { titre: "Demander", texte: "« Crée une tâche planifiée chaque lundi à 9 h qui… ». Donner l'heure, la fréquence et le résultat attendu." },
      { titre: "Fixer les limites", texte: "Dire ce que Claude ne fait pas seul : envoyer, supprimer, payer." },
      { titre: "Tester", texte: "Demander de lancer la tâche une fois tout de suite." },
      { titre: "Ajuster", texte: "Compte rendu trop long ou mal rangé : le dire, Claude modifie la consigne." }
    ]},
  { type: "reels", titre: "Ils l'ont fait", textes: [],
    exemples: [
      { qui: "Anne, Studio de Malet", quoi: "Tri quotidien des mails : Claude parcourt les boîtes et signale ce qui compte.", source: "Chez Anne" }
    ]},
  { type: "astuces", titre: "Astuces", textes: [], astuces: [
    "Une routine par sujet : mails, factures.",
    "Demander un compte rendu court, actions à faire en haut.",
    "Commencer chaque semaine, puis passer au quotidien.",
    "Arrêter les tâches qui ne servent plus."
  ]},
  { type: "limites", titre: "Limites", textes: [
    "Ordinateur éteint ou en veille : la tâche ne se lance pas. Chaque passage consomme du forfait. Claude ne crée une routine que sur demande claire. Garder envoyer, payer, supprimer sous votre contrôle."
  ]},
  { type: "exercice", titre: "À vous", textes: [],
    phrase: "Crée une tâche planifiée chaque lundi à 9 h qui cherche les nouveaux concours photo ouverts en France et me les résume en dix lignes." }
];

window.COURS["ordinateur"] = [
  { type: "marche", titre: "Ce que ça fait", textes: [
    "Sans connecteur pour un logiciel, Claude utilise l'ordinateur à la souris et au clavier : c'est le **contrôle de l'ordinateur**.",
    "Claude prend une capture d'écran, choisit où cliquer, clique ou tape, reprend une capture pour vérifier. Il recommence jusqu'à la fin.",
    "Il demande l'autorisation pour chaque logiciel. Vous voyez la souris bouger et pouvez l'arrêter.",
    "Plus lent qu'un connecteur. Marche avec tout logiciel : vieux programme, réglage Windows."
  ]},
  { type: "conversation", titre: "Exemple", textes: ["Renommer les photos d'une séance."],
    echanges: [
      { qui: "vous", texte: "Dans le dossier « Mariage Martin », renomme les photos avec la date et le nom du couple." },
      { qui: "claude", texte: "J'ouvre l'Explorateur de fichiers. Autorisez l'accès à cette application." },
      { qui: "vous", texte: "D'accord." },
      { qui: "claude", texte: "312 photos. Format proposé : 2026-06-14_Martin_001.jpg. Je continue ?" },
      { qui: "vous", texte: "Oui." },
      { qui: "claude", texte: "Fait. Rien supprimé." }
    ]},
  { type: "etapes", titre: "Comment faire", textes: [],
    etapes: [
      { titre: "Vérifier le connecteur", texte: "Si l'outil a un connecteur (Gmail, Canva, Drive), Claude l'utilise d'abord." },
      { titre: "Décrire le travail", texte: "Quel logiciel, quel dossier, quel résultat." },
      { titre: "Accepter l'accès", texte: "Autoriser seulement les logiciels du travail en cours." },
      { titre: "Ne pas toucher la souris", texte: "Pendant que Claude travaille." },
      { titre: "Vérifier", texte: "Ouvrir le dossier ou le logiciel et contrôler quelques éléments." }
    ]},
  { type: "reels", titre: "Ils l'ont fait", textes: ["Fonction présentée par Anthropic en octobre 2024."],
    exemples: [
      { qui: "Replit", quoi: "Claude ouvre et essaie les applis en construction, comme un utilisateur, pour les vérifier.", source: "TechCrunch, anthropic.com" },
      { qui: "Canva", quoi: "A étudié ce contrôle pour accélérer la création et la retouche de visuels.", source: "TechCrunch" },
      { qui: "L'équipe d'Anthropic", quoi: "Pendant un essai, Claude a navigué seul sur DoorDash et commandé des pizzas pour l'équipe.", source: "Business Insider" },
      { qui: "Anne, Studio de Malet", quoi: "Claude règle la couleur dans DaVinci Resolve.", source: "Chez Anne" }
    ]},
  { type: "astuces", titre: "Astuces", textes: [], astuces: [
    "Fermer les fenêtres inutiles.",
    "Gros travail répétitif : essai sur trois fichiers d'abord.",
    "Demander une copie avant modification, et aucune suppression."
  ]},
  { type: "limites", titre: "Limites", textes: [
    "Claude ne tape jamais de mot de passe et ne coche pas les cases « je ne suis pas un robot ». Dans les navigateurs, il passe par ses outils web, pas par la souris. Il peut mal lire un bouton : surveiller au début. Plus lent qu'un humain habitué."
  ]},
  { type: "exercice", titre: "À vous", textes: [],
    phrase: "Ouvre mon dossier Téléchargements et range les fichiers dans des sous-dossiers Photos, PDF et Autres, sans rien supprimer." }
];

window.COURS["recherche"] = [
  { type: "marche", titre: "Ce que ça fait", textes: [
    "La **recherche approfondie** : Claude fait un plan, cherche sur le web et dans vos documents, lit des dizaines de pages, rédige un rapport.",
    "Chaque information a sa source, avec un lien.",
    "Plusieurs Claude chercheurs travaillent en même temps sur des parties du sujet. Un Claude principal rassemble. Durée : quelques minutes à près d'une heure.",
    "Activation : bouton de recherche dans la zone d'écriture, avant d'envoyer."
  ]},
  { type: "conversation", titre: "Exemple", textes: ["Étude pour l'École de Malet."],
    echanges: [
      { qui: "vous", texte: "Qui propose des formations photo en ligne en France, à quel prix, et qu'est-ce qui manque ?" },
      { qui: "claude", texte: "Recherche lancée : écoles, plateformes, photographes indépendants. Comparaison prix et contenus." },
      { qui: "vous", texte: "Concentre-toi sur le portrait et le mariage." },
      { qui: "claude", texte: "Rapport : tableau de 14 formations avec prix et durée. Trois manques : peu de suivi personnalisé, rien sur la lumière naturelle en intérieur, peu sur la gestion d'un studio. Source à chaque ligne." },
      { qui: "vous", texte: "Fais-en une page claire." },
      { qui: "claude", texte: "Page prête, avec le tableau et les liens." }
    ]},
  { type: "etapes", titre: "Comment faire", textes: ["Ordinateur ou téléphone."],
    etapes: [
      { titre: "Nouvelle conversation", texte: "Une par sujet." },
      { titre: "Activer la recherche", texte: "Option de recherche dans la zone d'écriture, avant d'envoyer." },
      { titre: "Question précise", texte: "But, pays, période, forme voulue (tableau, liste, rapport)." },
      { titre: "Répondre aux précisions", texte: "Claude peut poser une question avant de commencer." },
      { titre: "Attendre", texte: "Le rapport arrive dans la conversation." },
      { titre: "Vérifier", texte: "Ouvrir les sources des chiffres importants." }
    ]},
  { type: "reels", titre: "Ils l'ont fait", textes: [],
    exemples: [
      { qui: "Anthropic", quoi: "Article de juin 2025 : un Claude chef distribue le travail à plusieurs Claude chercheurs en parallèle. Sur ses tests internes, 90 % mieux qu'un Claude seul.", source: "anthropic.com" }
    ]},
  { type: "astuces", titre: "Astuces", textes: [], astuces: [
    "Demander un tableau.",
    "Indiquer les sources à privilégier (sites officiels, presse) et à éviter.",
    "Demander « ce qui reste incertain »."
  ]},
  { type: "limites", titre: "Limites", textes: [
    "Claude peut mal comprendre une page ou citer une information datée. Sites payants ou protégés : illisibles. Vérifier chiffres, prix et dates avant de décider. Consomme plus de forfait qu'une question simple."
  ]},
  { type: "exercice", titre: "À vous", textes: [],
    phrase: "Fais une recherche approfondie sur les aides et subventions pour une activité de formation photo en France, avec les dates limites, dans un tableau." }
];

window.COURS["equipe"] = [
  { type: "marche", titre: "Ce que ça fait", textes: [
    "Plusieurs conversations peuvent travailler en même temps, chacune sur un chantier.",
    "Claude peut lancer des **agents** : des Claude envoyés sur une tâche précise (chercher, écrire, vérifier). Chacun rend son travail. La conversation principale rassemble.",
    "Vous donnez les demandes et validez.",
    "Chaque conversation a sa propre mémoire. Les décisions communes se notent dans un endroit partagé, par exemple le coffre Obsidian."
  ]},
  { type: "conversation", titre: "Exemple", textes: ["Lancement d'une formation."],
    echanges: [
      { qui: "vous", texte: "Je lance la formation portrait. Il me faut la page du site, trois posts Instagram et le mail aux anciens élèves." },
      { qui: "claude", texte: "Trois agents : page, posts, mail. Je rassemble ensuite." },
      { qui: "vous", texte: "Et que quelqu'un relise." },
      { qui: "claude", texte: "Quatrième agent ajouté pour relire les trois textes." },
      { qui: "vous", texte: "Où en est-on ?" },
      { qui: "claude", texte: "Tout est prêt. La relecture a trouvé deux dates différentes : alignées sur le 12 mars. Rien publié ni envoyé." }
    ]},
  { type: "etapes", titre: "Comment faire", textes: ["Dans l'appli de bureau."],
    etapes: [
      { titre: "Découper", texte: "Lister les parties qui n'attendent pas les autres." },
      { titre: "Demander des agents", texte: "« Fais travailler plusieurs agents en même temps sur… »." },
      { titre: "Ou plusieurs conversations", texte: "Une par projet, avec un nom clair." },
      { titre: "Trace commune", texte: "Demander que les décisions soient notées dans la note du projet." },
      { titre: "Relecture", texte: "Demander un agent qui vérifie le travail des autres." }
    ]},
  { type: "reels", titre: "Ils l'ont fait", textes: [],
    exemples: [
      { qui: "Rakuten", quoi: "Agent qui fait tourner 24 sessions de Claude Code en parallèle sur son code, chacune sur une partie.", source: "claude.com (étude de cas Rakuten)" },
      { qui: "Anthropic", quoi: "La recherche approfondie fonctionne ainsi : un Claude chef, plusieurs Claude chercheurs en même temps.", source: "anthropic.com" },
      { qui: "Anne, Studio de Malet", quoi: "Ces cours ont été écrits par plusieurs Claude en parallèle, lancés par la conversation « Cours Claude ».", source: "Chez Anne" }
    ]},
  { type: "astuces", titre: "Astuces", textes: [], astuces: [
    "Paralléliser seulement des tâches indépendantes.",
    "Donner à chaque agent une consigne complète : il ne voit pas la conversation.",
    "Toujours une relecture finale."
  ]},
  { type: "limites", titre: "Limites", textes: [
    "Plusieurs Claude consomment le forfait plus vite. Deux conversations peuvent se contredire sans décisions partagées. Petit travail : un seul Claude suffit."
  ]},
  { type: "exercice", titre: "À vous", textes: [],
    phrase: "Lance trois agents en même temps : un qui écrit une légende Instagram sur la lumière d'hiver, un qui propose trois titres, un qui relit les deux." }
];

window.COURS["connecteurs"] = [
  { type: "marche", titre: "Ce que ça fait", textes: [
    "Un **connecteur** relie Claude à un outil : Gmail, Google Agenda, Drive, Canva, Buffer, Tally. Claude lit et agit dans l'outil sans passer par l'écran.",
    "Il se branche une fois, dans les réglages de Claude, avec votre compte. Ensuite, il suffit d'en parler dans la conversation.",
    "Un message peut enchaîner plusieurs outils : lire un mail, regarder l'Agenda, créer un document dans le Drive.",
    "Claude demande votre accord avant d'envoyer, publier ou supprimer."
  ]},
  { type: "conversation", titre: "Exemple", textes: ["Demande de séance par mail."],
    echanges: [
      { qui: "vous", texte: "Regarde le mail de Mme Leroy et propose-lui un créneau." },
      { qui: "claude", texte: "Elle veut un portrait de famille un samedi. Libre le 10 et le 24 janvier au matin." },
      { qui: "vous", texte: "Propose le 10." },
      { qui: "claude", texte: "Brouillon prêt dans Gmail, créneau réservé en « provisoire » dans l'Agenda. J'envoie ?" },
      { qui: "vous", texte: "Oui, envoie." },
      { qui: "claude", texte: "Envoyé." }
    ]},
  { type: "etapes", titre: "Comment faire", textes: [],
    etapes: [
      { titre: "Ouvrir les réglages", texte: "Paramètres de Claude, partie connecteurs." },
      { titre: "Choisir l'outil", texte: "Le chercher dans la liste et lancer la connexion." },
      { titre: "Autoriser", texte: "La page de l'outil demande l'accès. Vérifier que c'est le bon compte." },
      { titre: "Vérifier", texte: "Dans une conversation, l'outil apparaît comme disponible." },
      { titre: "Demander le résultat final", texte: "Pas chaque clic : Claude enchaîne les outils." }
    ]},
  { type: "reels", titre: "Ils l'ont fait", textes: [],
    exemples: [
      { qui: "Thomson Reuters", quoi: "A relié Claude à CoCounsel Legal, son assistant pour avocats. Les juristes utilisent leurs outils professionnels depuis Claude.", source: "thomsonreuters.com" },
      { qui: "Gamma", quoi: "Connecteur dans Claude : on demande une présentation ou une page dans la conversation, elle se crée dans Gamma.", source: "claude.com" },
      { qui: "Anne, Studio de Malet", quoi: "Témoignage reçu sur Tally, mis en page sur Canva, programmé sur Buffer.", source: "Chez Anne" }
    ]},
  { type: "astuces", titre: "Astuces", textes: [], astuces: [
    "Relier seulement les outils utiles.",
    "Au début, demander des brouillons plutôt que des envois.",
    "Demander la chaîne complète : du mail reçu au fichier rangé."
  ]},
  { type: "limites", titre: "Limites", textes: [
    "Un connecteur donne accès à vos données : outils de confiance seulement. Certains connecteurs lisent sans pouvoir modifier. Sans connecteur, Claude peut parfois passer par l'écran, plus lentement."
  ]},
  { type: "exercice", titre: "À vous", textes: [],
    phrase: "Regarde mes mails de cette semaine, trouve les demandes de rendez-vous et propose-moi des créneaux libres dans mon agenda." }
];

window.COURS["documents"] = [
  { type: "marche", titre: "Ce que ça fait", textes: [
    "Claude lit d'un coup un document long : contrat, règlement, livre. Il le garde pendant toute la conversation.",
    "Formats : PDF, Word, ou fichier du Drive. Il répond en citant le passage ou la page.",
    "Il résume section par section, trouve les clauses qui engagent, compare deux versions, répond à une question précise.",
    "Documents très gros ou nombreux : il les lit par morceaux et le signale."
  ]},
  { type: "conversation", titre: "Exemple", textes: ["Contrat de location de salle."],
    echanges: [
      { qui: "vous", texte: "Voici le contrat de la salle pour mes ateliers. Qu'est-ce qui m'engage vraiment ?" },
      { qui: "claude", texte: "Trois points : préavis de trois mois pour partir (article 7), pénalité si annulation moins de 15 jours avant (article 9), assurance à votre charge (article 11)." },
      { qui: "vous", texte: "Et par rapport à l'ancien contrat ?" },
      { qui: "claude", texte: "Envoyez-le." },
      { qui: "vous", texte: "Le voici." },
      { qui: "claude", texte: "Deux changements : prix de 80 à 95 euros, préavis d'un à trois mois. Le reste est identique." }
    ]},
  { type: "etapes", titre: "Comment faire", textes: ["Ordinateur ou téléphone."],
    etapes: [
      { titre: "Ajouter le fichier", texte: "Glisser le PDF dans la conversation, ou trombone, ou indiquer l'emplacement dans le Drive." },
      { titre: "Dire le but", texte: "« Je dois signer », « je dois en faire un cours »." },
      { titre: "Synthèse complète", texte: "Section par section, avec les points importants." },
      { titre: "Questions précises", texte: "« Que se passe-t-il si j'annule ? », avec la page." },
      { titre: "Vérifier", texte: "Relire les passages cités pour les points importants." }
    ]},
  { type: "reels", titre: "Ils l'ont fait", textes: [],
    exemples: [
      { qui: "Thomson Reuters", quoi: "CoCounsel Legal, assistant pour avocats construit avec les outils d'Anthropic : jusqu'à 10 000 documents analysés et 100 questions en une fois.", source: "thomsonreuters.com" }
    ]},
  { type: "astuces", titre: "Astuces", textes: [], astuces: [
    "Demander les citations exactes entre guillemets.",
    "Deux versions : demander un tableau « avant / après ».",
    "PDF scanné : vérifier que le texte est lisible."
  ]},
  { type: "limites", titre: "Limites", textes: [
    "Claude n'est pas avocat : engagement important = relecture par un professionnel. Tableaux et scans flous peuvent être mal lus. Pas de documents confidentiels de tiers sans leur accord."
  ]},
  { type: "exercice", titre: "À vous", textes: [],
    phrase: "Lis ce document et fais-moi une synthèse section par section, puis liste les dates et engagements à ne pas rater." }
];

window.COURS["visuels"] = [
  { type: "marche", titre: "Ce que ça fait", textes: [
    "Claude fabrique des pages : tableau de bord avec courbes, présentation en diapositives, dossier client. Ce sont des **artefacts**.",
    "La page s'affiche à côté de la conversation. Vous demandez des changements, Claude la refait.",
    "Partage par lien, ou ouverture dans le navigateur. Au départ, visible par vous seule.",
    "Une page reliée à vos outils se met à jour avec vos données (inscriptions, abonnés)."
  ]},
  { type: "conversation", titre: "Exemple", textes: ["Présentation pour un partenaire."],
    echanges: [
      { qui: "vous", texte: "Fais-moi une présentation de l'École de Malet pour un partenaire, en dix diapositives." },
      { qui: "claude", texte: "Plan : qui vous êtes, formations, élèves, photos, tarifs, proposition de partenariat, contact. Couleurs du studio." },
      { qui: "vous", texte: "Mets plus de photos et moins de texte." },
      { qui: "claude", texte: "Fait : une grande photo et une phrase par diapositive." },
      { qui: "vous", texte: "Parfait, je peux l'envoyer ?" },
      { qui: "claude", texte: "Voici le lien. Privé pour l'instant : vous choisissez avec qui le partager." }
    ]},
  { type: "etapes", titre: "Comment faire", textes: ["De préférence sur l'ordinateur."],
    etapes: [
      { titre: "Type de page", texte: "Tableau de bord, présentation, page de projet ou dossier client." },
      { titre: "Contenu", texte: "Chiffres, textes, photos, ou l'endroit où les trouver." },
      { titre: "Style", texte: "Couleurs, polices, ambiance. Donner votre site comme modèle." },
      { titre: "Corriger", texte: "Dire ce qui ne va pas sur la page." },
      { titre: "Partager", texte: "Demander le lien, choisir qui peut le voir." }
    ]},
  { type: "reels", titre: "Ils l'ont fait", textes: [],
    exemples: [
      { qui: "Gamma", quoi: "Outil de présentations : Claude fait plus de la moitié de ses fonctions d'IA. Son cofondateur trouve les textes de Claude moins « commerciaux » que ceux de l'outil précédent.", source: "claude.com (étude de cas Gamma)" }
    ]},
  { type: "astuces", titre: "Astuces", textes: [], astuces: [
    "Une idée et une grande image par diapositive.",
    "Deux polices au maximum, pas de soulignement.",
    "Tableau de bord : valeurs exactes de chaque jour, pas de moyennes."
  ]},
  { type: "limites", titre: "Limites", textes: [
    "Une page partagée peut être transmise : rien de confidentiel. Vérifier les chiffres affichés. Fichier PowerPoint : le demander explicitement, la page web n'en est pas un."
  ]},
  { type: "exercice", titre: "À vous", textes: [],
    phrase: "Fais-moi une page élégante qui présente l'atelier portrait du Studio de Malet, avec les dates, le prix et un bouton d'inscription." }
];

window.COURS["memoire"] = [
  { type: "marche", titre: "Ce que ça fait", textes: [
    "Une nouvelle conversation part de zéro. La **mémoire** : des fichiers de consignes que Claude lit au début de chaque conversation.",
    "Chez vous : les fichiers CLAUDE.md et le coffre Obsidian. Ils contiennent vos règles, votre façon de travailler et l'état des projets.",
    "« Retiens que… » : Claude ajoute une note. Elle vaut pour les conversations suivantes."
  ]},
  { type: "conversation", titre: "Exemple", textes: ["Règle de style."],
    echanges: [
      { qui: "vous", texte: "Retiens que mes légendes Instagram ont des titres en majuscules et jamais de @." },
      { qui: "claude", texte: "Noté dans la mémoire. Appliqué dans toutes les conversations." },
      { qui: "vous", texte: "Où en est le projet Tabous Cathos ?" },
      { qui: "claude", texte: "D'après sa note : 12 visuels prêts, 4 à valider, programmation tous les deux jours sur Buffer." },
      { qui: "vous", texte: "Ajoute que la série de janvier est finie." },
      { qui: "claude", texte: "Note du projet mise à jour, datée d'aujourd'hui." }
    ]},
  { type: "etapes", titre: "Comment faire", textes: [],
    etapes: [
      { titre: "Dire « retiens »", texte: "« Retiens que… » pour une règle permanente." },
      { titre: "Une note par projet", texte: "Chaque projet a sa note dans Obsidian." },
      { titre: "Demander l'état", texte: "« Où en est tel projet ? » : Claude lit la note." },
      { titre: "Corriger une règle", texte: "Dire ce qui change : Claude modifie la consigne." },
      { titre: "Faire le ménage", texte: "Demander de relire la mémoire et d'enlever les doublons." }
    ]},
  { type: "reels", titre: "Ils l'ont fait", textes: [],
    exemples: [
      { qui: "Anne, Studio de Malet", quoi: "Le coffre Obsidian garde une note par projet, mise à jour par Claude. Les consignes sont lues au début de chaque conversation.", source: "Chez Anne" }
    ]},
  { type: "astuces", titre: "Astuces", textes: [], astuces: [
    "Une règle = une phrase claire, avec un exemple.",
    "Noter aussi la raison : la règle est mieux appliquée.",
    "Garder les notes des projets terminés : elles servent de modèle."
  ]},
  { type: "limites", titre: "Limites", textes: [
    "Claude ne se souvient que de ce qui est écrit. Deux règles contradictoires le font hésiter. Pas de mots de passe ni d'informations très privées dans la mémoire."
  ]},
  { type: "exercice", titre: "À vous", textes: [],
    phrase: "Retiens que mes devis doivent toujours indiquer le délai de livraison des photos et l'acompte demandé." }
];

window.COURS["video"] = [
  { type: "marche", titre: "Ce que ça fait", textes: [
    "Claude est relié à DaVinci Resolve. Il lit le montage, regarde des images des plans et lance des actions par script.",
    "Il pose des repères, range les plans, applique un étalonnage à une série, prépare exports et sous-titres.",
    "Couleur : il copie votre plan modèle et ses quatre nœuds (correction caméra, saturation, courbe, adaptation chromatique). Il fait la partie répétitive ; le jugement reste le vôtre.",
    "Photos : il aide à trier (flou, trop sombre, yeux fermés)."
  ]},
  { type: "conversation", titre: "Exemple", textes: ["Fin de montage d'un mariage."],
    echanges: [
      { qui: "vous", texte: "Applique la couleur du plan 3 à tous les plans de la cérémonie." },
      { qui: "claude", texte: "Étalonnage du plan 3 copié sur les 42 plans de la cérémonie, dans la timeline actuelle." },
      { qui: "vous", texte: "Les plans dehors sont trop chauds." },
      { qui: "claude", texte: "Balance des blancs ajustée sur les 11 plans extérieurs. Trois images avant/après jointes." },
      { qui: "vous", texte: "Mets des repères sur les discours." },
      { qui: "claude", texte: "4 repères bleus, au début de chaque discours." }
    ]},
  { type: "etapes", titre: "Comment faire", textes: ["Sur l'ordinateur, DaVinci ouvert."],
    etapes: [
      { titre: "Ouvrir le projet", texte: "Le projet et la bonne timeline." },
      { titre: "Donner le modèle", texte: "Le plan de référence pour la couleur." },
      { titre: "Consigne précise", texte: "Quels plans, quelle action. Consigne floue : Claude doit demander." },
      { titre: "Images de contrôle", texte: "Demander des captures avant/après." },
      { titre: "Corriger sur place", texte: "Dans la timeline actuelle, sans nouvelle version." }
    ]},
  { type: "reels", titre: "Ils l'ont fait", textes: [],
    exemples: [
      { qui: "Anne, Studio de Malet", quoi: "Claude étalonne et monte dans DaVinci Resolve en reproduisant votre rendu.", source: "Chez Anne" }
    ]},
  { type: "astuces", titre: "Astuces", textes: [], astuces: [
    "Garder un plan modèle bien réglé : Claude le copie.",
    "Toujours demander des images de contrôle.",
    "Réglages délicats : une consigne par message."
  ]},
  { type: "limites", titre: "Limites", textes: [
    "Claude juge les images moins finement que vous. Les rendus longs prennent du temps. Pas d'initiative sans demande, par exemple pas de médias optimisés."
  ]},
  { type: "exercice", titre: "À vous", textes: ["Sur un projet de test."],
    phrase: "Dans ma timeline actuelle, pose un repère sur chaque plan de plus de 10 secondes et donne-moi la liste." }
];

window.COURS["savoirfaire"] = [
  { type: "marche", titre: "Ce que ça fait", textes: [
    "Une **compétence** (« skill ») est une méthode écrite rangée dans un dossier : étapes, règles, parfois des modèles de fichiers.",
    "Quand la tâche correspond, Claude l'ouvre et la suit. Pas besoin de tout réexpliquer.",
    "Exemples : devis modèle, façon de légender un post, ordre d'accueil d'un client.",
    "Claude peut écrire la compétence à partir d'un travail fait ensemble."
  ]},
  { type: "conversation", titre: "Exemple", textes: ["Devis toujours identiques."],
    echanges: [
      { qui: "vous", texte: "On vient de faire un beau devis. Fais-en une méthode pour la prochaine fois." },
      { qui: "claude", texte: "Compétence « Devis Studio de Malet » : présentation, mentions, tarifs, acompte, délai." },
      { qui: "vous", texte: "Ajoute toujours la clause sur les droits d'image." },
      { qui: "claude", texte: "Ajoutée. Compétence enregistrée." },
      { qui: "vous", texte: "Plus tard : devis pour un mariage le 14 juin, 8 heures." },
      { qui: "claude", texte: "Devis fait selon la méthode, avec la clause droits d'image." }
    ]},
  { type: "etapes", titre: "Comment faire", textes: ["Dans l'appli de bureau."],
    etapes: [
      { titre: "Faire la tâche une fois", texte: "Jusqu'à un résultat parfait." },
      { titre: "Demander la compétence", texte: "« Crée une compétence à partir de ce qu'on vient de faire. »" },
      { titre: "Relire", texte: "Corriger les étapes qui manquent." },
      { titre: "Nommer", texte: "Un nom simple." },
      { titre: "Utiliser", texte: "Citer son nom ou demander la tâche." }
    ]},
  { type: "reels", titre: "Ils l'ont fait", textes: ["Compétences lancées en octobre 2025."],
    exemples: [
      { qui: "Rakuten", quoi: "L'équipe IA s'en sert en comptabilité de gestion et finance pour que Claude suive toujours la même méthode.", source: "anthropic.com" },
      { qui: "Canva", quoi: "Utilise les compétences pour personnaliser ses agents. Propose une compétence officielle dans l'annuaire de Claude.", source: "anthropic.com, SiliconANGLE" }
    ]},
  { type: "astuces", titre: "Astuces", textes: [], astuces: [
    "Une compétence = une tâche.",
    "Y mettre un exemple réussi.",
    "La mettre à jour quand la façon de faire change."
  ]},
  { type: "limites", titre: "Limites", textes: [
    "Une compétence mal écrite répète ses erreurs : la relire. Ne pas installer de compétences de sources inconnues : elles peuvent contenir des instructions douteuses."
  ]},
  { type: "exercice", titre: "À vous", textes: [],
    phrase: "Crée une compétence pour préparer un post Tabous Cathos : visuel Canva, légende dans mon style, programmation sur Buffer." }
];

window.COURS["site"] = [
  { type: "marche", titre: "Ce que ça fait", textes: [
    "Claude écrit les pages du site à partir de votre description et de vos photos.",
    "Pour être visible, le site est déposé chez un **hébergeur**. Claude prépare ce dépôt.",
    "Mise à jour en une phrase : « ajoute ces photos », « change ce tarif ».",
    "Site sur WordPress ou Wix : Claude prépare textes et images, ou modifie par l'écran."
  ]},
  { type: "conversation", titre: "Exemple", textes: ["Nouvelle série au portfolio."],
    echanges: [
      { qui: "vous", texte: "Ajoute ces 12 photos à une nouvelle série « Venise » sur mon site." },
      { qui: "claude", texte: "Page Venise créée dans la galerie, photos allégées pour un affichage rapide. Texte court : vous l'écrivez ?" },
      { qui: "vous", texte: "Propose." },
      { qui: "claude", texte: "« Venise en hiver, quand la brume efface les touristes. » Aperçu avant publication." },
      { qui: "vous", texte: "Publie." },
      { qui: "claude", texte: "En ligne. Voici le lien." }
    ]},
  { type: "etapes", titre: "Comment faire", textes: ["Sur l'ordinateur."],
    etapes: [
      { titre: "Décrire le site", texte: "Pages : accueil, galerie, tarifs, contact." },
      { titre: "Style", texte: "Un site modèle, vos couleurs, vos polices." },
      { titre: "Contenus", texte: "Dossier des photos et textes." },
      { titre: "Aperçu", texte: "Claude ouvre le site dans un navigateur." },
      { titre: "Mise en ligne", texte: "Claude prépare, vous validez." },
      { titre: "Mises à jour", texte: "Une phrase par changement." }
    ]},
  { type: "reels", titre: "Ils l'ont fait", textes: [],
    exemples: [
      { qui: "Lovable", quoi: "Création de sites et d'applis par conversation, avec Claude comme moteur principal. Plus de 50 millions de projets construits selon l'entreprise.", source: "claude.com (étude de cas Lovable)" }
    ]},
  { type: "astuces", titre: "Astuces", textes: [], astuces: [
    "Deux polices au maximum, pas de soulignement.",
    "Photos allégées pour le téléphone.",
    "Regarder le site sur le téléphone avant de publier."
  ]},
  { type: "limites", titre: "Limites", textes: [
    "Hébergement et nom de domaine : parfois payants, compte à votre nom. Mentions légales et respect des données des visiteurs obligatoires en France. Claude ne publie rien sans votre accord."
  ]},
  { type: "exercice", titre: "À vous", textes: [],
    phrase: "Fais-moi un aperçu d'une page « Atelier portrait » dans le style de studiodemalet.fr, sans la publier." }
];

window.COURS["critique"] = [
  { type: "marche", titre: "Ce que ça fait", textes: [
    "Claude analyse une image : lumière, cadrage, lignes, couleurs, expressions.",
    "Vous envoyez les photos et le but (concours, client, exposition). Il commente selon ce but.",
    "Il classe une sélection, justifie chaque choix, repère l'image qui casse une série, écrit un texte d'intention.",
    "La décision reste la vôtre."
  ]},
  { type: "conversation", titre: "Exemple", textes: ["Sélection pour un concours de mariage."],
    echanges: [
      { qui: "vous", texte: "Voici 20 photos de mariage. Garde les 5 plus fortes pour un concours." },
      { qui: "claude", texte: "La 3 (émotion du père, lumière de fenêtre), la 7 (composition en diagonale), la 11, la 14 et la 18. Raison pour chacune ci-dessous." },
      { qui: "vous", texte: "Et la 9 ? Je l'aime." },
      { qui: "claude", texte: "Le visage de la mariée est coupé par un invité. Un jury le remarquera." },
      { qui: "vous", texte: "Écris un titre pour la 3." },
      { qui: "claude", texte: "« Avant de la laisser partir »." }
    ]},
  { type: "etapes", titre: "Comment faire", textes: ["Téléphone ou ordinateur."],
    etapes: [
      { titre: "Envoyer les images", texte: "En bonne qualité." },
      { titre: "Donner le contexte", texte: "Concours et règlement, ou client." },
      { titre: "Demander un classement", texte: "« Classe et explique chaque choix. »" },
      { titre: "Discuter", texte: "Défendre vos préférées : Claude argumente." },
      { titre: "Décider", texte: "Garder ce qui convainc." }
    ]},
  { type: "astuces", titre: "Astuces", textes: [], astuces: [
    "Coller les critères du concours.",
    "Demander un avis « sévère comme un jury ».",
    "Montrer la série entière pour juger la cohérence."
  ]},
  { type: "limites", titre: "Limites", textes: [
    "Claude voit une version réduite : pas de jugement de netteté au pixel près. Son goût n'est pas le vôtre. Accord des personnes photographiées avant d'envoyer des images privées."
  ]},
  { type: "exercice", titre: "À vous", textes: [],
    phrase: "Voici cinq photos. Classe-les de la plus forte à la plus faible pour un concours, avec une raison précise pour chacune." }
];

window.COURS["vieilleecriture"] = [
  { type: "marche", titre: "Ce que ça fait", textes: [
    "Claude lit l'écriture manuscrite sur une photo : lettres, registres, cartes postales anciennes.",
    "Il retranscrit, explique les abréviations, traduit le latin ou le vieux français, signale les mots incertains.",
    "Photo nette et à plat = meilleur résultat.",
    "Les mots douteux se vérifient sur l'original."
  ]},
  { type: "conversation", titre: "Exemple", textes: ["Lettre de famille."],
    echanges: [
      { qui: "vous", texte: "Voici une lettre de 1917. Peux-tu la lire ?" },
      { qui: "claude", texte: "Retranscription ci-dessous. Deux mots incertains, entre crochets avec un point d'interrogation." },
      { qui: "vous", texte: "Que veut dire « Vve » ?" },
      { qui: "claude", texte: "« Veuve ». Abréviation courante dans les actes et les lettres." },
      { qui: "vous", texte: "Mets-la au propre." },
      { qui: "claude", texte: "Version en orthographe actuelle, sens inchangé, avec la version exacte à côté." }
    ]},
  { type: "etapes", titre: "Comment faire", textes: ["Avec le téléphone."],
    etapes: [
      { titre: "Photographier à plat", texte: "Lumière douce, sans reflet, page entière." },
      { titre: "Envoyer", texte: "Avec la date ou le lieu si connus." },
      { titre: "Retranscription exacte", texte: "Mot pour mot, mots douteux signalés." },
      { titre: "Explications", texte: "Abréviations, latin, termes anciens." },
      { titre: "Vérifier", texte: "Relire sur l'original les mots marqués douteux." }
    ]},
  { type: "reels", titre: "Ils l'ont fait", textes: [],
    exemples: [
      { qui: "Mark Humphries et son équipe, historiens", quoi: "Étude publiée en 2025 dans Historical Methods : plusieurs IA, dont Claude, testées sur des manuscrits anciens. Les meilleures faisaient moins d'erreurs que les logiciels spécialisés.", source: "arXiv, Historical Methods" }
    ]},
  { type: "astuces", titre: "Astuces", textes: [], astuces: [
    "Une page par photo.",
    "Donner l'époque et la région.",
    "Demander deux versions : exacte et modernisée."
  ]},
  { type: "limites", titre: "Limites", textes: [
    "Claude peut se tromper de mot avec assurance : vérifier avant de publier. Écritures très abîmées : difficiles. Usage officiel (généalogie certifiée, justice) : validation par un spécialiste."
  ]},
  { type: "exercice", titre: "À vous", textes: [],
    phrase: "Retranscris mot pour mot ce document, signale les mots incertains entre crochets, puis explique les abréviations." }
];

window.COURS["voix"] = [
  { type: "marche", titre: "Ce que ça fait", textes: [
    "Le **mode vocal** de l'appli Claude sur téléphone : vous parlez, Claude répond à l'oral.",
    "L'échange reste écrit dans la conversation.",
    "Selon le forfait, Claude consulte les outils reliés pendant l'échange (Agenda, Gmail).",
    "Utilisable mains libres : en marchant, après une séance, en voiture sans regarder l'écran."
  ]},
  { type: "conversation", titre: "Exemple", textes: ["Sortie de séance photo."],
    echanges: [
      { qui: "vous", texte: "Je sors de la séance Moreau. Note : lumière parfaite à 17 h, le petit était timide au début, ils veulent un album." },
      { qui: "claude", texte: "Noté. Compte rendu pour le dossier ou mail de remerciement ?" },
      { qui: "vous", texte: "Les deux." },
      { qui: "claude", texte: "Compte rendu et brouillon de mail prêts. Je lis lequel ?" },
      { qui: "vous", texte: "Lis le mail." },
      { qui: "claude", texte: "« Merci pour ce beau moment… » Il reste en brouillon." }
    ]},
  { type: "etapes", titre: "Comment faire", textes: ["Sur le Samsung."],
    etapes: [
      { titre: "Ouvrir l'appli Claude", texte: "Nouvelle conversation ou conversation du projet." },
      { titre: "Toucher le bouton de voix", texte: "Près de la zone d'écriture, à côté du micro de dictée." },
      { titre: "Parler normalement", texte: "Sans phrase toute faite." },
      { titre: "Interrompre", texte: "Reprendre la parole pendant que Claude répond." },
      { titre: "Relire", texte: "Le texte de l'échange est dans la conversation." }
    ]},
  { type: "astuces", titre: "Astuces", textes: [], astuces: [
    "Raconter en vrac, puis demander « range ça en plan ».",
    "Finir par « fais-moi un résumé écrit ».",
    "Endroit calme : meilleure compréhension."
  ]},
  { type: "limites", titre: "Limites", textes: [
    "Noms propres souvent mal compris : vérifier à l'écrit. En voiture, ne pas regarder l'écran. Limites d'usage selon le forfait. Claude n'envoie rien sans accord, même à l'oral."
  ]},
  { type: "exercice", titre: "À vous", textes: ["Après la prochaine séance."],
    phrase: "Je vais te raconter ma séance photo, fais-en un compte rendu clair avec ce qui reste à faire." }
];

window.COURS["photoquestion"] = [
  { type: "marche", titre: "Ce que ça fait", textes: [
    "Vous photographiez un écran, une étiquette, un schéma ou un papier. Claude lit l'image.",
    "Il explique, recopie le texte, traduit, ou résout un problème (message d'erreur, réglage).",
    "Photo prise dans l'appli Claude ou choisie dans la galerie, avec une question d'une phrase."
  ]},
  { type: "conversation", titre: "Exemple", textes: ["Flash de location."],
    echanges: [
      { qui: "vous", texte: "Voici l'arrière de ce flash. Comment je le mets en mode esclave ?" },
      { qui: "claude", texte: "Bouton « MODE » à gauche. Appuyez jusqu'à « S1 » : mode esclave optique." },
      { qui: "vous", texte: "J'ai S1 et S2, la différence ?" },
      { qui: "claude", texte: "S1 se déclenche au premier éclair. S2 ignore le pré-éclair de mesure : pour un flash principal en mode automatique." },
      { qui: "vous", texte: "Merci, ça marche." },
      { qui: "claude", texte: "Remettez le mode normal avant de rendre le flash." }
    ]},
  { type: "etapes", titre: "Comment faire", textes: ["Sur le téléphone."],
    etapes: [
      { titre: "Ouvrir une conversation", texte: "Dans l'appli Claude." },
      { titre: "Ajouter la photo", texte: "Bouton d'ajout près de la zone d'écriture, puis appareil photo ou galerie." },
      { titre: "Cadrer net", texte: "Lisible, sans reflet." },
      { titre: "Poser la question", texte: "« Que dois-je faire ? », « Recopie ce tableau »." },
      { titre: "Suivre", texte: "Dire si ça marche ; sinon, renvoyer une photo." }
    ]},
  { type: "astuces", titre: "Astuces", textes: [], astuces: [
    "Écran d'ordinateur : capture d'écran plutôt que photo.",
    "Photographier aussi l'étiquette du modèle.",
    "Tableau blanc : « recopie au propre et range par sujet »."
  ]},
  { type: "limites", titre: "Limites", textes: [
    "Modèle d'appareil inconnu : Claude peut se tromper, vérifier dans le mode d'emploi. Ne pas photographier de numéros de carte, de compte ou d'identité."
  ]},
  { type: "exercice", titre: "À vous", textes: [],
    phrase: "Voici une photo du menu de mon appareil. Explique-moi à quoi sert chaque réglage visible, simplement." }
];
