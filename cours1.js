window.COURS = window.COURS || {};

window.COURS["applis"] = [
  { type: "marche", titre: "Comment ça marche", textes: [
    "Une appli, c'est un ensemble de fichiers de texte écrits dans un langage que le téléphone comprend. Avant, il fallait un développeur pour les écrire. Aujourd'hui, vous décrivez l'appli avec vos mots et Claude écrit tous ces fichiers à votre place.",
    "Ensuite, Claude « fabrique » l'appli : il rassemble les fichiers en un seul paquet, un fichier .apk, que votre Samsung sait installer. C'est l'équivalent d'un livre imprimé à partir d'un manuscrit.",
    "Le plus important se passe après : vous essayez l'appli, vous dites ce qui ne va pas (« le bouton est trop petit », « je veux une page de plus ») et Claude corrige. Une appli se construit par petites retouches, comme un montage vidéo.",
    "Claude a besoin de **Claude Code**, la partie de l'appli de bureau qui peut écrire des fichiers sur votre ordinateur. Sur le téléphone seul, il peut discuter de l'appli, mais pas la fabriquer."
  ]},
  { type: "conversation", titre: "Un exemple pas à pas", textes: ["Anne veut une petite appli pour préparer ses séances photo."],
    echanges: [
      { qui: "vous", texte: "Je veux une appli pour mon téléphone qui me sert de liste avant une séance photo : le matériel à emporter, l'adresse du client et l'heure." },
      { qui: "claude", texte: "Très bien. Je propose trois écrans : la liste des séances, la fiche d'une séance, et une liste de matériel à cocher. Je reprends les couleurs du Studio de Malet. Je commence ?" },
      { qui: "vous", texte: "Oui, et ajoute un bouton pour ouvrir l'adresse dans Google Maps." },
      { qui: "claude", texte: "C'est fait. J'ai fabriqué le fichier .apk et je vous l'envoie. Touchez-le sur votre téléphone pour l'installer." },
      { qui: "vous", texte: "La case à cocher est trop petite pour mon pouce." },
      { qui: "claude", texte: "Je l'ai agrandie et j'ai refait le fichier. Voici la nouvelle version." }
    ]},
  { type: "etapes", titre: "Comment faire", textes: ["Sur l'ordinateur, dans l'appli Claude de bureau."],
    etapes: [
      { titre: "Ouvrir une conversation Claude Code", texte: "Choisissez Claude Code et un dossier de travail pour l'appli. Donnez à la conversation le nom de l'appli." },
      { titre: "Décrire l'appli", texte: "Dites à quoi elle sert, pour qui, et les écrans que vous imaginez. Pas besoin de mots techniques : « une page avec la liste, une page avec le détail »." },
      { titre: "Parler de l'allure", texte: "Donnez l'ambiance : couleurs, sujet, élégance. Claude crée une identité qui va avec le thème." },
      { titre: "Laisser Claude travailler", texte: "Il écrit les fichiers et fabrique le .apk. Cela peut prendre plusieurs minutes. Acceptez les autorisations qu'il demande si elles concernent ce dossier." },
      { titre: "Installer sur le téléphone", texte: "Claude envoie le fichier dans la conversation. Ouvrez-la sur le téléphone et touchez le fichier pour l'installer." },
      { titre: "Essayer et corriger", texte: "Notez ce qui gêne et dites-le simplement. Claude refait une version à chaque fois." }
    ]},
  { type: "reels", titre: "Ils l'ont fait", textes: ["Des entreprises connues construisent déjà des applis avec Claude."],
    exemples: [
      { qui: "Lovable", quoi: "Ce service suédois permet de créer des sites et des applis en discutant. Il utilise Claude comme moteur principal pour écrire le code, après avoir comparé plusieurs intelligences artificielles.", source: "claude.com (étude de cas Lovable)" },
      { qui: "Rakuten", quoi: "Chez ce géant japonais du commerce en ligne, un ingénieur a confié à Claude Code un gros chantier de programmation. Claude a travaillé seul pendant sept heures d'affilée et l'ingénieur dit n'avoir écrit aucune ligne de code.", source: "claude.com (étude de cas Rakuten)" }
    ]},
  { type: "astuces", titre: "Les astuces des pros", textes: [], astuces: [
    "Commencez petit : une appli qui fait une seule chose bien, puis ajoutez au fur et à mesure.",
    "Gardez une conversation par appli, pour que Claude se souvienne de tout ce qui a été décidé.",
    "Montrez une capture d'écran d'une appli que vous aimez : Claude s'en inspire pour l'allure.",
    "Pour les mises à jour fréquentes, demandez à Claude de mettre l'appli en ligne (sur GitHub) afin de ne pas réinstaller à chaque fois."
  ]},
  { type: "limites", titre: "Ce qu'il faut savoir", textes: [
    "Claude peut se tromper : testez chaque fonction avant de compter dessus. Une appli faite ainsi n'est pas sur le Play Store ; Android vous demandera d'autoriser l'installation d'une source inconnue. Pour une appli qui garde des données sensibles (santé, clients), demandez à Claude où elles sont stockées. Une appli vendue au public demande plus de vérifications."
  ]},
  { type: "exercice", titre: "À vous de jouer", textes: ["Demandez une mini-appli utile pour le studio. Copiez cette phrase dans une conversation Claude Code."],
    phrase: "Fais-moi une petite appli Android pour noter mes idées de séances photo, avec un titre, une photo et une date, dans les couleurs du Studio de Malet." }
];

