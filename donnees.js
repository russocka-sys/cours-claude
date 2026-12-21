// Themes du cours. illu = nom du dessin dans app.js
window.THEMES = [
{
  id: "applis", titre: "Faire des applis", illu: "appli", couleur: "#D97757",
  accroche: "Décrire une appli avec des mots, et recevoir un vrai fichier à installer sur son téléphone.",
  pros: "Des indépendants et des petites entreprises font construire par Claude des outils sur mesure qu'ils n'auraient jamais pu payer à un développeur : un carnet de commandes, un suivi de clients, une appli de cours pour leurs élèves. Ils décrivent ce qu'ils veulent en langage courant, Claude écrit tout, fabrique l'appli et la corrige à la demande.",
  exemples: [
    { titre: "Un fleuriste", texte: "Une appli pour noter les commandes du jour, avec une photo du bouquet et l'heure de livraison. Construite en une après-midi." },
    { titre: "Une prof de yoga", texte: "Une appli pour ses élèves avec les séances en vidéo, un minuteur et le planning des cours." },
    { titre: "Chez vous déjà", texte: "Polski, Santé de Sabi, l'École de Malet : vous en avez déjà fait plusieurs, et cette appli-ci aussi." }
  ],
  pourVous: "Une appli pour vos clients photo : choisir les tirages préférés d'une séance, ou suivre l'avancée de leur commande.",
  etapes: ["Dire à Claude : « fais-moi une appli qui… » en décrivant ce qu'on veut voir à l'écran.", "Tester sur le téléphone, puis demander les changements avec ses mots.", "Demander qu'elle se mette à jour toute seule, comme Sabi, pour ne plus rien réinstaller."]
},
{
  id: "routines", titre: "Les tâches qui se font toutes seules", illu: "horloge", couleur: "#C8A15A",
  accroche: "Claude travaille chaque matin à heure fixe, sans qu'on lui demande.",
  pros: "Beaucoup d'utilisateurs avancés donnent à Claude un rendez-vous régulier : trier les mails à 8 h, préparer le résumé de la semaine le lundi, vérifier les commandes le soir. Claude le fait seul et laisse un compte rendu prêt à lire.",
  exemples: [
    { titre: "Le point du matin", texte: "Chaque jour : les mails importants, les rendez-vous de la journée et ce qui attend une réponse, sur une seule page." },
    { titre: "Le suivi des factures", texte: "Chaque lundi, Claude repère les factures non payées et prépare les relances, sans les envoyer." },
    { titre: "La veille", texte: "Chaque semaine, les nouveautés d'un sujet (concours photo, appels à projets) résumées en dix lignes." }
  ],
  pourVous: "Un point chaque matin sur vos trois boîtes mail et l'agenda du Studio, déjà prêt quand vous prenez votre café.",
  etapes: ["Choisir une tâche que vous refaites toujours de la même façon.", "Demander à Claude de la faire une fois devant vous.", "Si le résultat vous plaît, lui demander de la refaire chaque jour à telle heure."]
},
{
  id: "ordinateur", titre: "Claude utilise l'ordinateur", illu: "ecran", couleur: "#7A8F7B",
  accroche: "Claude voit l'écran, clique et tape, comme une assistante assise à votre bureau.",
  pros: "Quand un logiciel n'a pas de lien direct avec Claude, les pros le laissent piloter l'ordinateur : il ouvre le logiciel, regarde l'écran et fait les manipulations. C'est plus lent qu'un lien direct, mais tout devient possible.",
  exemples: [
    { titre: "Ranger des fichiers", texte: "Renommer et classer 300 photos par date et par client dans les bons dossiers." },
    { titre: "Remplir un logiciel", texte: "Recopier les données d'un tableau dans un vieux logiciel de gestion, ligne par ligne." },
    { titre: "Chez vous", texte: "Claude règle déjà la couleur dans DaVinci et met en page sur Canva." }
  ],
  pourVous: "Préparer les exports de vos séances photo : bons formats, bons noms de fichiers, rangés par client.",
  etapes: ["Dire quel logiciel ouvrir et ce qu'il faut y faire.", "Accepter l'autorisation d'accès quand elle s'affiche.", "Regarder la première fois, puis laisser faire."]
},
{
  id: "recherche", titre: "La recherche approfondie", illu: "loupe", couleur: "#5B7B9A",
  accroche: "Un vrai dossier documenté, avec les sources, au lieu d'une simple réponse.",
  pros: "Des consultants, journalistes et chefs d'entreprise demandent à Claude d'enquêter : il lit des dizaines de pages, compare, vérifie et rend un rapport clair avec chaque source citée. Un travail de plusieurs jours fait en une heure.",
  exemples: [
    { titre: "Avant d'acheter", texte: "Comparer cinq appareils photo : prix, avis de pros, défauts connus, dans un tableau." },
    { titre: "Avant de se lancer", texte: "Qui propose déjà des formations photo en ligne, à quel prix, et ce qui manque." },
    { titre: "Les démarches", texte: "Toutes les aides et subventions possibles pour une activité culturelle, avec les dates limites." }
  ],
  pourVous: "Une étude des écoles de photo en ligne en France, pour placer l'École de Malet au bon prix.",
  etapes: ["Poser la question en précisant ce que vous voulez décider.", "Demander « une recherche approfondie, avec les sources ».", "Lire le rapport et demander d'approfondir un point."]
},
{
  id: "equipe", titre: "Plusieurs Claude en même temps", illu: "equipe", couleur: "#9A6B8F",
  accroche: "Une petite équipe de Claude qui avance sur plusieurs chantiers à la fois.",
  pros: "Les utilisateurs les plus avancés ouvrent plusieurs conversations qui travaillent en parallèle : l'une écrit, une autre vérifie, une troisième cherche. Chacune rend son travail, et une conversation principale rassemble tout.",
  exemples: [
    { titre: "Un lancement", texte: "Une conversation pour le site, une pour les posts Instagram, une pour les mails aux clients, en même temps." },
    { titre: "La relecture", texte: "Un Claude écrit un texte, un autre le relit avec un œil neuf et signale les erreurs." },
    { titre: "Chez vous", texte: "Cette conversation « Cours Claude » a justement été créée par une autre conversation." }
  ],
  pourVous: "Préparer une nouvelle saison Tabous Cathos : visuels, légendes et calendrier faits en parallèle.",
  etapes: ["Découper un gros projet en morceaux indépendants.", "Demander à Claude d'ouvrir une conversation par morceau.", "Revenir dans la conversation principale pour voir le résultat."]
},
{
  id: "connecteurs", titre: "Relier tous ses outils", illu: "liens", couleur: "#D97757",
  accroche: "Mails, agenda, Drive, Canva, Instagram : Claude passe de l'un à l'autre.",
  pros: "La vraie force apparaît quand Claude est relié aux outils de tous les jours. Les pros lui confient des chaînes entières : lire un mail, créer le rendez-vous, préparer le document, et ranger le tout au bon endroit.",
  exemples: [
    { titre: "Un client écrit", texte: "Claude lit sa demande, propose un créneau libre dans l'agenda et prépare la réponse à valider." },
    { titre: "Un formulaire rempli", texte: "Une réponse arrive sur Tally, Claude la met en page sur Canva et la programme sur Buffer." },
    { titre: "Un document reçu", texte: "Claude le range dans le bon dossier du Drive et note la date limite dans l'agenda." }
  ],
  pourVous: "Demande de séance photo par mail → créneau proposé → devis préparé, en une seule phrase de votre part.",
  etapes: ["Repérer une suite d'actions que vous faites d'un outil à l'autre.", "La décrire à Claude en une phrase.", "Valider ce qu'il prépare avant tout envoi."]
},
{
  id: "documents", titre: "Lire les longs documents", illu: "document", couleur: "#8C7A5B",
  accroche: "Contrats, livres, règlements : Claude lit tout et dit ce qui compte.",
  pros: "Avocats, chercheurs et gérants confient à Claude des documents de centaines de pages. Il résume section par section, repère les clauses gênantes, compare deux versions ou répond à une question précise en citant la page.",
  exemples: [
    { titre: "Un contrat", texte: "Repérer ce qui engage vraiment, les pénalités et les dates à ne pas rater." },
    { titre: "Deux versions", texte: "Montrer exactement ce qui a changé entre l'ancien et le nouveau contrat." },
    { titre: "Un livre entier", texte: "Une synthèse chapitre par chapitre, avec les citations exactes." }
  ],
  pourVous: "Faire relire un contrat de cession de droits photo avant de signer.",
  etapes: ["Donner le document à Claude.", "Dire ce que vous cherchez : risques, résumé, réponse précise.", "Demander de citer la page pour vérifier vous-même."]
},
{
  id: "visuels", titre: "Pages, tableaux de bord et présentations", illu: "graphique", couleur: "#5B9A8C",
  accroche: "Des pages belles et vivantes, à partager avec un simple lien.",
  pros: "Les pros font fabriquer par Claude des pages prêtes à montrer : un tableau de bord qui suit les ventes, une présentation pour un client, une page de présentation de projet. Tout est fait en quelques minutes et se partage par un lien.",
  exemples: [
    { titre: "Le tableau de bord", texte: "Les inscriptions, les ventes et les abonnés sur une seule page claire, avec des courbes." },
    { titre: "La présentation", texte: "Dix diapositives pour présenter un projet à un partenaire, dans les couleurs de la marque." },
    { titre: "Le dossier client", texte: "Une page avec la proposition, les tarifs et les exemples, à envoyer par lien." }
  ],
  pourVous: "Une présentation élégante de l'École de Malet pour un partenaire ou une salle d'exposition.",
  etapes: ["Dire à qui la page est destinée et ce qu'elle doit montrer.", "Donner les chiffres ou les textes.", "Demander les retouches de style jusqu'à ce qu'elle vous plaise."]
},
{
  id: "memoire", titre: "Le deuxième cerveau", illu: "cerveau", couleur: "#9A8C5B",
  accroche: "Claude se souvient de vos règles, de vos projets et de vos goûts.",
  pros: "Les utilisateurs les plus efficaces écrivent une fois leurs règles (style, clients, façon de travailler) et relient Claude à leurs notes. Chaque nouvelle conversation démarre en sachant déjà tout, sans rien réexpliquer.",
  exemples: [
    { titre: "Le style maison", texte: "Une fiche avec le ton des textes, les couleurs et les polices : tout ce que Claude produit la respecte." },
    { titre: "Le carnet de projets", texte: "Chaque projet a sa note, mise à jour par Claude : où on en est et ce qui reste." },
    { titre: "Chez vous déjà", texte: "Votre coffre Obsidian et vos consignes jouent exactement ce rôle." }
  ],
  pourVous: "Une fiche « style Anne » pour les légendes, les visuels et les mails, utilisée partout.",
  etapes: ["Quand une règle vous importe, dire « retiens que… ».", "Relire de temps en temps ce que Claude a retenu.", "Corriger ce qui n'est plus vrai."]
},
{
  id: "video", titre: "Vidéo, photo et couleur", illu: "camera", couleur: "#B5655B",
  accroche: "Claude prépare les montages, l'étalonnage et le tri des images.",
  pros: "Des vidéastes et photographes font faire à Claude les tâches longues : trier les rushes, poser des repères, appliquer un même étalonnage à tous les plans, préparer les exports et les sous-titres.",
  exemples: [
    { titre: "Le tri des rushes", texte: "Repérer les plans flous ou trop sombres et les mettre de côté." },
    { titre: "Les sous-titres", texte: "Transcrire une interview et placer les sous-titres au bon moment." },
    { titre: "La couleur", texte: "Reproduire votre rendu sur toute une série de plans, comme vous le faites dans DaVinci." }
  ],
  pourVous: "Des sous-titres automatiques pour les vidéos de témoignages ou de cours photo.",
  etapes: ["Ouvrir le projet dans DaVinci.", "Dire à Claude quelle tâche faire sur quelle timeline.", "Vérifier un plan, puis laisser faire les autres."]
},
{
  id: "savoirfaire", titre: "Créer ses propres savoir-faire", illu: "outils", couleur: "#6B7A9A",
  accroche: "Apprendre à Claude une méthode une fois, pour qu'il la refasse toujours pareil.",
  pros: "Les pros enregistrent leurs méthodes de travail sous forme de « compétences » : la façon de monter un devis, de répondre à un client, de préparer un post. Il suffit ensuite de dire le nom de la compétence pour que Claude suive la méthode à la lettre.",
  exemples: [
    { titre: "Le devis", texte: "Toujours la même présentation, les mêmes mentions et les bons tarifs." },
    { titre: "Le post Instagram", texte: "Le visuel, la légende dans votre style et la programmation, en une commande." },
    { titre: "L'accueil client", texte: "Le mail de bienvenue, le dossier Drive et le rendez-vous, toujours dans le même ordre." }
  ],
  pourVous: "Une compétence « témoignage Tabous Cathos » qui fait tout le circuit de Tally à Buffer.",
  etapes: ["Faire la tâche une fois avec Claude, jusqu'à ce qu'elle soit parfaite.", "Lui dire : « crée une compétence avec cette méthode ».", "La réutiliser en l'appelant par son nom."]
},
{
  id: "site", titre: "Créer et tenir un site", illu: "site", couleur: "#5B8C9A",
  accroche: "Un site complet, mis en ligne et mis à jour par Claude.",
  pros: "Des artisans et des artistes font construire leur site par Claude, puis lui confient les mises à jour : ajouter une galerie, changer un tarif, publier une actualité. Plus besoin d'attendre un prestataire.",
  exemples: [
    { titre: "Le portfolio", texte: "Une galerie élégante, rangée par série, avec une page contact." },
    { titre: "La page d'inscription", texte: "Une page pour s'inscrire à un atelier, reliée à un formulaire." },
    { titre: "Les mises à jour", texte: "« Ajoute ces 12 photos à la série Venise » suffit." }
  ],
  pourVous: "Une page de vente pour un atelier photo, dans les codes de studiodemalet.fr.",
  etapes: ["Montrer un site dont vous aimez le style.", "Décrire les pages voulues.", "Demander chaque changement avec une phrase."]
}
];
