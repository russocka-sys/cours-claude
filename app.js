(function(){
var T = window.THEMES, ecran = document.getElementById('ecran');
var etat = JSON.parse(localStorage.getItem('coursclaude') || '{"choix":{}}');
var onglet = 'decouvrir', ouvert = null, detail = false;
function sauver(){ localStorage.setItem('coursclaude', JSON.stringify(etat)); compter(); }
function compter(){ var n = T.filter(function(t){return etat.choix[t.id]==='oui';}).length; document.getElementById('nb').textContent = n || ''; }
function esc(s){ return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];}); }
function clair(c){ return c + '22'; }

// Dessins simples, deux tons : couleur du theme + encre
function dessin(nom, c){
  var e = '#2B211C', f = '#FFFDF9', d = {
  appli: '<rect x="58" y="22" width="64" height="120" rx="12" fill="'+e+'"/><rect x="64" y="34" width="52" height="96" rx="5" fill="'+f+'"/><rect x="70" y="42" width="40" height="22" rx="4" fill="'+c+'"/><rect x="70" y="70" width="18" height="18" rx="4" fill="'+c+'" opacity=".6"/><rect x="92" y="70" width="18" height="18" rx="4" fill="'+c+'" opacity=".35"/><rect x="70" y="94" width="40" height="6" rx="3" fill="'+e+'" opacity=".2"/><rect x="70" y="106" width="28" height="6" rx="3" fill="'+e+'" opacity=".2"/><path d="M140 40l4 11 11 4-11 4-4 11-4-11-11-4 11-4z" fill="'+c+'"/>',
  horloge: '<circle cx="90" cy="90" r="56" fill="'+f+'" stroke="'+e+'" stroke-width="6"/><path d="M90 52v38l26 16" stroke="'+c+'" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="90" cy="90" r="6" fill="'+e+'"/><path d="M38 40a60 60 0 0 1 22-18M142 40a60 60 0 0 0-22-18" stroke="'+c+'" stroke-width="5" fill="none" stroke-linecap="round"/>',
  ecran: '<rect x="24" y="34" width="132" height="88" rx="8" fill="'+e+'"/><rect x="31" y="41" width="118" height="74" rx="3" fill="'+f+'"/><rect x="40" y="52" width="50" height="8" rx="4" fill="'+c+'" opacity=".5"/><rect x="40" y="66" width="80" height="8" rx="4" fill="'+e+'" opacity=".15"/><rect x="40" y="80" width="64" height="8" rx="4" fill="'+e+'" opacity=".15"/><path d="M70 122h40l6 20H64z" fill="'+e+'"/><path d="M112 82l22 9-10 3 7 12-6 3-7-12-6 8z" fill="'+c+'" stroke="'+e+'" stroke-width="2" stroke-linejoin="round"/>',
  loupe: '<rect x="30" y="26" width="76" height="100" rx="8" fill="'+f+'" stroke="'+e+'" stroke-width="5"/><rect x="42" y="42" width="50" height="6" rx="3" fill="'+e+'" opacity=".2"/><rect x="42" y="56" width="40" height="6" rx="3" fill="'+e+'" opacity=".2"/><rect x="42" y="70" width="46" height="6" rx="3" fill="'+e+'" opacity=".2"/><circle cx="108" cy="100" r="30" fill="'+c+'" fill-opacity=".25" stroke="'+e+'" stroke-width="7"/><path d="M130 122l22 22" stroke="'+e+'" stroke-width="11" stroke-linecap="round"/>',
  equipe: '<circle cx="90" cy="60" r="20" fill="'+c+'"/><path d="M58 120a32 32 0 0 1 64 0z" fill="'+c+'"/><circle cx="42" cy="78" r="15" fill="'+e+'" opacity=".75"/><path d="M18 128a24 24 0 0 1 48 0z" fill="'+e+'" opacity=".75"/><circle cx="138" cy="78" r="15" fill="'+e+'" opacity=".75"/><path d="M114 128a24 24 0 0 1 48 0z" fill="'+e+'" opacity=".75"/><path d="M90 26l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill="'+e+'"/>',
  liens: '<circle cx="90" cy="90" r="22" fill="'+c+'"/><path d="M90 84l2 5 5 1-5 2-2 5-2-5-5-2 5-1z" fill="'+f+'"/><g stroke="'+e+'" stroke-width="4" opacity=".35"><path d="M90 68V38M90 112v30M68 90H38M112 90h30M74 74 52 52M106 106l22 22"/></g><g fill="'+f+'" stroke="'+e+'" stroke-width="4"><rect x="76" y="18" width="28" height="22" rx="5"/><rect x="76" y="140" width="28" height="22" rx="5"/><rect x="16" y="79" width="24" height="22" rx="5"/><rect x="140" y="79" width="24" height="22" rx="5"/><circle cx="46" cy="46" r="12"/><circle cx="134" cy="134" r="12"/></g>',
  document: '<path d="M44 20h66l26 26v114H44z" fill="'+f+'" stroke="'+e+'" stroke-width="5" stroke-linejoin="round"/><path d="M110 20v26h26" fill="none" stroke="'+e+'" stroke-width="5" stroke-linejoin="round"/><g fill="'+e+'" opacity=".18"><rect x="58" y="58" width="64" height="6" rx="3"/><rect x="58" y="72" width="64" height="6" rx="3"/><rect x="58" y="114" width="64" height="6" rx="3"/><rect x="58" y="128" width="40" height="6" rx="3"/></g><rect x="54" y="86" width="72" height="20" rx="4" fill="'+c+'" opacity=".55"/>',
  graphique: '<rect x="22" y="28" width="136" height="110" rx="12" fill="'+f+'" stroke="'+e+'" stroke-width="5"/><rect x="40" y="96" width="16" height="26" rx="3" fill="'+c+'" opacity=".45"/><rect x="64" y="78" width="16" height="44" rx="3" fill="'+c+'" opacity=".65"/><rect x="88" y="88" width="16" height="34" rx="3" fill="'+c+'" opacity=".55"/><rect x="112" y="58" width="16" height="64" rx="3" fill="'+c+'"/><path d="M40 70l28-14 24 10 40-26" fill="none" stroke="'+e+'" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>',
  cerveau: '<path d="M90 34c-10-12-34-10-38 8-16 2-24 20-14 32-10 12-2 32 14 32 4 18 28 22 38 8z" fill="'+c+'" opacity=".85"/><path d="M90 34c10-12 34-10 38 8 16 2 24 20 14 32 10 12 2 32-14 32-4 18-28 22-38 8z" fill="'+c+'" opacity=".55"/><path d="M90 34v80" stroke="'+e+'" stroke-width="4"/><path d="M62 62c8 0 12 6 12 12M118 62c-8 0-12 6-12 12M60 92c10-2 16 4 16 10M120 92c-10-2-16 4-16 10" stroke="'+e+'" stroke-width="4" fill="none" stroke-linecap="round"/><rect x="66" y="130" width="48" height="30" rx="4" fill="'+f+'" stroke="'+e+'" stroke-width="4"/><path d="M76 140h28M76 150h18" stroke="'+e+'" stroke-width="3" opacity=".4"/>',
  camera: '<rect x="20" y="56" width="104" height="72" rx="12" fill="'+e+'"/><path d="M124 78l38-20v68l-38-20z" fill="'+e+'"/><circle cx="72" cy="92" r="24" fill="'+c+'"/><circle cx="72" cy="92" r="11" fill="'+e+'"/><circle cx="66" cy="86" r="4" fill="'+f+'"/><circle cx="44" cy="40" r="15" fill="'+c+'" opacity=".5"/><circle cx="82" cy="40" r="15" fill="'+c+'" opacity=".8"/><rect x="34" y="140" width="34" height="8" rx="4" fill="'+c+'" opacity=".5"/><rect x="74" y="140" width="56" height="8" rx="4" fill="'+c+'"/>',
  outils: '<rect x="34" y="26" width="112" height="128" rx="14" fill="'+f+'" stroke="'+e+'" stroke-width="5"/><g stroke-linecap="round" stroke-width="6"><path d="M54 58l8 8 14-16" stroke="'+c+'" fill="none"/><path d="M54 92l8 8 14-16" stroke="'+c+'" fill="none"/><path d="M54 126l8 8 14-16" stroke="'+c+'" fill="none"/></g><g fill="'+e+'" opacity=".2"><rect x="88" y="56" width="42" height="8" rx="4"/><rect x="88" y="90" width="42" height="8" rx="4"/><rect x="88" y="124" width="42" height="8" rx="4"/></g>',
  site: '<rect x="18" y="30" width="144" height="116" rx="12" fill="'+f+'" stroke="'+e+'" stroke-width="5"/><path d="M18 54h144" stroke="'+e+'" stroke-width="5"/><circle cx="34" cy="42" r="4" fill="'+c+'"/><circle cx="46" cy="42" r="4" fill="'+e+'" opacity=".3"/><rect x="32" y="66" width="56" height="44" rx="5" fill="'+c+'" opacity=".75"/><rect x="96" y="66" width="52" height="44" rx="5" fill="'+c+'" opacity=".4"/><path d="M38 104l14-16 10 10 8-8 14 14z" fill="'+f+'" opacity=".8"/><rect x="32" y="120" width="116" height="7" rx="3" fill="'+e+'" opacity=".15"/>'
  ,photo: '<rect x="22" y="50" width="136" height="92" rx="14" fill="'+e+'"/><rect x="62" y="36" width="44" height="20" rx="6" fill="'+e+'"/><circle cx="90" cy="96" r="32" fill="'+f+'"/><circle cx="90" cy="96" r="22" fill="'+c+'"/><circle cx="82" cy="88" r="6" fill="'+f+'" opacity=".8"/><rect x="132" y="62" width="14" height="8" rx="3" fill="'+c+'"/>'
  ,oeil: '<path d="M18 90c20-34 46-50 72-50s52 16 72 50c-20 34-46 50-72 50s-52-16-72-50z" fill="'+f+'" stroke="'+e+'" stroke-width="6"/><circle cx="90" cy="90" r="30" fill="'+c+'"/><circle cx="90" cy="90" r="13" fill="'+e+'"/><circle cx="82" cy="82" r="5" fill="'+f+'"/>'
  ,micro: '<rect x="66" y="24" width="48" height="84" rx="24" fill="'+c+'"/><path d="M48 88a42 42 0 0 0 84 0" fill="none" stroke="'+e+'" stroke-width="7" stroke-linecap="round"/><path d="M90 130v24M66 156h48" stroke="'+e+'" stroke-width="7" stroke-linecap="round"/><path d="M78 48h24M78 64h24M78 80h24" stroke="'+f+'" stroke-width="4" stroke-linecap="round" opacity=".7"/>'
  ,bulle: '<path d="M24 36h92a12 12 0 0 1 12 12v44a12 12 0 0 1-12 12H62l-22 18v-18H24a12 12 0 0 1-12-12V48a12 12 0 0 1 12-12z" fill="'+c+'"/><path d="M78 80h76a12 12 0 0 1 12 12v36a12 12 0 0 1-12 12h-10v16l-20-16H78a12 12 0 0 1-12-12V92a12 12 0 0 1 12-12z" fill="'+e+'"/><circle cx="44" cy="70" r="6" fill="'+f+'"/><circle cx="64" cy="70" r="6" fill="'+f+'"/><circle cx="84" cy="70" r="6" fill="'+f+'"/><rect x="84" y="102" width="66" height="7" rx="3" fill="'+f+'" opacity=".5"/><rect x="84" y="116" width="44" height="7" rx="3" fill="'+f+'" opacity=".5"/>'
  ,idee: '<path d="M90 24a46 46 0 0 0-26 84c6 5 8 10 8 16h36c0-6 2-11 8-16a46 46 0 0 0-26-84z" fill="'+c+'"/><rect x="72" y="130" width="36" height="10" rx="4" fill="'+e+'"/><rect x="76" y="144" width="28" height="10" rx="4" fill="'+e+'"/><path d="M80 112V86l10 10 10-10v26" fill="none" stroke="'+f+'" stroke-width="4" stroke-linejoin="round"/><g stroke="'+e+'" stroke-width="5" stroke-linecap="round"><path d="M28 70H14M166 70h-14M40 30l-10-10M140 30l10-10"/></g>'
  ,balance: '<path d="M90 30v120M56 152h68" stroke="'+e+'" stroke-width="7" stroke-linecap="round"/><path d="M34 54h112" stroke="'+e+'" stroke-width="6" stroke-linecap="round"/><circle cx="90" cy="30" r="8" fill="'+c+'"/><path d="M34 54l-18 40h36zM146 54l-18 40h36z" fill="none" stroke="'+e+'" stroke-width="3"/><path d="M14 94a20 12 0 0 0 40 0z" fill="'+c+'"/><path d="M126 94a20 12 0 0 0 40 0z" fill="'+c+'" opacity=".55"/>'
  ,plume: '<path d="M140 22c-60 10-92 54-96 112l14-6c8-40 30-70 62-86-26 22-42 50-50 84 46-12 76-50 70-104z" fill="'+c+'"/><path d="M44 134l-10 24" stroke="'+e+'" stroke-width="6" stroke-linecap="round"/><path d="M30 160h120" stroke="'+e+'" stroke-width="4" stroke-linecap="round" opacity=".3"/>'
  ,etoiles: '<path d="M80 30l9 27 27 9-27 9-9 27-9-27-27-9 27-9z" fill="'+c+'"/><path d="M130 90l6 18 18 6-18 6-6 18-6-18-18-6 18-6z" fill="'+e+'"/><path d="M50 112l5 14 14 5-14 5-5 14-5-14-14-5 14-5z" fill="'+c+'" opacity=".6"/>'
  ,agenda: '<rect x="26" y="36" width="128" height="116" rx="14" fill="'+f+'" stroke="'+e+'" stroke-width="5"/><path d="M26 66h128" stroke="'+e+'" stroke-width="5"/><rect x="26" y="36" width="128" height="30" rx="14" fill="'+c+'"/><path d="M58 26v22M122 26v22" stroke="'+e+'" stroke-width="7" stroke-linecap="round"/><g fill="'+e+'" opacity=".2"><rect x="42" y="80" width="18" height="16" rx="3"/><rect x="68" y="80" width="18" height="16" rx="3"/><rect x="120" y="80" width="18" height="16" rx="3"/><rect x="42" y="106" width="18" height="16" rx="3"/><rect x="94" y="106" width="18" height="16" rx="3"/><rect x="68" y="128" width="18" height="16" rx="3"/></g><rect x="94" y="80" width="18" height="16" rx="3" fill="'+c+'"/>'
  ,enveloppe: '<rect x="20" y="44" width="140" height="96" rx="12" fill="'+f+'" stroke="'+e+'" stroke-width="5"/><path d="M24 50l66 50 66-50" fill="none" stroke="'+e+'" stroke-width="5" stroke-linejoin="round"/><circle cx="148" cy="46" r="18" fill="'+c+'"/><path d="M148 38v10M148 54v1" stroke="'+f+'" stroke-width="4" stroke-linecap="round"/>'
  ,cible: '<circle cx="86" cy="94" r="58" fill="'+f+'" stroke="'+e+'" stroke-width="5"/><circle cx="86" cy="94" r="38" fill="'+c+'" opacity=".45"/><circle cx="86" cy="94" r="18" fill="'+c+'"/><path d="M86 94l60-60" stroke="'+e+'" stroke-width="6" stroke-linecap="round"/><path d="M134 30l14 4 4 14" fill="none" stroke="'+e+'" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>'
  };
  return '<svg viewBox="0 0 180 180">'+(d[nom]||'')+'</svg>';
}

