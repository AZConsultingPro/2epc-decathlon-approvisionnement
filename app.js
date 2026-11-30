'use strict';
const main=document.querySelector('#main'), missions=window.Parcours;
const esc=value=>String(value??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const act=(s,label,cls='btn')=>'<a class="'+cls+'" href="#'+s+'">'+label+'</a>';
const img=(name,alt,cls='rowimg')=>'<img class="'+cls+'" loading="lazy" decoding="async" src="assets/'+name+'.webp" alt="'+esc(alt)+'">';
const $=sel=>main.querySelector(sel);
let profiles={},active='invite',memoryMode=false;
try{profiles=JSON.parse(localStorage.getItem('tdv.profiles')||'{}');active=localStorage.getItem('tdv.active')||'invite'}catch{memoryMode=true}
if(!profiles[active])active='invite';
window.storagePrefix=()=> 'tdv.v1.'+active+'.';
function read(key,fallback){try{return JSON.parse(localStorage.getItem(window.storagePrefix()+key))??fallback}catch{return fallback}}
function put(key,val){try{localStorage.setItem(window.storagePrefix()+key,JSON.stringify(val))}catch{toast('Sauvegarde locale indisponible. Autorise le stockage pour conserver ton travail.');memoryMode=true}}
function saveProfiles(){try{localStorage.setItem('tdv.profiles',JSON.stringify(profiles));localStorage.setItem('tdv.active',active)}catch{memoryMode=true}}
let noticeTimer;function toast(s){const n=document.querySelector('#notice');n.textContent=s;clearTimeout(noticeTimer);noticeTimer=setTimeout(()=>n.textContent='',3600)}
function download(name,data,type){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([data],{type}));a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1500)}
function steps(m){return ['Briefing',...m.ateliers.map(a=>a[0]),'Point de cours','Défi professionnel','Validation individuelle','Bilan']}
function completion(mi){return Object.keys(read('stages',{})).filter(k=>k.startsWith('m'+mi+'/')&&read('stages',{})[k]).length}
function crumbs(title){return '<div class="crumb">'+act('accueil','Parcours','')+'<span>/</span><span>'+esc(title)+'</span></div>'}
function head(title,sub=''){return crumbs(title)+'<div class="pagehead"><h1>'+esc(title)+'</h1>'+(sub?'<p>'+esc(sub)+'</p>':'')+'</div>'}
function tile(path,title,body){return '<a class="tile" href="#'+path+'"><b>'+title+'</b><small>'+body+'</small></a>'}
const revTiles=()=>tile('lexique','Lexique professionnel','Retrouver un mot, une définition et un exemple.')+tile('game','Lexique Game','Jouer par équipe avec la roulette et le chronomètre.')+tile('escape','Le magasin va ouvrir','Résoudre les problèmes avant l’ouverture.')+tile('synthese','Fiche de synthèse','Revoir les méthodes et imprimer le cours.');
function home(){
 const last=read('last',''),cards=missions.map((m,i)=>{let total=steps(m).length,n=completion(i+1);return '<a class="card" href="#m'+(i+1)+'/0" style="--accent:'+m.color+'">'+img(m.image,'','cover')+'<div><small>Mission '+(i+1)+'</small><h3>'+m.titre+'</h3><div class="bar"><i style="width:'+Math.min(100,100*n/total)+'%"></i></div><span class="progress">'+n+' / '+total+' étapes parcourues</span></div></a>'}).join('');
 main.innerHTML='<section class="hero"><div class="hero-copy"><div class="kicker">CAP EPC · Dossier 4 · Decathlon</div><h1>Approvisionner<br>la surface de vente</h1><p>Du stock au rayon, prends ton poste dans un magasin de sport et accompagne les clients.</p>'+act(last||'decouverte',last?'Reprendre mon parcours':'Découvrir le magasin','btn')+act('game','Lexique Game par équipe','btn hero-game')+'</div></section><div class="timeline" aria-label="Progression entre les dossiers"><button data-view="precedent"><small>Dossier 3</small> Ranger en réserve</button><button class="current" data-view="actuel"><small>Dossier 4 · En cours</small> Approvisionner le rayon</button><button data-view="suivant"><small>Dossier 5</small> Lutter contre la démarque</button></div><div id="timeline-detail"></div><div class="section-head"><h2>Les missions en magasin</h2><span>Parcours individuel</span></div><div class="cards">'+cards+'</div><div class="section-head"><h2>S’entraîner et réviser</h2>'+act('revision','Tous les ateliers','')+'</div><div class="tiles">'+revTiles()+'</div><div class="section-head"><h2>Situations de transfert</h2></div><div class="tiles">'+tile('ikea','Chez IKEA','Observer le parcours client à Paris Italie Deux.')+tile('hanout','À l’épicerie du lycée','Appliquer les méthodes aux meubles du Hanout.')+tile('oral','Présenter une marque','Préparer ton support et répéter à voix haute.')+tile('pfmp','Préparer ma PFMP','Faire le point sur les compétences à exercer.')+'</div><p class="quiet" style="margin-top:2rem">Simulation pédagogique indépendante. Les données du magasin virtuel sont fictives.</p>';
 main.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>{let k=b.dataset.view;$('#timeline-detail').innerHTML='<div class="panel">'+({precedent:'<h3>Ranger les produits en réserve</h3><p>Le dossier travaillé avec Madame Miri prépare le prélèvement des bons articles. Vérifie tes repères : adresse de stockage, identification et passage dégagé. Ces prérequis généraux sont à confirmer avec elle.</p>'+act('diagnostic','Tester mes repères'),actuel:'<h3>De la réserve au client</h3><p>Repère l’univers, vérifie la référence, prépare les produits et détermine la quantité à présenter.</p>'+act('decouverte','Voir la carte du magasin'),suivant:'<h3>La lutte contre la démarque</h3><p>Un produit cassé, une erreur de référence ou un mouvement oublié peut créer un écart entre stock réel et stock enregistré. Le prochain dossier abordera la prévention de ces pertes.</p>'+act('chaine','Suivre une marchandise')})[k]+'</div>'})
}
function chain(){const labels=['Réception','Réserve','Identification','Déballage','Mise en rayon','Achat du client','Suivi du stock'];const why=['Compare les colis reçus au document de livraison.','Range chaque colis à son adresse pour faciliter le prélèvement.','Vérifie la référence et la destination du produit.','Ouvre avec soin, contrôle l’état et trie les emballages.','Présente la quantité autorisée en maintenant les passages libres.','Renseigne le client et laisse l’encaissement enregistrer la sortie.','Compare stock enregistré et stock réel. Signale les écarts pour limiter les pertes.'];main.innerHTML=head('Le parcours d’une marchandise')+'<div class="sheet"><div class="chain"></div><p class="cue" id="chain-note"></p><div class="actions"><button id="chain-next">Étape suivante</button><button id="chain-play" aria-pressed="false">Animer le trajet</button></div></div>'+act('m1/0','Commencer la mission 1');let at=0;function draw(){let c=$('.chain');c.replaceChildren(...labels.map((v,i)=>{let b=document.createElement('button');b.textContent=v;b.setAttribute('aria-pressed',i===at);b.onclick=()=>{at=i;draw()};return b}));$('#chain-note').textContent=why[at];}let timer=0;
 function stop(){clearInterval(timer);timer=0;let b=$('#chain-play');if(b){b.textContent='Animer le trajet';b.setAttribute('aria-pressed','false')}}
 $('#chain-next').onclick=()=>{stop();at=(at+1)%labels.length;draw()};
 $('#chain-play').onclick=()=>{if(timer){stop();return}if(at===labels.length-1)at=0;draw();$('#chain-play').textContent='Mettre en pause';$('#chain-play').setAttribute('aria-pressed','true');timer=setInterval(()=>{if(at<labels.length-1){at++;draw()}else stop()},2100)};
 window.addEventListener('decathlon:leave',stop,{once:true});draw()}