window.COURS["routines"] = [
  { type: "marche", titre: "Comment ça marche", textes: [
    "Une routine, c'est un rendez-vous que vous donnez à Claude : « tous les matins à 8 h, fais ceci ». À l'heure dite, Claude démarre tout seul une conversation, fait le travail et laisse un compte rendu.",
    "Pour cela, Claude utilise une **tâche planifiée** : une consigne enregistrée avec une heure ou une fréquence (chaque jour, chaque lundi). Elle se crée dans l'appli de bureau ; certaines tournent sur votre ordinateur, qui doit alors être allumé.",
    "La routine s'appuie sur les outils reliés : Gmail pour lire les mails, l'Agenda pour les rendez-vous, le Drive pour les fichiers. Sans ces liens, Claude n'aurait rien à regarder.",
    "Le compte rendu vous attend dans une conversation. Vous le lisez quand vous voulez, et vous pouvez répondre pour lui demander une suite."
  ]},
  { type: "conversation", titre: "Un exemple pas à pas", textes: ["Anne veut un point sur ses mails chaque matin."],
    echanges: [
      { qui: "vous", texte: "Chaque matin à 8 h, regarde mes mails de la nuit et dis-moi ce qui est important." },
      { qui: "claude", texte: "D'accord. Je lirai vos boîtes, je classerai en trois groupes : à répondre aujourd'hui, à lire, à ignorer. Je n'enverrai jamais rien sans vous. Je crée la tâche ?" },
      { qui: "vous", texte: "Oui. Ajoute aussi mes rendez-vous de la journée." },
      { qui: "claude", texte: "C'est noté. La tâche démarrera demain à 8 h. Vous trouverez le résumé dans une conversation à son nom." },
      { qui: "vous", texte: "Le lendemain : pour le mail du client Dupont, prépare une réponse." },
      { qui: "claude", texte: "Voici un brouillon dans Gmail. Relisez-le, je ne l'envoie pas." }
    ]},
  { type: "etapes", titre: "Comment faire", textes: ["Dans l'appli Claude de bureau."],
    etapes: [
      { titre: "Choisir une tâche qui revient", texte: "Pensez à ce que vous faites toutes les semaines de la même façon : mails, factures, veille." },
      { titre: "Vérifier les outils reliés", texte: "La routine a besoin d'accéder aux bons outils (Gmail, Agenda, Drive). Ils doivent être connectés." },
      { titre: "Le dire clairement à Claude", texte: "Écrivez : « Crée une tâche planifiée chaque lundi à 9 h qui… ». Donnez l'heure, la fréquence et le résultat attendu." },
      { titre: "Fixer les limites", texte: "Précisez ce que Claude ne doit pas faire seul : envoyer, supprimer, payer." },
      { titre: "Lancer un essai", texte: "Demandez à Claude de lancer la tâche une fois tout de suite pour voir le résultat." },
      { titre: "Ajuster", texte: "Si le compte rendu est trop long ou mal rangé, dites-le : Claude modifie la consigne." }
    ]},
  { type: "reels", titre: "Ils l'ont fait", textes: ["Un exemple tiré de votre propre usage."],
    exemples: [
      { qui: "Anne, Studio de Malet", quoi: "Le tri quotidien de vos mails est déjà une routine : Claude parcourt vos boîtes et vous signale ce qui compte.", source: "Chez Anne" }
    ]},
  { type: "astuces", titre: "Les astuces des pros", textes: [], astuces: [
    "Une routine par sujet : une pour les mails, une pour les factures. C'est plus clair.",
    "Demandez toujours un compte rendu court, en haut les actions à faire.",
    "Commencez par une fréquence lente (chaque semaine) avant de passer au quotidien.",
    "Relisez de temps en temps les tâches existantes et arrêtez celles qui ne servent plus."
  ]},
  { type: "limites", titre: "Ce qu'il faut savoir", textes: [
    "Une tâche qui tourne sur l'ordinateur ne se lance pas s'il est éteint ou en veille. Chaque passage consomme une part de votre forfait Claude. Claude ne crée une routine que si vous le demandez clairement. Gardez les actions importantes (envoyer, payer, supprimer) sous votre contrôle."
  ]},
  { type: "exercice", titre: "À vous de jouer", textes: ["Créez une petite veille hebdomadaire."],
    phrase: "Crée une tâche planifiée chaque lundi à 9 h qui cherche les nouveaux concours photo ouverts en France et me les résume en dix lignes." }
];

window.COURS["ordinateur"] = [
  { type: "marche", titre: "Comment ça marche", textes: [
    "D'habitude, Claude parle aux logiciels par un lien direct, appelé connecteur. Quand ce lien n'existe pas, il peut utiliser l'ordinateur comme vous : c'est le **contrôle de l'ordinateur**.",
    "Concrètement, Claude prend une photo de l'écran, la regarde, décide où cliquer, clique ou tape, puis reprend une photo pour vérifier. Il recommence jusqu'à la fin du travail.",
    "Avant de toucher à un logiciel, Claude vous demande l'autorisation pour ce logiciel précis. Vous gardez la main : vous voyez la souris bouger et pouvez l'arrêter.",
    "C'est plus lent qu'un lien direct, et parfois maladroit. Mais cela ouvre tout : un vieux logiciel, un réglage de Windows, un programme sans connecteur."
  ]},
  { type: "conversation", titre: "Un exemple pas à pas", textes: ["Anne veut renommer les photos d'une séance."],
    echanges: [
      { qui: "vous", texte: "Dans le dossier « Mariage Martin », renomme les photos avec la date et le nom du couple." },
      { qui: "claude", texte: "Je vais ouvrir l'Explorateur de fichiers. Je vous demande l'accès à cette application." },
      { qui: "vous", texte: "D'accord." },
      { qui: "claude", texte: "J'ai trouvé 312 photos. Je propose : 2026-06-14_Martin_001.jpg. Je continue ?" },
      { qui: "vous", texte: "Oui." },
      { qui: "claude", texte: "C'est fait. Rien n'a été supprimé. Voulez-vous que je les range aussi par heure de la journée ?" }
    ]},
  { type: "etapes", titre: "Comment faire", textes: ["Sur l'ordinateur, dans l'appli Claude de bureau."],
    etapes: [
      { titre: "Vérifier qu'il n'y a pas plus simple", texte: "Si l'outil a un connecteur (Gmail, Canva, Drive), Claude l'utilisera d'abord : c'est plus rapide." },
      { titre: "Décrire le travail", texte: "Dites quel logiciel, quel dossier et le résultat attendu." },
      { titre: "Accepter l'accès", texte: "Une fenêtre demande d'autoriser Claude pour ce logiciel. Acceptez seulement ceux du travail en cours." },
      { titre: "Laisser faire", texte: "Ne touchez pas la souris pendant que Claude travaille, sinon vous vous gênez l'un l'autre." },
      { titre: "Vérifier le résultat", texte: "Ouvrez le dossier ou le logiciel et contrôlez quelques éléments." }
    ]},
  { type: "reels", titre: "Ils l'ont fait", textes: ["Quand Anthropic a présenté cette fonction en octobre 2024, plusieurs entreprises l'essayaient déjà."],
    exemples: [
      { qui: "Replit", quoi: "Cette plateforme de création d'applis s'en sert pour vérifier toute seule les applis pendant leur construction : Claude les ouvre et les essaie comme un utilisateur.", source: "TechCrunch, anthropic.com" },
      { qui: "Canva", quoi: "Canva a étudié comment ce contrôle pouvait accélérer la création et la retouche de visuels.", source: "TechCrunch" },
      { qui: "L'équipe d'Anthropic", quoi: "Lors d'un essai, Claude a navigué seul sur le site de livraison DoorDash et a fini par commander des pizzas pour l'équipe.", source: "Business Insider" },
      { qui: "Anne, Studio de Malet", quoi: "Claude règle déjà la couleur dans DaVinci Resolve pour vous.", source: "Chez Anne" }
    ]},
  { type: "astuces", titre: "Les astuces des pros", textes: [], astuces: [
    "Fermez les fenêtres inutiles : un écran clair aide Claude à ne pas se tromper.",
    "Pour un gros travail répétitif, faites d'abord un essai sur trois fichiers.",
    "Demandez à Claude de ne rien supprimer et de faire une copie avant de modifier."
  ]},
  { type: "limites", titre: "Ce qu'il faut savoir", textes: [
    "Claude ne tape jamais vos mots de passe et ne résout pas les cases « je ne suis pas un robot ». Dans les navigateurs, il passe par ses outils web, pas par la souris. Il peut mal lire un bouton : surveillez au début. Le travail est plus lent qu'un humain habitué."
  ]},
  { type: "exercice", titre: "À vous de jouer", textes: ["Essayez sur un petit dossier."],
    phrase: "Ouvre mon dossier Téléchargements et range les fichiers dans des sous-dossiers Photos, PDF et Autres, sans rien supprimer." }
];

