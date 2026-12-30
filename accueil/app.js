// Mon Claude : accueil. Fichier en ligne. Les conversations ajoutees a distance sont dans ajouts.js.
(function(){
var $ = function(i){ return document.getElementById(i); };
var D = window.DONNEES || { projets:[], conv:[] };
var N = window.Natif || null;
var CLE = 'monclaude';
var S = JSON.parse(localStorage.getItem(CLE) || 'null') || { projets:[], conv:[] };
D.projets.forEach(function(p){ if (!S.projets.some(function(x){ return x.id===p.id; })) S.projets.push(p); });
D.conv.concat(window.AJOUTS || []).forEach(function(c){ if (!S.conv.some(function(x){ return x.url===c.url; })) S.conv.push(c); });
function sauver(){ localStorage.setItem(CLE, JSON.stringify(S)); }
sauver();
if (N && /9466/.test(N.modele())) document.body.classList.add('leger');

var LIEN = /https:\/\/claude\.ai\/(?:code\/session_[A-Za-z0-9]+|chat\/[A-Za-z0-9-]+)/;
var I = {
 org:'<path d="M4 7l2 2 3-4M4 16l2 2 3-4M13 7h7M13 16h7"/>', per:'<path d="M4 11l8-7 8 7v9H4z"/>',
 stu:'<path d="M3 8h4l2-3h6l2 3h4v11H3z"/><circle cx="12" cy="13" r="3.500"/>', tab:'<path d="M4 5h16v11H11l-4 4v-4H4z"/>',
 dav:'<path d="M3 7h12v10H3zM15 11l6-3v8l-6-3z"/>', car:'<path d="M3 8h18v11H3zM9 8V5h6v3M3 13h18"/>',
 fei:'<path d="M12 21V9M12 9c-5 0-7-3-7-6 5 0 7 2 7 6zM12 13c4 0 7-2 7-6-5 0-7 2-7 6z"/>', oct:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 9h18"/>',
 dis:'<path d="M3 5h12v9H9l-3 3v-3H3zM18 9h3v9h-2v3l-3-3h-6"/>', aut:'<circle cx="6" cy="12" r="1.500"/><circle cx="12" cy="12" r="1.500"/><circle cx="18" cy="12" r="1.500"/>',
 ret:'<path d="M15 5l-7 7 7 7"/>', va:'<path d="M9 5l7 7-7 7"/>', cray:'<path d="M4 20l4-1L20 7l-3-3L5 16z"/>', ok:'<path d="M5 13l4 4L19 7"/>',
 cher:'<circle cx="11" cy="11" r="7"/><path d="M16 16l5 5"/>', plus:'<path d="M12 5v14M5 12h14"/>', x:'<path d="M6 6l12 12M18 6L6 18"/>'
};
function ico(n,t){ return '<svg aria-hidden="true" width="'+(t||22)+'" height="'+(t||22)+'" viewBox="0 0 24 24">'+(I[n]||I.aut)+'</svg>'; }
function esc(s){ return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];}); }
function plat(s){ return s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase(); }
function projet(id){ return S.projets.filter(function(p){ return p.id===id; })[0]; }
function convs(id){ return S.conv.filter(function(c){ return c.proj===id && !c.masque; }); }

var ouvert = null, edition = false, cherche = '', minuterie;
window.dire = function(t){ var m=$('mot'); m.textContent=t; m.classList.add('la'); clearTimeout(minuterie); minuterie=setTimeout(function(){ m.classList.remove('la'); },2600); };
function aller(url){ if (N) N.ouvrir(url); else window.open(url,'_blank'); }

