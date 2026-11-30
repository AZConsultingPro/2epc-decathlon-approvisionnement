/* Ateliers de capacité et de transfert. Aucune donnée n'est envoyée. */
(() => {
  'use strict';
  const key = () => (typeof window.storagePrefix === 'function' ? window.storagePrefix() : 'epc-decathlon.') + 'rayon.v1';
  const canon = {L:100,H:150,P:40,E:30,N:5,l:25,h:20,p:15,Q:100,S:1};
  const epicerie = {L:90,H:120,P:32,E:30,N:4,l:15,h:18,p:12,Q:75,S:1};
  const fields = {
    L:['Longueur utile du meuble (cm)',1,600],H:['Hauteur du meuble (cm)',1,400],
    P:['Profondeur utile (cm)',1,150],E:['Hauteur libre par niveau (cm)',1,200],
    N:['Niveaux utilisables',1,15],l:['Largeur du colis de face (cm)',1,250],
    h:['Hauteur du colis debout (cm)',1,250],p:['Profondeur du colis (cm)',1,250],
    Q:['Unités réceptionnées',0,99999],S:['Empilage maximal autorisé',1,50]
  };
  const whole = new Set(['N','Q','S']);
  const answers = [
    ['front','Unités côte à côte'],['pile','Unités superposables selon la hauteur seule'],
    ['rang','Unités en profondeur'],['niv','Unités par niveau, selon la géométrie'],
    ['theo','Capacité théorique du meuble'],['utile','Capacité après la consigne d’empilage'],
    ['ray','Unités réellement mises en rayon'],['reste','Unités à ranger en réserve']
  ];
  const zoneNames = ['A - Entrée','B - Allée centrale','C - Caisse','D - Ancienne promotion','E - Croisement','F - Présentoir mural','G - Accès à la réserve','H - Allée du fond','I - Meuble bas'];
  const escape = value => String(value ?? '').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
  const fmt = n => n.toLocaleString('fr-FR',{maximumFractionDigits:3});
  const opt = (v,label,selected) => '<option value="'+escape(v)+'"'+(String(v)===String(selected)?' selected':'')+'>'+escape(label)+'</option>';
  const select = (name,values,selected) => '<select data-bind="'+name+'">'+opt('','Choisis une réponse',selected)+values.map(([v,t])=>opt(v,t,selected)).join('')+'</select>';
  const label = (title,control) => '<label><span>'+escape(title)+'</span>'+control+'</label>';
  const memo = (key,val,placeholder='')=>'<textarea rows="2" maxlength="3000" data-bind="'+key+'" placeholder="'+escape(placeholder)+'">'+escape(val)+'</textarea>';
  const num = (key,val,min=0,max=999999999) => '<input inputmode="numeric" type="number" min="'+min+'" max="'+max+'" step="1" data-bind="'+key+'" value="'+escape(val)+'">';
  const hint = (a,b)=>'<details><summary>Indice 1</summary><p>'+a+'</p></details><details><summary>Indice 2</summary><p>'+b+'</p></details>';
  const visual = (v,title)=>'<svg class="rx-svg" viewBox="0 0 440 240" role="img" aria-label="'+escape(title)+'"><title>'+escape(title)+'</title>'+v+'</svg>';
  function readState() { try {const x = JSON.parse(localStorage.getItem(key()));return x && typeof x==='object' && !Array.isArray(x)?x:{};}catch{return {};} }
  function writeState(id,s) {try {const data=readState();data[id]=s;localStorage.setItem(key(),JSON.stringify(data));}catch{/* L’atelier reste utilisable en mémoire. */}}
  function invalid(c) {
    for(const [key,[title,min,max]] of Object.entries(fields)) {
      if(typeof c[key]!=='number'||!Number.isFinite(c[key])||c[key]<min||c[key]>max|| (whole.has(key)&&!Number.isInteger(c[key]))) return title+' : saisis une valeur de '+fmt(min)+' à '+fmt(max)+(whole.has(key)?' en nombre entier.':'.');
    }
    if (c.E*c.N>c.H+1e-7) return 'Les hauteurs libres cumulées dépassent la hauteur totale. Revois le nombre de niveaux ou la hauteur libre.';
    return '';
  }
  function calc(c,turn) {
    // Dimensions au dixième de cm pour éviter les quotients imprécis sur mesure réelle.
    const floor = (x,y)=>Math.floor((Math.round(x*10))/(Math.round(y*10)));
    const w=turn?c.p:c.l,d=turn?c.l:c.p;
    const front=floor(c.L,w),pile=floor(c.E,c.h),rang=floor(c.P,d);
    const niv=front*pile*rang,theo=niv*c.N,safePile=Math.min(pile,c.S);
    const utile=front*safePile*rang*c.N,ray=Math.min(utile,c.Q);
    return {w,d,front,pile,rang,niv,theo,utile,ray,reste:c.Q-ray,safePile};
  }
  function initial(isHanout) {return {tab:0,scenario:isHanout?'Épicerie - exemple fictif':'Cas du manuel - tripacks de balles de padel',c:{...(isHanout?epicerie:canon)},turn:false,axis:'L',inputs:{},attempt:false,fill:0,showSupply:false,showTransfer:false,dimensions:false,measures:false};}
  const photo = (file,alt,caption) => '<figure class="rx-photo"><img src="assets/'+file+'.webp" loading="lazy" alt="'+escape(alt)+'"><figcaption>'+escape(caption)+'</figcaption></figure>';
  function dimensionFigure(c,axis) {
    const labels = {L:[90,220,327,220,'longueur'],P:[328,201,376,172,'profondeur'],H:[58,200,58,38,'hauteur'],E:[352,90,352,135,'hauteur libre']};
    let out='<g stroke="#132e54" stroke-width="4" fill="#e6eff9"><path d="M88 198V57L135 28H374V169L326 199ZM326 199V57H88M326 57l48-29" /></g>';
    const shelves=Math.min(c.N,8);
    for(let i=0;i<shelves;i++){let y=198-i*(141/shelves);out+='<path d="M88 '+y+'h238l48-29H135Z" fill="#b8cee4" stroke="#3a6488" stroke-width="2"/>';}
    if(axis==='N')return visual(out+'<rect x="155" y="97" width="135" height="35" rx="9" fill="#073c98"/><text x="223" y="120" text-anchor="middle" fill="white">'+c.N+' niveaux</text>','Schéma du meuble. '+c.N+' niveaux utilisables.');
    const [x1,y1,x2,y2,t]=labels[axis]||labels.L;
    out+='<path d="M'+x1+' '+y1+' L'+x2+' '+y2+'" stroke="#d34312" stroke-width="5" stroke-linecap="round"/><circle cx="'+x1+'" cy="'+y1+'" r="5" fill="#a92f12"/><circle cx="'+x2+'" cy="'+y2+'" r="5" fill="#a92f12"/><rect x="95" y="2" width="229" height="29" rx="9" fill="#073c98"/><text x="210" y="22" text-anchor="middle" fill="white">'+t+' : '+fmt(c[axis])+' cm</text>';
    return visual(out,'Schéma du meuble, '+t+' en couleur, '+fmt(c[axis])+' centimètres. Schéma non à l’échelle.');
  }
  function boxFigure(c,r,turn) {
    return visual('<polygon points="115,78 265,78 329,44 179,44" fill="#f0cc8b" stroke="#664c2b" stroke-width="3"/><polygon points="115,78 265,78 265,179 115,179" fill="#dfb166" stroke="#664c2b" stroke-width="3"/><polygon points="265,78 329,44 329,145 265,179" fill="#b78449" stroke="#664c2b" stroke-width="3"/><path d="M185 78l64-34" stroke="#f5e8bf" stroke-width="10"/><rect x="135" y="119" width="79" height="33" fill="white"/><text x="174" y="140" text-anchor="middle" fill="#143354">↑ DEBOUT</text><g fill="#193758" font-weight="bold"><text x="190" y="210" text-anchor="middle">'+fmt(r.w)+' cm de face</text><text x="315" y="27" text-anchor="middle">'+fmt(r.d)+' cm de profondeur</text><text x="14" y="132">'+fmt(c.h)+' cm</text></g>','Colis debout. Face '+fmt(r.w)+' cm, hauteur '+fmt(c.h)+' cm, profondeur '+fmt(r.d)+' cm. '+(turn?'Pivoté de 90 degrés.':'Orientation initiale.'));
  }
  function filledFigure(c,r,v) {
    // Pour de grandes mesures, le diagramme représente les niveaux, pas chaque paquet.
    const rows=Math.min(c.N,15),open=166/rows,slots=r.front*r.safePile*r.rang;
    let out='<rect x="44" y="20" width="348" height="179" rx="6" fill="#edf4f9" stroke="#374d67" stroke-width="4"/>';
    for(let i=0;i<rows;i++) {
      const y=195-i*open,shown=Math.min(slots,Math.max(0,v-i*slots));
      const fraction=slots?shown/slots:0;
      out+='<rect x="49" y="'+(y-open+2)+'" width="'+(336*fraction)+'" height="'+Math.max(2,open-5)+'" fill="#2370bd"/><path d="M45 '+y+'h345" stroke="#3c556d" stroke-width="3"/>';
      if(r.front<=20 && r.front>0) for(let j=1;j<r.front;j++){const x=49+j*(336/r.front);out+='<path d="M'+x+' '+(y-open+3)+'v'+Math.max(1,open-6)+'" stroke="white" opacity=".62"/>';}
    }
    return visual(out+'<text x="219" y="225" text-anchor="middle" fill="#133152">'+fmt(v)+' / '+fmt(r.ray)+' unités placées</text>','Remplissage progressif du bas vers le haut. '+fmt(v)+' unités sur '+fmt(r.ray)+' mises en place.');
  }
  const supplyOptions = [['chariot','Chariot à plateau avec cartons stables'],['bras','Tous les cartons en une fois dans les bras'],['sol','Cartons déposés dans l’allée clients'],['autre','Autre matériel adapté, à justifier']];
  function run(host,isHanout) {
    const id=isHanout?'hanout':'meuble';const base=initial(isHanout);const saved=readState()[id];
    const st={...base,...(saved&&typeof saved==='object'?saved:{} )};
    if (invalid(st.c||{})) {st.c=base.c;st.scenario=base.scenario;st.attempt=false;st.fill=0;}
    if(!st.inputs || typeof st.inputs!=='object'||Array.isArray(st.inputs))st.inputs={};
    const tabs=isHanout?['Observer l’épicerie','Mesurer','Calculer et remplir','Gérer le surplus']:['Mesurer','Calculer et remplir','Gérer le surplus'];
    st.tab=Math.min(tabs.length-1,Math.max(0,Number(st.tab)||0));if(!['L','H','P','E','N'].includes(st.axis))st.axis='L';
    const keep=()=>writeState(id,st);
    const btn=(a,t,style='')=>'<button type="button" data-rx="'+a+'" class="'+style+'">'+t+'</button>';
    const tell=(msg)=>{const p=host.querySelector('.rx-message');if(p){p.textContent=msg;p.focus();}};
    const resetMath=()=>{st.inputs={...Object.fromEntries(Object.entries(st.inputs).filter(([k])=>k.startsWith('han.')||k.startsWith('supply.')))};st.attempt=false;st.fill=0;st.showSupply=false;st.measures=false;};
    function settings() {
      return '<details class="rx-settings"'+(st.dimensions?' open':'')+'><summary>Changer les dimensions ou la livraison</summary><p>Mesure les dimensions utiles, sans compter les montants ni les obstacles. Pour l’épicerie, mesure sur place. Les valeurs de départ sont des exemples.</p><div class="rx-fieldgrid">'+Object.entries(fields).map(([k,[title,min,max]])=>label(title,'<input data-dim="'+k+'" type="number" step="'+(whole.has(k)?1:0.1)+'" min="'+min+'" max="'+max+'" value="'+escape(st.c[k])+'">')).join('')+'</div><div class="rx-actions">'+btn('custom','Appliquer mes mesures','rx-primary')+btn('random','Tirer un autre cas')+btn('canonical',isHanout?'Reprendre l’exemple épicerie':'Reprendre le cas du manuel')+'</div></details>';
    }
    function measure(r) {
      const c=st.c; const title=['L','H','P','E','N'];
      return '<h3>Mesure le meuble et présente le colis</h3><details><summary>Prendre en main le simulateur</summary><ol><li>Sélectionne une mesure du meuble. Observe le colis et garde l’orientation initiale pour le cas du manuel.</li><li>Vérifie tes conversions, puis ouvre « Calculer et remplir ». Saisis tes opérations et les huit valeurs avant de demander le corrigé.</li><li>Teste le curseur ou ajoute les unités une par une. Ouvre « Gérer le surplus » pour préparer le retour en réserve.</li></ol><p>Pour simuler ton épicerie, ouvre « Changer les dimensions ou la livraison », saisis des mesures en cm, puis applique-les. Un changement de cas ou d’orientation lance un nouveau calcul. <a href="supports/maths-eleve.html" target="_blank" rel="noopener">Fiche élève à imprimer</a>.</p></details>'+photo('meuble','Meuble de présentation en magasin de sport','Observation : repère les tablettes et leurs montants. Seul l’espace libre peut recevoir des produits.')+'<p>Tu reçois <strong>'+fmt(c.Q)+' unités</strong>. Repère les mesures utiles et choisis l’orientation du conditionnement avant de décider combien en exposer.</p><div class="rx-duo"><section class="rx-card"><h4>Meuble de présentation</h4>'+dimensionFigure(c,st.axis)+'<div class="rx-pills">'+title.map((k,i)=>'<button type="button" data-rx="axis" data-value="'+k+'" aria-pressed="'+(st.axis===k)+'">'+['Longueur','Hauteur','Profondeur','Entre niveaux','Niveaux'][i]+'</button>').join('')+'</div></section><section class="rx-card"><h4>Conditionnement</h4>'+boxFigure(c,r,st.turn)+btn('turn',st.turn?'Revenir à la face initiale':'Pivoter le colis de 90°')+'<p>Le dessus reste en haut. La rotation échange la largeur de face et la profondeur du colis.</p></section></div><p><strong>Consigne de présentation.</strong> '+fmt(c.N)+' niveaux utilisables de '+fmt(c.E)+' cm de hauteur libre. Empilage maximal de '+fmt(c.S)+' unité(s). Le meuble est vide. Les produits restent à l’intérieur du meuble, tous dans la même orientation.</p><section class="rx-card"><h4>Du mètre au centimètre</h4><p>La fiche technique donne '+fmt(c.L/100)+' m de longueur et '+fmt(c.H/100)+' m de hauteur totale. Reporte les deux mesures en centimètres.</p><div class="rx-fieldgrid">'+[['long','Longueur (cm)'],['haut','Hauteur totale (cm)']].map(([k,t])=>label(t,'<input type="number" min="0" step="0.1" data-bind="conv.'+k+'" value="'+escape(st.inputs['conv.'+k])+'">')).join('')+'</div>'+hint('Le mètre est plus grand que le centimètre. Le nombre écrit doit donc augmenter.','Un mètre vaut 100 cm. Multiplie la mesure en mètres par 100.')+btn('conv','Vérifier mes conversions')+(st.measures?'<p class="rx-note">'+(Number(st.inputs['conv.long'])===c.L&&Number(st.inputs['conv.haut'])===c.H?'Les deux conversions sont justes. ':'Reprends les unités. ')+fmt(c.L/100)+' × 100 = '+fmt(c.L)+' cm et '+fmt(c.H/100)+' × 100 = '+fmt(c.H)+' cm.</p>':'')+'</section>'+settings();
    }
    function compute(r) {
      const c=st.c; const I=st.inputs;
      const explanations = {
        front:fmt(c.L)+' ÷ '+fmt(r.w)+' ; conserve les unités entières côte à côte.',
        pile:fmt(c.E)+' ÷ '+fmt(c.h)+' ; utilise la hauteur libre entre deux niveaux.',
        rang:fmt(c.P)+' ÷ '+fmt(r.d)+' ; compte uniquement les unités qui tiennent entièrement.',
        niv:fmt(r.front)+' × '+fmt(r.pile)+' × '+fmt(r.rang)+' ; combine les trois axes.',
        theo:fmt(r.niv)+' × '+fmt(c.N)+' ; ne compte pas le dessus du meuble comme niveau supplémentaire.',
        utile:fmt(r.front)+' × '+fmt(r.safePile)+' × '+fmt(r.rang)+' × '+fmt(c.N)+' ; l’empilage autorisé est limité à '+fmt(c.S)+'.',
        ray:'Prends la plus petite valeur entre la capacité utilisable ('+fmt(r.utile)+') et la livraison ('+fmt(c.Q)+').',
        reste:fmt(c.Q)+' reçues moins '+fmt(r.ray)+' exposées = '+fmt(r.reste)+' à ranger.'
      };
      return '<h3>Combien d’unités peux-tu exposer ?</h3><p><strong>'+escape(st.scenario)+'.</strong> Meuble de '+fmt(c.L)+' cm de long et '+fmt(c.P)+' cm de profondeur. '+fmt(c.N)+' niveaux, '+fmt(c.E)+' cm libres chacun. Colis présenté de face sur '+fmt(r.w)+' cm, haut de '+fmt(c.h)+' cm et profond de '+fmt(r.d)+' cm. Empilage autorisé : '+fmt(c.S)+'. Livraison : '+fmt(c.Q)+'.</p><p>Écris tes opérations puis complète les huit résultats. Pour une division, conserve le quotient entier inférieur. Un produit ne peut pas dépasser du meuble.</p>'+label('Mes opérations et mon raisonnement',memo('calcul',I.calcul,'Par exemple, je divise la longueur utile par…'))+'<div class="rx-fieldgrid">'+answers.map(([key,t])=>label(t,num('ans.'+key,I['ans.'+key]))).join('')+'</div>'+hint('Commence par comparer longueur avec largeur de face, hauteur libre avec hauteur, profondeur avec profondeur. Convertis tout en cm.','Multiplie les trois quotients entiers puis le nombre de niveaux. Recalcule en limitant l’empilage. Le surplus est la livraison moins la quantité effectivement exposée.')+btn('check','Comparer mes calculs','rx-primary')+(st.attempt?'<section class="rx-card"><h4>Corrigé de ton cas</h4><ol class="rx-results">'+answers.map(([k,t])=>'<li><strong>'+(Number(I['ans.'+k])===r[k]&&I['ans.'+k]!==''?'Juste':'À revoir')+' · '+t+' : '+fmt(r[k])+'</strong><span>'+explanations[k].replaceAll(' ;',', puis')+'</span></li>').join('')+'</ol><p>Un autre plan de rangement peut être valable après vérification de l’étiquette, des dimensions et de la stabilité. La capacité calculée suppose une seule orientation et des niveaux identiques.</p></section><section class="rx-card rx-fill"><h4>Simule le remplissage</h4><div data-fill-visual>'+filledFigure(c,r,st.fill)+'</div><label><span>Quantité déjà en rayon</span><input type="range" data-slider="fill" min="0" max="'+r.ray+'" value="'+escape(st.fill)+'"></label><div class="rx-actions">'+btn('empty','Vider le meuble')+btn('nextunit','Ajouter une unité')+btn('nextlevel','Remplir un niveau')+btn('full','Terminer la mise en rayon')+'</div><p>La largeur bleue indique la part remplie de chaque niveau, profondeur comprise. Le rayon ne reçoit jamais plus que la livraison.</p></section>':'');
    }
    function supply(r) {
      const I=st.inputs;
      return '<h3>Prépare le retour des excédents</h3>'+photo('chariot','Chariot de manutention chargé en magasin','Observation : avant de déplacer le chargement, contrôle sa stabilité et la visibilité du trajet.')+'<p>La réserve et le rayon appartiennent au même magasin. Le déplacement change l’emplacement du stock, sans créer une nouvelle réception.</p>'+visual('<g fill="#d5e8ef" stroke="#173958" stroke-width="3"><path d="M25 148h86v14H25zM27 147V73h12v74"/><path d="M46 130h49v16H46zM51 102h39v28H51z" fill="#d8af70"/><circle cx="45" cy="170" r="7"/><circle cx="98" cy="170" r="7"/><path d="M175 155h96v10h-96zM178 154l-17-72h-17M190 116h62v36h-62z" fill="#e1be8d"/><circle cx="196" cy="174" r="7"/><circle cx="256" cy="174" r="7"/><path d="M326 151v-36h45v36Zm13-36V80h46v35Zm-15-35V45h47v35Z" fill="#e1be8d"/></g><g fill="#143651" text-anchor="middle"><text x="70" y="206">Diable</text><text x="216" y="206">Chariot</text><text x="354" y="206">Pile instable</text></g>','Schéma de manutention : diable, chariot à plateau, pile de cartons décalés et instables.')+'<p>Plusieurs petits cartons fermés doivent rejoindre une réserve de plain-pied. Le passage est dégagé et un chariot adapté est disponible.</p><div class="rx-fieldgrid">'+label('Matériel et organisation',select('supply.way',supplyOptions,I['supply.way']))+label('Trace de stock à effectuer',select('supply.stock',[['move','Noter les quantités rayon et réserve par référence'],['receive','Enregistrer la marchandise une seconde fois'],['discard','Compter les produits en réserve comme perdus']],I['supply.stock']))+'</div>'+label('Justifie ton choix et décris le rangement',memo('supply.why',I['supply.why'],'Précise charge, stabilité, trajet, emplacement et traçabilité.'))+hint('Repère les deux risques prioritaires : faire tomber des cartons ou gêner le passage.','Contrôle la charge admise. Garde une vue dégagée, vérifie la référence, identifie l’emplacement et mets à jour la répartition du stock selon la procédure.')+btn('supply','Comparer mon organisation','rx-primary')+(st.showSupply?'<div class="rx-note"><strong>'+(I['supply.way']==='chariot'?'Matériel cohérent.':I['supply.way']==='autre'?'Autre choix à discuter avec le tuteur.':'Revois le transport.')+' '+(I['supply.stock']==='move'?'Trace de stock correcte.':'Distingue transfert et réception.')+'</strong><p>Le chariot convient à plusieurs petits cartons dans ce cas. Un autre matériel peut convenir si la charge, le trajet et les consignes le permettent. Contrôle l’état, compte par référence, étiquette, range à l’emplacement prévu et signale toute anomalie. Garde les sorties dégagées.</p><p>'+ (st.attempt?'Pour ce cas, '+fmt(r.ray)+' en rayon + '+fmt(r.reste)+' en réserve = '+fmt(st.c.Q)+' reçues.':'Après ton calcul, vérifie que les quantités en rayon et en réserve totalisent la livraison.')+' Une casse est signalée et isolée avant la mise en vente. Fais relire ta justification par ton binôme.</p></div>':'');
    }
    function transfert() {
      const I=st.inputs;
      const choices = [['vide','Espace libre'],['sec','Produits secs'],['boissons','Boissons'],['petit','Petits articles'],['chariot','Chariot en attente']];
      const editable=new Set([1,3,4,5,7,8]);
      return '<h3>Prépare une implantation pour Le Hanout</h3><p>Cette maquette sert à préparer la visite de l’épicerie pédagogique. Compare-la ensuite aux mesures et aux contraintes réelles du lycée. <a href="https://azconsultingpro.github.io/le-hanout/" target="_blank" rel="noopener noreferrer">Ouvrir l’application Le Hanout</a></p><h4>1. Organise les espaces</h4><p>Installe les trois familles sur les meubles D, F et I. Laisse un passage continu par B, E et H de l’entrée à la réserve. Les boissons sont lourdes : privilégie le meuble bas.</p><div class="rx-plan" aria-label="Maquette d’implantation trois par trois">'+zoneNames.map((z,i)=>'<div class="'+(editable.has(i)?'rx-edit':'rx-fixed')+'"><strong>'+escape(z)+'</strong>'+(editable.has(i)?label('Usage de '+z.charAt(0),select('han.z'+i,choices,I['han.z'+i])):'Accès fixe')+'</div>').join('')+'</div><h4>2. Construis l’assortiment</h4>'+label('Familles, références et marques',memo('han.fam',I['han.fam'],'Propose deux familles, deux références par famille et qualifie une marque en t’appuyant sur son emballage.'))+label('Réponds au client',memo('han.client',I['han.client'],'Un client cherche une boisson. Indique son trajet depuis l’entrée et propose de l’accompagner.'))+'<h4>3. Garde une réserve fiable</h4>'+label('Décision face à un emballage fendu',select('han.anomalie',[['isoler','Isoler, identifier et signaler selon la procédure'],['cacher','Placer le produit au fond du rayon'],['deduire','Modifier le stock immédiatement sans vérification']],I['han.anomalie']))+label('Explique comment tu prépareras le prochain réassort',memo('han.reassort',I['han.reassort'],'Indique où sont les réserves, quand compter et comment éviter une rupture.'))+hint('Trace le trajet entrée, allée centrale, croisement, allée du fond. Cherche une obstruction avant de placer les articles.','Place les charges lourdes en bas. Compare une famille (boissons), une référence (eau plate 50 cl) et un type de marque. Pour la casse, protège le client et assure la traçabilité.')+btn('transfer','Vérifier mon implantation','rx-primary')+(st.showTransfer?'<div class="rx-note"><strong>Contrôle du plan</strong><ul>'+[
        [1,4,7].every(i=>I['han.z'+i]==='vide')?'Passage continu et dégagé.':'Revois B, E et H : chacun doit rester libre.',
        ['sec','boissons','petit'].every(v=>[3,5,8].some(i=>I['han.z'+i]===v))?'Chaque famille a un emplacement.':'Répartis les trois familles entre les meubles D, F et I.',
        I['han.z8']==='boissons'?'Les boissons lourdes sont sur le meuble bas.':'Place les boissons sur I pour une prise plus stable.',
        I['han.anomalie']==='isoler'?'Bonne décision pour le produit abîmé.':'Un emballage endommagé doit être isolé puis signalé.'
      ].map(x=>'<li>'+x+'</li>').join('')+'</ul><p>Exemple de justification : boissons et épicerie sèche sont deux familles. Une eau gazeuse de 50 cl et une eau plate de 1 L sont deux références différentes. Vérifie le propriétaire de la marque avant de la classer. Une autre implantation réelle est recevable si elle respecte la circulation, la stabilité et les contraintes du local.</p><p>Compare en binôme les itinéraires et les propositions de réassort. Puis utilise « Mesurer » pour saisir les dimensions relevées au lycée.</p></div>':'');
    }
    function draw() {
      const r=calc(st.c,st.turn),sub=st.tab-(isHanout?1:0);
      st.fill=Math.max(0,Math.min(r.ray,Number(st.fill)||0));
      host.innerHTML='<div class="rx"><nav aria-label="Étapes de l’atelier" class="rx-tabs">'+tabs.map((t,i)=>'<button type="button" data-rx="tab" data-value="'+i+'" aria-current="'+(st.tab===i?'step':'false')+'">'+escape(t)+'</button>').join('')+'</nav><div class="rx-body">'+(sub===-1?transfert():sub===0?measure(r):sub===1?compute(r):supply(r))+'</div><p class="rx-message" aria-live="polite" tabindex="-1"></p><div class="rx-actions rx-bottom">'+(st.tab>0?btn('previous','Étape précédente'):'')+(st.tab<tabs.length-1?btn('next','Étape suivante','rx-primary'):'')+'</div></div>';
      bind();keep();
    }
    function redrawFocus() {draw();const h=host.querySelector('.rx-body h3');if(h){h.tabIndex=-1;h.focus({preventScroll:true});}}
    function fill(value) {
      const r=calc(st.c,st.turn);
      st.fill=Math.max(0,Math.min(r.ray,Math.trunc(value)));
      host.querySelector('[data-fill-visual]').innerHTML=filledFigure(st.c,r,st.fill);
      host.querySelector('[data-slider]').value=String(st.fill);keep();
    }
    function bind() {
      for (const input of host.querySelectorAll('[data-bind]')) input.addEventListener('input',()=>{
        st.inputs[input.dataset.bind]=input.value;
        if(input.dataset.bind.startsWith('ans.')||input.dataset.bind==='calcul') {
          if(st.attempt){st.attempt=false;st.fill=0;host.querySelectorAll('.rx-results,.rx-fill').forEach(el=>{if(el.classList.contains('rx-results'))el.parentElement.hidden=true;else el.hidden=true;});}
        }
        if(input.dataset.bind.startsWith('han.') && st.showTransfer){st.showTransfer=false;const note=host.querySelector('.rx-note');if(note)note.hidden=true;}
        if(input.dataset.bind.startsWith('supply.') && st.showSupply){st.showSupply=false;const note=host.querySelector('.rx-note');if(note)note.hidden=true;}
        if(input.dataset.bind.startsWith('conv.') && st.measures){st.measures=false;const note=host.querySelector('.rx-note');if(note)note.hidden=true;}
        keep();
      });
      host.querySelector('[data-slider]')?.addEventListener('input',e=>fill(Number(e.target.value)));
      host.querySelector('.rx-settings')?.addEventListener('toggle',e=>{st.dimensions=e.target.open;keep();});
      for (const b of host.querySelectorAll('[data-rx]')) b.addEventListener('click',()=>{
        const a=b.dataset.rx;const r=calc(st.c,st.turn);
        if(a==='axis'){st.axis=b.dataset.value;draw();host.querySelector('[data-rx="axis"][data-value="'+st.axis+'"]').focus({preventScroll:true});return;}
        if(a==='turn'){st.turn=!st.turn;resetMath();draw();host.querySelector('[data-rx="turn"]').focus({preventScroll:true});return;}
        if(a==='tab'||a==='next'||a==='previous'){st.tab=a==='tab'?Number(b.dataset.value):st.tab+(a==='next'?1:-1);redrawFocus();return;}
        if(a==='conv'){if(!['conv.long','conv.haut'].every(k=>String(st.inputs[k]??'').trim()!=='')){tell('Renseigne les deux conversions.');return;}st.measures=true;draw();tell('Les conversions ont été vérifiées. Lis le retour sous le bouton.');return;}
        if(a==='check'){
          const done=answers.every(([k])=>{const n=st.inputs['ans.'+k];return typeof n==='string' && n.trim()!=='' && Number.isSafeInteger(Number(n)) && Number(n)>=0;});
          if(!done||!String(st.inputs.calcul||'').trim()){tell('Écris au moins une opération et renseigne les huit résultats avec des nombres entiers positifs ou nuls.');return;}
          st.attempt=true;draw();tell('La correction et le simulateur sont disponibles.');return;
        }
        if(a==='supply'){if(!st.inputs['supply.way']||!st.inputs['supply.stock']||!String(st.inputs['supply.why']||'').trim()){tell('Choisis le matériel, la trace de stock et justifie ton choix.');return;}st.showSupply=true;draw();tell('Lis le retour sur ton organisation.');return;}
        if(a==='transfer'){st.showTransfer=true;draw();tell('L’implantation a été vérifiée. Lis le contrôle du plan.');return;}
        if(['empty','full','nextunit','nextlevel'].includes(a)){fill(a==='empty'?0:a==='full'?r.ray:st.fill+(a==='nextunit'?1:r.front*r.rang*r.safePile));return;}
        if(['custom','canonical','random'].includes(a)){
          let c;
          if(a==='custom'){
            c={};
            for (const el of host.querySelectorAll('[data-dim]')){
              if(el.value.trim()===''||!el.checkValidity()){el.reportValidity();tell('Vérifie la mesure indiquée. Les dimensions admettent un chiffre après la virgule.');return;}
              c[el.dataset.dim]=Number(el.value);
            }
            const err=invalid(c);if(err){tell(err);return;}
          }else if(a==='canonical')c={...(isHanout?epicerie:canon)};
          else{
            const rnd=(min,max)=>min+Math.floor(Math.random()*(max-min+1));
            const l=rnd(8,24),h=rnd(8,21),p=rnd(10,21),N=rnd(3,6),E=h*rnd(1,3)+rnd(0,3);
            c={l,h,p,N,E,H:Math.min(400,N*E+rnd(1,5)),L:l*rnd(3,6)+rnd(1,6),P:p*rnd(2,3)+rnd(0,4),Q:rnd(20,180),S:rnd(1,2)};
          }
          st.c=c;st.turn=false;st.scenario=a==='custom'?'Relevé personnalisé':a==='random'?'Livraison d’entraînement':base.scenario;
          resetMath();draw();tell('Situation chargée. Les calculs correspondent maintenant à ces mesures.');return;
        }
      });
    }
    draw();
  }
  if (typeof module === 'object' && module.exports) module.exports = {calc, invalid};
  if (typeof window !== 'undefined') window.Rayon={meuble:host=>run(host,false),hanout:host=>run(host,true)};
})();