window.COURS["recherche"] = [
  { type: "marche", titre: "Comment ça marche", textes: [
    "Une question simple reçoit une réponse simple. La **recherche approfondie**, elle, lance une vraie enquête : Claude prépare un plan, cherche sur le web et dans vos documents, lit des dizaines de pages et rédige un rapport.",
    "Chaque information du rapport est accompagnée de sa source, avec un lien. Vous pouvez donc vérifier vous-même.",
    "Derrière, Claude se divise en plusieurs « chercheurs » qui travaillent en même temps sur des morceaux du sujet, puis un Claude principal rassemble tout. C'est pour cela qu'une recherche prend de quelques minutes à près d'une heure.",
    "On l'active dans la conversation, avec le bouton de recherche, avant d'envoyer la question."
  ]},
  { type: "conversation", titre: "Un exemple pas à pas", textes: ["Anne prépare l'École de Malet."],
    echanges: [
      { qui: "vous", texte: "Qui propose des formations photo en ligne en France, à quel prix, et qu'est-ce qui manque ?" },
      { qui: "claude", texte: "Je lance une recherche approfondie. Je vais regarder les écoles, les plateformes et les photographes indépendants, puis comparer prix et contenus." },
      { qui: "vous", texte: "Concentre-toi sur le portrait et le mariage." },
      { qui: "claude", texte: "Voici le rapport : un tableau de 14 formations, les prix, la durée, et trois manques : peu de suivi personnalisé, rien sur la lumière naturelle en intérieur, peu de cours sur la gestion d'un studio. Chaque ligne a sa source." },
      { qui: "vous", texte: "Fais-en une page claire." },
      { qui: "claude", texte: "Voici la page, avec le tableau et les liens." }
    ]},
  { type: "etapes", titre: "Comment faire", textes: ["Sur l'ordinateur ou le téléphone."],
    etapes: [
      { titre: "Ouvrir une nouvelle conversation", texte: "Une recherche par sujet, pour garder les choses claires." },
      { titre: "Activer la recherche", texte: "Dans la zone où l'on écrit, activez l'option de recherche avant d'envoyer." },
      { titre: "Poser une question précise", texte: "Dites le but, le pays, la période et la forme voulue (tableau, liste, rapport)." },
      { titre: "Répondre aux questions de Claude", texte: "Il peut demander une précision avant de partir." },
      { titre: "Attendre", texte: "Vous pouvez faire autre chose : le rapport arrive dans la conversation." },
      { titre: "Vérifier les points clés", texte: "Ouvrez les sources des chiffres importants avant de les utiliser." }
    ]},
  { type: "reels", titre: "Ils l'ont fait", textes: ["Anthropic a expliqué publiquement comment fonctionne cette recherche."],
    exemples: [
      { qui: "Anthropic", quoi: "Dans un article de juin 2025, l'entreprise explique que la recherche de Claude repose sur un Claude chef qui distribue le travail à plusieurs Claude chercheurs en parallèle. Sur ses tests internes, cette équipe faisait 90 % mieux qu'un Claude seul.", source: "anthropic.com" }
    ]},
  { type: "astuces", titre: "Les astuces des pros", textes: [], astuces: [
    "Demandez un tableau : c'est la forme la plus facile à relire.",
    "Précisez les sources à privilégier (sites officiels, presse) et celles à éviter.",
    "Demandez à la fin « ce qui reste incertain » : Claude signale ses doutes."
  ]},
  { type: "limites", titre: "Ce qu'il faut savoir", textes: [
    "Claude peut mal comprendre une page ou citer une information datée. Les sites payants ou protégés ne sont pas lisibles. Vérifiez toujours les chiffres, les prix et les dates avant une décision. La recherche consomme plus de votre forfait qu'une question simple."
  ]},
  { type: "exercice", titre: "À vous de jouer", textes: ["Lancez une recherche utile au studio."],
    phrase: "Fais une recherche approfondie sur les aides et subventions pour une activité de formation photo en France, avec les dates limites, dans un tableau." }
];

window.COURS["equipe"] = [
  { type: "marche", titre: "Comment ça marche", textes: [
    "Une conversation Claude fait une chose à la fois. Mais vous pouvez en ouvrir plusieurs qui travaillent en même temps, chacune sur son chantier.",
    "Claude peut aussi lancer lui-même des **agents** : ce sont des Claude assistants, envoyés sur une tâche précise (chercher, écrire, vérifier). Chacun rend son travail, et la conversation principale rassemble les résultats.",
    "C'est comme un studio avec plusieurs personnes : une fait le site, une autre les posts, une troisième relit. Vous restez la cheffe : vous donnez les demandes et validez.",
    "Chaque conversation a sa mémoire à elle. Pour qu'elles restent d'accord, on garde les décisions dans un endroit commun, comme votre coffre Obsidian."
  ]},
  { type: "conversation", titre: "Un exemple pas à pas", textes: ["Anne lance une nouvelle formation."],
    echanges: [
      { qui: "vous", texte: "Je lance la formation portrait. Il me faut la page du site, trois posts Instagram et le mail aux anciens élèves." },
      { qui: "claude", texte: "Je confie chaque partie à un agent : un pour la page, un pour les posts, un pour le mail. Je rassemble tout ensuite." },
      { qui: "vous", texte: "Et que quelqu'un relise." },
      { qui: "claude", texte: "J'ajoute un quatrième agent qui relit les trois textes avec un œil neuf." },
      { qui: "vous", texte: "Où en est-on ?" },
      { qui: "claude", texte: "Tout est prêt. La relecture a trouvé deux dates différentes : je les ai alignées sur le 12 mars. Rien n'est publié ni envoyé sans votre accord." }
    ]},
  { type: "etapes", titre: "Comment faire", textes: ["Deux façons, toutes deux dans l'appli de bureau."],
    etapes: [
      { titre: "Découper le travail", texte: "Listez les morceaux indépendants : ceux qui n'ont pas besoin d'attendre les autres." },
      { titre: "Demander des agents", texte: "Dans une conversation, dites : « Fais travailler plusieurs agents en même temps sur… »." },
      { titre: "Ou ouvrir plusieurs conversations", texte: "Une par projet, avec un nom clair. Elles avancent chacune de leur côté." },
      { titre: "Garder une trace commune", texte: "Demandez que les décisions soient notées dans la note du projet." },
      { titre: "Faire relire", texte: "Demandez un agent qui vérifie le travail des autres." }
    ]},
  { type: "reels", titre: "Ils l'ont fait", textes: ["Des entreprises font déjà travailler des équipes de Claude."],
    exemples: [
      { qui: "Rakuten", quoi: "Le groupe japonais construit un agent qui fait tourner 24 sessions de Claude Code en parallèle sur son code, chacune sur sa partie.", source: "claude.com (étude de cas Rakuten)" },
      { qui: "Anthropic", quoi: "La recherche approfondie de Claude fonctionne elle-même ainsi : un Claude chef et plusieurs Claude chercheurs qui travaillent en même temps.", source: "anthropic.com" },
      { qui: "Anne, Studio de Malet", quoi: "Ce cours lui-même a été écrit par plusieurs Claude en parallèle, lancés par la conversation « Cours Claude ».", source: "Chez Anne" }
    ]},
  { type: "astuces", titre: "Les astuces des pros", textes: [], astuces: [
    "Ne mettez en parallèle que des tâches qui ne dépendent pas l'une de l'autre.",
    "Donnez à chaque agent une consigne complète : il ne voit pas le reste de la conversation.",
    "Prévoyez toujours une relecture finale."
  ]},
  { type: "limites", titre: "Ce qu'il faut savoir", textes: [
    "Plusieurs Claude en même temps consomment votre forfait plus vite. Deux conversations peuvent se contredire si elles ne partagent pas les décisions. Pour un petit travail, un seul Claude suffit et va plus vite."
  ]},
  { type: "exercice", titre: "À vous de jouer", textes: ["Essayez une petite équipe."],
    phrase: "Lance trois agents en même temps : un qui écrit une légende Instagram sur la lumière d'hiver, un qui propose trois titres, un qui relit les deux." }
];