function diag(){const questions=[['Un carton masque une issue.','Dégager le passage avant le prélèvement.','Prélever d’abord tous les cartons.'],['Deux cartons se ressemblent.','Lire la référence, la quantité et l’adresse indiquée.','Se fier à la couleur du carton.'],['Un carton est humide en réserve.','Isoler et signaler le lot pour contrôle.','Le déposer directement en rayon.']];main.innerHTML=head('Réactiver les repères de réserve','Trois décisions pour préparer la prise de poste.')+'<div class="sheet" id="diag"></div>'+act('chaine','Suivre le parcours d’une marchandise');questions.forEach(([q,yes,no],i)=>{let box=document.createElement('section');box.innerHTML='<h3>'+q+'</h3><div class="actions"></div><p role="status"></p>';[...(i===1?[yes,no]:[no,yes])].forEach(opt=>{let b=document.createElement('button');b.textContent=opt;b.onclick=()=>{box.lastElementChild.textContent=opt===yes?'Décision adaptée. '+yes:'Reprends le repère de sécurité ou d’identification. '+yes;put('diag'+i,opt===yes)};box.querySelector('.actions').append(b)});$('#diag').append(box)})}
function discover(){const f=DECATHLON_SOURCES.france;const asks=['Magasins en France (hors magasins éphémères)','Collaborateurs en France (tous contrats)','Chiffre d’affaires France TTC (milliards d’euros)','Produits vendus en seconde vie'];const targets=[f.stores,f.team,f.revenueBillionEUR,f.secondLife];main.innerHTML=head('Prendre son poste chez Decathlon','Recherche les chiffres du bilan France 2023, puis repère ce qui caractérise cette enseigne.')+'<div class="split"><section class="sheet"><h2>Carte d’identité de l’enseigne</h2><p>Ton tuteur te demande une présentation de trente secondes pour un nouvel équipier. Ouvre le bilan et relève son année et son périmètre.</p><a href="'+f.source+'" target="_blank" rel="noopener">Consulter le bilan Decathlon France 2023</a><div class="fields">'+asks.map((v,i)=>'<div class="fact-field"><span>'+v+'</span><input aria-label="'+esc(v)+'" inputmode="decimal" data-key="chiffre'+i+'"></div>').join('')+'</div><label class="blocklabel">Secteur, type de commerce, univers et services<textarea data-key="enseigne"></textarea></label><div class="actions"><button class="primary" id="check-card">Vérifier les chiffres</button></div><div id="card-note" role="status"></div><details class="fiche"><summary>Indice 1</summary>Vérifie que le bilan porte sur la France et sur l’année 2023.</details><details class="fiche"><summary>Indice 2</summary>Repère les encadrés réseau, collaborateurs, chiffre d’affaires et seconde vie. Saisis le chiffre d’affaires en milliards.</details><details class="fiche"><summary>Corrigé et repères métier</summary><p>France, 2023 : 319 magasins, 24 000 collaborateurs, 4,752 milliards d’euros TTC, 425 000 produits vendus en seconde vie. Une GSS concentre un large choix dans un secteur. Ici, le sport réunit notamment Cycle, Fitness et Randonnée. L’atelier, la location et la seconde vie complètent l’offre.</p></details></section><aside class="panel">'+img('facade','Façade illustrative d’un magasin de sport')+'<h3>Le magasin de sport</h3><p>'+f.context+'</p>'+act('chaine','Suivre la marchandise')+'</aside></div>'+act('m1/0','Commencer la mission 1','btn primary');bindFields();$('#check-card').onclick=()=>{let count=targets.reduce((n,t,i)=>n+(Number(($('[data-key=chiffre'+i+']').value||'').replace(/\s/g,'').replace(',','.'))===t),0);$('#card-note').textContent=count+' / 4 chiffres exacts. Compare chaque rubrique au bilan et à son unité.'}}
function bindFields(){main.querySelectorAll('[data-key]').forEach(e=>{let k='notes.'+e.dataset.key;e.value=read(k,'');e.addEventListener('input',()=>put(k,e.value))})}
function mission(mi,asked){let m=missions[mi-1],all=steps(m),i=Number.isInteger(asked)?Math.min(all.length-1,Math.max(0,asked)):0,path='m'+mi+'/'+i;put('last',path);let done=read('stages',{}),ai=i-1,n=m.ateliers.length;
 main.innerHTML=crumbs('Mission '+mi)+'<section class="missionhead"><div><small>Dossier 4 · Mission '+mi+'</small><h1>'+m.long+'</h1></div>'+img(m.image,'Illustration de la situation professionnelle','')+'</section><nav class="steps" aria-label="Étapes de la mission">'+all.map((s,j)=>'<a '+(i===j?'aria-current="step" ':'')+'class="'+(i===j?'active ':'' )+(done['m'+mi+'/'+j]?'done':'')+'" href="#m'+mi+'/'+j+'">'+esc(s)+'</a>').join('')+'</nav><section class="work"><div class="kicker">Étape '+(i+1)+' sur '+all.length+'</div><h2>'+all[i]+'</h2><div id="task"></div></section><div class="toolbar">'+(i>0?act('m'+mi+'/'+(i-1),'Précédent'):'')+'<button class="primary" id="next">'+(i<all.length-1?'Terminer cette étape et continuer':'Terminer le parcours de la mission')+'</button>'+act('lexique','Lexique')+'</div>';
 const task=$('#task');
 if(i===0){task.innerHTML='<p>'+m.contexte+'</p><p class="cue"><strong>Ta mission</strong><br>'+m.objectifs+'</p><h3>Avant de commencer</h3><p>'+m.acquis+'</p><div id="old"></div><p id="old-note" role="status"></p>';let seq=mi%3;[0,1,2].forEach((_,j)=>{let idx=(j+seq)%3;let b=document.createElement('button');b.className='choice';b.textContent=m.options[idx];b.onclick=()=>{$('#old-note').textContent=(idx===0?'Oui. ':'À reprendre. ')+m.explication;put('diagnostic.m'+mi,idx===0)};$('#old').append(b)})}
 else if(ai<n){let [,mod,fn]=m.ateliers[ai];window[mod][fn](task)}
 else if(ai===n){task.innerHTML='<p class="course">'+m.cours+'</p><h3>À retenir pour le poste</h3><p>'+m.lien+'</p>'+act('synthese','Ouvrir la fiche de synthèse');}
 else if(ai===n+1){task.innerHTML='<p>'+m.defi+'</p><label class="blocklabel">Ta réponse professionnelle<textarea data-key="defi'+mi+'"></textarea></label>'+m.indices.map((s,j)=>'<details class="fiche"><summary>Indice '+(j+1)+'</summary>'+s+'</details>').join('')+'<details class="fiche"><summary>Comparer avec une démarche possible</summary>'+m.modele+'</details><p class="quiet">Ta justification peut être différente si elle répond au besoin et respecte la procédure. Fais-la relire par ton enseignant.</p>';bindFields()}
 else if(ai===n+2){window.Evaluations.mount(task,mi-1)}
 else{task.innerHTML='<p>'+m.lien+'</p><label class="blocklabel">Sur cette mission, où en es-tu ?<select id="confidence"><option value="">Choisir ma position</option><option>Je suis autonome</option><option>J’ai encore besoin d’un indice</option><option>J’ai besoin de refaire la situation avec de l’aide</option></select></label><p>'+act('pfmp','Ouvrir mon bilan de compétences')+'</p>';$('#confidence').value=read('bilan.m'+mi,'');$('#confidence').onchange=e=>put('bilan.m'+mi,e.target.value)}
 $('#next').onclick=()=>{done[path]=true;put('stages',done);if(i===all.length-1){put('last',mi===4?'pfmp':'m'+(mi+1)+'/0');location.hash='profil'}else location.hash='m'+mi+'/'+(i+1)};
}
// The same entries power the dictionary, inline definitions and revision game.
const vocabulary = new Map();
const wordKey = word => word.toLocaleLowerCase('fr').replace(/['’]/g,'’').replace(/[-‐‑]/g,'-').replace(/\s+/g,' ');
for (const entry of window.Jeux.termes) {
  for (const form of [entry.mot, ...entry.alias]) vocabulary.set(wordKey(form), entry);
}
const escapePattern = text => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const vocabularyPattern = new RegExp('(?<![\\p{L}\\p{N}_])(?:' +
  [...vocabulary.keys()].sort((a,b)=>b.length-a.length).map(word =>
    escapePattern(word).replace(/’/g,"['’]").replace(/-/g,'[-‐‑]').replace(/ /g,'\\s+')
  ).join('|') + ')(?![\\p{L}\\p{N}_])', 'giu');
const protectedText = 'script,style,svg,textarea,input,[contenteditable=true],.dec-evaluation,.crumb,.steps,.toolbar,.vocab-tools,.term,[aria-hidden=true]';
const interactiveText = 'button,a,select,label,summary,[role=button],[draggable=true]';
let vocabularyObserver;
function definitionButton(form,entry) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'term';
  button.textContent = form;
  button.setAttribute('aria-label','Définition : '+entry.mot);
  button.setAttribute('aria-haspopup','dialog');
  button.onclick = () => {
    document.querySelector('#term-body').innerHTML = '<h2 id="term-title">'+esc(entry.mot)+'</h2><p>'+esc(entry.definition)+'</p><p>'+esc(entry.simple)+'</p><p><strong>En magasin</strong><br>'+esc(entry.exemple)+'</p>';
    document.querySelector('#term-dialog').showModal();
  };
  return button;
}
function enableVocabulary(route) {
  vocabularyObserver?.disconnect();
  if (['eval','lexique','profil'].includes(route) || main.querySelector('.dec-evaluation')) return;
  const tools = document.createElement('details');
  tools.className = 'vocab-tools';
  tools.innerHTML = '<summary>Vocabulaire de cet écran</summary><div></div>';
  const host = main.querySelector('#task') || main;
  if (host === main) main.append(tools); else host.after(tools);
  function refresh() {
    vocabularyObserver?.disconnect();
    const controls = new Set();
    const scope = route === 'game' ? main.querySelector('.jg-explain') : main;
    const walk = scope && document.createTreeWalker(scope,NodeFilter.SHOW_TEXT);
    const nodes = [];
    while(walk && walk.nextNode()) {
      const node=walk.currentNode, parent=node.parentElement;
      if(parent && !parent.closest(protectedText) && (route!=='escape' || parent.closest('[data-helptext],[data-feedback]'))) nodes.push(node);
    }
    for(const node of nodes) {
      const value=node.nodeValue, blocked=node.parentElement.closest(interactiveText);
      let start=0, fragment;
      for(const match of value.matchAll(vocabularyPattern)) {
        const entry=vocabulary.get(wordKey(match[0]));
        if (!entry) continue;
        // « bien » ne désigne un produit que lorsqu’il est employé comme nom.
        if(wordKey(match[0])==='bien' && !/(?:\b(?:un|le|du|ce|chaque)\s+|^\s*)$/iu.test(value.slice(0,match.index))) continue;
        if(blocked) { controls.add(entry); continue; }
        fragment ||= document.createDocumentFragment();
        fragment.append(value.slice(start,match.index),definitionButton(match[0],entry));
        start=match.index+match[0].length;
      }
      if(fragment) {fragment.append(value.slice(start));node.replaceWith(fragment);}
    }
    const entries=[...controls].sort((a,b)=>a.mot.localeCompare(b.mot,'fr'));
    const key=entries.map(x=>x.mot).join('|');
    if(tools.dataset.words!==key) {
      tools.dataset.words=key;
      tools.querySelector('div').replaceChildren(...entries.map(entry=>definitionButton(entry.mot,entry)));
    }
    tools.hidden=!entries.length;
    vocabularyObserver.observe(main,{subtree:true,childList:true,characterData:true});
  }
  vocabularyObserver=new MutationObserver(records => {
    if(records.some(record => !record.target.parentElement?.closest('[data-clock]') && !record.target.closest?.('[data-clock]'))) refresh();
  });
  refresh();
}
function localSummary(){
 const lines=[...missions.map(m=>m.titre),'Validation finale'].map((title,i)=>{
  const r=window.Evaluations?.resultat(i);
  const status=r?'Dernier essai local : '+Number(r.points)+' / 10 pour les choix. Justification à relire sur 4.':'Aucune copie locale vérifiée.';
  const help=r&&r.points<8?act(i<4?'m'+(i+1)+'/0':'synthese','Revoir les notions ciblées',''):'';
  return '<li><strong>'+esc(title)+'</strong> · '+status+' '+help+'</li>';
 });
 return '<section class="sheet"><h2>Mes validations locales</h2><p>Les scores ci-dessous concernent les questions à choix. Les transmissions Google et les réponses rédigées sont contrôlées séparément par l’enseignant.</p><ul>'+lines.join('')+'</ul></section>'
}
function revisions(){main.innerHTML=head('Révisions et transferts','Choisis une activité pour réutiliser les gestes et les mots du chapitre.')+'<div class="tiles">'+revTiles()+tile('ikea','Défi IKEA','Comparer deux parcours clients.')+tile('oral','Défi des marques','Répéter une présentation orale.')+tile('hanout','Le Hanout','Mesurer, approvisionner et orienter.')+tile('eval/4','Validation finale','Répondre individuellement.')+tile('pfmp','Bilan et PFMP','Choisir les prochains entraînements.')+'</div>'}
function profile(){
 const person=profiles[active], ids=Object.keys(profiles);
 main.innerHTML=head('Mon espace','Tu peux travailler en invité ou conserver ton parcours sur cet appareil. Les sauvegardes exportées sont personnelles.')+
 '<div class="split"><div><section class="sheet"><h2>'+esc(person?person.prenom+' '+person.nom:'Profil invité')+'</h2><p>Les réponses et exercices sont enregistrés dans ce navigateur. Sur un poste partagé, exporte ton fichier et retire ton profil en fin de séance. Une transmission au professeur nécessite une action distincte dans le formulaire.</p>'+
 '<div class="toolbar"><label>Changer de profil <select id="select-profile"><option value="invite">Invité</option>'+ids.map(id=>'<option value="'+esc(id)+'">'+esc(profiles[id].prenom+' '+profiles[id].nom+' · '+profiles[id].classe)+'</option>').join('')+'</select></label></div><details class="fiche" '+(!person?'open':'')+'><summary>Créer mon profil sur cet appareil</summary><form id="identity"><div class="fields"><label>Prénom<input required maxlength="70" name="prenom" autocomplete="given-name"></label><label>Nom<input required maxlength="70" name="nom" autocomplete="family-name"></label><label>Classe<input required maxlength="16" name="classe" value="2EPC"></label></div><button class="primary">Créer mon profil</button></form></details></section>'+
 '<section class="sheet"><h2>Mon parcours</h2><p>Une étape terminée indique que tu l’as parcourue. Le bilan, les corrections et les validations donnent d’autres repères sur tes acquis.</p>'+missions.map((m,i)=>'<div class="tile"><b>'+m.titre+'</b><span>'+completion(i+1)+' / '+steps(m).length+' étapes parcourues · '+esc(read('bilan.m'+(i+1),'Bilan à renseigner'))+'</span></div>').join('')+'<p>'+act('pfmp','Mon bilan et mes révisions')+'</p></section></div><aside class="sheet"><h2>Sauvegardes</h2><div class="actions"><button id="out">Exporter mon parcours JSON</button><button id="csv">Exporter mon relevé CSV</button></div><label class="blocklabel">Importer une sauvegarde dans un nouveau profil<input id="restore" type="file" accept=".json,application/json"></label><p id="import-note" role="status"></p><h3>Affichage</h3><label class="choice"><input id="motion" type="checkbox"> Réduire les animations</label><button id="forget">Effacer ce parcours de cet appareil</button></aside></div>';
 $('.split>div').insertAdjacentHTML('beforeend',localSummary());$('#select-profile').value=active;$('#select-profile').onchange=e=>{active=e.target.value;saveProfiles();render()};
 $('#identity').onsubmit=e=>{e.preventDefault();let d=Object.fromEntries(new FormData(e.target));for(const k in d)d[k]=d[k].trim();if(Object.values(d).some(x=>!x))return toast('Renseigne les trois champs.');const prev=active;const id=crypto.randomUUID();profiles[id]=d;
 const oldPrefix=window.storagePrefix();active=id;if(prev==='invite'){for(const st of [localStorage,sessionStorage])for(const k of Object.keys(st).filter(k=>k.startsWith(oldPrefix))){st.setItem(window.storagePrefix()+k.slice(oldPrefix.length),st.getItem(k));st.removeItem(k)}}saveProfiles();render();toast('Profil créé.')};
 $('#motion').checked=read('reducedMotion',false);$('#motion').onchange=e=>{put('reducedMotion',e.target.checked);document.documentElement.classList.toggle('no-motion',e.target.checked)};
 function payload(st){let prefix=window.storagePrefix();return Object.fromEntries(Object.keys(st).filter(k=>k.startsWith(prefix)).map(k=>[k.slice(prefix.length),st.getItem(k)]))}
 $('#out').onclick=()=>download('mon-parcours-decathlon.json',JSON.stringify({format:'decathlon-2epc',version:1,profil:person||{prenom:'Invité',nom:'',classe:'2EPC'},date:new Date().toISOString(),local:payload(localStorage),session:payload(sessionStorage)},null,2),'application/json');
 $('#csv').onclick=()=>{let rows=[['Nom','Prénom','Classe','Mission','Étapes parcourues','Étapes attendues','Autoévaluation'],...missions.map((m,i)=>[person?.nom||'',person?.prenom||'Invité',person?.classe||'2EPC',m.long,completion(i+1),steps(m).length,read('bilan.m'+(i+1),'Non renseignée')])];const quote=x=>'"'+String(x).replace(/^[=+@-]/,"'$&").replaceAll('"','""')+'"';download('mon-releve-decathlon.csv','\uFEFF'+rows.map(r=>r.map(quote).join(';')).join('\r\n'),'text/csv;charset=utf-8')};
 $('#restore').onchange=async e=>{let f=e.target.files[0];if(!f)return;let newId,previous=active;try{if(f.size>2e6)throw Error();let o=JSON.parse(await f.text());if(o?.format!=='decathlon-2epc'||o.version!==1||!o.profil||!o.local)throw Error();for(let k of ['prenom','nom','classe'])if(typeof o.profil[k]!=='string'||o.profil[k].length>90)throw Error();
 for(const obj of [o.local,o.session||{}]){if(!obj||Array.isArray(obj)||typeof obj!=='object'||Object.keys(obj).length>550)throw Error();for(let [k,v] of Object.entries(obj)){if(!/^[\w.:-]{1,120}$/.test(k)||typeof v!=='string'||v.length>500000)throw Error();JSON.parse(v)}}
 newId=crypto.randomUUID();profiles[newId]={nom:o.profil.nom,prenom:o.profil.prenom,classe:o.profil.classe};active=newId;
 for(const [st,entries] of [[localStorage,o.local],[sessionStorage,o.session||{}]])for(const [k,v] of Object.entries(entries))st.setItem(window.storagePrefix()+k,v);saveProfiles();render();toast('Sauvegarde importée dans un nouveau profil.')}
 catch{if(newId){const prefix='tdv.v1.'+newId+'.';for(const st of [sessionStorage,localStorage])for(const k of Object.keys(st).filter(k=>k.startsWith(prefix)))st.removeItem(k);delete profiles[newId];active=previous;saveProfiles()}$('#import-note').textContent='Import impossible. Choisis un export JSON complet de cette application.'}};
 $('#forget').onclick=()=>{if(!confirm('Effacer les réponses et le profil actifs sur cet appareil ? Exporte ton travail si tu veux le conserver.'))return;const prefix=window.storagePrefix();for(const st of [localStorage,sessionStorage])for(const k of Object.keys(st).filter(k=>k.startsWith(prefix)))st.removeItem(k);delete profiles[active];active='invite';saveProfiles();render();toast('Parcours effacé de cet appareil.')};
}
const pages={
 lexique:['Lexique professionnel','Jeux','lexique'],game:['Lexique Game','Jeux','game'],escape:['Le magasin va ouvrir','Jeux','escape'],
 ikea:['Défi IKEA','Transferts','ikea'],oral:['Défi des marques','Transferts','oral'],prof:['Espace enseignant','Transferts','prof'],
 synthese:['Synthèse du dossier','Transferts','synthese'],pfmp:['Bilan de compétences et PFMP','Transferts','pfmp'],hanout:['Transfert au Hanout','Rayon','hanout']
};
function render(){
 window.dispatchEvent(new Event('decathlon:leave'));let [route='accueil',idx]=location.hash.slice(1).split('/');if(!route)route='accueil';if(route==='main'){main.focus();return}
 document.documentElement.classList.toggle('no-motion',read('reducedMotion',false));document.querySelector('#profile-label').textContent=profiles[active]?.prenom||'Mon espace';
 document.querySelectorAll('.barinner nav a').forEach(a=>{let current=route==='game'?'game':route==='prof'?'prof':['escape','lexique','revision','synthese','pfmp','ikea','hanout','oral'].includes(route)?'revision':'accueil';if(a.hash==='#'+current)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 if(/^m[1-4]$/.test(route))mission(Number(route[1]),Number(idx));else if(route==='profil')profile();else if(route==='revision')revisions();else if(route==='decouverte')discover();else if(route==='chaine')chain();else if(route==='diagnostic')diag();
 else if(route==='eval'){let i=Math.min(4,Math.max(0,Number(idx)||0));main.innerHTML=head(i===4?'Validation finale':'Validation de la mission '+(i+1))+'<div class="work" id="module"></div>';window.Evaluations.mount($('#module'),i)}
 else if(pages[route]){let [name,mod,fn]=pages[route];main.innerHTML=crumbs(name)+'<section id="module" class="sheet"></section>';window[mod][fn]($('#module'));if(route==='prof')$('#module').insertAdjacentHTML('beforeend','<details class="fiche"><summary>Accès direct aux ateliers et validations</summary><div class="tiles">'+missions.map((m,i)=>tile('m'+(i+1)+'/0',m.titre,'Mission '+(i+1))).join('')+[0,1,2,3,4].map(i=>tile('eval/'+i,i<4?'Validation mission '+(i+1):'Validation finale','Accès élève')).join('')+'</div></details>')}
 else home();

 if(route==='pfmp')main.insertAdjacentHTML('beforeend',localSummary());
 if(route==='prof')$('#module').insertAdjacentHTML('beforeend','<details class="fiche"><summary>Ressources du manuel et référentiel</summary><ul>'+DECATHLON_SOURCES.manual.map(r=>'<li><a href="'+esc(r.url)+'" target="_blank" rel="noopener">'+esc(r.label)+'</a> · '+esc(r.type)+' · p. '+r.page+'</li>').join('')+'</ul><a href="'+DECATHLON_SOURCES.curriculum.url+'" target="_blank" rel="noopener">Référentiel du CAP EPC</a></details>');
 if(route==='prof')$('#module').insertAdjacentHTML('beforeend','<details class="fiche"><summary>Fiches de mathématiques à imprimer</summary><p><a href="supports/maths-eleve.html" target="_blank" rel="noopener">Fiche élève : quantités à mettre en rayon</a></p><p><a href="supports/maths-corrige.html" target="_blank" rel="noopener">Corrigé et fiche de conduite</a></p></details>');
 enableVocabulary(route);
 document.title=(main.querySelector('h1')?.textContent||pages[route]?.[0]||'Parcours')+' | Terrain de vente';
 if(memoryMode)toast('Le stockage local est indisponible sur cet appareil.');
}
document.addEventListener('decathlon:validation',()=>location.hash='eval/4');
window.addEventListener('hashchange',()=>{render();main.focus({preventScroll:true});window.scrollTo({top:0,behavior:'instant'})});render();