function carteConv(c, avecProjet){
  var p = projet(c.proj) || {};
  return '<button class="l" data-url="'+esc(c.url)+'" style="--p:'+p.coul+'"><i>'+(c.emoji ? esc(c.emoji) : ico(p.ico,24))+'</i><b>'+esc(c.nom)+(avecProjet?'<small>'+esc(p.nom||'')+'</small>':'')+'</b>'+(edition?ico('cray',20):'')+'</button>';
}
function brancherConv(){
  $('ecran').querySelectorAll('[data-url]').forEach(function(b){ b.onclick=function(){
    if (edition) modifier(b.dataset.url); else aller(b.dataset.url); }; });
}
function afficher(){
  var h, rail = ouvert && !cherche;
  $('rail').hidden = !rail;
  if (cherche){
    var mots = plat(cherche).split(/\s+/);
    var l = S.conv.filter(function(c){ var t = plat(c.nom+' '+((projet(c.proj)||{}).nom||'')); return !c.masque && mots.every(function(m){ return t.indexOf(m)>=0; }); });
    h = '<div class="liste">'+(l.length ? l.map(function(c){ return carteConv(c,true); }).join('') : '<p class="vide">Aucune conversation trouvée.</p>')+'</div>';
  } else if (ouvert){
    var p = projet(ouvert), lc = convs(ouvert);
    $('rail').innerHTML = S.projets.map(function(x){ return '<button class="r'+(x.id===ouvert?' on':'')+'" data-p="'+x.id+'" style="--p:'+x.coul+'"><span>'+ico(x.ico,21)+'</span>'+esc(x.nom)+'</button>'; }).join('');
    h = '<div class="tete"><button class="rond" id="ret" aria-label="Retour à l’accueil">'+ico('ret')+'</button><h1>'+esc(p.nom)+'</h1><button class="rond'+(edition?' on':'')+'" id="edit" aria-label="'+(edition?'Terminer':'Modifier')+'">'+ico(edition?'ok':'cray')+'</button></div>';
    if (edition) h += '<p class="vide" style="padding-top:0">Touchez une conversation pour la modifier.</p>';
    h += '<div class="liste">'+lc.map(function(c){ return carteConv(c); }).join('');
    if (p.tout) h += '<button class="l" id="tout" style="--p:'+p.coul+'"><i>'+ico('cher',24)+'</i><b>Voir toutes mes discussions</b></button>';
    h += '</div>' + (!lc.length && !p.tout ? '<p class="vide">Aucune conversation ici pour l’instant.</p>' : '');
    var caches = S.conv.filter(function(c){ return c.proj===ouvert && c.masque; });
    if (edition && caches.length) h += '<button class="creux" id="remettre" style="margin-top:16px">Réafficher les '+caches.length+' masquées</button>';
  } else {
    h = '<h1>Bonjour'+(D.prenom?' '+esc(D.prenom):'')+'</h1><div class="liste">'+S.projets.map(function(x){ return '<button class="l" data-p="'+x.id+'" style="--p:'+x.coul+'"><i>'+ico(x.ico,24)+'</i><b>'+esc(x.nom)+'</b>'+ico('va',20)+'</button>'; }).join('')+'</div>';
  }
  $('ecran').innerHTML = h;
  brancherConv();
  document.querySelectorAll('[data-p]').forEach(function(b){ b.onclick=function(){ ouvert=b.dataset.p; edition=false; var y=$('rail').scrollTop; afficher(); $('rail').scrollTop=y; $('ecran').scrollTop=0;
    var on=document.querySelector('.r.on'); if (on && on.scrollIntoView) on.scrollIntoView({block:'nearest'}); }; });
  if ($('ret')) $('ret').onclick = function(){ window.retour(); };
  if ($('edit')) $('edit').onclick = function(){ edition=!edition; afficher(); };
  if ($('tout')) $('tout').onclick = function(){ aller('https://claude.ai/recents'); };
  if ($('remettre')) $('remettre').onclick = function(){ S.conv.forEach(function(c){ if (c.proj===ouvert) c.masque=false; }); sauver(); afficher(); };
}

/* Feuilles du bas */
function feuille(h){ $('voile').innerHTML='<div class="feuille" role="dialog">'+h+'</div>'; $('voile').hidden=false; }
function fermer(){ $('voile').hidden=true; $('voile').innerHTML=''; }
$('voile').onclick = function(e){ if (e.target===$('voile')) fermer(); };
function puces(choisi){ return '<div class="puces">'+S.projets.map(function(p){ return '<button class="puce'+(p.id===choisi?' on':'')+'" data-choix="'+p.id+'" style="--p:'+p.coul+'">'+esc(p.nom)+'</button>'; }).join('')+'</div>'; }
function brancherPuces(){ var v=$('voile'); v.querySelectorAll('[data-choix]').forEach(function(b){ b.onclick=function(){ v.querySelectorAll('.puce').forEach(function(x){ x.classList.remove('on'); }); b.classList.add('on'); }; }); }
function choix(){ var b=$('voile').querySelector('.puce.on'); return b ? b.dataset.choix : null; }