window.COURS["connecteurs"] = [
  { type: "marche", titre: "Comment ça marche", textes: [
    "Un **connecteur** est un lien direct entre Claude et un outil : Gmail, Google Agenda, Drive, Canva, Buffer, Tally. Une fois relié, Claude peut lire et agir dans cet outil sans passer par l'écran.",
    "On le branche une fois, dans les réglages de Claude, en acceptant l'accès avec son compte. Ensuite, il suffit d'en parler dans la conversation.",
    "La force vient des chaînes : Claude lit un mail dans Gmail, regarde l'Agenda, prépare un document dans le Drive. Un seul message de votre part, plusieurs outils mis en route.",
    "Claude demande votre accord avant les actions qui engagent : envoyer, publier, supprimer."
  ]},
  { type: "conversation", titre: "Un exemple pas à pas", textes: ["Un client écrit pour une séance."],
    echanges: [
      { qui: "vous", texte: "Regarde le mail de Mme Leroy et propose-lui un créneau." },
      { qui: "claude", texte: "Elle souhaite un portrait de famille un samedi. Vous êtes libre le 10 et le 24 janvier au matin." },
      { qui: "vous", texte: "Propose le 10." },
      { qui: "claude", texte: "J'ai préparé un brouillon de réponse dans Gmail et réservé le créneau en « provisoire » dans l'Agenda. Je l'envoie ?" },
      { qui: "vous", texte: "Oui, envoie." },
      { qui: "claude", texte: "Envoyé. Je confirmerai le rendez-vous dès qu'elle répond." }
    ]},
  { type: "etapes", titre: "Comment faire", textes: ["Dans l'appli Claude."],
    etapes: [
      { titre: "Ouvrir les réglages", texte: "Allez dans les paramètres de Claude, partie des connecteurs." },
      { titre: "Choisir l'outil", texte: "Cherchez-le dans la liste (Gmail, Canva…) et lancez la connexion." },
      { titre: "Donner l'accès", texte: "Une page de l'outil vous demande d'autoriser Claude. Vérifiez que c'est le bon compte." },
      { titre: "Vérifier qu'il est actif", texte: "Dans une conversation, l'outil doit apparaître comme disponible." },
      { titre: "Demander une chaîne", texte: "Décrivez le résultat final, pas chaque clic : Claude enchaîne les outils." }
    ]},
  { type: "reels", titre: "Ils l'ont fait", textes: ["De grands services se relient à Claude."],
    exemples: [
      { qui: "Thomson Reuters", quoi: "Ce groupe d'information juridique a relié Claude à son assistant pour avocats, CoCounsel Legal. Les juristes peuvent ainsi utiliser leurs outils professionnels directement depuis Claude.", source: "thomsonreuters.com" },
      { qui: "Gamma", quoi: "Gamma, outil de présentations, existe comme connecteur dans Claude : une fois activé, on demande dans la conversation une présentation ou une page, et elle se crée dans Gamma.", source: "claude.com" },
      { qui: "Anne, Studio de Malet", quoi: "Un témoignage arrive sur Tally, Claude le met en page sur Canva, puis il est programmé sur Buffer.", source: "Chez Anne" }
    ]},
  { type: "astuces", titre: "Les astuces des pros", textes: [], astuces: [
    "Ne reliez que les outils utiles : moins d'outils, moins de confusion.",
    "Demandez des brouillons plutôt que des envois directs au début.",
    "Pensez « de bout en bout » : du mail reçu jusqu'au fichier rangé."
  ]},
  { type: "limites", titre: "Ce qu'il faut savoir", textes: [
    "Un connecteur donne à Claude accès à vos données : branchez seulement des outils de confiance. Certains connecteurs ne savent pas tout faire (par exemple lire mais pas modifier). Si un outil n'a pas de connecteur, Claude peut parfois passer par l'écran, plus lentement."
  ]},
  { type: "exercice", titre: "À vous de jouer", textes: ["Testez une petite chaîne."],
    phrase: "Regarde mes mails de cette semaine, trouve les demandes de rendez-vous et propose-moi des créneaux libres dans mon agenda." }
];

window.COURS["documents"] = [
  { type: "marche", titre: "Comment ça marche", textes: [
    "Claude peut lire d'un coup un document très long : un contrat, un règlement, un livre entier. Il le garde « sous les yeux » pendant toute la conversation.",
    "Vous lui donnez le fichier (PDF, Word, ou depuis le Drive) puis vous posez vos questions. Il répond en citant le passage ou la page.",
    "Il sait faire plusieurs choses : résumer section par section, trouver les clauses qui engagent, comparer deux versions, ou répondre à une question précise.",
    "Pour des documents vraiment énormes ou nombreux, Claude les lit morceau par morceau et vous le dit."
  ]},
  { type: "conversation", titre: "Un exemple pas à pas", textes: ["Anne reçoit un contrat de location de salle."],
    echanges: [
      { qui: "vous", texte: "Voici le contrat de la salle pour mes ateliers. Qu'est-ce qui m'engage vraiment ?" },
      { qui: "claude", texte: "Trois points : un préavis de trois mois pour partir (article 7), une pénalité si vous annulez moins de 15 jours avant (article 9), et l'assurance à votre charge (article 11)." },
      { qui: "vous", texte: "Et par rapport à l'ancien contrat ?" },
      { qui: "claude", texte: "Envoyez-le-moi, je compare." },
      { qui: "vous", texte: "Le voici." },
      { qui: "claude", texte: "Deux changements : le prix passe de 80 à 95 euros, et le préavis passe d'un à trois mois. Le reste est identique." }
    ]},
  { type: "etapes", titre: "Comment faire", textes: ["Sur l'ordinateur ou le téléphone."],
    etapes: [
      { titre: "Ajouter le fichier", texte: "Glissez le PDF dans la conversation, ou utilisez le trombone, ou indiquez où il est dans le Drive." },
      { titre: "Dire votre but", texte: "« Je dois signer », « je dois en faire un cours » : Claude adapte sa lecture." },
      { titre: "Demander une synthèse complète", texte: "Section par section, avec les points importants, plutôt que trois lignes." },
      { titre: "Poser des questions précises", texte: "« Que se passe-t-il si j'annule ? » et demandez la page." },
      { titre: "Vérifier dans le texte", texte: "Allez voir les passages cités pour les points qui comptent." }
    ]},
  { type: "reels", titre: "Ils l'ont fait", textes: ["Le monde juridique s'en sert déjà."],
    exemples: [
      { qui: "Thomson Reuters", quoi: "Son assistant pour avocats CoCounsel Legal est construit avec les outils d'Anthropic. Il permet d'analyser jusqu'à 10 000 documents et de leur poser jusqu'à 100 questions en une seule fois.", source: "thomsonreuters.com" }
    ]},
  { type: "astuces", titre: "Les astuces des pros", textes: [], astuces: [
    "Demandez les citations exactes entre guillemets pour les passages importants.",
    "Pour deux versions, demandez un tableau « avant / après ».",
    "Si le PDF est une photo de papier, vérifiez que le texte est bien lisible."
  ]},
  { type: "limites", titre: "Ce qu'il faut savoir", textes: [
    "Claude n'est pas avocat : pour un engagement important, faites relire par un professionnel. Il peut mal lire un tableau ou un scan flou. Ne partagez pas de documents confidentiels de tiers sans leur accord."
  ]},
  { type: "exercice", titre: "À vous de jouer", textes: ["Prenez un document que vous connaissez."],
    phrase: "Lis ce document et fais-moi une synthèse section par section, puis liste les dates et engagements à ne pas rater." }
];

