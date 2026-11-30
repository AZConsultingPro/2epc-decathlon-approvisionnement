(() => {
const q = (texte, choix, cle, raison) => ({texte,choix:choix.split('|'),cle,raison});
const validations = [
{mission:'Mission 1 - Informer en magasin et en ligne',competence:'Informer et orienter dans un parcours omnicanal',questions:[
q("Une cliente entre avec une poussette. Elle cherche d'abord le rayon cycle puis veut faire le tour du magasin. Quelle indication convient le mieux ?", "Laisser la poussette à l'accueil et suivre les files de caisse|Rejoindre le rayon cycle par une allée dégagée, puis emprunter les allées périphériques|Traverser la réserve pour éviter le monde|Lui donner uniquement la référence du vélo",1,"L'itinéraire combine accès au rayon puis circulation le long du pourtour du magasin."),
q("Une cliente te montre la référence exacte d'un produit. Quel outil limite le mieux les erreurs entre deux modèles proches ?", "Le panier de la dernière commande|Les avis sur l'enseigne|Le moteur de recherche interne puis la référence de la fiche|La page d'accueil sans filtre",2,"Une référence identifie précisément un modèle ou une variante. Vérifie celle de la fiche avant de répondre."),
q("La fiche affiche « M : disponible à Lille, indisponible à Brive ». La cliente veut la taille M aujourd'hui à Brive. Que réponds-tu ?", "Le produit est disponible puisque Lille l'a|La taille M sera forcément livrée aujourd'hui|Le magasin de Brive l'a si le site le propose|La taille M est annoncée indisponible à Brive. Je vérifie une alternative ou un autre mode de retrait.",3,"La disponibilité dépend du magasin et de la variante. Propose une solution sans promettre un délai inconnu."),
q("Un chatbot ne comprend pas la demande après deux reformulations. Quelle suite protège la cliente et l'aide à avancer ?", "Passer le relais à un conseiller en transmettant le contexte utile|Lui demander son mot de passe pour reprendre sa session|Recommencer sans changer la question|Garantir la réponse proposée par le robot",0,"Le conseiller reprend une demande complexe. Il n'a pas besoin du mot de passe de la cliente."),
q("La cliente prépare son panier dans l'application puis retrouve la commande au comptoir de retrait du magasin. Quel indice prouve que les canaux sont reliés ?", "Les deux espaces portent la même enseigne|Le prix est affiché en euros|Le comptoir retrouve la commande créée sur le mobile|L'application et le magasin ont chacun un catalogue",2,"Le transfert de la commande entre mobile et magasin établit une continuité du parcours.")],
ouverte:"Une cliente cherche un vélo dans son budget. Le modèle souhaité est indisponible dans ta taille de démonstration. Rédige deux ou trois phrases pour l'accueillir, vérifier la variante et proposer une solution réaliste.",
criteres:['Accueille et reformule le besoin.','Vérifie taille, référence et magasin.','Propose une solution réaliste sans délai garanti.','Formule une réponse claire et professionnelle.']},
{mission:'Mission 2 - Identifier un assortiment',competence:'Distinguer biens, services et types de marques',questions:[
q("Dans l'univers vélo, quel couple associe un bien durable puis un service ?", "Location et entretien|Barre énergétique et boisson|Réparation et casque|Casque et réglage des freins",3,"Le casque est un objet utilisé plusieurs fois. Le réglage est une action réalisée pour le client."),
q("Un client veut reprendre le sport progressivement et demande un accompagnement. Quel service répond directement à son besoin ?", "Un financement en plusieurs fois|Un programme de coaching adapté|Une garantie contre le vol|Un point relais",1,"Le besoin porte sur une pratique accompagnée. Le coaching y répond directement."),
q("Lequel de ces arguments permet de qualifier un service de non marchand ?", "Il est proposé sur un site Internet|L'organisme possède une boutique|Il est fourni gratuitement ou à un prix économiquement peu significatif|Il est toujours lié à l'achat d'un produit",2,"Le mode de mise à disposition compte. L'identité publique ou privée du prestataire ne suffit pas."),
q("Une enseigne détient la marque de son équipement de course. Une autre marque appartient à un fabricant indépendant. Quel classement s'appuie sur le bon critère ?", "Marque de distributeur puis marque de producteur|Marque premier prix puis marque de distributeur|Deux marques premier prix car les produits sont comparables|Deux marques de producteur dès que les articles sont physiques",0,"La propriété de la marque permet de distinguer distributeur et producteur. Le premier prix indique un positionnement."),
q("Deux magasins proposent trois familles de raquettes. Le premier offre deux modèles par famille, le second neuf. Que peux-tu conclure ?", "Le second a nécessairement plus de familles|Le premier propose davantage de services|Les deux assortiments sont identiques|La largeur est comparable et la profondeur du second est supérieure",3,"La largeur concerne les familles et la profondeur les variantes proposées dans chaque famille.")],
ouverte:"Un client hésite entre acheter un vélo neuf et reprendre le sport avec un budget limité. Propose un bien et un service complémentaires. Justifie chacun et explique la différence entre les deux.",
criteres:['Identifie le budget ou l’usage comme contrainte.','Propose un bien tangible adapté.','Propose un service pertinent.','Justifie la complémentarité et la distinction bien/service.']},
{mission:'Mission 3 - Déballer, classer et orienter',competence:'Déballer, identifier et orienter le client',questions:[
q("Un carton destiné au rayon arrive avec un angle enfoncé. Quelle action permet de décider de la mise en rayon ?", "Le ranger derrière les articles intacts|Le jeter avec son contenu|Contrôler les produits et signaler tout défaut selon la procédure|Noter « conforme » si la référence du carton est lisible",2,"L'état du carton déclenche une vérification du contenu. Un article abîmé doit être identifié et écarté."),
q("La zone de déballage est encombrée et un client s'approche. Quel ordre de travail choisis-tu ?", "Déballer d'abord pour libérer le carton|Sécuriser et dégager l'espace puis ouvrir en protégeant le produit|Laisser le carton ouvert dans l'allée pendant la recherche de l'outil|Poser les produits sur le passage pour les compter",1,"Sécuriser l'espace avant ouverture réduit les risques pour les personnes et les marchandises."),
q("Tu disposes d'un pneu de VTT, d'une pompe à vélo et d'une balle de tennis. Quel rangement suit la pratique sportive ?", "Pneu et pompe en cycle, balle en sports de raquettes|Tous les accessoires en fitness|Pneu en nature et pompe en glisse|Tous les objets en caisses pour les rendre visibles",0,"L'usage sportif relie le pneu et la pompe à l'univers cycle. La balle relève des sports de raquettes."),
q("Une cliente te demande un « step ». Que fais-tu si elle hésite sur le nom ?", "L'envoyer au hasard vers la randonnée|Répondre qu'il n'y en a pas|Lui indiquer une allée sans repère|Vérifier qu'elle cherche la plateforme de fitness puis lui proposer de l'accompagner",3,"Une question de précision identifie l'usage et évite une orientation erronée."),
q("La référence sur l'article diffère de celle du colis. Que fais-tu avant la mise en rayon ?", "Appliquer la référence du colis à tout son contenu|Comparer avec la fiche ou le document de livraison et signaler l'écart|Choisir le rayon où le produit tient physiquement|Mettre au rayon prévu et rectifier à la vente",1,"L'identification doit être confirmée pour éviter les erreurs de classement, de prix et de stock.")],
ouverte:"Tu déballes des cartons quand un client cherche un kit de réparation pour vélo. Explique comment sécuriser ton poste, identifier le bon univers et orienter le client avec une phrase que tu pourrais lui dire.",
criteres:['Sécurise l’espace et le matériel.','Identifie le kit et l’univers cycle.','Indique un trajet compréhensible ou propose un accompagnement.','S’adresse au client avec précision et courtoisie.']},
{mission:'Mission 4 - Calculer et gérer les quantités',competence:'Déterminer les quantités et organiser le surplus',questions:[
q("La longueur utile d'une tablette est 1 m. La face présentée de la boîte mesure 25 cm. Combien de boîtes entières tiennent côte à côte ?", "2|25|4|40",2,"1 m = 100 cm. La division 100 ÷ 25 donne 4 boîtes entières."),
q("La profondeur utile est 40 cm et chaque boîte occupe 15 cm en profondeur. Que signifie le reste de la division ?", "Il autorise une troisième boîte dépassant de la tablette|Il reste 10 cm, insuffisants pour une troisième boîte entière|Il faut arrondir 2,67 à 3 produits|Le meuble ne peut contenir aucun produit",1,"Deux rangées occupent 30 cm. Il reste 10 cm, et le produit entier doit rester sur le support."),
q("Quatre boîtes tiennent en longueur et deux en profondeur. On ne peut en empiler qu'une et cinq niveaux sont utilisables. Quelle opération calcule la capacité ?", "4 + 2 + 1 + 5|4 × 2 + 5|100 ÷ 5|4 × 2 × 1 × 5",3,"Les positions indépendantes se multiplient. Cela donne 8 par niveau et 40 sur le meuble."),
q("Tu reçois 100 produits et 40 peuvent être présentés sur le meuble vide. Quelle décision conserve un stock fiable ?", "Mettre 40 en rayon et ranger les 60 identifiés en réserve selon la procédure|Enregistrer 60 produits comme perdus|Placer les 100 en rayon pour éviter une seconde manipulation|Jeter le surplus et conserver le document de livraison",0,"Les 60 excédents restent disponibles en stock. Leur emplacement doit être connu pour le réassort."),
q("Un niveau est condamné et un autre produit occupe déjà deux places sur les quatre niveaux restants. Chaque niveau accueille huit boîtes. Combien de nouvelles boîtes peuvent entrer ?", "40|32|30|24",2,"Quatre niveaux × huit places donnent 32 positions théoriques. Deux positions déjà prises laissent 30 places utilisables.")],
ouverte:"Vingt cartons doivent retourner en réserve. Décris tes vérifications avant de choisir un matériel de manutention et explique comment tu rends les produits faciles à retrouver pour le réassort.",
criteres:['Vérifie volume, masse ou stabilité.','Choisit un matériel cohérent avec la charge et le parcours.','Identifie correctement la référence et l’emplacement.','Prévoit la mise à jour du stock ou de l’emplacement selon la procédure.']},
{mission:'Validation finale - Ouvrir le magasin',competence:'Approvisionner et accompagner le client en autonomie',questions:[
q("À l'ouverture, une cliente cherche une raquette et un carton coupe l'allée. Quelle décision combine sécurité et service ?", "Déballer le carton devant la cliente|Ignorer le carton pour servir plus vite|Lui demander d'enjamber le carton|Sécuriser le passage puis la guider vers les sports de raquettes",3,"La sécurité précède l'accompagnement. Orienter ensuite selon l'usage répond précisément au besoin."),
q("Un client réserve un casque via l'application et demande au comptoir si la bonne taille l'attend. Quel contrôle est le plus fiable ?", "La meilleure note dans les avis|La référence de la commande, la taille et le stock du point de retrait|La photo générale de l'univers cycle|Le nombre de casques visibles, toutes tailles réunies",1,"Le contrôle croise la commande et la variante physique. Une photo ou un total ne suffit pas."),
q("Une tablette utile de 90 cm sur 40 cm reçoit des boîtes de face 30 cm et de profondeur 20 cm, sans superposition. Deux niveaux sont libres. Combien de boîtes peut-on ajouter ?", "12|6|8|18",0,"3 en longueur × 2 en profondeur × 1 en hauteur × 2 niveaux donnent 12 boîtes."),
q("Sur 15 boîtes réceptionnées, 12 places sont disponibles et une boîte présente une déchirure à contrôler. Quel traitement est le plus rigoureux ?", "Présenter la boîte abîmée pour utiliser toute la livraison|Déclarer trois ventes|Contrôler la boîte concernée, présenter jusqu'à 12 boîtes conformes et identifier séparément le reste|Mettre 15 boîtes en rayon, sans trace écrite",2,"On distingue le conforme présenté, le surplus en réserve et l'article en anomalie. La décision finale dépend du contrôle."),
q("Dans l'épicerie pédagogique, les clients confondent deux familles et sollicitent souvent la même aide. Quelle action est transférable depuis Decathlon ?", "Masquer les prix pour attirer l'attention|Mélanger davantage les références proches|Déplacer les produits chaque matin|Clarifier les familles et le balisage puis observer si les clients s'orientent mieux",3,"Une organisation lisible aide les clients. L'observation permet de vérifier l'effet de la modification.")],
ouverte:"À l'épicerie pédagogique, un nouveau produit arrive pendant que des clients cherchent un article. Décris ta démarche de la réserve au rayon, une réponse au client et un contrôle qui prévient une perte.",
criteres:['Identifie la référence et la famille.','Vérifie la capacité disponible et gère le surplus.','Oriente le client avec une information exploitable.','Décrit un contrôle pertinent pour prévenir une perte.']}
];
  const liens = [
    "https://docs.google.com/forms/d/e/1FAIpQLSd44fG2CmWpvHams7FcFu_NhOqY4FdgV6XIUsaQ_nlmvS6F7w/viewform",
    "https://docs.google.com/forms/d/e/1FAIpQLSddma7HSur4_3_K8xrXMgwczuCrDvAs1tqczUW5eDC5IljnBQ/viewform",
    "https://docs.google.com/forms/d/e/1FAIpQLScHP4ldXYKujrA1BPmGrocw9Gyf4iCd4OV_PP2IrrmEJATpHA/viewform",
    "https://docs.google.com/forms/d/e/1FAIpQLSe9uaG8DaL5pTbKh80t4QbgzZS3F7XioMLbqiT6OWLipl6qZg/viewform",
    "https://docs.google.com/forms/d/e/1FAIpQLSdV4f36i2vUX4u3WX7TWnpNDRPOh6iINK9_ImgagrM_I61Pog/viewform"
];
  function key(index) {
    const prefix = typeof window.storagePrefix === 'function' ? window.storagePrefix() : '2epc-decathlon:';
    return prefix + 'evaluation-' + index;
  }
  function lire(index) {
    try {
      const saved = JSON.parse(localStorage.getItem(key(index)) || '{}');
      if (saved && Array.isArray(saved.tentatives)) {
        const tentatives=saved.tentatives.filter(r=>r && Array.isArray(r.choix) && r.choix.length===5 &&
          r.choix.every(n=>Number.isInteger(n)&&n>=0&&n<=3) && typeof r.ouverte==='string' &&
          typeof r.date==='string' && Number.isFinite(Date.parse(r.date)));
        tentatives.forEach(r=>{r.points=r.choix.reduce((s,c,j)=>s+(c===validations[index].questions[j].cle?2:0),0);r.noteHumaine=null;});
        return {brouillon:saved.brouillon||{},tentatives};
      }
    } catch (_) {}
    return {brouillon:{},tentatives:[]};
  }
  function ecrire(index, data) {
    try {localStorage.setItem(key(index),JSON.stringify(data));return true;}
    catch (_) {return false;}
  }
  function node(tag,content,className) {
    const el = document.createElement(tag);
    if(content != null) el.textContent=content;
    if(className) el.className=className;
    return el;
  }
  function resultat(id) {return lire(id).tentatives.at(-1) || null;}
  function mount(host,index) {
    index = Number(index);
    const v=validations[index];
    if(!v || !host) return;
    host.replaceChildren();
    const section=node('section',null,'dec-evaluation');
    host.append(section);
    const heading=node('h2',v.mission);
    section.append(heading,node('p','5 questions à choix unique et une situation à rédiger. Les cinq choix valent 10 points. La justification vaut 4 points après relecture par ton enseignant.'));
    if(liens[index]){
      const link=node('a','Transmettre ma validation avec Google Forms','btn primary');link.href=liens[index];link.target='_blank';link.rel='noopener noreferrer';
      section.append(link,node('p','Le formulaire enregistre ton travail quand tu cliques sur Envoyer et que Google confirme la réception. L’exercice ci-dessous reste sur cet appareil.'));
    } else {
      section.append(node('p','Version locale : prépare ta copie ci-dessous puis télécharge-la pour la remettre à ton enseignant. Cet exercice ne transmet aucune réponse.'));
    }
    const data=lire(index);
    if(!data.brouillon || typeof data.brouillon!=='object') data.brouillon={};
    const form=node('form'), report=node('div');
    report.setAttribute('aria-live','polite');
    const notice=node('p','Brouillon sauvegardé sur cet appareil.');
    const inputs=[];
    v.questions.forEach((q,j)=>{
      const group=node('fieldset');group.append(node('legend',(j+1)+'. '+q.texte));
      const choices=q.choix.map((choice,k)=>{
        const label=node('label'),button=node('input');button.type='radio';button.name='question'+j;button.value=String(k);button.required=true;
        button.checked=data.brouillon[j]===k;
        label.append(button,document.createTextNode(' '+choice));group.append(label);return button;
      });inputs.push(choices);form.append(group);
    });
    const openField=node('label'),open=node('textarea');open.rows=4;open.required=true;open.maxLength=3000;open.value=typeof data.brouillon.ouverte==='string'?data.brouillon.ouverte:'';
    openField.append(node('strong','6. '+v.ouverte),open);form.append(openField);
    const autoLabel=node('label','Comment te sens-tu sur cette compétence ? '),auto=node('select');
    ['Je préfère ne pas répondre','Je sais le faire sans difficulté','Je rencontre quelques difficultés','Je rencontre beaucoup de difficultés'].forEach(t=>auto.append(new Option(t,t)));
    if(data.brouillon.auto) auto.value=data.brouillon.auto;
    autoLabel.append(auto);form.append(autoLabel);
    function draft(){inputs.forEach((r,j)=>{data.brouillon[j]=r.findIndex(x=>x.checked);});data.brouillon.ouverte=open.value;data.brouillon.auto=auto.value;}
    form.addEventListener('input',()=>{draft();const ok=ecrire(index,data);notice.textContent=ok?'Brouillon sauvegardé sur cet appareil.':'Sauvegarde locale indisponible. Garde cet écran ouvert puis exporte ta copie.';});
    const submit=node('button','Vérifier ma copie locale');submit.type='submit';form.append(submit,notice);
    function show(record){
      report.replaceChildren();const title=node('h3','Résultat local : '+record.points+' / 10 sur les choix');
      title.tabIndex=-1;report.append(title,node('p','Copie locale du '+new Date(record.date).toLocaleString('fr-FR')+'. La justification attend une correction sur 4. Le total sur 14 reste en attente. Aucune transmission à Google.'));
      const list=node('ol');
      v.questions.forEach((q,j)=>{const li=node('li');li.append(node('strong',record.choix[j]===q.cle?'Réponse juste. ':'À revoir. '),document.createTextNode(q.raison));list.append(li);});
      report.append(list,node('p','Pour relire ta justification : '+v.criteres.join(' ')));
      const exp=node('button','Télécharger ma copie JSON');exp.type='button';exp.addEventListener('click',()=>{
        let profil={nom:'',prenom:'Invité',classe:'2EPC'};
        try {const id=localStorage.getItem('tdv.active');const personnes=JSON.parse(localStorage.getItem('tdv.profiles')||'{}');if(id&&personnes[id]){const {nom,prenom,classe}=personnes[id];profil={nom,prenom,classe};}}catch(_){}
        const obj={profil,schema:'2epc-decathlon-evaluation-v1',mission:v.mission,competence:v.competence,tentative:data.tentatives.indexOf(record)+1,
          copie:{...record,reponses:record.choix.map((choice,j)=>({question:v.questions[j].texte,reponse:v.questions[j].choix[choice]}))},
          envoi:'Local - à remettre à l’enseignant',bareme:{autocorrection:10,redaction:4,max:14},criteres:v.criteres};
        const blob=new Blob([JSON.stringify(obj,null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),a=node('a');a.download='2EPC-Decathlon-validation-'+(index+1)+'.json';a.href=url;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),3000);
      });report.append(exp);
    }
    form.addEventListener('submit',e=>{
      e.preventDefault();if(!form.reportValidity())return;
      if(!open.value.trim()){open.setCustomValidity('Écris ta justification.');open.reportValidity();open.setCustomValidity('');return;}
      draft();const choix=inputs.map(r=>r.findIndex(x=>x.checked));
      const record={date:new Date().toISOString(),choix,ouverte:open.value.trim(),autoevaluation:auto.value,points:choix.reduce((s,c,j)=>s+(c===v.questions[j].cle?2:0),0),noteHumaine:null};
      const prev=data.tentatives.at(-1);
      const same=prev&&JSON.stringify(prev.choix)===JSON.stringify(record.choix)&&prev.ouverte===record.ouverte&&prev.autoevaluation===record.autoevaluation;
      if(!same)data.tentatives.push(record);
      const ok=ecrire(index,data);show(same?prev:record);report.querySelector('h3').focus();
      if(!ok)notice.textContent='Télécharge ta copie : la sauvegarde locale est indisponible.';
    });
    section.append(form,report);
    if(data.tentatives.length)show(data.tentatives.at(-1));
  }
  window.Evaluations={mount,resultat,validations,liens};
})();
