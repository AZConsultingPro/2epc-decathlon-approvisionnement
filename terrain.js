/* Six ateliers indépendants. Les nombres du catalogue sont des données d'exercice. */
(() => {
  'use strict';
  const key = name => (typeof window.storagePrefix==='function' ? window.storagePrefix() : 'epc-decathlon.') + 'terrain.v1.' + name;
  const inMemory = {};
  const esc = (value) => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const norm = (value) => String(value).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
  function state(name, initial) {
    try { return {...initial,...JSON.parse(localStorage.getItem(key(name)) || '{}')}; }
    catch { return {...initial,...inMemory[key(name)]}; }
  }
  function persist(name, s) {
    inMemory[key(name)] = s;
    try { localStorage.setItem(key(name), JSON.stringify(s)); } catch { /* En mémoire si le navigateur refuse le stockage. */ }
  }
  const btn = (label,action,value='',cls='') => `<button type="button" class="tr-btn ${cls}" data-tr="${action}" data-v="${esc(value)}">${label}</button>`;
  const feedback = (text, ok=false) => `<div class="tr-feedback ${ok?'tr-ok':''}" role="status">${esc(text)}</div>`;
  const hints = (h1,h2,answer) => `<div class="tr-hints"><details><summary>Indice 1</summary><p>${h1}</p></details><details><summary>Indice 2</summary><p>${h2}</p></details><details><summary>Correction expliquée</summary><p>${answer}</p></details></div>`;
  const steps = (labels,active,action) => `<div class="tr-tabs" aria-label="Étapes">${labels.map((x,i)=>btn(x,action,i,i===active?'tr-sel':'')).join('')}</div>`;
  function mount(host,name,defaults,body,action) {
    const s=state(name,defaults);
    const root=document.createElement('section'); root.className='terrain'; host.replaceChildren(root);
    const draw=()=>{root.innerHTML=body(s);};
    root.addEventListener('click',e=>{
      const b=e.target.closest('[data-tr]'); if(!b || !root.contains(b))return;
      e.preventDefault(); const active=b.dataset.tr, value=b.dataset.v;
      const out=action(active,value,s,root,e);
      persist(name,s);
      if(out!==false) {
        draw();
        const target=Array.from(root.querySelectorAll('[data-tr]')).find(el=>el.dataset.tr===active && el.dataset.v===value);
        target?.focus({preventScroll:true});
      }
    });
    root.addEventListener('keydown',e=>{
      if((e.key==='Enter'||e.key===' ') && e.target.matches('g[role=button][data-tr]')){
        e.preventDefault(); e.target.dispatchEvent(new MouseEvent('click',{bubbles:true}));
      }
    });
    root.addEventListener('input',e=>{const k=e.target.dataset.field;if(k){s[k]=e.target.value;persist(name,s);}});
    draw();return {root,s,draw,save:()=>persist(name,s)};
  }
  const zones=[
    ['Randonnée','Une tente et des chaussures pour partir sur un sentier.','tent','#dcedc2'],
    ['Glisse','Une planche pour surfer et un maillot pour les activités aquatiques de ce plan.','surf','#b5e9ee'],
    ['Fitness','Un step, un banc ou un haltère pour les exercices en salle.','dumb','#e8d9fa'],
    ['Nature','Le matériel de pêche est regroupé dans cet univers.','rod','#c8e8d2'],
    ['Running et trail','Les chaussures de course et les cuissards de trail.','shoe','#ffe4b2'],
    ['Cycle','Les vélos, les pièces et le matériel de réparation.','bike','#b9dcf8'],
    ['Sports de précision','Des boules de pétanque ou du matériel de tir à l’arc.','bow','#f2d9ca'],
    ['Sports de raquettes et golf','Le tennis, le tennis de table et le golf.','racket','#eee6aa'],
    ['Sports collectifs','Le football et le basket se jouent en équipe.','ball','#f8c6bd']
  ];
  const glyph={
    tent:'<path d="M5 43 28 9l25 34H5Zm13 0L29 24l11 19M24 6l8 10m2-10-6 10"/>',
    surf:'<path d="M7 46C10 20 31 5 51 6c-1 21-20 42-44 40ZM9 44 47 10M25 38l9-3"/>',
    dumb:'<path d="M8 19h6v22H8zM15 13h6v34h-6zM21 26h17v7H21zM38 13h6v34h-6zM45 19h6v22h-6z"/>',
    rod:'<path d="m5 50 31-38 14-6-10 14M30 18Q46 8 49 7v28q0 8-6 6l-2-5"/>',
    shoe:'<path d="m7 34 8-16 7 10 9-5 6 10 14 4 2 7H6Z M9 39h36M25 29l4-2m1 6 4-2"/>',
    bike:'<circle cx="13" cy="39" r="9"/><circle cx="45" cy="39" r="9"/><path d="m13 39 9-20 9 20H13l23-15 9 15-6-24h6M17 18h10"/>',
    bow:'<path d="M9 11q42 18 5 40L9 11Zm3 21h39m-7-4 7 4-7 4"/>',
    racket:'<ellipse cx="38" cy="20" rx="13" ry="17" transform="rotate(38 38 20)"/><path d="m25 32-17 19-4-4 18-18m6-10 12 11m-8-17 13 12"/>',
    ball:'<circle cx="29" cy="29" r="21"/><path d="m29 20 9 7-4 10H23l-4-10 10-7Zm0-12v12m-21 4 11 3m4 10-7 8m18-8 8 8m-4-18 11-4"/>',
    tennis:'<circle cx="29" cy="29" r="20"/><path d="M15 15q22 4 25 30M38 12q-1 17 10 23"/>',
    swimsuit:'<path d="M18 8h7q1 14 8 0h7l-1 17 6 17-10 2-6 9-6-9-10-2 6-17z"/>',
    tire:'<circle cx="29" cy="29" r="22"/><circle cx="29" cy="29" r="15"/><path d="m15 12 3 4m24 23 4 2m-16 2v7m-19-23 5 1"/>',
    boules:'<circle cx="18" cy="34" r="12"/><circle cx="39" cy="27" r="14"/><circle cx="42" cy="47" r="3"/><path d="M10 27q8 1 15 12m7-22q5 8 17 12"/>',
    paddle:'<path d="M22 33C9 23 19 6 33 7c15 0 20 15 12 24-6 8-12 6-18 7L14 50l-6-5Z"/>',
    basket:'<circle cx="29" cy="29" r="21"/><path d="m13 15 30 28M46 16 14 43m-5-17q15 5 20 23m1-41q2 12 20 19"/>',
    bench:'<path d="M5 36h39v6H5zM10 42v9m27-9v9M17 34V14m23 20V14M11 17h36m-32-7v13m29-13v13"/>',
    pump:'<path d="M16 48h20m-13-1V22h6v25M26 22V9m-8 0h16m-4 31c19 6 17-9 17-18l4-3"/>',
    shirt:'<path d="m20 10 8 4 10-4 12 10-7 8-6-4v24H19V24l-5 4-7-8Z"/>',
    shorts:'<path d="M14 13h31l4 33H33l-4-17-6 17H9Zm0 6h31"/>',
    step:'<path d="m5 28 9-10h34l7 10-4 12H7zM5 28h50M11 39v6m35-6v6"/>',
    reel:'<circle cx="26" cy="29" r="12"/><circle cx="26" cy="29" r="7"/><path d="m35 22 9-10 5 3m-28 25-6 9m17-11 11 2 6-5"/>',
    net:'<ellipse cx="36" cy="19" rx="16" ry="11"/><path d="M20 18q0 23 19 17l11-15M27 31 9 50l-3-3 16-20m7-14 7 15m2-18 5 16"/>',
    target:'<circle cx="29" cy="29" r="21"/><circle cx="29" cy="29" r="14"/><circle cx="29" cy="29" r="7"/><circle cx="29" cy="29" r="1"/>',
    box:'<path d="m5 18 24-11 24 11-24 12zm0 0v25l24 10 24-10V18M29 30v23M15 13l25 12"/>',
    cart:'<path d="M5 12h8l6 26h26l8-20H15"/><circle cx="22" cy="46" r="3"/><circle cx="43" cy="46" r="3"/>',
    phone:'<rect x="15" y="4" width="28" height="49" rx="5"/><path d="M23 10h12m-10 37h8"/>',
    trolley:'<path d="M8 8h7l10 36h24M21 36l6 2 19-5-5-20-21 5"/><circle cx="23" cy="47" r="5"/>'
  };
  function icon(key,color='#e0edff') {
    return `<svg class="tr-icon" viewBox="0 0 58 58" aria-hidden="true" style="background:${color}" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">${glyph[key]||glyph.box}</svg>`;
  }
  const requestText=(key,label,s)=>`<label class="tr-label">${label}<textarea rows="2" data-field="${esc(key)}">${esc(s[key])}</textarea></label>`;
  const zoneRects=[[33,33,133,49],[33,108,133,53],[33,201,133,53],[33,292,133,50],[212,33,136,49],[212,108,136,53],[212,201,136,53],[212,292,136,50],[212,380,136,50]];
  const nodes={E:[372,93],B:[372,180],C:[372,272],D:[372,360],S:[372,451],F:[188,451],G:[16,451],H:[16,360],I:[16,272],J:[16,180],K:[16,93],L:[188,93],M:[188,180],N:[188,272],O:[188,360]};
  const edges='EB BC CD DS SF FG GH HI IJ JK KL LE BM CN DO LM MN NO OF JM IN HO'.split(' ');
  const names={E:'Entrée',B:'Devant le cycle',C:'Périphérie est',D:'Périphérie est, bas',S:'Angle sud-est',F:'Croisement sud',G:'Angle sud-ouest',H:'Périphérie ouest, bas',I:'Périphérie ouest',J:'Entre glisse et fitness',K:'Périphérie ouest, haut',L:'Centre, côté entrée',M:'Allée centrale',N:'Centre du magasin',O:'Centre, côté fond'};
  function mapView(s){
    const path=s.path||['E'];
    return `<svg class="tr-map" viewBox="0 0 396 475" aria-label="Plan pédagogique interactif du magasin"><rect x="4" y="7" width="385" height="459" rx="13" fill="#f1f5f8" stroke="#8c9fb0"/>${edges.map(x=>`<path d="M${nodes[x[0]].join(' ')} L${nodes[x[1]].join(' ')}" fill="none" stroke="white" stroke-width="11"/>`).join('')}${zones.map(([z,_,__,color],i)=>{const [x,y,w,h]=zoneRects[i];const words=z==='Sports de raquettes et golf'?['Raquettes','et golf']:z==='Sports de précision'?['Sports de','précision']:z==='Sports collectifs'?['Sports','collectifs']:[z];return `<g role="button" tabindex="0" data-tr="zone" data-v="${i}" aria-label="Explorer ${z}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="7" fill="${color}" stroke="#879aaa"/><text text-anchor="middle" x="${x+w/2}" y="${y+(words.length>1?20:31)}" fill="#182b46" font-size="13" font-weight="700">${words.map((t,j)=>`<tspan x="${x+w/2}" dy="${j?16:0}">${t}</tspan>`).join('')}</text></g>`;}).join('')}<polyline points="${path.map(n=>nodes[n]?.join(',')).join(' ')}" fill="none" stroke="#164cbc" stroke-width="5" stroke-linejoin="round"/>${Object.keys(nodes).map(k=>`<g role="button" tabindex="0" data-tr="move" data-v="${k}" aria-label="Se déplacer vers ${names[k]}"><circle cx="${nodes[k][0]}" cy="${nodes[k][1]}" r="13" fill="transparent"/><circle cx="${nodes[k][0]}" cy="${nodes[k][1]}" r="${path.at(-1)===k?7:5}" fill="${path.at(-1)===k?'#eb582b':'#254665'}" stroke="white" stroke-width="1.5"/></g>`).join('')}</svg>`;
  }
  function plan(host){
    mount(host,'plan',{tab:0,path:['E'],z:0},s=>{
      const z=zones[s.z]||zones[0],p=s.path;
      return `<h3>Plan du magasin</h3>${steps(['Explorer les univers','Tracer le parcours','Comparer les allées'],s.tab,'tab')}<div class="tr-pair"><div>${mapView(s)}</div><div>${s.tab===0?`<h4>Quel rayon conseiller ?</h4><p>Touche un univers sur le plan. Repère un article que tu pourrais y trouver.</p>${icon(z[2],z[3])}<h4>${z[0]}</h4><p>${z[1]}</p>${zonePhoto(s.z)}${hints('Les couleurs regroupent les articles par pratique.','Pour des balles de tennis, cherche le sport qui utilise une raquette.','Les balles de tennis sont en raquettes et golf. Les ballons de basket sont en sports collectifs. Une famille de produits aide à orienter le client.')}`:s.tab===1?`<h4>Rejoins l’allée centrale</h4><p>Depuis l’entrée, longe le rayon cycle sur ta droite, fais le tour par le fond et remonte sur la gauche. Entre glisse et fitness, rejoins le centre.</p><p>Choisis les points successifs dans les allées. Le point orange indique ta position.</p><strong>Position : ${names[p.at(-1)]}</strong><p>${p.map(k=>names[k]).join(' › ')}</p>${btn('Annuler le dernier pas','back')} ${btn('Repartir de l’entrée','reset')} ${btn('Vérifier le trajet','route','','tr-primary')}${s.msg?feedback(s.msg,s.good):''}${hints('Reste sur le bord extérieur après le rayon cycle.','Passe par les deux angles du fond puis choisis le point entre la glisse et le fitness.','Le trajet attendu est entrée, cycle, fond du magasin, côté ouest, passage entre glisse et fitness, puis centre. Remonter tout de suite par le milieu évite une partie de la visite.')}`:`<h4>Explique la fonction des allées</h4><p>Un client veut visiter tout le magasin. Un autre veut aller directement chercher une pompe. Décris leurs parcours et compare le temps passé.</p>${requestText('rep','Ta comparaison',s)}${hints('Regarde le bord du magasin puis sa colonne centrale.','La périphérique fait le tour. Une secondaire relie deux axes et dessert les rayons.','Pour une découverte, la périphérique expose davantage de produits mais rallonge le trajet. Pour une pompe, la principale puis une secondaire menant au cycle font gagner du temps. Comme en réserve, les voies de circulation doivent rester libres.')}`}</div></div>`;
    },(a,v,s)=>{
      if(a==='tab'){s.tab=+v;s.msg='';}
      if(a==='zone'){s.z=+v;s.tab=0;}
      if(a==='move'){s.tab=1;const last=s.path.at(-1);s.good=false;if(last===v)return;s.msg='';if(edges.includes(last+v)||edges.includes(v+last)){s.path=[...s.path,v].slice(-100);}else s.msg='Ce point est trop loin. Choisis le prochain croisement de ton allée.';}
      if(a==='back'&&s.path.length>1){s.path.pop();s.msg='';}if(a==='reset'){s.path=['E'];s.msg='';}
      if(a==='route'){const expected='EBCDSFGHIJM';s.good=s.path.join('')===expected;s.msg=s.good?'Trajet validé. Tu as utilisé les allées périphérique, secondaire et principale.':'Vérifie le passage devant le cycle, les deux angles du fond, puis le passage entre glisse et fitness. Annule un pas pour corriger.';}
    });
  }
  function zonePhoto(index){const url='assets/'+['randonnee','glisse','fitness','nature','running','cycle','precision','raquettes','collectifs'][index]+'.webp';return url?`<img class="tr-photo" loading="lazy" src="${esc(url)}" alt="Exemple de l’univers ${esc(zones[index][0])}">`:'';}
  const catalogue=[
    {name:'Chaussures de course Stratus',ref:'RUN-310',price:'69,90',zone:4,key:'shoe',colors:['Noir','Blanc'],sizes:['40','41','42','43'],stock:7,review:'Bon amorti sur route.',note:'4,4'},
    {name:'Kit de réparation vélo',ref:'8513471',price:'8,50',zone:5,key:'pump',colors:['Noir'],sizes:['Unique'],stock:12,review:'Kit compact pour le sac.',note:'4,6'},
    {name:'Jupe-short de randonnée NH500',ref:'RAN-500',price:'24,90',zone:0,key:'shorts',colors:['Kaki','Bleu','Noir'],sizes:['S','M','L','XL'],stock:8,review:'Agréable pendant la marche.',note:'4,3'},
    {name:'VTT randonnée ST 120',ref:'CYC-120',price:'349,00',zone:5,key:'bike',colors:['Noir','Bleu'],sizes:['S','M','L','XL'],stock:3,review:'Réglages simples.',note:'4,5'},
    {name:'Raquette de tennis loisir',ref:'TEN-200',price:'29,90',zone:7,key:'racket',colors:['Bleu'],sizes:['2','3'],stock:0,review:'Maniable en débutant.',note:'4,2'},
    {name:'Ballon de basket extérieur',ref:'BAS-700',price:'16,90',zone:8,key:'basket',colors:['Orange'],sizes:['5','7'],stock:10,review:'Bonne prise en main.',note:'4,7'}
  ];
  const demandes=[
    ['Je cherche la chaussure de course Stratus. Quel est son prix ?',0,'price','69,90 €','Cherche Stratus plutôt que le prix d’une autre chaussure.','Sur sa fiche, lis le montant suivi du signe euro.','Elle coûte 69,90 € dans notre catalogue pédagogique.'],
    ['Quel article porte la référence 8513471 ?',1,'ref','Kit de réparation vélo','La référence identifie un article précis.','Saisis les sept chiffres dans la barre de recherche.','Il s’agit du kit de réparation vélo. Un nom voisin ne suffit pas pour identifier cette référence.'],
    ['En combien de coloris existe la jupe-short NH500 ?',2,'colors','3 coloris','Cherche NH500 puis lis les déclinaisons.','Compte les couleurs proposées, pas les tailles.','Trois coloris sont référencés : kaki, bleu et noir.'],
    ['Quelles tailles proposez-vous pour le VTT ST 120 ?',3,'sizes','S, M, L, XL','Repère le modèle ST 120.','La ligne Tailles indique la gamme. Le stock global ne confirme pas la disponibilité par taille.','La gamme comprend S, M, L et XL. Pour promettre une taille précise, il faut vérifier le stock de cette variante.'],
    ['Puis-je repartir aujourd’hui avec votre raquette loisir ?',4,'stock','Indisponible en magasin','Consulte la disponibilité du magasin sélectionné.','Un produit visible dans le catalogue peut avoir un stock égal à zéro.','Le stock affiché est nul dans le magasin de l’exercice. Je peux vérifier un autre magasin ou une solution de livraison avant de vous engager.']
  ];
  function option(value,label,selected){return `<option value="${esc(value)}" ${selected?'selected':''}>${esc(label)}</option>`;}
  function shopBody(s){
    const task=demandes[s.task],p=catalogue[s.product]||catalogue[0];
    let page='';
    const photoPage=(item)=>zonePhoto(item.zone);
    if(s.tab===0) {
      const hits=catalogue.map((p,i)=>({p,i})).filter(({p})=>(s.zone==='tous'||String(p.zone)===s.zone)&&norm(p.name+' '+p.ref+' '+zones[p.zone][0]).includes(norm(s.query)));
      page=`<div class="tr-search"><label>Rechercher un produit ou une référence<input type="search" data-field="query" value="${esc(s.query)}" placeholder="Ex. 8513471"></label><label>Univers<select data-field="zone">${option('tous','Tous les univers',s.zone==='tous')}${[0,4,5,7,8].map(i=>option(i,zones[i][0],String(i)===s.zone)).join('')}</select></label>${btn('Rechercher','search','','tr-primary')}</div><div class="tr-products">${hits.map(({p,i})=>`<article>${icon(p.key,zones[p.zone][3])}<b>${p.name}</b><small>Réf. ${p.ref}</small><strong>${p.price} €</strong>${btn('Ouvrir la fiche','product',i)}</article>`).join('')||'<p>Aucun résultat. Vérifie la référence ou choisis « Tous les univers ».</p>'}</div>`;
    } else if(s.tab===1){
      page=`<div class="tr-pair"><div>${photoPage(p)}<small>Illustration de l’univers ${zones[p.zone][0]}</small></div><div><h4>${p.name}</h4><p>Réf. <strong>${p.ref}</strong> · ${p.price} €</p><p>Couleurs : ${p.colors.join(', ')}<br>Tailles : ${p.sizes.join(', ')}</p><p>Magasin école : <strong>${p.stock ? p.stock+' en stock, toutes variantes confondues' : 'indisponible'}</strong></p><p>Avis produit : ${p.note}/5. « ${p.review} »</p>${p.stock?btn('Ajouter un exemplaire au panier fictif','add',s.product,'tr-primary'):''}</div></div>`;
    } else if(s.tab===2){
      page=`<h4>Compte client de démonstration</h4><p>Profil fictif : Camille Martin. Adresse de démonstration : 10 rue du Stade, Ville-école.</p><p>Peut-on annoncer cette adresse à voix haute devant les autres clients ?</p>${btn('Oui, pour aller plus vite','privacy','non')} ${btn('Non, proposer une vérification discrète','privacy','oui')}`;
    } else if(s.tab===3){
      page=`<h4>Panier fictif</h4>${s.basket.length?`<ul>${s.basket.map((idx,i)=>`<li>${catalogue[idx].name} · ${catalogue[idx].price} € ${btn('Retirer','remove',i)}</li>`).join('')}</ul><p>Total : ${(s.basket.reduce((sum,i)=>sum+Math.round(Number(catalogue[i].price.replace(',','.'))*100),0)/100).toLocaleString('fr-FR',{style:'currency',currency:'EUR'})}</p>`:'<p>Ton panier est vide. Ouvre une fiche produit pour ajouter un article.</p>'}<p>Aucune commande ni donnée bancaire n’est transmise.</p>`;
    } else if(s.tab===4){
      page=`<h4>Assistant de démonstration</h4><p>Avant de visionner la vidéo, repère une demande que le robot peut traiter et une situation qui nécessite un conseiller.</p><p><a href="https://hachette-clic.fr/25epc014" rel="noopener" target="_blank">Voir la vidéo « Le chatbot » du manuel (1 min 35)</a></p>${['Vérifier un stock','Suivre une commande','Contacter un conseiller'].map((x,i)=>btn(x,'chat',i)).join(' ')}${requestText('observ','Après la vidéo, donne un exemple de passage du robot au conseiller.',s)}${hints('Une demande précise et répétitive peut être automatisée.','Quand la demande contient une exception ou un incident, qui peut vérifier le dossier ?','Un robot peut guider vers le suivi de commande. Si un colis est indiqué livré mais reste introuvable, un conseiller vérifie le dossier par un canal privé.')}`;
    } else {
      page='<h4>Avis sur le site</h4><p>« J’ai retrouvé mon panier après la recherche. » · « Le filtre par univers m’a aidée. »</p><p>Ces avis concernent la navigation. Sur chaque fiche, les avis produit décrivent un article.</p>';
    }
    return `<h3>Terminal de vente</h3><p>Catalogue fictif et stable pour l’exercice. Les références, stocks et prix affichés ici ne renseignent pas le stock réel de Decathlon.</p><div class="tr-brief"><b>Demande ${s.task+1}/${demandes.length}</b><p>« ${task[0]} »</p></div><div class="tr-browser"><div class="tr-address"><span aria-hidden="true">● ● ●</span> boutique-ecole.example / sport</div>${steps(['Catalogue','Fiche produit','Mon compte','Panier ('+s.basket.length+')','Chatbot','Avis site'],s.tab,'shopTab')}${page}</div>${s.notice?feedback(s.notice):''}${requestText('answer'+s.task,'Réponds au client avec une phrase précise.',s)}${hints(task[4],task[5],task[6])}${btn('Demande précédente','prevTask')} ${btn('Demande suivante','nextTask','','tr-primary')}`;
  }
  function boutique(host){
    const {root,s,draw,save}=mount(host,'boutique',{tab:0,product:0,task:0,basket:[],query:'',zone:'tous'},shopBody,(a,v,s)=>{
      s.notice='';
      if(a==='shopTab')s.tab=Number(v);
      if(a==='product'){s.product=+v;s.tab=1;}
      if(a==='add'){const idx=+v;if(s.basket.filter(x=>x===idx).length<catalogue[idx].stock){s.basket.push(idx);s.notice='Un exemplaire ajouté au panier fictif.';}else s.notice='Le panier atteint le stock disponible.';}
      if(a==='remove')s.basket.splice(+v,1);
      if(a==='privacy')s.notice=v==='oui'?'Exact. Demande une confirmation discrète et consulte seulement les données utiles.':'La confidentialité du client prime. Propose de vérifier discrètement ses coordonnées.';
      if(a==='chat')s.notice=['Assistant : ouvre la fiche du produit et consulte la disponibilité de ton magasin.','Assistant : dans ce cas fictif, retrouve le statut dans ton compte avec ta référence de commande.','Assistant : un conseiller reprend la demande. Évite de partager des informations personnelles dans un espace public.'][v];
      if(a==='nextTask'||a==='prevTask'){s.task=(s.task+(a==='nextTask'?1:demandes.length-1))%demandes.length;s.tab=0;s.query='';s.zone='tous';}
    });
    root.addEventListener('change',e=>{if(e.target.dataset.field==='zone'){s.zone=e.target.value;save();draw();}});
    root.addEventListener('keydown',e=>{if(e.target.dataset.field==='query'&&e.key==='Enter'){e.preventDefault();draw();root.querySelector('input[type=search]')?.focus();}});
  }
  const mobileCases=[
    ['Comparer deux modèles','Ton client hésite entre deux articles et veut éviter un déplacement inutile.',['Lire seulement le prix le plus bas','Comparer les caractéristiques, lire les avis puis vérifier le stock','Attendre que le livreur choisisse'],1,'Les avis éclairent l’usage, les caractéristiques renseignent le besoin et la disponibilité permet de préparer le déplacement.','La disponibilité et l’adéquation au besoin sont deux informations différentes.','Commence par comparer les fiches, puis choisis le magasin.'],
    ['Échanger avec le magasin','Le client souhaite reprendre le sport et être prévenu des animations locales.',['Commander deux tailles','Demander un conseil à un expert et suivre les actualités du magasin','Donner son adresse postale dans les avis'],1,'Le fil du magasin informe sur les événements. Un expert peut proposer un conseil adapté. Un avis public sert à partager une expérience.','Cherche une fonction qui permet l’échange.','Distingue actualité du magasin, recommandation personnelle et commentaire public.'],
    ['Commander sur mobile','Le client commande depuis le bus et veut récupérer son achat en sortant du travail.',['Retrait en magasin après confirmation','Paiement en caisse sans commande','Livraison à domicile uniquement'],0,'Le client commande sur mobile puis retire en magasin : c’est un parcours cross-canal. Le délai de 1 h est une donnée du cas du manuel. Attendre la confirmation.','Le client veut passer d’un canal numérique au magasin.','Une commande validée et un article prêt au retrait ne sont pas le même état.'],
    ['Choisir une livraison','Le magasin est loin et personne ne sera chez le client en journée.',['Retrait immédiat obligatoire','Faire une nouvelle commande au hasard','Choisir un point relais disponible et vérifier les horaires'],2,'Le point relais permet un retrait adapté aux horaires. La livraison à domicile convient si le client peut réceptionner le colis.','Partir des contraintes du client.','Compare les modalités de remise du colis.'],
    ['Relier les canaux','Le vendeur retrouve le panier commencé sur mobile et les informations de stock partagées avec le site.',['Monocanal','Multicanal avec des canaux indépendants','Omnicanal avec des informations partagées'],2,'Les informations sont cohérentes d’un point de contact à l’autre. Monocanal : un canal. Multicanal : plusieurs canaux possibles. Cross-canal : plusieurs canaux successifs pour un achat. Omnicanal : parcours coordonné.','Observe ce qui circule entre les canaux.','Le panier est-il repris sans recommencer ?']
  ];
  function mobile(host){
    mount(host,'mobile',{i:0,choices:{}},s=>{const c=mobileCases[s.i],selection=s.choices[s.i];return `<h3>Accompagner un client sur mobile</h3>${steps(mobileCases.map(c=>c[0]),s.i,'go')}<div class="tr-pair"><div><img src="assets/tablette.webp" alt="Consultation d’un outil numérique en rayon" class="tr-photo" loading="lazy"></div><div><h4>${c[0]}</h4><p>${c[1]}</p>${c[2].map((x,i)=>btn(x,'mobileChoice',i,'tr-option')).join('')}${selection!==undefined?feedback(selection===c[3]?c[4]:'Reprends la contrainte du client et compare les trois actions.',selection===c[3]):''}${hints(c[5],c[6],c[4])}</div></div>`;},(a,v,s)=>{if(a==='go')s.i=+v;if(a==='mobileChoice')s.choices[s.i]=+v;});
  }
  const unpack=[
    ['Préparer le poste','reception','Une livraison de cartons vient d’arriver. Tu dois libérer des articles pour la mise en rayon.','Où installer ton poste ?',['Devant une issue pour avoir de la place','Sur une zone prévue, stable et dégagée','Dans le passage vers les caisses'],1,'Vérifie le sol et les voies de circulation.','Cherche une surface stable, à l’écart du passage.','Prépare le matériel dans la zone prévue. Un carton devant une issue crée un obstacle, même pour quelques minutes.'],
    ['Ouvrir le colis','deballage','L’emballage contient des vêtements pliés juste sous le ruban.','Comment protéger le contenu ?',['Utiliser l’outil autorisé selon la procédure et ouvrir sans entamer le vêtement','Tirer fortement sur le vêtement par la fente','Enfoncer profondément la lame dans le carton'],0,'Imagine où se trouve le textile sous le ruban.','Le choix de l’outil et la maîtrise du geste protègent le produit et les mains.','Pose le colis de façon stable. Utilise le matériel autorisé selon les consignes du tuteur. Évite un outil ou un geste pouvant atteindre le produit ou une personne.'],
    ['Contrôler et identifier','controle','Deux modèles proches se ressemblent, mais n’ont ni la même référence ni la même taille.','Que compares-tu avant de les trier ?',['La couleur du carton seulement','Le prix estimé','La référence, la variante et l’état de chaque article'],2,'Une photo ne différencie pas toujours deux variantes.','Rapproche le produit de l’étiquette et du document de livraison.','Vérifie référence, quantité et état. Un article attribué à une mauvaise référence fausse le stock et peut tromper le client.'],
    ['Traiter une anomalie','avarie','Un emballage arrive écrasé et le produit semble abîmé.','Que faire avant la présentation ?',['Cacher le défaut au fond du rayon','Isoler selon la procédure et signaler au tuteur','Jeter immédiatement sans trace'],1,'Demande-toi si tu peux garantir un article vendable.','Il faut conserver une trace et respecter la procédure du magasin.','Écarte le produit du stock vendable et signale son état. Note la référence et la quantité selon les consignes. Un article abîmé non signalé peut créer un écart de stock.'],
    ['Trier les emballages','tri','Le produit est prêt et plusieurs emballages restent sur le poste.','Quelle action respecte le lieu de travail ?',['Laisser les films au sol','Mélanger tous les déchets','Trier carton et autres emballages selon les consignes locales'],2,'Observe la destination de chaque matériau.','Un contenant adapté évite d’encombrer le sol et permet la collecte.','Évacue les emballages avec le matériel prévu, dans le bon flux de tri. Vérifie que le passage est libre avant de déplacer les produits.'],
    ['Préparer le transfert','obstacle','Des colis occupent l’allée menant au rayon. Le magasin accueille des clients.','Quelle est la priorité ?',['Sécuriser le passage, dégager l’obstacle selon la procédure et préparer le matériel adapté','Passer sans ralentir','Déposer les colis dans un autre passage client'],0,'Qui pourrait emprunter cette voie ?','Laisse une circulation sûre avant de transporter les articles.','Sécurise et libère le passage avec ton tuteur si nécessaire. Trie les produits par destination et transporte une charge stable avec le matériel adapté.'],
    ['Présenter les produits','facing','Le poste est dégagé et la marchandise identifiée.','Quelle présentation facilite le choix ?',['Tout empiler au-dessus de la limite','Placer la bonne référence à l’emplacement prévu et vérifier la lisibilité','Mélanger les couleurs sans vérifier les étiquettes'],1,'Le client doit relier l’article à son prix.','Vérifie emplacement, stabilité et correspondance étiquette-produit.','Range par univers et référence. Contrôle le résultat depuis l’allée. Le bon article au bon endroit évite la perte de temps et les erreurs de stock.']
  ];
  function deballage(host) {
    mount(host,'deballage',{i:0,chosen:{}},s=>{
      const c=unpack[s.i],answered=s.chosen[s.i];
      return `<h3>Du colis au rayon</h3><p>Observe la situation, puis choisis le geste professionnel.</p><div class="tr-pair"><figure><img class="tr-photo" src="assets/${c[1]}.webp" alt="Situation illustrée : ${c[0]}" loading="lazy"><figcaption>${s.i+1} sur ${unpack.length} · ${c[0]}</figcaption></figure><div><p>${c[2]}</p><h4>${c[3]}</h4>${c[4].map((x,i)=>btn(x,'unpack',i,'tr-option')).join('')}${answered!==undefined?feedback(answered===c[5]?c[8]:'Cette action introduit un risque. Examine la situation et consulte un indice.',answered===c[5]):''}${hints(c[6],c[7],c[8])}</div></div><div class="tr-tools">${btn('Geste précédent','previous')} ${btn(s.i===unpack.length-1?'Revoir le premier geste':'Geste suivant','next','','tr-primary')}</div>`;
    },(a,v,s)=>{if(a==='unpack')s.chosen[s.i]=+v;if(a==='previous')s.i=Math.max(0,s.i-1);if(a==='next')s.i=(s.i+1)%unpack.length;});
  }
  const items=[
    ['Ballon de football','ballon-foot',8,'Le football oppose deux équipes.','ball'],
    ['Balle de tennis','balle-tennis',7,'Elle s’utilise avec une raquette de tennis.','tennis'],
    ['Maillot de bain','maillot-bain',1,'Dans ce plan sans rayon natation, les sports aquatiques rejoignent la glisse.','swimsuit'],
    ['Pneu de VTT','pneu-vtt',5,'Il se monte sur une roue de vélo.','tire'],
    ['Boules de pétanque','petanque',6,'Le joueur vise le cochonnet.','boules'],
    ['Raquette de tennis de table','raquette-ping',7,'Le tennis de table est un sport de raquette.','paddle'],
    ['Ballon de basket','ballon-basket',8,'Le basket se pratique en équipe.','basket'],
    ['Banc de musculation','banc-musculation',2,'Il sert aux exercices de renforcement en salle.','bench'],
    ['Pompe à vélo','pompe-velo',5,'C’est un accessoire d’entretien du vélo.','pump'],
    ['Planche de surf','planche-surf',1,'Le surf est un sport de glisse.','surf'],
    ['Canne à pêche','canne-peche',3,'Ce magasin regroupe la pêche dans les activités de nature.','rod'],
    ['Arc','arc',6,'L’archer cherche à atteindre une cible.','bow'],
    ['Maillot de basket','maillot-basket',8,'Classe ce vêtement selon la pratique de son utilisateur.','shirt'],
    ['Haltère','haltere',2,'Il permet de renforcer les muscles.','dumb'],
    ['Toile de tente','tente',0,'Le camping et le bivouac sont regroupés avec la randonnée sur ce plan.','tent'],
    ['Vélo de route','velo-route',5,'La pratique est le cyclisme.','bike'],
    ['Chaussures de running','chaussures-running',4,'On les choisit pour courir sur route.','shoe'],
    ['Chaussures de randonnée','chaussures-rando',0,'Elles servent à marcher sur sentier.','shoe'],
    ['Cuissard de trail','cuissard-trail',4,'Le trail est une course à pied en terrain naturel.','shorts'],
    ['Step','step',2,'Il se pratique en fitness, sur une plateforme.','step'],
    ['Moulinet','moulinet',3,'Il se fixe à la canne à pêche.','reel'],
    ['Épuisette','epuisette',3,'Elle permet au pêcheur de récupérer un poisson.','net'],
    ['Cible de tir','cible',6,'La cible sert à mesurer la précision du tir.','target']
  ];
  function rangement(host){
    const {root,s,draw,save}=mount(host,'rangement',{i:0,assigned:{},proposed:{},zone:'',mode:'articles'},s=>{
      const i=s.i,p=items[i],total=Object.keys(s.assigned).length,placed=s.assigned[i]!==undefined;
      if(s.mode==='bilan')return `<h3>Rangement de la livraison</h3><p><strong>${total}/${items.length}</strong> articles rangés selon le plan. ${Object.keys(s.proposed).length} proposition(s) à discuter.</p>${items.map((it,j)=>`<div class="tr-line"><span>${esc(it[0])}</span><strong>${s.assigned[j]!==undefined?zones[s.assigned[j]][0]:s.proposed[j]?'À discuter : '+esc(zones[s.proposed[j].zone][0]):'À ranger'}</strong>${btn('Revoir','view',j)}</div>`).join('')}`;
      return `<h3>Répartir la livraison par univers</h3><div class="tr-meter"><b>${total}/${items.length} articles rangés</b> ${btn('Voir le bilan','bilan')}</div><progress aria-label="Articles rangés" value="${total}" max="${items.length}"></progress><div class="tr-pair"><div class="tr-parcel" draggable="true" aria-label="Article à ranger"><img src="assets/${p[1]}.webp" alt="${p[0]}" loading="lazy"><h4>${p[0]}</h4><small>Article ${i+1} sur ${items.length}</small></div><div><p>Choisis l’univers de cet article. Tu peux aussi déposer son image sur une destination.</p><div class="tr-dest">${zones.map(([z],n)=>btn(z,'place',n,(placed&&s.assigned[i]===n)?'tr-sel':'')).join('')}</div>${s.msg?feedback(s.msg,s.msg.startsWith('Bien rangé.')):''}${placed?'<p>Article rangé.</p>':''}${hints('Observe le produit et le nom de sa pratique sportive.',esc(p[3]),`Le plan de ce magasin place « ${esc(p[0])} » en ${zones[p[2]][0]}. ${esc(p[3])} Un autre magasin peut adopter une organisation différente.`)}<details><summary>Défendre un autre classement</summary><p>Si une autre implantation te paraît cohérente, précise son intérêt pour le client. Ton tuteur décidera.</p><label>Autre univers<select data-field="zone">${option('','Choisir',s.zone==='')}${zones.map(([z],n)=>option(n,z,String(n)===s.zone)).join('')}</select></label>${requestText('other'+i,'Ta justification',s)}${btn('Conserver la proposition','argue')}</details></div></div><div class="tr-tools">${btn('Article précédent','prev')} ${btn('Article suivant','next','','tr-primary')}</div>`;
    },(a,v,s)=>{
      const i=s.i,p=items[i];
      if(a==='place'){if(+v===p[2]){s.assigned[i]=+v;delete s.proposed[i];s.msg='Bien rangé. '+p[3];}else s.msg='Ce rayon ne correspond pas au plan de ce magasin. '+p[3]+' Si tu proposes une implantation différente, justifie-la ci-dessous.';}
      if(a==='argue'){if(s.zone===''||!s['other'+i]?.trim())s.msg='Choisis un univers et donne ta justification.';else if(+s.zone===p[2])s.msg='Tu proposes l’univers prévu. Choisis ce rayon pour ranger l’article.';else{s.proposed[i]={zone:+s.zone,why:s['other'+i].trim()};s.msg='Proposition conservée pour discussion avec le tuteur.';}}
      if(a==='prev'||a==='next'||a==='view'){s.i=a==='view'?+v:(s.i+(a==='next'?1:items.length-1))%items.length;s.zone='';s.msg='';s.mode='articles';}
      if(a==='bilan'){s.mode='bilan';s.msg='';}
    });
    root.addEventListener('dragstart',e=>{if(e.target.closest('.tr-parcel'))e.dataTransfer.setData('text/plain','article-'+s.i);});
    root.addEventListener('dragover',e=>{if(e.target.closest('[data-tr=place]'))e.preventDefault();});
    root.addEventListener('drop',e=>{const b=e.target.closest('[data-tr=place]');if(!b||e.dataTransfer.getData('text/plain')!=='article-'+s.i)return;e.preventDefault();b.click();});
  }
  const roles=[
    ['Réparer une crevaison','Je pars en balade à vélo et je crains une crevaison. Où puis-je trouver de quoi réparer une chambre à air ?',5,'Pompe ou kit de réparation','Depuis l’entrée, suivez le côté droit jusqu’à l’univers Cycle. Je vous accompagne vers les kits et nous pouvons vérifier la compatibilité avec votre vélo.','Confirme le type de réparation avant d’orienter le client.'],
    ['Trouver un step','J’aimerais faire des exercices de cardio avec une petite plateforme. Vous en avez ?',2,'Step de fitness','Vous cherchez un step. Je vous accompagne vers le fitness, à gauche du plan, entre la glisse et la nature. Nous vérifierons la disponibilité sur place.','Le nom de l’article désigne aussi l’activité sportive.'],
    ['Choisir des crampons','Mon enfant joue au football. Où sont les chaussures à crampons ?',8,'Chaussures de football','Les chaussures de football sont en sports collectifs au fond du magasin. Suivez-moi. Sur quel terrain votre enfant joue-t-il ?','Oriente selon le sport avant d’affiner le type de semelle.'],
    ['Rejoindre les sports de précision','Je cherche des boules pour jouer à la pétanque. Est-ce au rayon des ballons ?',6,'Boules de pétanque','La pétanque est dans l’univers des sports de précision. Je vous montre la zone, à droite de l’allée centrale après le cycle.','Le nom « boule » ne suffit pas à identifier l’univers.'],
    ['Gérer deux priorités','Vous avez des balles de tennis ? Je suis pressée. Tu déballes en même temps un carton qui gêne l’allée.',7,'Balles de tennis','Je sécurise le carton pour libérer le passage, puis j’oriente la cliente vers les sports de raquettes et golf. Si besoin, un collègue vérifie le stock pendant que je termine de sécuriser le poste.','Traite la sécurité et l’accueil sans abandonner le colis au milieu du passage.']
  ];
  function orientation(host){
    mount(host,'orientation',{i:0},s=>{const c=roles[s.i],i=s.i;return `<h3>Orienter un client</h3><div class="tr-pair"><figure><img class="tr-photo" src="assets/${i===4?'obstacle':'orientation'}.webp" alt="Situation de vente en magasin" loading="lazy"><figcaption>Jeu de rôle à deux · ${i+1}/${roles.length}</figcaption></figure><div><h4>${c[0]}</h4><blockquote>${c[1]}</blockquote>${requestText('need'+i,'Quel produit recherche le client ?',s)}<label>Choisis l’univers<select data-field="rolezone${i}">${option('','À choisir',!s['rolezone'+i])}${zones.map(([z],j)=>option(j,z,s['rolezone'+i]===String(j))).join('')}</select></label>${requestText('line'+i,'Formule ta réponse au client.',s)}${btn('Vérifier l’univers','check','','tr-primary')}${s.msg?feedback(s.msg,s.good):''}</div></div>${hints(c[4],'Relie la demande à la pratique sportive. Donne une direction compréhensible et propose un accompagnement si besoin.',esc(c[3])+' Une autre formulation convient si elle est exacte, polie et utile.')}<details><summary>Jouer la scène en binôme</summary><p>Un élève joue le client, l’autre le vendeur. Le vendeur reformule, situe l’univers et donne un repère. Le client vérifie s’il saurait se rendre seul au rayon. Inversez les rôles pour la scène suivante.</p></details>${btn('Scène précédente','prev')} ${btn('Scène suivante','next')}`;},(a,v,s)=>{if(a==='check'){s.good=s['rolezone'+s.i]===String(roles[s.i][2]);s.msg=s.good?'Univers correct. Fais relire ta réponse à ton partenaire : contient-elle un repère clair ?':'Vérifie la pratique sportive demandée et consulte le plan.';}if(a==='next'||a==='prev'){s.i=(s.i+(a==='next'?1:roles.length-1))%roles.length;s.msg='';}});
  }
  window.Terrain={plan,boutique,mobile,deballage,rangement,orientation};
})();