window.COURS["visuels"] = [
  { type: "marche", titre: "Comment ça marche", textes: [
    "Claude peut fabriquer des pages : un tableau de bord avec des courbes, une présentation en diapositives, un dossier pour un client. On les appelle des **artefacts**.",
    "La page s'affiche à côté de la conversation. Vous la regardez, vous demandez des changements, Claude la refait.",
    "Une fois prête, la page peut être partagée par un simple lien, ou ouverte dans le navigateur. Au départ, elle n'est visible que par vous.",
    "Une page peut aussi être vivante : elle se met à jour avec vos données (inscriptions, abonnés) si elle est reliée à vos outils."
  ]},
  { type: "conversation", titre: "Un exemple pas à pas", textes: ["Anne prépare une proposition pour un partenaire."],
    echanges: [
      { qui: "vous", texte: "Fais-moi une présentation de l'École de Malet pour un partenaire, en dix diapositives." },
      { qui: "claude", texte: "Je propose : qui vous êtes, les formations, les élèves, des photos, les tarifs, la proposition de partenariat, le contact. Dans les couleurs du studio." },
      { qui: "vous", texte: "Mets plus de photos et moins de texte." },
      { qui: "claude", texte: "C'est fait : une grande photo par diapositive et une seule phrase." },
      { qui: "vous", texte: "Parfait, je peux l'envoyer ?" },
      { qui: "claude", texte: "Voici le lien. Il est privé pour l'instant ; vous choisissez avec qui le partager." }
    ]},
  { type: "etapes", titre: "Comment faire", textes: ["Sur l'ordinateur, c'est plus confortable."],
    etapes: [
      { titre: "Dire le type de page", texte: "Tableau de bord, présentation, page de projet ou dossier client." },
      { titre: "Donner le contenu", texte: "Les chiffres, les textes, les photos, ou l'endroit où Claude peut les trouver." },
      { titre: "Donner le style", texte: "Couleurs, polices, ambiance. Montrez votre site comme modèle." },
      { titre: "Corriger à l'œil", texte: "Regardez la page et dites ce qui ne va pas, simplement." },
      { titre: "Partager", texte: "Demandez le lien et choisissez qui peut le voir." }
    ]},
  { type: "reels", titre: "Ils l'ont fait", textes: ["Un outil de présentations connu repose sur Claude."],
    exemples: [
      { qui: "Gamma", quoi: "Cet outil de présentations utilise Claude pour plus de la moitié de ses fonctions d'intelligence artificielle. Son cofondateur explique que les textes de Claude sonnaient moins « commerciaux » que ceux de l'outil précédent.", source: "claude.com (étude de cas Gamma)" }
    ]},
  { type: "astuces", titre: "Les astuces des pros", textes: [], astuces: [
    "Une idée par diapositive, une grande image.",
    "Deux polices au maximum, pas de soulignement.",
    "Pour un tableau de bord, demandez les valeurs exactes de chaque jour plutôt que des moyennes."
  ]},
  { type: "limites", titre: "Ce qu'il faut savoir", textes: [
    "Une page partagée peut être transmise à d'autres : ne mettez rien de confidentiel. Vérifiez les chiffres affichés. Pour un fichier PowerPoint à envoyer, demandez-le explicitement : la page web n'en est pas un."
  ]},
  { type: "exercice", titre: "À vous de jouer", textes: ["Une petite page pour commencer."],
    phrase: "Fais-moi une page élégante qui présente l'atelier portrait du Studio de Malet, avec les dates, le prix et un bouton d'inscription." }
];

window.COURS["memoire"] = [
  { type: "marche", titre: "Comment ça marche", textes: [
    "Une nouvelle conversation part de zéro. Pour que Claude sache déjà vos règles, on lui donne une **mémoire** : des fichiers de consignes qu'il lit au début de chaque conversation.",
    "Chez vous, ce sont vos fichiers de consignes (CLAUDE.md) et votre coffre Obsidian. Ils disent qui vous êtes, comment travailler, et où en sont les projets.",
    "Claude peut aussi écrire dans cette mémoire : quand vous dites « retiens que… », il ajoute une note. La fois suivante, il s'en souvient.",
    "C'est un deuxième cerveau : vos projets, vos goûts, vos décisions, rangés et toujours à jour."
  ]},
  { type: "conversation", titre: "Un exemple pas à pas", textes: ["Anne fixe une règle de style."],
    echanges: [
      { qui: "vous", texte: "Retiens que mes légendes Instagram ont des titres en majuscules et jamais de @." },
      { qui: "claude", texte: "C'est noté dans votre mémoire. Je l'appliquerai dans toutes les conversations." },
      { qui: "vous", texte: "Où en est le projet Tabous Cathos ?" },
      { qui: "claude", texte: "D'après sa note : 12 visuels prêts, 4 à valider, programmation tous les deux jours sur Buffer." },
      { qui: "vous", texte: "Ajoute que la série de janvier est finie." },
      { qui: "claude", texte: "J'ai mis à jour la note du projet avec la date d'aujourd'hui." }
    ]},
  { type: "etapes", titre: "Comment faire", textes: ["Vous avez déjà l'essentiel en place."],
    etapes: [
      { titre: "Dire « retiens »", texte: "Pour une règle qui vaut toujours, commencez par « Retiens que… »." },
      { titre: "Une note par projet", texte: "Demandez que chaque projet ait sa note dans Obsidian." },
      { titre: "Demander l'état", texte: "« Où en est tel projet ? » : Claude lit la note avant de répondre." },
      { titre: "Corriger une règle", texte: "Si une consigne ne vous convient plus, dites-le : Claude la modifie." },
      { titre: "Faire le ménage", texte: "De temps en temps, demandez de relire la mémoire et d'enlever les doublons." }
    ]},
  { type: "reels", titre: "Ils l'ont fait", textes: ["Votre propre organisation est déjà un bel exemple."],
    exemples: [
      { qui: "Anne, Studio de Malet", quoi: "Votre coffre Obsidian garde la note de chaque projet, mise à jour par Claude, et vos consignes sont lues au début de chaque conversation.", source: "Chez Anne" }
    ]},
  { type: "astuces", titre: "Les astuces des pros", textes: [], astuces: [
    "Une règle = une phrase claire, avec un exemple.",
    "Notez aussi pourquoi : Claude applique mieux une règle qu'il comprend.",
    "Gardez les notes des projets terminés : elles servent de modèle."
  ]},
  { type: "limites", titre: "Ce qu'il faut savoir", textes: [
    "Claude ne se souvient que de ce qui est écrit. Deux règles contradictoires le font hésiter. Ne mettez pas de mots de passe ni d'informations très privées dans la mémoire."
  ]},
  { type: "exercice", titre: "À vous de jouer", textes: ["Ajoutez une règle utile."],
    phrase: "Retiens que mes devis doivent toujours indiquer le délai de livraison des photos et l'acompte demandé." }
];