function modifier(url){
  var c = S.conv.filter(function(x){ return x.url===url; })[0];
  feuille('<h2>Modifier</h2><div><label for="nom">Nom</label><input class="champ" id="nom" value="'+esc((c.emoji?c.emoji+' ':'')+c.nom)+'"></div><div><label>Projet</label>'+puces(c.proj)+'</div><div class="duo"><button class="creux" id="haut">Monter</button><button class="creux" id="basse">Descendre</button></div><button class="creux" id="cacher">Masquer de l’accueil</button><button class="plein" id="garder">Enregistrer</button>');
  brancherPuces();
  function noter(){ var n=separer($('nom').value.trim()); if (n.nom){ c.nom=n.nom; c.emoji=n.emoji; } var p=choix(); if (p && p!==c.proj){ c.proj=p; S.conv.splice(S.conv.indexOf(c),1); S.conv.push(c); } }
  function bouger(s){ return function(){ var l=convs(c.proj), k=l.indexOf(c), v=l[k+s]; if (!v) return; var a=S.conv.indexOf(c), b=S.conv.indexOf(v); S.conv[a]=v; S.conv[b]=c; sauver(); afficher(); window.dire(s<0?'Montée d’une place':'Descendue d’une place'); }; }
  $('haut').onclick=bouger(-1); $('basse').onclick=bouger(1);
  $('cacher').onclick=function(){ c.masque=true; sauver(); fermer(); afficher(); window.dire('Masquée. La conversation existe toujours dans Claude.'); };
  $('garder').onclick=function(){ noter(); sauver(); fermer(); afficher(); };
}
function separer(t){ var m=t.match(/^((?:\p{Extended_Pictographic}|\p{Regional_Indicator})[\p{Extended_Pictographic}\p{Regional_Indicator}\p{Emoji_Modifier}\u200d\ufe0f]*)\s*(.*)$/u); return m ? { emoji:m[1], nom:m[2] } : { emoji:'', nom:t }; }

function nouvelle(){
  feuille('<h2>Nouvelle conversation</h2><button class="plein" id="n1">Session Code (projets, ordinateur)</button><button class="creux" id="n2">Discussion simple</button><button class="creux" id="n3">Ajouter une conversation à l’accueil</button>');
  $('n1').onclick=function(){ fermer(); aller('https://claude.ai/code/new'); };
  $('n2').onclick=function(){ fermer(); aller('https://claude.ai/new'); };
  $('n3').onclick=function(){ ajouter(''); };
}
// Un lien seul, ou plusieurs lignes « Projet | Nom | lien »
function ajouter(texte){
  feuille('<h2>Ajouter à l’accueil</h2><div><label for="lien">Lien de la conversation</label><textarea class="champ" id="lien" placeholder="Collez le lien ici">'+esc(texte)+'</textarea></div><div><label for="nom">Nom</label><input class="champ" id="nom" placeholder="Nom affiché sur la carte"></div><div><label>Projet</label>'+puces(ouvert||S.projets[0].id)+'</div><button class="plein" id="garder">Ajouter</button>');
  brancherPuces();
  $('garder').onclick=function(){
    var t=$('lien').value, n=0, deja=0;
    function mettre(url,nom,proj){ if (S.conv.some(function(c){ return c.url===url; })){ deja++; return; } var s=separer(nom); S.conv.push({ url:url, nom:s.nom||nom, emoji:s.emoji, proj:proj }); n++; }
    var lignes=t.split('\n').filter(function(l){ return l.split('|').length===3 && LIEN.test(l); });
    if (lignes.length) lignes.forEach(function(l){ var x=l.split('|').map(function(y){ return y.trim(); }); var p=S.projets.filter(function(q){ return plat(q.nom)===plat(x[0]); })[0]; mettre(x[2].match(LIEN)[0], x[1], p?p.id:choix()); });
    else { var m=t.match(LIEN); if (!m){ window.dire('Ce n’est pas le lien d’une conversation Claude.'); return; } var nom=$('nom').value.trim(); if (!nom){ window.dire('Écrivez un nom.'); $('nom').focus(); return; } mettre(m[0],nom,choix()); }
    var cible=choix(); sauver(); fermer(); if (!lignes.length && n) ouvert=cible; afficher();
    window.dire(n ? (n>1?n+' conversations ajoutées':'Conversation ajoutée') : (deja?'Déjà dans l’accueil':'Rien à ajouter'));
  };
}

$('bas').innerHTML='<label class="ch">'+ico('cher',20)+'<input id="q" type="text" enterkeyhint="search" autocomplete="off" placeholder="Chercher" aria-label="Chercher une conversation"></label><button class="plein" id="nv">'+ico('plus',20)+'Nouvelle</button>';
$('q').oninput=function(){ cherche=$('q').value.trim(); edition=false; afficher(); };
$('nv').onclick=nouvelle;
window.retour=function(){
  if (!$('voile').hidden){ fermer(); return true; }
  if (cherche){ cherche=''; $('q').value=''; $('q').blur(); afficher(); return true; }
  if (edition){ edition=false; afficher(); return true; }
  if (ouvert){ ouvert=null; afficher(); return true; }
  return false;
};
window.voirRecu=function(){ if (!N) return; var t=N.prendreRecu(); if (t) ajouter(t); };
afficher(); window.voirRecu();
})();
