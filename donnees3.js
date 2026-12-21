// Themes supplementaires (v1.1, suite) : toutes les autres possibilites
(function(){
function t(id, titre, illu, couleur, accroche, pros, ex, pourVous, etapes){
  window.THEMES.push({ id:id, titre:titre, illu:illu, couleur:couleur, accroche:accroche, pros:pros,
    exemples: ex.map(function(e){ return { titre:e[0], texte:e[1] }; }), pourVous:pourVous, etapes:etapes });
}
t("navigateur","Claude navigue sur Internet pour vous","site","#5B7B9A",
 "Il ouvre les sites, compare, remplit et prépare, dans un navigateur.",
 "Avec Claude dans Chrome, les pros délèguent les corvées sur le web : comparer des prix sur dix sites, remplir un formulaire long, récupérer des infos sur un portail, préparer une commande. Claude s'arrête toujours avant de payer ou d'envoyer.",
 [["Comparer","Le prix d'un tirage d'art chez huit laboratoires."],["Remplir","Une candidature à un concours, à relire avant l'envoi."],["Récupérer","Toutes les factures d'un site rangées dans le Drive."]],
 "Remplir les inscriptions aux concours photo, prêtes à valider.",
 ["Dire le site et la tâche.","Laisser Claude naviguer.","Vérifier et valider vous-même la dernière étape."]);
t("projets","Les espaces de travail par sujet","cerveau","#9A8C5B",
 "Un espace par client ou par projet, avec ses documents, que Claude connaît par cœur.",
 "Les pros créent un espace par grand sujet, avec les documents de référence (tarifs, contrats, chartes). Chaque nouvelle demande dans cet espace profite de tout ce qui y est rangé.",
 [["Un client","Tous ses échanges et documents, réutilisés à chaque demande."],["Une formation","Le manuel et les exercices toujours sous la main."],["La marque","La charte graphique appliquée partout."]],
 "Un espace « École de Malet » avec le manuel, les tarifs et le ton à respecter.",
 ["Regrouper les documents de référence.","Les donner à Claude dans un même espace.","Y poser toutes les demandes liées à ce sujet."]);
t("office","Word, Excel, PowerPoint et PDF","document","#5B8C9A",
 "De vrais fichiers prêts à envoyer, propres et bien mis en page.",
 "Claude fabrique et modifie des fichiers Word, Excel, PowerPoint et PDF : remplir un modèle, fusionner des PDF, extraire un tableau d'un PDF, transformer des notes en présentation.",
 [["Le PDF","Fusionner dix PDF ou en extraire un tableau."],["Le modèle","Remplir le même contrat pour vingt clients."],["La présentation","Des notes devenues une présentation soignée."]],
 "Le même contrat photo prérempli pour chaque client du mois.",
 ["Donner le fichier ou le modèle.","Dire ce qu'il faut changer ou produire.","Ouvrir le fichier rendu pour vérifier."]);
t("google","Google Drive, Agenda et Gmail","enveloppe","#7A8F7B",
 "Claude retrouve, range et planifie dans vos outils Google.",
 "Relié aux outils Google, Claude cherche dans tous les fichiers du Drive, crée des rendez-vous, retrouve un vieux mail, prépare des brouillons et range les pièces jointes.",
 [["Retrouver","« Le devis envoyé à la mairie l'an dernier » trouvé en dix secondes."],["Planifier","Les rendez-vous de la semaine créés dans l'agenda."],["Ranger","Les pièces jointes classées dans les bons dossiers."]],
 "Retrouver n'importe quel ancien devis ou contrat en le décrivant.",
 ["Décrire ce que vous cherchez avec vos mots.","Laisser Claude chercher.","Ouvrir le résultat proposé."]);
t("canva","Créer des visuels avec Canva","photo","#9A6B8F",
 "Claude prépare les visuels dans Canva, dans vos modèles.",
 "Relié à Canva, Claude crée des visuels à partir de modèles, remplit des séries entières (citations, annonces, cartes), redimensionne pour chaque réseau et exporte.",
 [["La série","Vingt visuels de citations dans le même modèle."],["Les formats","Un visuel décliné en post, story et bannière."],["L'export","Tous les fichiers prêts dans le bon dossier."]],
 "Décliner chaque visuel Tabous Cathos en post et en story.",
 ["Choisir le modèle.","Donner les textes.","Valider les visuels avant publication."]);
t("reseaux","Programmer ses publications","agenda","#D97757",
 "Un mois de posts préparé et programmé d'un coup.",
 "Relié à un outil de programmation comme Buffer, Claude prépare les légendes, choisit les créneaux et programme les publications. On valide une fois, tout part tout seul.",
 [["Le mois","Douze posts préparés et calés dans le calendrier."],["Les légendes","Adaptées à chaque réseau."],["Le bilan","Les posts qui ont le mieux marché, et pourquoi."]],
 "Voir quels posts Tabous Cathos ont le mieux marché ce mois-ci.",
 ["Préparer les visuels.","Demander les légendes et le planning.","Valider avant la programmation."]);
t("formulaires","Créer des formulaires","outils","#C8A15A",
 "Inscriptions, questionnaires, demandes de devis : créés et analysés par Claude.",
 "Relié à un outil comme Tally, Claude crée des formulaires complets, les met aux couleurs de la marque et analyse les réponses reçues.",
 [["L'inscription","Un formulaire d'inscription à un atelier."],["Le devis","Une demande de devis qui pose les bonnes questions."],["La satisfaction","Un questionnaire après chaque séance."]],
 "Un questionnaire de satisfaction envoyé après chaque séance photo.",
 ["Dire à quoi sert le formulaire.","Valider les questions proposées.","Demander l'analyse des réponses."]);
t("reflechir","Le faire réfléchir longtemps","idee","#5B7B9A",
 "Pour les questions difficiles, demander à Claude de prendre son temps.",
 "Les pros savent que Claude peut réfléchir plus longtemps avant de répondre : utile pour un problème compliqué, un calcul, une stratégie. Il pèse plus d'options et fait moins d'erreurs.",
 [["La stratégie","Comment développer l'activité sur trois ans."],["Le casse-tête","Un planning avec beaucoup de contraintes."],["Le calcul","Un prix juste qui tient compte de tous les frais."]],
 "Calculer un tarif juste pour une prestation, en comptant tous vos frais.",
 ["Poser la question complète.","Ajouter « prends le temps de bien réfléchir ».","Demander d'expliquer le raisonnement."]);
t("pages","Des pages à partager","graphique","#5B9A8C",
 "Une page web privée, créée en une minute, à partager par un lien.",
 "Claude crée des pages interactives (calculateurs, comparatifs, galeries, check-lists) qu'on peut garder pour soi ou partager. Certaines gardent même les réponses des visiteurs.",
 [["Le calculateur","Un client calcule le prix de sa séance tout seul."],["La check-list","La liste du matériel à cocher avant chaque reportage."],["La galerie","Une sélection d'images à montrer par lien."]],
 "Une check-list du matériel à cocher avant chaque reportage.",
 ["Dire ce que la page doit faire.","Tester la page.","Demander les changements."]);
t("widget","Un widget sur l'écran du téléphone","appli","#6B7A9A",
 "Une petite fenêtre sur l'écran d'accueil, avec ce qui compte pour vous.",
 "Claude peut créer des widgets pour l'écran d'accueil du téléphone : prochains rendez-vous, compte à rebours, chiffre du jour, rappel. On voit l'essentiel sans ouvrir d'appli.",
 [["Le compte à rebours","Les jours avant une exposition."],["Le jour","Les rendez-vous du jour."],["Le suivi","Le nombre d'inscrits à un atelier."]],
 "Un compte à rebours avant votre prochaine échéance importante.",
 ["Dire ce que vous voulez voir.","Laisser Claude le créer.","L'ajouter à l'écran d'accueil."]);
t("bureau","Une appli pour l'ordinateur","ecran","#B5655B",
 "Un petit outil installé sur Windows, toujours à portée de clic.",
 "Les pages créées par Claude peuvent devenir de petites applis pour l'ordinateur, avec un raccourci clavier ou une icône près de l'horloge, et l'accès aux fichiers.",
 [["Le minuteur","Un minuteur de séance à côté de l'horloge."],["Le tableau","Le suivi des commandes toujours ouvert."],["La note rapide","Un raccourci pour noter une idée."]],
 "Un tableau de suivi des commandes clients, toujours ouvert sur l'ordinateur.",
 ["Faire créer la page.","Demander d'en faire une appli pour Windows.","L'installer."]);
t("comptabilite","Préparer la comptabilité","balance","#8C7A5B",
 "Relevés, factures et notes de frais rangés pour le comptable.",
 "Les indépendants donnent à Claude leurs relevés et factures : il classe, rapproche les paiements, repère ce qui manque et prépare un fichier propre pour le comptable. Les décisions restent au comptable.",
 [["Le rapprochement","Chaque paiement relié à sa facture."],["Les manques","Les factures qui manquent pour le bilan."],["Le fichier","Un tableau propre envoyé au comptable."]],
 "Un tableau des factures de l'année, prêt pour le comptable.",
 ["Rassembler relevés et factures.","Les donner à Claude.","Relire le tableau avant de l'envoyer."]);
t("semaine","Organiser sa semaine","agenda","#7A8F7B",
 "Un planning réaliste à partir de tout ce qu'il y a à faire.",
 "Des pros donnent à Claude leur liste de tâches et leur agenda. Il propose un planning réaliste, place les tâches dans les créneaux libres et prévient quand c'est trop chargé.",
 [["Le planning","Les tâches placées dans les trous de l'agenda."],["Les priorités","Ce qui peut attendre, ce qui ne peut pas."],["L'alerte","« Cette semaine est trop chargée, voici quoi décaler »."]],
 "Un planning de la semaine qui mélange séances, montage et administratif.",
 ["Donner la liste des tâches.","Laisser Claude regarder l'agenda.","Valider avant qu'il ajoute les créneaux."]);
t("annonces","Rédiger annonces et offres","plume","#C8A15A",
 "Offres d'emploi, annonces de stage, appels à partenaires.",
 "Les gérants font rédiger par Claude des annonces claires et attirantes, puis lui donnent les candidatures reçues pour les comparer selon leurs critères.",
 [["L'annonce","Une offre de stage claire et attirante."],["Le tri","Les candidatures comparées selon vos critères."],["Les questions","Les questions à poser en entretien."]],
 "Une annonce pour un assistant photo, et le tri des candidatures.",
 ["Décrire le poste.","Valider l'annonce.","Donner les candidatures à comparer."]);
t("logos","Logos, icônes et dessins","etoiles","#D97757",
 "Des dessins simples et nets, modifiables à l'infini.",
 "Claude dessine des logos simples, des icônes, des pictogrammes et des illustrations nettes à toutes les tailles. Il ne remplace pas un graphiste pour une identité complète, mais il est parfait pour essayer des pistes.",
 [["Les pistes","Dix idées de logo pour un nouvel atelier."],["Les icônes","Une série d'icônes assorties pour un site."],["Les dessins","Les illustrations de cette appli ont été faites ainsi."]],
 "Des pistes de logo pour un nouveau projet, avant de voir un graphiste.",
 ["Décrire le style et le message.","Choisir parmi les pistes.","Faire ajuster couleurs et formes."]);
t("cartes","Cartes et itinéraires","cible","#5B8C9A",
 "Une carte avec vos lieux, vos clients ou votre itinéraire de reportage.",
 "Claude crée des cartes interactives : lieux de reportage, clients par région, itinéraire d'un voyage photo avec les meilleures heures de lumière.",
 [["Le repérage","Les lieux de prise de vue, avec photos et notes."],["Les clients","Où sont vos clients, région par région."],["Le voyage","Un itinéraire avec les levers et couchers du soleil."]],
 "Une carte de repérage de vos lieux de prise de vue préférés.",
 ["Donner la liste des lieux.","Demander une carte.","Ajouter notes et photos."]);
t("jeux","Jeux et expériences interactives","etoiles","#9A6B8F",
 "Des jeux, quiz et expériences pour apprendre ou faire participer.",
 "Des formateurs et des marques font créer par Claude de petits jeux : quiz, mémoire, devinettes. Parfait pour apprendre en s'amusant ou animer une communauté.",
 [["Le quiz photo","Deviner le réglage utilisé sur une photo."],["Le jeu de mémoire","Les termes techniques à associer."],["L'animation","Un jeu à partager avec votre communauté."]],
 "Un quiz « devine le réglage » pour les élèves de l'École.",
 ["Dire le but du jeu.","Tester.","Partager le lien."]);
t("modeles","Modèles de documents","document","#6B7A9A",
 "Conditions de vente, chartes, procédures : des bases solides à faire valider.",
 "Les pros font rédiger par Claude leurs documents de base : conditions générales, charte d'utilisation des photos, procédure interne. Pour le juridique, Claude prépare un bon brouillon à faire valider par un professionnel du droit.",
 [["Les conditions","Conditions générales de vente pour des prestations photo."],["La charte","Ce que le client peut faire des photos livrées."],["La procédure","Les étapes d'une séance, écrites pour une assistante."]],
 "Une charte claire sur l'utilisation des photos livrées aux clients.",
 ["Dire le document voulu.","Donner vos règles.","Faire valider par un pro si c'est juridique."]);
t("audio","Transcrire réunions et interviews","micro","#9A8C5B",
 "Un enregistrement devient un texte, un résumé et une liste d'actions.",
 "Les pros enregistrent leurs réunions, interviews et cours, puis demandent à Claude le texte complet, un résumé, les décisions prises et qui doit faire quoi.",
 [["La réunion","Les décisions et les tâches de chacun."],["L'interview","Le texte complet, prêt à citer."],["Le cours","Une fiche résumé pour les élèves."]],
 "La transcription des interviews vidéo, prête pour les sous-titres.",
 ["Enregistrer.","Donner le fichier à Claude.","Demander texte, résumé ou actions."]);
t("securite","Protéger ses comptes et ses données","cible","#7A8F7B",
 "Repérer les risques et mettre de l'ordre dans sa sécurité.",
 "Les pros demandent à Claude de les aider à sécuriser : vérifier un mail douteux, faire la liste des comptes à protéger, organiser les sauvegardes des photos. Claude ne touche jamais aux mots de passe lui-même.",
 [["Le mail douteux","Les signes d'une arnaque expliqués."],["Les sauvegardes","Un plan pour ne jamais perdre une séance."],["Les comptes","La liste des comptes importants à protéger."]],
 "Un plan de sauvegarde pour ne jamais perdre une séance photo.",
 ["Décrire votre installation.","Demander les risques.","Suivre le plan proposé."]);
t("connecteursplus","Relier de nouveaux outils","liens","#B5655B",
 "Des centaines d'outils peuvent être reliés à Claude.",
 "Au-delà de Gmail ou Canva, Claude se relie à des centaines de services : facturation, gestion de projets, boutiques en ligne, banques d'images. Chaque nouvel outil relié ouvre de nouvelles tâches automatiques.",
 [["La facturation","Créer et suivre les factures."],["La boutique","Suivre les commandes de tirages."],["Les projets","Mettre à jour les tâches de l'équipe."]],
 "Chercher si votre outil de facturation ou de galerie client peut être relié.",
 ["Nommer l'outil que vous utilisez.","Demander à Claude s'il peut s'y relier.","Accepter l'autorisation si c'est le cas."]);
t("relecture","Relire avant d'envoyer","loupe","#C8A15A",
 "Fautes, ton, oublis : une dernière vérification avant tout envoi important.",
 "Les pros font relire par Claude tout ce qui compte : fautes, phrases maladroites, ton trop sec, pièce jointe annoncée mais absente, chiffres incohérents.",
 [["Le devis","Les totaux et les dates vérifiés."],["Le mail délicat","Le ton adouci sans perdre le message."],["Le texte public","Zéro faute avant publication."]],
 "Une relecture de chaque devis et texte public avant l'envoi.",
 ["Donner le texte.","Dire à qui il est destiné.","Accepter ou refuser chaque correction."]);
})();