window.COURS["video"] = [
  { type: "marche", titre: "Comment ça marche", textes: [
    "Claude est relié à DaVinci Resolve. Il peut lire votre montage, regarder des images des plans, et lancer des actions par de petits programmes que DaVinci comprend.",
    "Il sait poser des repères, ranger les plans, appliquer un même étalonnage à toute une série, préparer les exports et les sous-titres.",
    "Pour la couleur, il part de votre plan modèle et reproduit vos réglages (vos quatre étapes : correction caméra, saturation, courbe, adaptation). Il ne remplace pas votre œil : il fait la partie répétitive.",
    "Pour les photos, il peut regarder des images et vous aider à trier : flou, trop sombre, yeux fermés."
  ]},
  { type: "conversation", titre: "Un exemple pas à pas", textes: ["Anne finit le montage d'un mariage."],
    echanges: [
      { qui: "vous", texte: "Applique la couleur du plan 3 à tous les plans de la cérémonie." },
      { qui: "claude", texte: "Je copie l'étalonnage du plan 3 sur les 42 plans de la cérémonie, dans la timeline actuelle." },
      { qui: "vous", texte: "Les plans dehors sont trop chauds." },
      { qui: "claude", texte: "J'ai ajusté l'adaptation de la balance des blancs sur les 11 plans extérieurs. Voici trois images avant et après." },
      { qui: "vous", texte: "Mets des repères sur les discours." },
      { qui: "claude", texte: "C'est fait : 4 repères bleus au début de chaque discours." }
    ]},
  { type: "etapes", titre: "Comment faire", textes: ["Sur l'ordinateur, avec DaVinci ouvert."],
    etapes: [
      { titre: "Ouvrir le projet", texte: "Ouvrez votre projet et la bonne timeline dans DaVinci." },
      { titre: "Montrer le modèle", texte: "Dites quel plan sert de référence pour la couleur." },
      { titre: "Donner une consigne précise", texte: "Quels plans, quelle action. Si c'est flou, Claude doit vous demander." },
      { titre: "Regarder les images", texte: "Demandez des captures avant et après pour juger." },
      { titre: "Corriger sur place", texte: "Les corrections se font dans la timeline actuelle, sans nouvelle version." }
    ]},
  { type: "reels", titre: "Ils l'ont fait", textes: ["L'exemple le plus parlant est le vôtre."],
    exemples: [
      { qui: "Anne, Studio de Malet", quoi: "Claude étalonne et monte déjà dans DaVinci Resolve pour vous, en reproduisant votre rendu.", source: "Chez Anne" }
    ]},
  { type: "astuces", titre: "Les astuces des pros", textes: [], astuces: [
    "Gardez un plan modèle bien réglé : c'est lui que Claude copie.",
    "Demandez toujours des images de contrôle.",
    "Une consigne par message pour les réglages délicats."
  ]},
  { type: "limites", titre: "Ce qu'il faut savoir", textes: [
    "Claude juge les images moins finement que vous : le dernier mot vous revient. Les rendus longs prennent du temps. Il ne prend pas d'initiative comme créer des médias optimisés sans votre demande."
  ]},
  { type: "exercice", titre: "À vous de jouer", textes: ["Sur un petit projet de test."],
    phrase: "Dans ma timeline actuelle, pose un repère sur chaque plan de plus de 10 secondes et donne-moi la liste." }
];

window.COURS["savoirfaire"] = [
  { type: "marche", titre: "Comment ça marche", textes: [
    "Une **compétence** (en anglais « skill ») est une méthode écrite que Claude garde dans un dossier : les étapes, les règles, parfois des modèles de fichiers.",
    "Quand la tâche correspond, Claude ouvre la compétence et la suit à la lettre. Vous n'avez plus à tout réexpliquer.",
    "Une compétence peut contenir un devis modèle, votre façon de légender un post, ou l'ordre d'accueil d'un client.",
    "Claude peut écrire lui-même la compétence à partir d'un travail que vous venez de faire ensemble."
  ]},
  { type: "conversation", titre: "Un exemple pas à pas", textes: ["Anne veut des devis toujours pareils."],
    echanges: [
      { qui: "vous", texte: "On vient de faire un beau devis. Fais-en une méthode pour la prochaine fois." },
      { qui: "claude", texte: "Je crée une compétence « Devis Studio de Malet » : présentation, mentions, tarifs, acompte, délai." },
      { qui: "vous", texte: "Ajoute toujours la clause sur les droits d'image." },
      { qui: "claude", texte: "Ajoutée. La compétence est enregistrée." },
      { qui: "vous", texte: "Plus tard : devis pour un mariage le 14 juin, 8 heures." },
      { qui: "claude", texte: "Je suis la méthode du devis. Voici le document, avec la clause droits d'image." }
    ]},
  { type: "etapes", titre: "Comment faire", textes: ["Dans l'appli de bureau."],
    etapes: [
      { titre: "Faire une fois la tâche", texte: "Travaillez avec Claude jusqu'à un résultat parfait." },
      { titre: "Demander la compétence", texte: "« Crée une compétence à partir de ce qu'on vient de faire. »" },
      { titre: "Relire la méthode", texte: "Claude vous montre les étapes : corrigez ce qui manque." },
      { titre: "Lui donner un nom clair", texte: "Un nom simple que vous retiendrez." },
      { titre: "L'utiliser", texte: "Citez son nom ou demandez simplement la tâche." }
    ]},
  { type: "reels", titre: "Ils l'ont fait", textes: ["Les compétences ont été lancées en octobre 2025 avec des entreprises pilotes."],
    exemples: [
      { qui: "Rakuten", quoi: "L'équipe IA du groupe s'en sert pour ses travaux de comptabilité de gestion et de finance, afin que Claude suive toujours la même méthode.", source: "anthropic.com" },
      { qui: "Canva", quoi: "Canva a annoncé utiliser les compétences pour personnaliser ses agents, et propose une compétence officielle dans l'annuaire de Claude.", source: "anthropic.com, SiliconANGLE" }
    ]},
  { type: "astuces", titre: "Les astuces des pros", textes: [], astuces: [
    "Une compétence = une tâche. Pas de méthode fourre-tout.",
    "Mettez-y un exemple réussi : Claude s'en inspire.",
    "Mettez-la à jour quand votre façon de faire change."
  ]},
  { type: "limites", titre: "Ce qu'il faut savoir", textes: [
    "Une compétence mal écrite répète ses erreurs à chaque fois : relisez-la. N'installez pas de compétences venant de sources inconnues, elles peuvent contenir des instructions douteuses."
  ]},
  { type: "exercice", titre: "À vous de jouer", textes: ["Transformez une habitude en méthode."],
    phrase: "Crée une compétence pour préparer un post Tabous Cathos : visuel Canva, légende dans mon style, programmation sur Buffer." }
];