function afficher(){
  document.querySelectorAll('#menu button').forEach(function(b){ b.classList.toggle('actif', b.dataset.onglet===onglet); });
  ecran.scrollTop = 0;
  if (onglet==='decouvrir') decouvrir(); else if (ouvert) cours(ouvert); else mesCours();
}

function blocsDetail(t, avecEtapes){
  var h = '<div class="bloc"><h3>Ce que font les pros</h3><p>'+esc(t.pros)+'</p></div>';
  h += '<div class="bloc"><h3>Des exemples</h3>' + t.exemples.map(function(x){ return '<div class="ex" style="border-color:'+t.couleur+'"><b>'+esc(x.titre)+'</b>'+esc(x.texte)+'</div>'; }).join('') + '</div>';
  h += '<div class="pourvous"><div class="surtitre">Une idée pour vous</div><p class="serif">'+esc(t.pourVous)+'</p></div>';
  if (avecEtapes) h += '<div class="bloc"><h3>Pour commencer</h3><ol class="etapes">' + t.etapes.map(function(s){ return '<li>'+esc(s)+'</li>'; }).join('') + '</ol></div>';
  return h;
}

function decouvrir(){
  var restants = T.filter(function(t){ return !etat.choix[t.id]; });
  var faits = T.length - restants.length;
  var h = '<div class="entete"><div class="surtitre">Thème '+Math.min(faits+1,T.length)+' sur '+T.length+'</div><h1>Les meilleures façons d’utiliser Claude</h1></div>';
  h += '<div class="progres"><i style="width:'+(faits/T.length*100)+'%"></i></div>';
  if (!restants.length){
    var non = T.filter(function(t){ return etat.choix[t.id]==='non'; }).length;
    h += '<div class="vide"><div class="serif">Vous avez tout vu.</div>Vos thèmes choisis sont dans « Mes cours ».'+(non?'<button class="btn plein" id="revoir">Revoir les '+non+' thèmes écartés</button>':'')+'</div>';
    ecran.innerHTML = h;
    var r = document.getElementById('revoir');
    if (r) r.onclick = function(){ T.forEach(function(t){ if (etat.choix[t.id]==='non') delete etat.choix[t.id]; }); sauver(); afficher(); };
    return;
  }
  var t = restants[0];
  h += '<div class="carte"><div class="illu" style="background:'+clair(t.couleur)+'">'+dessin(t.illu,t.couleur)+'</div><div class="corps">';
  h += '<h2>'+esc(t.titre)+'</h2><p class="accroche">'+esc(t.accroche)+'</p>';
  h += detail ? blocsDetail(t,false) : '<button class="lien" id="plus">Raconte-moi →</button>';
  h += '<div class="choix"><button class="btn non" id="non">Pas pour moi</button><button class="btn oui" id="oui">Intéressée</button></div></div></div>';
  ecran.innerHTML = h;
  var p = document.getElementById('plus'); if (p) p.onclick = function(){ detail = true; decouvrir(); };
  document.getElementById('oui').onclick = function(){ etat.choix[t.id]='oui'; detail=false; sauver(); afficher(); };
  document.getElementById('non').onclick = function(){ etat.choix[t.id]='non'; detail=false; sauver(); afficher(); };
}

