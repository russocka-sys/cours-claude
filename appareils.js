// Cours sur les deux appareils d'Anne + ponts entre eux et Claude
// app : 's25' | 'tcl' | 'pont' (visible dans les deux onglets)
(function(){
window.COURS = window.COURS || {};
window.APPAREILS = [];
function cours(app, id, titre, illu, couleur, accroche, chapitres){
  window.APPAREILS.push({ app:app, id:id, titre:titre, illu:illu, couleur:couleur, accroche:accroche });
  window.COURS[id] = chapitres;
}
function sait(textes, titre){ return { type:'marche', titre:titre||'Ce que ça fait', textes:textes }; }
function faire(etapes, titre, textes){ return { type:'etapes', titre:titre||'Comment faire', textes:textes||[], etapes:etapes.map(function(e){ return { titre:e[0], texte:e[1] }; }) }; }
function parler(lignes, titre, textes){ return { type:'conversation', titre:titre||'Exemple avec Claude', textes:textes||[], echanges:lignes.map(function(x,i){ return { qui:i%2?'claude':'vous', texte:x }; }) }; }
function idees(l, titre){ return { type:'astuces', titre:titre||'Exemples d’usage', textes:[], astuces:l }; }
function limites(l){ return { type:'limites', titre:'Limites', textes:[], astuces:l }; }
function essai(texte, phrase){ return { type:'exercice', titre:'À vous de jouer', textes:[texte], phrase:phrase }; }
// chaine : [appareil, action] ; voir : ids d'autres cours
function pont(chaine, voir, textes){ return { type:'pont', titre:'Le pont', textes:textes||[], chaine:chaine, voir:voir||[] }; }
var TEL='S25 Ultra', TAB='Tablette TCL', CL='Claude', PC='Ordinateur';

/* ===================== S25 ULTRA ===================== */

cours('s25','s25-stylet','Le stylet S Pen','plume','#4F7A6B',
 'Écrire écran éteint, entourer, traduire, annoter.', [
 sait(['Sortir le stylet ouvre un menu de raccourcis : **Air Command**.',
  '**Créer une note** : une note manuscrite tout de suite.',
  '**Sélection IA** : entourer une zone de l’écran pour la copier, l’enregistrer ou en extraire le texte.',
  '**Écrire sur l’écran** : capture l’écran et permet de dessiner dessus.',
  '**Traduire** : survoler un mot avec la pointe pour voir sa traduction.',
  '**Loupe** : agrandir une zone survolée.']),
 faire([['Ouvrir le menu','Sortir le stylet. Ou approcher la pointe de l’écran et appuyer sur le bouton du stylet.'],
  ['Ajouter un raccourci','Descendre en bas du menu, toucher **+ Ajouter**, choisir une appli. Claude peut y être ajouté comme les autres applis.'],
  ['Retirer un raccourci','Appui long dessus, puis le glisser vers « Supprimer ».']],'Le menu du stylet'),
 faire([['Activer','Paramètres > Fonctions avancées > S Pen > **Mémo écran éteint**.'],
  ['Écrire','Téléphone verrouillé, écran noir : sortir le stylet et écrire.'],
  ['Garder','Toucher **Enregistrer** : la note va dans Samsung Notes. On peut aussi l’épingler sur l’écran de veille.']],'Écrire écran éteint'),
 faire([['Activer','Paramètres > Fonctions avancées > S Pen > **S Pen vers texte**.'],
  ['Écrire à la main dans un champ','Dans un message, une recherche ou Claude, écrire directement dans la zone de texte : l’écriture devient du texte tapé.']],'Écrire au stylet dans toutes les applis'),
 idees(['Entourer un visuel sur Instagram, l’enregistrer, l’envoyer à Claude pour analyse.',
  'Noter un numéro de plaque ou un nom, écran éteint.',
  'Capturer une maquette de site, entourer ce qui ne va pas, envoyer l’image à Claude : il voit l’annotation.',
  'Signer un PDF ou annoter un devis.']),
 pont([[TEL,'**Écrire sur l’écran** : entourer le défaut sur la capture.'],[CL,'Reçoit l’image annotée et corrige l’endroit entouré.'],[TEL,'Vérifier le résultat, annoter de nouveau si besoin.']],['critique','tcl-stylet']),
 limites(['Le stylet du S25 Ultra n’a pas de Bluetooth : il ne déclenche pas l’appareil photo à distance.',
  'Une coque aimantée peut gêner le stylet.',
  'Le stylet du S25 Ultra n’est pas prévu pour la tablette TCL : elle demande son propre stylet.']),
 essai('Capturez une page d’une de vos applis, entourez un détail à changer, puis envoyez l’image à Claude.','Voici une capture annotée. Corrige uniquement ce que j’ai entouré et dis-moi ce que tu as changé.')
]);

cours('s25','s25-notes','Samsung Notes','document','#8A6FA8',
 'Notes manuscrites, résumé, mise en forme, export en Word ou PDF.', [
 sait(['Samsung Notes mélange écriture à la main, texte, photos, PDF et enregistrement audio.',
  '**Assistant de notes** met en forme, résume, corrige l’orthographe et traduit une note.',
  'L’export sort la note en **PDF, Word, PowerPoint, image ou texte**. C’est ce fichier qu’on donne à Claude.']),
 faire([['Ouvrir la note','Elle doit contenir entre 200 et 4 000 caractères.'],
  ['Toucher l’icône Assistant de notes','Choisir **Mise en forme**, **Résumer**, **Orthographe** ou **Traduire**.'],
  ['Choisir le résultat','Copier, remplacer le texte, ou l’ajouter à la note.']],'Mettre une note au propre'),
 faire([['Ouvrir la note','Toucher les trois points.'],['Partager','Choisir PDF, Word ou Texte.'],['Choisir Claude','Dans la liste de partage. Écrire la demande et envoyer.']],'Envoyer une note à Claude'),
 faire([['Lancer l’enregistrement','Dans une note, toucher le trombone ou le micro, puis enregistrer.'],['Écrire pendant ce temps','Quelques mots-clés suffisent.'],['Transcrire','Dans le menu de l’enregistrement : **Voix en texte**, puis **Résumé**.']],'Noter et enregistrer en même temps'),
 parler(['[Note exportée en PDF] Mes notes à la main du rendez-vous de ce matin. Fais-en un compte rendu.','Compte rendu prêt : demande du client, budget, dates, questions en attente. Deux mots illisibles : ligne 4 et ligne 11.','Ligne 4 : « église ». Ligne 11 : « acompte ».','Corrigé. Je peux aussi préparer le mail de confirmation.']),
 pont([[TEL,'Note manuscrite exportée en PDF.'],[CL,'La transforme en compte rendu, devis ou liste de tâches.'],[TAB,'Relire le document en mode papier.']],['documents','vieilleecriture','tcl-stylet']),
 limites(['L’Assistant de notes demande un compte Samsung et Internet.','Un PDF traduit à l’écran ne s’enregistre pas traduit. Pour garder la traduction, passer par Claude.','Samsung Notes se synchronise avec le compte Samsung. Sur la tablette TCL, passer par un export ou par Google Drive.']),
 essai('Exportez une note manuscrite en PDF et partagez-la avec Claude.','Voici mes notes manuscrites. Recopie-les au propre, signale les mots illisibles sans les deviner, puis liste les tâches à faire.')
]);

cours('s25','s25-dictaphone','Le dictaphone qui transcrit','micro','#B5655B',
 'Enregistrer, transcrire, résumer, puis donner le texte à Claude.', [
 sait(['L’appli **Enregistreur vocal** transforme un enregistrement en texte et le résume.','Claude ne lit pas directement un fichier audio dans une conversation : la transcription lui donne le contenu sous forme de texte.']),
 faire([['Activer une fois','Paramètres > Galaxy AI > **Assistant de transcription**. Télécharger le français.'],['Enregistrer','Poser le téléphone près de la personne qui parle.'],['Transcrire','Ouvrir l’enregistrement, toucher **Transcrire**.'],['Copier','Toucher **Copier** ou **Partager**, puis choisir Claude.']]),
 parler(['[Transcription collée] Interview d’une mariée, 25 minutes. Sors les 5 phrases les plus fortes, mot pour mot.','5 phrases citées telles quelles, avec leur place dans l’interview. Deux phrases se répètent, j’ai gardé la plus courte.','Propose un ordre pour un film de 3 minutes.','Ordre proposé : ouverture sur la phrase 3, puis 1, 5, 2, et 4 pour la fin.']),
 idees(['Interview pour un film : repérer les passages avant d’ouvrir DaVinci.','Idées dictées en voiture à l’arrêt : Claude les classe par projet.','Cours donné à un élève : Claude en fait une fiche.','Réunion : décisions, responsable, date.']),
 pont([[TEL,'Enregistrer et transcrire.'],[CL,'Trier, résumer, rédiger.'],[TAB,'Annoter le texte en mode papier.']],['audio','tcl-reunion','s25-son']),
 limites(['Prévenir toutes les personnes et obtenir leur accord avant d’enregistrer. En France, enregistrer des paroles privées sans accord est interdit.','Les noms propres sont souvent mal transcrits : donner la liste des noms à Claude.','La reconnaissance capte surtout la personne la plus proche du micro.']),
 essai('Dictez trois minutes d’idées sur un projet, transcrivez, collez le texte dans Claude.','Voici une transcription automatique. Corrige les mots mal reconnus d’après le contexte, sans changer le sens, puis classe les idées par projet.')
]);

cours('s25','s25-photo','La photo en mode pro','photo','#C2803D',
 'Mode Pro, Expert RAW, réglages et raccourcis.', [
 sait(['**Mode Pro** : ISO, vitesse, mise au point et balance des blancs à la main.','**Expert RAW** : fichier RAW à développer dans Lightroom ou un autre logiciel. Garde plus de détails dans le ciel et les ombres.','**Résolution** : 12, 50 ou 200 Mpx. 200 Mpx pour recadrer un sujet immobile en plein jour.']),
 faire([['Ouvrir vite','Deux appuis sur le bouton latéral. Réglage : Paramètres > Fonctions avancées > Bouton latéral.'],['Trouver les modes','Appareil photo > **Plus** > Pro ou Expert RAW. Expert RAW demande un téléchargement la première fois.'],['Mettre un mode en bas','Plus > Modifier, puis glisser le mode dans la barre du bas.'],['Choisir le format','Appareil photo > Paramètres > Options d’image avancées : RAW, JPEG ou les deux.']]),
 idees(['Intérieur d’église : trépied ou appui, ISO bas, vitesse lente, balance des blancs fixe.','Enfants qui bougent : vitesse à 1/250 ou plus rapide, ISO automatique.','Fenêtre dans le cadre : RAW, exposer pour la fenêtre, remonter les ombres ensuite.','Repérage de lieu : une photo grand-angle, une au 3x, une au 5x depuis le même point.','Montrer la paume de la main pour déclencher sans toucher le téléphone.'],'Réglages par situation'),
 parler(['[Photo du lieu] Cérémonie ici à 16 h en juin, avec mon S25 Ultra. Quels réglages ?','Fenêtres à gauche, fond sombre. Mode Pro : ISO 400, 1/125 s, balance des blancs fixe. Placer le couple face aux fenêtres. Point de départ à vérifier sur place.','Et s’il pleut ?','ISO 800, 1/100 s, se rapprocher des fenêtres. Garder le RAW pour rattraper les ombres.']),
 pont([[TEL,'Photo de repérage prise sur place.'],[CL,'Analyse la lumière, propose des réglages et une liste de plans.'],[TAB,'Liste de plans affichée et cochée au stylet pendant la séance.']],['critique','photoquestion','tcl-couleurs']),
 limites(['Claude reçoit une image réduite : il juge la lumière et le cadre, pas la netteté au pixel près.','200 Mpx : fichiers lourds, moins bon en faible lumière.','Un fichier RAW s’envoie à Claude après export en JPEG.']),
 essai('Prenez la même scène en mode Photo et en mode Pro, puis envoyez les deux à Claude.','Compare ces deux photos : exposition, couleurs, contraste. Dis laquelle est la plus facile à retoucher et pourquoi.')
]);

cours('s25','s25-video','Filmer en Log pour DaVinci','camera','#3F6C8F',
 'Le format Log du S25 Ultra, étalonné dans DaVinci Resolve.', [
 sait(['Le **Log** enregistre une image grise et plate. Elle garde plus d’informations dans les ombres et les hautes lumières.','L’image se colore ensuite à l’étalonnage dans DaVinci.','Usage : deuxième caméra, coulisses, plans discrets à raccorder avec une vraie caméra.']),
 faire([['Activer','Appareil photo > Paramètres > Options vidéo avancées > **Log**.'],['Ouvrir','Appareil photo > Plus > **Vidéo Pro**.'],['Toucher LOG','En haut à droite de l’écran.'],['Fixer','Vitesse au double du nombre d’images (1/50 pour 25 images par seconde), balance des blancs fixe, mise au point verrouillée.'],['Filmer','Une carte grise ou une feuille blanche au début de chaque lumière différente.']]),
 faire([['Copier les fichiers','Par câble USB vers l’ordinateur. Éviter WhatsApp : il compresse la vidéo.'],['Ouvrir DaVinci','Mettre les plans dans le projet.'],['Demander à Claude','Il peut piloter DaVinci : placer la conversion Log vers Rec.709 sur les plans du téléphone.'],['Raccorder','Donner à Claude le plan modèle à imiter.']],'Sur l’ordinateur'),
 idees(['25 images par seconde pour raccorder avec une caméra réglée en 25p.','Filtre ND si la lumière est trop forte pour rester à 1/50.','Son : micro externe ou enregistreur séparé, puis synchronisation dans DaVinci.','Plan fixe sur trépied pour les discours, à garder comme plan de secours.'],'Astuces de tournage'),
 pont([[TEL,'Filmer en Log.'],[PC,'Claude pilote DaVinci : conversion, raccord, montage.'],[TAB,'Lire le découpage et cocher les plans tournés.']],['video','pont-tournage','s25-son']),
 limites(['Le Log fonctionne seulement en Vidéo Pro.','Fichiers très lourds : vérifier la place libre avant un mariage.','Peu utile en basse lumière : le bruit devient visible à l’étalonnage.']),
 essai('Filmez 10 secondes en Log et 10 secondes en vidéo normale, même endroit, puis importez les deux dans DaVinci.','Dans le projet DaVinci ouvert, raccorde le plan du S25 Ultra en Log sur le plan modèle de la timeline actuelle, sans changer les autres plans.')
]);

cours('s25','s25-retouche','Effacer et modifier dans une photo','etoiles','#A5577D',
 'Assistant photo : effacer un passant, déplacer un sujet, compléter un bord.', [
 sait(['**Assistant photo** se trouve dans la Galerie.','Il efface un objet, déplace ou agrandit un sujet, ajoute un élément décrit par écrit, applique un style.']),
 faire([['Ouvrir la photo','Galerie > crayon **Modifier** > icône **Assistant photo** (étoiles).'],['Effacer','Entourer l’objet, puis **Effacer**.'],['Déplacer','Appui long sur le sujet, le glisser, puis **Générer**.'],['Enregistrer','**Enregistrer comme copie** pour garder l’original.']]),
 idees(['Poubelle ou panneau derrière un portrait : effacer.','Photo de repérage : effacer les voitures pour présenter un lieu.','Publication Instagram : agrandir le fond pour passer en vertical.']),
 pont([[CL,'Regarde la photo et liste ce qui distrait l’œil.'],[TEL,'Assistant photo efface les éléments listés.'],[CL,'Compare avant et après.']],['critique','canva','tcl-couleurs']),
 limites(['Image de sortie limitée à 12 Mpx : pas pour un grand tirage.','Un filigrane signale l’IA sur l’image.','Compte Samsung et Internet nécessaires.','Concours photo : lire le règlement, beaucoup refusent les images modifiées par IA.','Claude analyse les photos. Il ne retouche pas la photo elle-même comme la Galerie.']),
 essai('Envoyez un portrait à Claude avant de le retoucher.','Regarde cette photo. Liste les éléments du décor qui attirent l’œil à la place du sujet, du plus gênant au moins gênant.')
]);

cours('s25','s25-son','Nettoyer le son d’une vidéo','bulle','#5E7F3E',
 'Gomme audio : baisser le vent, la foule ou la musique.', [
 sait(['La **Gomme audio** sépare les sons d’une vidéo : voix, musique, vent, foule, bruit.','Chaque son a son propre curseur.']),
 faire([['Ouvrir la vidéo','Galerie > **Modifier** > icône haut-parleur.'],['Toucher Gomme audio','Le téléphone analyse le son.'],['Régler','**Auto**, ou curseur par type de son.'],['Comparer','Écouter l’original, puis **Enregistrer comme copie**.']]),
 idees(['Discours en extérieur : baisser le vent.','Témoignage filmé dans un café : baisser la foule, garder la voix.','Enregistrement à transcrire : nettoyer avant, la transcription a moins d’erreurs.','Fonctionne aussi dans l’Enregistreur vocal.']),
 pont([[TEL,'Gomme audio sur l’enregistrement, puis transcription.'],[CL,'Reçoit un texte plus juste, écrit les sous-titres.'],[PC,'Sous-titres importés dans DaVinci.']],['audio','s25-dictaphone','video']),
 limites(['Un réglage trop fort donne une voix métallique.','Pour un film livré à un client, nettoyer dans DaVinci Resolve Studio (Voice Isolation) : réglage plus fin.']),
 essai('Nettoyez une vidéo bruyante, transcrivez-la, puis demandez les sous-titres.','Voici la transcription avec les temps. Écris les sous-titres au format SRT, deux lignes maximum, sans changer les mots.')
]);

cours('s25','s25-capture','Captures et Entourer pour chercher','loupe','#3E8279',
 'Copier un texte dans une image, capturer une page entière, chercher un objet.', [
 sait(['**Entourer pour chercher** : trouver un objet, un lieu ou un texte affiché à l’écran, sans quitter l’appli.','**Capture défilante** : une page entière dans une seule image.','**Extraction de texte** : copier le texte d’une photo ou d’une affiche.']),
 faire([['Lancer','Appui long sur le bouton Accueil, ou sur la barre du bas.'],['Entourer','Au doigt ou au stylet.'],['Traduire','Toucher l’icône de traduction : tout l’écran est traduit.']],'Entourer pour chercher'),
 faire([['Capturer','Volume bas + bouton latéral, en même temps.'],['Prolonger','Toucher les **flèches vers le bas** jusqu’à la fin de la page.'],['Partager','Toucher **Partager** > Claude.']],'Capture d’une page entière'),
 idees(['Conversation WhatsApp longue : capture défilante, puis Claude résume.','Erreur sur un site : capture, Claude explique.','Robe, meuble ou décor vu sur Instagram : l’entourer pour trouver la marque.','Affiche photographiée : extraire le texte et demander à Claude de créer l’événement dans l’agenda.']),
 parler(['[Capture d’un formulaire en ligne] Je ne comprends pas la case 7.','Case 7 : votre régime fiscal. L’information figure sur votre dernier avis d’imposition, ligne « revenus professionnels ».']),
 pont([[TEL,'Capture ou texte extrait.'],[CL,'Explique, résume ou crée le document demandé.'],[TAB,'Lire la réponse longue en mode papier.']],['photoquestion','administratif','tcl-texte']),
 limites(['Une très longue capture perd en netteté : en faire deux.','Masquer les mots de passe et numéros de carte avant d’envoyer une capture.','Capture d’une conversation : elle contient aussi les messages des autres.']),
 essai('Faites une capture défilante d’un article et partagez-la avec Claude.','Résume cette page en 5 faits. Signale ce qui est une opinion.')
]);

cours('s25','s25-bouton','Ouvrir Claude d’un geste','cible','#D97757',
 'Bouton latéral, menu du stylet, volet latéral, écran d’accueil.', [
 sait(['Le **bouton latéral** peut ouvrir une appli en deux appuis.','Le **volet latéral** garde des applis à portée du pouce, par-dessus l’appli en cours.','Un **widget** Claude peut se placer sur l’écran d’accueil.']),
 faire([['Ouvrir le réglage','Paramètres > Fonctions avancées > **Bouton latéral**.'],['Double appui','Activer, puis choisir **Ouvrir une appli** > Claude.'],['Garder l’appareil photo','Il reste accessible sur l’écran verrouillé, en glissant depuis son icône.']],'Deux appuis = Claude'),
 faire([['Activer','Paramètres > Écran > **Volets latéraux**.'],['Ajouter','Glisser depuis le bord droit, toucher le crayon, ajouter Claude, l’Enregistreur vocal et Samsung Notes.'],['Ouvrir en petite fenêtre','Glisser l’icône de Claude du volet vers le centre de l’écran.']],'Claude par-dessus une autre appli'),
 faire([['Regarder si c’est proposé','Paramètres > Applications > Choisir les applis par défaut > **Appli d’assistant numérique**.'],['Choisir','Si Claude apparaît dans la liste, il peut remplacer l’assistant de l’appui long. S’il n’y est pas, utiliser le double appui.']],'L’appui long',['Non confirmé dans l’aide de Claude : à vérifier sur votre téléphone.']),
 pont([[TEL,'Deux appuis : Claude s’ouvre. Dicter la demande.'],[CL,'Répond et garde la conversation sur votre compte.'],[TAB,'Ouvrir la même conversation et la continuer.']],['voix','widget','tcl-touche']),
 limites(['Le double appui ne garde qu’une action : appareil photo ou Claude.']),
 essai('Réglez le double appui, puis dictez votre première demande.','Voici ce que j’ai en tête, dans le désordre. Classe en trois listes : à faire aujourd’hui, à faire cette semaine, idées.')
]);

cours('s25','s25-routines','Le téléphone qui se règle seul','horloge','#6B6FB0',
 'Modes et routines : si ceci se passe, faire cela.', [
 sait(['**Modes et routines** déclenche des actions du téléphone selon l’heure, le lieu, une appli ouverte ou un appareil connecté.','Actions possibles : son, luminosité, ne pas déranger, ouvrir une appli, économie d’énergie, fond d’écran.','Une routine règle le téléphone. Une **tâche planifiée** de Claude fait un travail (mails, recherche). Les deux se complètent.']),
 faire([['Ouvrir','Paramètres > **Modes et routines** > Routines > **+**.'],['Si','Choisir la condition : 8 h, arrivée au studio, ouverture d’une appli.'],['Alors','Choisir une ou plusieurs actions.'],['Enregistrer','Donner un nom clair.']]),
 idees(['**Tournage** — Si : mode lancé à la main. Alors : ne pas déranger, luminosité au maximum, écran allumé 10 minutes.','**Messe** — Si : lieu = église. Alors : silencieux.','**Lecture du matin** — Si : 8 h 05. Alors : ouvrir Claude, pour lire le point mails préparé à 8 h.','**Montage** — Si : connexion au Wi-Fi du studio. Alors : ne pas déranger sauf favoris.','**Nuit** — Si : 22 h 30. Alors : écran en noir et blanc, silencieux.'],'5 routines prêtes à copier'),
 pont([[CL,'8 h : la tâche planifiée trie les mails.'],[TEL,'8 h 05 : la routine ouvre Claude.'],[TAB,'Les textes longs se lisent en mode papier.']],['routines','mails','semaine']),
 limites(['Une routine ouvre Claude mais ne lui envoie pas de demande.','Les routines par lieu demandent la localisation permanente.','La tâche planifiée qui tourne sur l’ordinateur exige qu’il soit allumé.']),
 essai('Créez la routine « Tournage ».','Voici mes journées types : studio, tournage, maison. Propose 5 routines Samsung « Si… Alors… », avec les actions exactes à choisir.')
]);

cours('s25','s25-ecrans','Deux applis, grand écran et partage','ecran','#3F6C8F',
 'Écran partagé, DeX, Lien avec Windows, Quick Share.', [
 sait(['**Écran partagé** : deux applis l’une au-dessus de l’autre.','**DeX** : le téléphone affiche un bureau d’ordinateur sur une télévision ou un écran.','**Lien avec Windows** : notifications, messages et photos du téléphone sur l’ordinateur.','**Quick Share** : envoi de fichiers sans câble vers une tablette Android ou un PC.']),
 faire([['Ouvrir les applis récentes','Toucher l’icône de l’appli en haut de sa vignette.'],['Écran partagé','Choisir **Ouvrir en écran partagé**, puis la deuxième appli.'],['Garder la paire','Toucher les trois points au milieu, puis l’étoile : la paire se range dans le volet latéral.']],'Écran partagé'),
 faire([['Brancher ou connecter','Câble USB-C vers HDMI, ou télévision compatible sans fil.'],['Lancer','Volet des réglages rapides > **DeX**.'],['Piloter','Le téléphone sert de souris. Un clavier Bluetooth fonctionne aussi.']],'DeX : présenter à un client'),
 faire([['Sur le téléphone','Réglages rapides > **Lien avec Windows**.'],['Sur l’ordinateur','Ouvrir **Mobile connecté** et scanner le code affiché.'],['Utiliser','Glisser les photos récentes du téléphone dans un dossier.']],'Le téléphone sur l’ordinateur'),
 idees(['Claude en haut, Instagram en bas : lire un message et préparer la réponse.','Claude en haut, Samsung Notes en bas : copier un résumé.','DeX sur la télévision : galerie d’un mariage montrée au couple.','Photos du téléphone reçues sur l’ordinateur, puis classées par Claude dans le bon dossier.']),
 pont([[TEL,'Quick Share : envoyer le fichier.'],[TAB,'Accepter la réception.'],[CL,'Lit le fichier ouvert depuis l’un ou l’autre appareil.']],['ordinateur','distance','pont-fichiers']),
 limites(['DeX demande une télévision, un écran compatible ou un adaptateur.','Certaines applis refusent l’écran partagé.']),
 essai('Créez la paire Claude + Samsung Notes et gardez-la dans le volet.','Je vais coller des notes au fur et à mesure. Garde un résumé à jour, 10 lignes maximum, et réécris-le à chaque ajout.')
]);

cours('s25','s25-claude','Ce que Claude fait dans le téléphone','appli','#D97757',
 'Messages, mails, réveils, agenda, cartes.', [
 sait(['Claude sur Android peut agir avec les applis du téléphone.','**Messages** : préparer un SMS ou un WhatsApp, à relire puis envoyer.','**Mails** : ouvrir un mail déjà rempli.','**Horloge** : créer un réveil ou un minuteur.','**Agenda** : lire les disponibilités, créer un rendez-vous.','**Cartes** : afficher un lieu.']),
 faire([['Demander simplement','« Mets un réveil à 6 h 15 demain. »'],['Accepter l’autorisation','Elle s’affiche la première fois.'],['Vérifier','Relire le message ou le rendez-vous avant de valider.'],['Changer d’avis','Paramètres > Applications > Claude > **Autorisations**.']]),
 parler(['[Photo d’un faire-part] Ajoute le mariage à mon agenda.','Samedi 12 juin, 15 h, église Saint-Martin. Je prépare l’événement : à valider.','Mets aussi un réveil à 7 h ce jour-là et prépare un WhatsApp à Marie pour confirmer.','Le réveil Android ne porte pas de date lointaine : je propose une alerte dans l’agenda à 7 h. Message WhatsApp prêt à relire.']),
 pont([[TEL,'Photo d’une affiche ou d’un faire-part.'],[CL,'Lit la date et le lieu, prépare le rendez-vous.'],[TAB,'L’agenda Google affiche le même rendez-vous.']],['photoquestion','voix','google','s25-bouton']),
 limites(['Pas de **rappels** sur Android : utiliser l’agenda.','Claude ne lit pas les contacts : donner le nom, puis choisir la personne.','En mode vocal : réveils et minuteurs seulement, pas les messages ni l’agenda.','La lecture des données de santé est réservée aux États-Unis.']),
 essai('Photographiez un document qui contient une date.','Lis ce document. Prépare l’événement dans mon agenda avec le lieu et une alerte la veille. Demande-moi si une information manque.')
]);

/* ===================== TABLETTE TCL ===================== */

cours('tcl','tcl-ecran','Les trois écrans de la tablette','oeil','#4F7A6B',
 'Couleur normale, papier couleur, papier encre : lequel pour quoi.', [
 sait(['L’écran est mat, sans reflet, avec trois affichages.','**Normal** : toutes les couleurs. Vidéo, Internet, Canva.','**Papier couleur** : teintes chaudes et adoucies. Magazines, cours illustrés, BD.','**Papier encre** : noir et blanc, rendu de liseuse. Livres et textes longs.']),
 faire([['Appuyer sur la touche NXTPAPER','Bouton physique sur le côté de la tablette.'],['Choisir','Normal, Papier couleur ou Papier encre.'],['Régler le confort','Paramètres > rubrique NXTPAPER ou Affichage : confort automatique ou personnalisé.']]),
 idees(['Livre ou PDF : **Papier encre**.','Réponse longue de Claude : **Papier encre**.','Cours Claude et fiches illustrées : **Papier couleur**.','Film, Instagram, Canva : **Normal**.','Choix de photos avec un client : **Normal**, confort automatique coupé.'],'Quel écran pour quoi'),
 pont([[CL,'Écrit un document long : dossier, cours, synthèse.'],[TAB,'Papier encre : lecture sans reflet.'],[TEL,'Noter les corrections à dicter à Claude.']],['documents','livre','pont-relire']),
 limites(['Ce n’est pas une vraie encre électronique : l’écran reste éclairé et consomme de la batterie.','En plein soleil, l’écran reste difficile à lire.','Le mode papier change les couleurs : ne pas juger une photo dedans.']),
 essai('Ouvrez une longue réponse de Claude sur la tablette et passez en Papier encre.','Prépare une version à lire sur tablette : titres courts, paragraphes de 4 lignes maximum, sans tableau large.')
]);

cours('tcl','tcl-touche','La touche NXTPAPER','cible','#C2803D',
 'Trois raccourcis sur un seul bouton.', [
 sait(['La touche reconnaît **un appui**, **deux appuis** et **un appui long**.','Chaque geste peut lancer un affichage, une appli, un raccourci ou un outil d’IA.']),
 faire([['Ouvrir le réglage','Dans Paramètres, chercher « NXTPAPER » ou « touche » avec la loupe.'],['Un appui','Changer d’affichage.'],['Deux appuis','Ouvrir une appli : Claude.'],['Appui long','Un outil d’IA ou une deuxième appli : la liseuse.']]),
 idees(['**Lecture** : un appui = papier encre, deux appuis = liseuse.','**Travail** : un appui = affichage, deux appuis = Claude, appui long = mémo vocal.','**Cours de langue** : deux appuis = Polski.'],'Trois réglages possibles'),
 pont([[TEL,'Double appui sur le bouton latéral = Claude.'],[TAB,'Double appui sur la touche NXTPAPER = Claude.'],[CL,'Même geste, même compte, mêmes conversations.']],['s25-bouton','tcl-claude']),
 limites(['TCL ne publie pas le chemin exact du menu : passer par la recherche des Paramètres.']),
 essai('Réglez deux appuis sur Claude.','Je suis sur ma tablette. Reprends notre dernière conversation sur mon projet et liste ce qui reste à faire.')
]);

cours('tcl','tcl-stylet','Écrire et annoter sur la tablette','plume','#8A6FA8',
 'Stylet, écriture transformée en texte, PDF annotés.', [
 sait(['La surface mate freine légèrement la pointe : sensation proche du papier.','La tablette reconnaît **4 096 niveaux de pression** avec un stylet actif TCL.','L’écriture à la main devient du texte dans toutes les applis.']),
 faire([['Prendre le bon stylet','Stylet actif TCL (T-Pen), vendu séparément. Vérifier « compatible NXTPAPER 11 Plus » avant l’achat.'],['Écrire dans un champ','Toucher la zone de texte avec la pointe et écrire.'],['Annoter un PDF','Ouvrir le PDF dans une appli d’annotation, écrire, enregistrer une copie.'],['Envoyer','Partager > Claude.']]),
 parler(['[PDF annoté] J’ai corrigé mon cours à la main. Reporte mes corrections dans le texte.','14 corrections reportées. Page 3, une flèche sans destination claire : le paragraphe va avant ou après l’exemple ?','Après l’exemple.','Déplacé. Version propre prête, avec la liste des 14 changements.']),
 idees(['Corriger un chapitre à la main, Claude reporte les corrections.','Dessiner un croquis d’appli, Claude la fabrique.','Dessiner un plan de lumière, Claude le met au propre.','Remplir et signer un document.']),
 pont([[TAB,'Croquis ou corrections à la main.'],[CL,'Transforme en appli, page ou texte propre.'],[TEL,'Tester l’appli sur le téléphone.']],['applis','schemas','livre','s25-stylet']),
 limites(['Le S Pen du téléphone n’est pas prévu pour cette tablette, et inversement.','Une écriture serrée se lit mal : écrire grand, à l’encre noire.']),
 essai('Dessinez un écran d’appli à la main et envoyez-le à Claude.','Voici le croquis d’un écran d’appli. Décris ce que tu comprends de chaque zone avant de fabriquer quoi que ce soit.')
]);

cours('tcl','tcl-reunion','Le mémo vocal intelligent','micro','#B5655B',
 'Compte rendu, carte d’idées et liste de tâches depuis un enregistrement.', [
 sait(['**Smart Voice Memo** enregistre puis produit un compte rendu, une carte d’idées, une liste de tâches et un résumé.','La tablette a deux micros.']),
 faire([['Se connecter une fois','Les outils d’IA demandent un compte TCL et Internet.'],['Enregistrer','Tablette à plat, au milieu de la table.'],['Choisir le résultat','Compte rendu, carte d’idées, tâches ou résumé.'],['Partager le texte avec Claude','Pour rédiger le mail, le devis ou la fiche projet.']]),
 idees(['Rendez-vous de mariage : horaires, noms, demandes précises.','Cours particulier : fiche de révision pour l’élève.','Réunion d’association : décisions et tâches par personne.']),
 {type:'marche',titre:'Tablette ou téléphone ?',textes:['**Tablette** : compte rendu et carte d’idées tout prêts, autour d’une table.','**S25 Ultra** : interview, déplacement, bruit autour (Gomme audio).','**Claude** : rédaction finale, à partir du texte de l’un ou de l’autre.']},
 pont([[TAB,'Enregistre et résume le rendez-vous.'],[CL,'Rédige le devis, le planning ou le mail.'],[TEL,'Relire et envoyer.']],['audio','s25-dictaphone','pont-client']),
 limites(['Obtenir l’accord de toutes les personnes avant d’enregistrer.','L’enregistrement passe par les services en ligne de TCL : éviter les sujets confidentiels et les témoignages.','Vérifier noms, dates et montants.']),
 essai('Enregistrez-vous 5 minutes en décrivant un projet, puis partagez le texte avec Claude.','Voici le résumé automatique d’un rendez-vous. Sépare ce qui est décidé, ce qui est à confirmer et ce qui manque pour faire un devis.')
]);

cours('tcl','tcl-texte','Traduire, résumer, sous-titrer','bulle','#3E8279',
 'Les outils d’IA de la tablette, sur n’importe quel texte ou vidéo.', [
 sait(['**Assistant de texte** : traduire, réécrire ou résumer un texte sélectionné.','**Aide à la rédaction** : proposer un mail ou une invitation.','**Traducteur** : texte, image et voix.','**Sous-titres en direct** : sur les vidéos, l’audio et les réunions, dans plusieurs langues.']),
 faire([['Sélectionner','Appui long sur un mot, étendre la sélection.'],['Choisir l’action','Traduire, résumer ou réécrire.'],['Copier','Coller dans Claude pour aller plus loin.']],'Sur un texte'),
 faire([['Lancer','Depuis la barre latérale ou les réglages rapides : Sous-titres.'],['Choisir les langues','Langue de la vidéo, puis langue affichée.'],['Regarder','Les sous-titres s’affichent par-dessus la vidéo.']],'Sur une vidéo'),
 {type:'marche',titre:'Outil TCL ou Claude ?',textes:['**Outil TCL** : un mot, une phrase, une vidéo en cours. Résultat immédiat.','**Claude** : un document entier, un ton à respecter, une question sur le texte, une nuance de langue.']},
 idees(['Vidéo en polonais avec sous-titres français, puis Polski pour travailler les mots.','Article en anglais : résumé TCL pour trier, Claude pour les articles gardés.','Menu ou panneau photographié : traduction d’image.']),
 pont([[TAB,'Sous-titres en direct sur une vidéo polonaise.'],[CL,'Explique les phrases copiées : sens, grammaire, registre.'],[TEL,'Polski : répéter à voix haute avec le micro.']],['traduire','pont-langues','s25-capture']),
 limites(['Compte TCL et Internet nécessaires.','Breton : pas confirmé dans les langues proposées.','Les textes passent par les services en ligne de TCL.']),
 essai('Regardez 3 minutes de vidéo en polonais avec sous-titres et copiez 5 phrases.','Voici 5 phrases polonaises entendues dans une vidéo. Donne le sens, le mot à mot, le registre, et une variante féminine si elle existe.')
]);

cours('tcl','tcl-claude','Claude sur grand écran','ecran','#D97757',
 'Relire, comparer, suivre un travail en cours.', [
 sait(['Même compte que sur le téléphone : les conversations sont les mêmes.','Le grand écran sert à lire les documents, les tableaux et les pages créées par Claude.','L’onglet **Code** permet de suivre un travail lancé sur l’ordinateur.']),
 faire([['Installer','Play Store > Claude, avec le compte du téléphone.'],['Tourner la tablette','À l’horizontale pour les tableaux, à la verticale pour lire.'],['Deux applis','Applis récentes > icône de l’appli > **Écran partagé**, si l’option apparaît.'],['Lire','Touche NXTPAPER > Papier encre.']]),
 idees(['Document à gauche, Claude à droite : poser des questions pendant la lecture.','Suivre un montage DaVinci lancé sur l’ordinateur et répondre aux questions de Claude.','Montrer à un client une page créée par Claude.','Lire Cours Claude en Papier couleur.']),
 parler(['[Contrat en PDF] Explique les articles 4 à 7 pendant que je les lis.','Article 4 : acompte de 30 %, non remboursé en cas d’annulation. Article 5 : livraison sous 8 semaines. Article 6 : droits d’image. Article 7 : pénalités de retard.','L’article 6, je peux publier les photos ?','Le texte autorise votre site, pas la publicité payante. Pour un point qui engage votre responsabilité, faire relire par un juriste.']),
 pont([[PC,'Claude travaille : montage, fichiers, site.'],[TAB,'Suivre et relire dans l’onglet Code.'],[TEL,'Donner l’accord en déplacement.']],['distance','documents','s25-ecrans']),
 limites(['La tablette n’a pas de carte SIM : Wi-Fi ou partage de connexion du téléphone.','Processeur moyen : garder peu d’applis ouvertes.','Le travail sur l’ordinateur s’arrête si l’ordinateur s’éteint.']),
 essai('Ouvrez un PDF dans Claude sur la tablette.','Je lis ce document en même temps que toi. Réponds en 3 lignes maximum et cite la page à chaque fois.')
]);

cours('tcl','tcl-lecture','Lire et retenir','cerveau','#5E7F3E',
 'Livres, PDF, fiches et questions de révision.', [
 sait(['Papier encre + format 11,5 pouces : une page de PDF tient en entier sans zoom.','Claude prépare les fiches et les questions. La tablette sert à lire et annoter.']),
 faire([['Mettre le livre ou le PDF sur la tablette','Google Drive, câble ou Quick Share.'],['Lire en Papier encre','Surligner au stylet ou au doigt.'],['Exporter les passages surlignés','Si l’appli de lecture le permet. Sinon, capture d’écran.'],['Envoyer à Claude','Fiche, questions, plan.']]),
 parler(['[12 passages surlignés] Fais une fiche et 10 questions.','Fiche : 5 idées, chacune avec sa citation. 10 questions, de la plus simple à la plus difficile.','Pose-les une par une.','Question 1 : quelle raison donne l’auteur au chapitre 2 ?']),
 idees(['Règlement de concours photo : Claude liste les dates et les formats exigés.','Manuel de matériel : lire le chapitre utile, poser les questions à Claude.','Livre de formation : relire en Papier encre avant de publier.']),
 pont([[TAB,'Lire et surligner.'],[CL,'Fiche, puis questions une par une.'],[TEL,'Réviser à voix haute avec le mode vocal.']],['apprendre','documents','memoire','pont-relire']),
 limites(['Les livres achetés avec protection ne s’ouvrent que dans leur appli et ne s’envoient pas à Claude.','Luminosité à baisser le soir : l’écran reste éclairé.']),
 essai('Lisez 10 pages, surlignez 5 passages, envoyez-les.','Voici les passages que j’ai surlignés. Fais une fiche d’une page en citant le texte exact, puis pose-moi 5 questions, une par une.')
]);

cours('tcl','tcl-couleurs','Photos et vidéos sur la tablette','camera','#3F6C8F',
 'Ce que l’écran montre bien, et ce qu’il ne faut pas y juger.', [
 sait(['Écran 2 200 × 1 440 points, 11,5 pouces, 120 Hz. TCL annonce 100 % du sRGB.','L’écran mat supprime les reflets mais adoucit les noirs et le contraste.','Bon usage : tri, présentation, planche d’inspiration, retour client.']),
 faire([['Passer en mode Normal','Touche NXTPAPER.'],['Couper le confort automatique','Il change la luminosité et la température de couleur tout seul.'],['Choisir le profil sRGB','Dans les réglages d’affichage, s’il est proposé.'],['Comparer','Ouvrir la même photo sur l’écran de l’ordinateur.']],'Préparer l’écran'),
 idees(['Première sélection d’un reportage : garder ou écarter.','Le client coche ses photos préférées.','Découpage et planche d’inspiration pendant le tournage.','Vérifier le rendu d’une page ou d’une maquette Canva.'],'À faire dessus'),
 pont([[TAB,'Le client choisit ses photos.'],[CL,'Range la liste des numéros choisis et prépare le mail.'],[PC,'Retouche finale sur l’écran calibré.']],['critique','video','s25-photo']),
 limites(['Pas d’étalonnage ni de retouche finale : aucune mesure indépendante de justesse des couleurs trouvée.','Appareil photo de 8 Mpx, jugé faible par les tests : photographier avec le S25 Ultra.','Haut-parleurs jugés durs par un test : casque ou enceinte Bluetooth. Pas de prise casque.']),
 essai('Affichez 10 photos sur la tablette et notez les numéros gardés.','Voici les numéros gardés par le client et la liste complète des fichiers. Donne la liste exacte des fichiers à retoucher et ceux à archiver.')
]);

cours('tcl','tcl-batterie','Batterie, stockage et charge','outils','#7A6A5E',
 'Tenir une journée, libérer de la place, recharger le téléphone.', [
 sait(['Batterie de 8 000 mAh, charge jusqu’à 33 W.','Mesuré par un test : environ 7 h 30 d’usage varié, environ 9 h de vidéo, charge complète en un peu moins de 2 h.','256 Go de stockage, une partie prise par le système.','La tablette peut recharger un autre appareil par câble.']),
 faire([['Passer l’écran à 60 Hz','Paramètres > Affichage > Fréquence. Suffisant pour lire.'],['Baisser la luminosité','L’écran est la première dépense.'],['Fermer les applis en arrière-plan','Surtout la vidéo.'],['Mode avion pour lire','Si le livre est déjà dans la tablette.']],'Gagner de l’autonomie'),
 faire([['Relier les deux appareils','Câble USB-C vers USB-C.'],['Choisir le sens','Dans la notification USB : la tablette charge l’autre appareil.'],['Garder pour l’urgence','La charge est lente.']],'Recharger le S25 Ultra avec la tablette'),
 idees(['Journée de tournage : tablette = découpage et batterie de secours du téléphone.','Train : livres et cours chargés avant le départ.','Photos : les laisser sur le Drive ou l’ordinateur, pas sur la tablette.']),
 pont([[TAB,'Secourt la batterie du téléphone.'],[TEL,'Donne Internet à la tablette par partage de connexion.'],[CL,'Reste accessible sur les deux.']],['s25-ecrans','pont-tournage']),
 limites(['Carte mémoire : extension non confirmée par TCL, un test dit qu’il n’y en a pas.','Durée des mises à jour non précisée par TCL.']),
 essai('Regardez la place occupée : Paramètres > Stockage, puis envoyez la capture à Claude.','Voici l’écran de stockage de ma tablette. Dis-moi quoi vider en premier, sans risque de perdre un document.')
]);

/* ===================== PONTS ===================== */

cours('pont','pont-fichiers','Passer un fichier d’un appareil à l’autre','liens','#3E8279',
 'Quick Share, Drive, câble : le bon chemin selon le fichier.', [
 pont([[TEL,'Partager > **Quick Share**.'],[TAB,'Toucher **Accepter**.'],[CL,'Ouvrir le fichier depuis l’appareil le plus pratique.']],[],['Deux marques différentes, un même outil d’envoi : Quick Share fonctionne entre Samsung et TCL.']),
 faire([['Sur la tablette','Réglages rapides > Quick Share > visible par **Tout le monde** le temps de l’envoi.'],['Sur le téléphone','Ouvrir le fichier > Partager > Quick Share > choisir la tablette.'],['Accepter','Le fichier arrive dans Téléchargements.'],['Refermer','Remettre la visibilité sur **Contacts** ou **Vos appareils**.']],'Quick Share pas à pas'),
 {type:'marche',titre:'Quel chemin pour quel fichier',textes:['**Quick Share** : photos, PDF, vidéos courtes, sans Internet.','**Google Drive** : documents à retrouver partout, y compris par Claude.','**Câble USB** : vidéos Log et gros dossiers, vers l’ordinateur.','**WhatsApp** : à éviter pour les photos et vidéos de travail, il compresse.']},
 parler(['Trouve dans mon Drive le devis du mariage de juin et fais-en un résumé.','Devis trouvé, dernière version du 3 mars. Résumé : prestation, options, acompte, date limite.']),
 limites(['Quick Share : appareils proches, Wi-Fi et Bluetooth activés.','Claude voit le Drive seulement si le connecteur Google Drive est activé.']),
 {type:'marche',titre:'Aller plus loin',textes:['Autres cours sur ce sujet.'],voir:['google','s25-ecrans','connecteurs']},
 essai('Envoyez un PDF du téléphone à la tablette par Quick Share.','Range dans mon Drive les documents de ce projet : propose d’abord les dossiers et les noms, ne déplace rien sans mon accord.')
]);

cours('pont','pont-relire','Du papier à la fiche','document','#8A6FA8',
 'Scanner au téléphone, résumer avec Claude, lire sur la tablette.', [
 pont([[TEL,'Scanner les pages.'],[CL,'Résumé, fiche ou texte propre.'],[TAB,'Lire en Papier encre et annoter.'],[CL,'Reporter les annotations.']]),
 faire([['Scanner','Appareil photo du S25 Ultra au-dessus de la page : toucher **Numériser** quand le bouton apparaît.'],['Regrouper','Enregistrer en PDF.'],['Envoyer à Claude','Partager > Claude, avec la demande.'],['Demander un PDF lisible','Gros caractères, marges larges pour écrire.'],['Ouvrir sur la tablette','Par Drive ou Quick Share, en Papier encre.']]),
 idees(['Courrier administratif de 6 pages : une page de résumé, avec les dates limites.','Vieux carnet de famille : texte recopié, original à côté.','Chapitre de livre : fiche avec citations exactes.','Contrat : liste des points à négocier.']),
 parler(['[Scan de 6 pages] Que dois-je faire, et avant quand ?','Deux actions : renvoyer le formulaire page 5 avant le 15, joindre un justificatif de domicile. Le reste est informatif.','Fais un PDF à lire sur ma tablette, police 14, marges larges.','PDF prêt.']),
 limites(['Page mal éclairée = mots mal lus. Claude doit signaler les passages incertains.','Livre protégé par le droit d’auteur : usage personnel, sans diffusion.']),
 {type:'marche',titre:'Aller plus loin',textes:['Autres cours sur ce sujet.'],voir:['documents','administratif','vieilleecriture','tcl-lecture']},
 essai('Scannez un courrier en attente.','Lis ce document. Donne : ce qu’on me demande, la date limite, les pièces à fournir. Cite la page pour chaque point.')
]);

cours('pont','pont-tournage','Une journée de tournage','camera','#3F6C8F',
 'Tablette pour le plan, téléphone pour l’image, Claude pour la suite.', [
 pont([[CL,'Écrit la liste de plans et le planning.'],[TAB,'Affiche la liste, on coche au stylet.'],[TEL,'Filme les plans d’appoint en Log.'],[PC,'Claude pilote DaVinci pour le montage.']]),
 faire([['Donner le programme à Claude','Horaires, lieux, noms, demandes du couple.'],['Demander deux documents','Planning d’une page et liste de plans à cocher.'],['Repérer le lieu','Photos au S25 Ultra, analysées par Claude.'],['Charger la tablette','Documents enregistrés dans la tablette : pas besoin de Wi-Fi sur place.']],'La veille'),
 faire([['Téléphone en mode Tournage','Routine : ne pas déranger, luminosité au maximum.'],['Tablette','Liste de plans ouverte, écran Normal dehors, Papier couleur dedans.'],['Filmer les coulisses','S25 Ultra en Log, 25 images par seconde.'],['Noter','Mémo écran éteint : numéro de plan, moment fort, problème.']],'Le jour même'),
 faire([['Copier les fichiers par câble','Vers l’ordinateur, en deux exemplaires.'],['Envoyer les notes à Claude','Photo des plans cochés et mémos.'],['Lancer le montage','Claude classe les plans et prépare la timeline.'],['Suivre','Depuis la tablette, onglet Code.']],'Le soir'),
 limites(['Tester toute la chaîne avant un vrai mariage.','Garder une liste de plans sur papier.','La tablette n’a pas de protection contre la pluie annoncée.']),
 {type:'marche',titre:'Aller plus loin',textes:['Autres cours sur ce sujet.'],voir:['s25-video','s25-routines','video','evenement']},
 essai('Préparez votre prochain tournage.','Voici le programme de la journée. Fais un planning d’une page avec les marges de trajet, puis une liste de plans à cocher, classée par moment. Signale les horaires trop serrés.')
]);

cours('pont','pont-client','Du rendez-vous au devis','outils','#C2803D',
 'Enregistrer, résumer, chiffrer, envoyer.', [
 pont([[TAB,'Mémo vocal pendant le rendez-vous, avec accord du client.'],[CL,'Compte rendu, puis brouillon de devis.'],[TAB,'Relire et corriger au stylet.'],[TEL,'Envoyer au client.']]),
 faire([['Demander l’accord','Avant d’enregistrer.'],['Obtenir le texte','Résumé de la tablette ou transcription du S25 Ultra.'],['Donner vos tarifs à Claude','Une seule fois, dans un document gardé pour les prochains devis.'],['Demander le brouillon','Avec la liste des informations manquantes.'],['Relire les montants','Vérifier chaque ligne avant l’envoi.']]),
 parler(['[Résumé du rendez-vous] [Tarifs] Prépare le devis.','Brouillon prêt. Manquent : l’adresse de facturation et la durée de présence.','10 heures, l’adresse suivra.','Devis mis à jour. Mail préparé, non envoyé.']),
 idees(['Mariage : horaires, prestataires, demandes de photos de groupe.','Portrait : usage des images, nombre de tenues.','Élève : niveau, objectifs, dates de cours.']),
 limites(['Claude peut se tromper dans un total : recalculer.','Ne pas mettre de données bancaires de client dans la conversation.','Informer le client de l’usage de ses données.']),
 {type:'marche',titre:'Aller plus loin',textes:['Autres cours sur ce sujet.'],voir:['tcl-reunion','s25-dictaphone','modeles','comptabilite']},
 essai('Prenez les notes d’un ancien rendez-vous.','Voici mes notes et mes tarifs. Prépare un brouillon de devis, montre le calcul de chaque ligne et liste ce qui manque. N’envoie rien.')
]);

cours('pont','pont-langues','Apprendre une langue sur les deux','bulle','#A5577D',
 'Vidéo sous-titrée sur la tablette, oral sur le téléphone, explications de Claude.', [
 pont([[TAB,'Vidéo avec sous-titres en direct.'],[CL,'Explique les phrases copiées.'],[TEL,'Polski : écouter, répéter, garder les mots.']]),
 faire([['5 minutes de vidéo','Sur la tablette, sous-titres dans votre langue.'],['5 phrases','Les copier ou les capturer.'],['Claude','Sens, mot à mot, réponse possible.'],['Polski','Dire les phrases au micro, garder les mots utiles.'],['Discuter','Onglet **Discuter** : utiliser les 5 phrases dans une conversation.']],'Séance de 20 minutes'),
 parler(['Comment on dit « j’en ai marre » en polonais ?','**Mam dość.** Plus familier : « Mam tego po dziurki w nosie », littéralement « j’en ai jusqu’aux trous de nez ».','Fais-moi répondre à une amie qui dit ça.','Koleżanka mówi : « Mam dość tej pracy! » À vous.']),
 idees(['Entourer pour chercher sur une affiche polonaise : traduction à l’écran.','Menu de restaurant photographié : traduction et plats expliqués.','Fiche de 20 mots lue en Papier encre avant de dormir.']),
 limites(['Les sous-titres automatiques font des erreurs, surtout avec l’argot.','Breton : Claude aide pour l’écrit, avec des erreurs possibles. Faire vérifier par une personne qui le parle.']),
 {type:'marche',titre:'Aller plus loin',textes:['Autres cours sur ce sujet.'],voir:['traduire','voix','tcl-texte','s25-capture']},
 essai('Faites une séance avec une vidéo courte.','Voici 5 phrases polonaises. Explique chacune, puis joue une scène courte où je dois les réutiliser. Une réplique à la fois.')
]);

cours('pont','pont-applis','Dessiner, fabriquer, tester une appli','appli','#4F7A6B',
 'Croquis sur la tablette, fabrication par Claude, essai sur les deux écrans.', [
 pont([[TAB,'Croquis des écrans au stylet.'],[CL,'Fabrique l’appli dans l’onglet Code.'],[TEL,'Installer et tester.'],[TEL,'Capture annotée au S Pen.'],[CL,'Corrige.']]),
 faire([['Dessiner','Un croquis par écran, avec le nom des boutons.'],['Décrire','Qui l’utilise, sur quel appareil, pour faire quoi.'],['Préciser les écrans','Téléphone en hauteur, tablette plus large : demander les deux.'],['Installer','Le même fichier s’installe sur le S25 Ultra et la tablette.'],['Corriger','Capture annotée plutôt qu’une longue explication.']]),
 idees(['Appli de liste de plans : cases à cocher grandes sur la tablette.','Appli de lecture : fond clair, texte noir, sans dégradé, pour le Papier encre.','Appli de cours : tester chaque écran dans les trois affichages de la tablette.'],'Adapter à chaque écran'),
 limites(['Une couleur pâle disparaît en Papier encre : demander un fort contraste.','La touche NXTPAPER et le S Pen ne se programment pas depuis une appli simple.','L’appli se met à jour en ligne seulement si c’est prévu dès le départ.']),
 {type:'marche',titre:'Aller plus loin',textes:['Autres cours sur ce sujet.'],voir:['applis','petitsoutils','s25-stylet','tcl-ecran']},
 essai('Dessinez un écran d’appli utile à votre travail.','Voici mon croquis. L’appli doit marcher sur mon S25 Ultra et ma tablette NXTPAPER 11 Plus, y compris en noir et blanc. Pose-moi une seule question à la fois avant de commencer.')
]);
})();