window.COURS["site"] = [
  { type: "marche", titre: "Comment ça marche", textes: [
    "Un site, ce sont des pages écrites dans un langage pour navigateur. Claude les écrit à partir de votre description et de vos photos.",
    "Pour qu'il soit visible de tous, le site doit être déposé chez un **hébergeur** : un service qui le garde allumé sur internet. Claude peut préparer ce dépôt.",
    "Ensuite, les mises à jour deviennent une simple phrase : « ajoute ces photos », « change ce tarif ».",
    "Si votre site existe déjà sur un outil comme WordPress ou Wix, Claude peut aussi préparer les textes et images, ou les modifier par l'écran."
  ]},
  { type: "conversation", titre: "Un exemple pas à pas", textes: ["Anne ajoute une série à son portfolio."],
    echanges: [
      { qui: "vous", texte: "Ajoute ces 12 photos à une nouvelle série « Venise » sur mon site." },
      { qui: "claude", texte: "Je crée la page Venise dans la galerie, je réduis le poids des photos pour qu'elles s'affichent vite, et j'ajoute un texte court. Vous voulez l'écrire ?" },
      { qui: "vous", texte: "Propose." },
      { qui: "claude", texte: "« Venise en hiver, quand la brume efface les touristes. » Je montre la page avant de publier." },
      { qui: "vous", texte: "Publie." },
      { qui: "claude", texte: "C'est en ligne. Voici le lien." }
    ]},
  { type: "etapes", titre: "Comment faire", textes: ["Sur l'ordinateur."],
    etapes: [
      { titre: "Décrire le site", texte: "Les pages voulues : accueil, galerie, tarifs, contact." },
      { titre: "Donner le style", texte: "Montrez un site que vous aimez, vos couleurs, vos polices." },
      { titre: "Fournir les contenus", texte: "Indiquez le dossier des photos et les textes." },
      { titre: "Regarder l'aperçu", texte: "Claude ouvre le site dans un navigateur pour vous le montrer." },
      { titre: "Mettre en ligne", texte: "Claude prépare la publication ; vous validez avant." },
      { titre: "Mettre à jour", texte: "Demandez les changements en une phrase." }
    ]},
  { type: "reels", titre: "Ils l'ont fait", textes: ["Créer un site en discutant est devenu courant."],
    exemples: [
      { qui: "Lovable", quoi: "Ce service permet de créer des sites et des applis en conversation, avec Claude comme moteur principal. L'entreprise dit que plus de 50 millions de projets y ont été construits.", source: "claude.com (étude de cas Lovable)" }
    ]},
  { type: "astuces", titre: "Les astuces des pros", textes: [], astuces: [
    "Deux polices au maximum, et pas de soulignement.",
    "Demandez des photos allégées pour un site rapide sur téléphone.",
    "Regardez toujours le site sur votre téléphone avant de publier."
  ]},
  { type: "limites", titre: "Ce qu'il faut savoir", textes: [
    "L'hébergement et le nom de domaine sont parfois payants et demandent un compte à votre nom. Les mentions légales et le respect des données des visiteurs sont obligatoires en France. Claude ne publie rien sans votre accord."
  ]},
  { type: "exercice", titre: "À vous de jouer", textes: ["Un brouillon sans risque."],
    phrase: "Fais-moi un aperçu d'une page « Atelier portrait » dans le style de studiodemalet.fr, sans la publier." }
];

window.COURS["critique"] = [
  { type: "marche", titre: "Comment ça marche", textes: [
    "Claude sait regarder une image. Il voit la lumière, le cadrage, les lignes, les couleurs, les expressions.",
    "Vous lui envoyez une ou plusieurs photos et dites à quoi elles servent : concours, client, exposition. Il les commente selon ce but.",
    "Il peut classer une sélection, expliquer chaque choix, repérer l'image qui casse une série, ou écrire un texte d'intention.",
    "C'est un deuxième avis, franc et sans fatigue. Votre œil de photographe reste le juge."
  ]},
  { type: "conversation", titre: "Un exemple pas à pas", textes: ["Anne prépare un concours de photo de mariage."],
    echanges: [
      { qui: "vous", texte: "Voici 20 photos de mariage. Garde les 5 plus fortes pour un concours." },
      { qui: "claude", texte: "Mon choix : la 3 (émotion du père, lumière de fenêtre), la 7 (composition en diagonale), la 11, la 14 et la 18. Je dis pourquoi pour chacune." },
      { qui: "vous", texte: "Et la 9 ? Je l'aime." },
      { qui: "claude", texte: "Elle est belle, mais le visage de la mariée est coupé par un invité. En concours, un jury le remarquera." },
      { qui: "vous", texte: "Écris un titre pour la 3." },
      { qui: "claude", texte: "« Avant de la laisser partir ». Voulez-vous d'autres idées ?" }
    ]},
  { type: "etapes", titre: "Comment faire", textes: ["Sur le téléphone ou l'ordinateur."],
    etapes: [
      { titre: "Choisir les images", texte: "Envoyez-les en bonne qualité, pas en minuscule." },
      { titre: "Donner le contexte", texte: "Le concours, son règlement, ou le client." },
      { titre: "Demander un classement argumenté", texte: "« Classe et explique chaque choix. »" },
      { titre: "Discuter", texte: "Défendez vos préférées : Claude explique son avis." },
      { titre: "Décider", texte: "Gardez ce qui vous convainc." }
    ]},
  { type: "astuces", titre: "Les astuces des pros", textes: [], astuces: [
    "Collez les critères du concours : Claude juge selon eux.",
    "Demandez un avis « sévère comme un jury », pas des compliments.",
    "Montrez la série entière pour juger la cohérence."
  ]},
  { type: "limites", titre: "Ce qu'il faut savoir", textes: [
    "Claude voit une version réduite de l'image : il ne juge pas la netteté au pixel près. Son goût n'est pas le vôtre. Demandez l'accord des personnes photographiées avant d'envoyer des images privées."
  ]},
  { type: "exercice", titre: "À vous de jouer", textes: ["Prenez cinq photos récentes."],
    phrase: "Voici cinq photos. Classe-les de la plus forte à la plus faible pour un concours, avec une raison précise pour chacune." }
];

window.COURS["vieilleecriture"] = [
  { type: "marche", titre: "Comment ça marche", textes: [
    "Claude lit l'écriture à la main dans une photo : lettres, registres, cartes postales, même anciennes.",
    "Il retranscrit le texte, explique les abréviations, traduit le latin ou le vieux français, et signale les mots dont il n'est pas sûr.",
    "Plus la photo est nette et à plat, meilleur est le résultat.",
    "On compare ensuite avec l'original pour les mots douteux : c'est un travail à deux."
  ]},
  { type: "conversation", titre: "Un exemple pas à pas", textes: ["Anne retrouve une lettre de famille."],
    echanges: [
      { qui: "vous", texte: "Voici une lettre de 1917. Peux-tu la lire ?" },
      { qui: "claude", texte: "Voici la retranscription. Deux mots sont incertains, je les ai mis entre crochets avec un point d'interrogation." },
      { qui: "vous", texte: "Que veut dire « Vve » ?" },
      { qui: "claude", texte: "C'est l'abréviation de « veuve ». Elle était courante dans les actes et les lettres." },
      { qui: "vous", texte: "Mets-la au propre." },
      { qui: "claude", texte: "Voici le texte avec l'orthographe actuelle, sans changer le sens, et la version exacte à côté." }
    ]},
  { type: "etapes", titre: "Comment faire", textes: ["Avec le téléphone."],
    etapes: [
      { titre: "Photographier bien à plat", texte: "Lumière douce, sans reflet, la page entière dans le cadre." },
      { titre: "Envoyer la photo", texte: "Dans une conversation, avec la date ou le lieu si vous les connaissez." },
      { titre: "Demander la retranscription exacte", texte: "Mot pour mot, avec les mots douteux signalés." },
      { titre: "Demander les explications", texte: "Abréviations, latin, termes anciens." },
      { titre: "Vérifier", texte: "Relisez sur l'original les mots marqués douteux." }
    ]},
  { type: "reels", titre: "Ils l'ont fait", textes: ["Des historiens ont mesuré la qualité de ces lectures."],
    exemples: [
      { qui: "Mark Humphries et son équipe, historiens", quoi: "Dans une étude publiée en 2025 dans la revue Historical Methods, ils ont testé plusieurs intelligences artificielles, dont Claude, sur des documents manuscrits anciens. Les meilleurs résultats faisaient moins d'erreurs que les logiciels spécialisés de lecture d'écriture.", source: "arXiv, Historical Methods" }
    ]},
  { type: "astuces", titre: "Les astuces des pros", textes: [], astuces: [
    "Une page par photo, pas un livre entier en une image.",
    "Donnez l'époque et la région : Claude connaît mieux les formules d'usage.",
    "Demandez deux versions : exacte et modernisée."
  ]},
  { type: "limites", titre: "Ce qu'il faut savoir", textes: [
    "Claude peut deviner un mot de travers avec assurance : ne publiez rien sans vérifier. Les écritures très abîmées restent difficiles. Pour un usage officiel (généalogie certifiée, justice), faites valider par un spécialiste."
  ]},
  { type: "exercice", titre: "À vous de jouer", textes: ["Prenez une vieille carte ou lettre."],
    phrase: "Retranscris mot pour mot ce document, signale les mots incertains entre crochets, puis explique les abréviations." }
];