function mesCours(){
  var l = T.filter(function(t){ return etat.choix[t.id]==='oui'; });
  var h = '<div class="entete"><div class="surtitre">Vos centres d’intérêt</div><h1>Mes cours</h1></div>';
  if (!l.length) h += '<div class="vide"><div class="serif">Rien pour l’instant.</div>Dites « Intéressée » sur un thème dans Découvrir, il viendra se ranger ici.</div>';
  else h += '<div class="liste">' + l.map(function(t){ return '<button class="ligne" data-id="'+t.id+'"><div class="mini" style="background:'+clair(t.couleur)+'">'+dessin(t.illu,t.couleur)+'</div><div><h3 class="serif">'+esc(t.titre)+'</h3><p>'+esc(t.accroche)+'</p></div></button>'; }).join('') + '</div>';
  ecran.innerHTML = h;
  ecran.querySelectorAll('.ligne').forEach(function(b){ b.onclick = function(){ ouvert = b.dataset.id; afficher(); }; });
}

function cours(id){
  var t = T.filter(function(x){ return x.id===id; })[0];
  var h = '<button class="retour" id="ret">← Mes cours</button><div class="carte"><div class="illu" style="background:'+clair(t.couleur)+'">'+dessin(t.illu,t.couleur)+'</div><div class="corps">';
  h += '<h2>'+esc(t.titre)+'</h2><p class="accroche">'+esc(t.accroche)+'</p>' + blocsDetail(t,true) + '</div></div><button class="retirer" id="retirer">Retirer de mes cours</button>';
  ecran.innerHTML = h;
  document.getElementById('ret').onclick = function(){ ouvert = null; afficher(); };
  document.getElementById('retirer').onclick = function(){ delete etat.choix[id]; ouvert = null; sauver(); afficher(); };
}

document.querySelectorAll('#menu button').forEach(function(b){ b.onclick = function(){ onglet = b.dataset.onglet; ouvert = null; afficher(); }; });
window.retour = function(){
  if (ouvert){ ouvert = null; afficher(); return true; }
  if (onglet!=='decouvrir'){ onglet='decouvrir'; afficher(); return true; }
  if (detail){ detail=false; afficher(); return true; }
  return false;
};
compter(); afficher();
})();