window.COURS["voix"] = [
  { type: "marche", titre: "Comment ça marche", textes: [
    "Le **mode vocal** de l'appli Claude sur téléphone permet une vraie conversation à voix haute : vous parlez, Claude répond à l'oral.",
    "Tout reste écrit dans la conversation : vous retrouvez ensuite le texte de l'échange.",
    "Selon votre forfait, Claude peut aussi consulter vos outils reliés pendant la conversation, comme l'Agenda ou Gmail.",
    "C'est idéal mains libres : en marchant, après une séance, en voiture (à l'arrêt ou sans toucher l'écran)."
  ]},
  { type: "conversation", titre: "Un exemple pas à pas", textes: ["Anne sort d'une séance photo."],
    echanges: [
      { qui: "vous", texte: "Je sors de la séance Moreau. Note : lumière parfaite à 17 h, le petit était timide au début, ils veulent un album." },
      { qui: "claude", texte: "C'est noté. Vous voulez un compte rendu pour votre dossier ou un mail de remerciement ?" },
      { qui: "vous", texte: "Les deux." },
      { qui: "claude", texte: "Je prépare le compte rendu et un brouillon de mail. Je vous les lis ?" },
      { qui: "vous", texte: "Lis le mail." },
      { qui: "claude", texte: "« Merci pour ce beau moment… » Il reste en brouillon, à envoyer quand vous voulez." }
    ]},
  { type: "etapes", titre: "Comment faire", textes: ["Sur votre Samsung."],
    etapes: [
      { titre: "Ouvrir l'appli Claude", texte: "Commencez une nouvelle conversation ou ouvrez celle du projet." },
      { titre: "Toucher le bouton de voix", texte: "Il se trouve près de la zone où l'on écrit, à côté du micro de dictée." },
      { titre: "Parler normalement", texte: "Comme à une personne, sans phrase toute faite." },
      { titre: "Interrompre si besoin", texte: "Vous pouvez reprendre la parole quand Claude répond." },
      { titre: "Relire ensuite", texte: "Retrouvez le texte de l'échange dans la conversation." }
    ]},
  { type: "astuces", titre: "Les astuces des pros", textes: [], astuces: [
    "Racontez en vrac, puis demandez « range ça en plan ».",
    "Terminez par « fais-moi un résumé écrit » pour garder l'essentiel.",
    "Un endroit calme améliore beaucoup la compréhension."
  ]},
  { type: "limites", titre: "Ce qu'il faut savoir", textes: [
    "Les noms propres peuvent être mal compris : vérifiez-les à l'écrit. En voiture, ne regardez pas l'écran. Le mode vocal a des limites d'usage selon le forfait. Claude n'envoie rien sans votre accord, même à l'oral."
  ]},
  { type: "exercice", titre: "À vous de jouer", textes: ["Après votre prochaine séance."],
    phrase: "Je vais te raconter ma séance photo, fais-en un compte rendu clair avec ce qui reste à faire." }
];

window.COURS["photoquestion"] = [
  { type: "marche", titre: "Comment ça marche", textes: [
    "Une photo vaut une longue explication. Vous photographiez un écran, une étiquette, un schéma, un papier, et Claude lit l'image.",
    "Il peut expliquer ce qu'il voit, recopier le texte, traduire, ou résoudre un problème (un message d'erreur, un réglage).",
    "Sur le téléphone, on prend la photo directement dans l'appli Claude, ou on envoie une photo de la galerie.",
    "Il suffit d'ajouter une question en une phrase."
  ]},
  { type: "conversation", titre: "Un exemple pas à pas", textes: ["Anne découvre un flash de location."],
    echanges: [
      { qui: "vous", texte: "Voici l'arrière de ce flash. Comment je le mets en mode esclave ?" },
      { qui: "claude", texte: "Je vois un flash avec un bouton « MODE » à gauche. Appuyez dessus jusqu'à voir « S1 » à l'écran : c'est le mode esclave optique." },
      { qui: "vous", texte: "J'ai S1 et S2, la différence ?" },
      { qui: "claude", texte: "S1 se déclenche au premier éclair. S2 ignore le pré-éclair de mesure : à utiliser si votre flash principal est en mode automatique." },
      { qui: "vous", texte: "Merci, ça marche." },
      { qui: "claude", texte: "Parfait. Pensez à remettre le mode normal avant de rendre le flash." }
    ]},
  { type: "etapes", titre: "Comment faire", textes: ["Sur le téléphone."],
    etapes: [
      { titre: "Ouvrir une conversation", texte: "Dans l'appli Claude." },
      { titre: "Ajouter la photo", texte: "Touchez le bouton d'ajout près de la zone d'écriture, puis l'appareil photo ou la galerie." },
      { titre: "Cadrer net", texte: "Le texte ou l'objet doit être lisible, sans reflet." },
      { titre: "Poser la question", texte: "Une phrase : « Que dois-je faire ? », « Recopie ce tableau »." },
      { titre: "Suivre et répondre", texte: "Dites si ça marche ; sinon, renvoyez une photo." }
    ]},
  { type: "astuces", titre: "Les astuces des pros", textes: [], astuces: [
    "Pour un écran d'ordinateur, une capture d'écran vaut mieux qu'une photo.",
    "Photographiez aussi l'étiquette du modèle : Claude sera plus précis.",
    "Pour un tableau blanc, demandez « recopie au propre et range par sujet »."
  ]},
  { type: "limites", titre: "Ce qu'il faut savoir", textes: [
    "Claude peut se tromper sur un modèle d'appareil qu'il ne connaît pas : vérifiez dans le mode d'emploi. Évitez de photographier des papiers avec des numéros de carte, de compte ou d'identité."
  ]},
  { type: "exercice", titre: "À vous de jouer", textes: ["Essayez avec un réglage de votre appareil photo."],
    phrase: "Voici une photo du menu de mon appareil. Explique-moi à quoi sert chaque réglage visible, simplement." }
];
