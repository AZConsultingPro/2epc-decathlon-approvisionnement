// Ateliers du conseiller. Les recommandations rédigées restent à apprécier par une personne.
window.Offre=(()=>{
 const familles=["Bien durable","Bien consommable","Service"];
 const classements=[
 ["Vélo de route","velo-route",0,"Le vélo garde sa fonction après de nombreux trajets."],
 ["Maillot de basket","maillot-basket",0,"Le vêtement peut être porté et lavé plusieurs fois."],
 ["Barre énergétique","barre",1,"Elle disparaît lors de sa première consommation."],
 ["Maillot de bain","maillot-bain",0,"Son usage se prolonge sur plusieurs séances."],
 ["Boisson de récupération","boisson",1,"Le contenu se consomme. Le contenant ne détermine pas la catégorie."],
 ["Assurance contre le vol",null,2,"Le client paie une protection contractuelle."],
 ["Financement d’un achat",null,2,"La prestation consiste à organiser le paiement."],
 ["Séance de coaching","coaching",2,"Le coach fournit un accompagnement."],
 ["Reprise d’un article","reprise",2,"La reprise est une opération. L’article repris, lui, est un bien."]
 ];
 const clients=[
 ["Mon budget est serré, j’aimerais garder ce vélo longtemps.","Proposer un vélo révisé de seconde vie et comparer le coût total. Présenter un financement seulement après avoir vérifié les conditions et le besoin."],
 ["Mes freins grincent avant une sortie.","Orienter vers le diagnostic de l’atelier vélo. Faire confirmer le prix et le délai de réparation avant engagement."],
 ["Je crains qu’on me vole mon vélo.","Demander où le vélo est stationné. Comparer antivol adapté et assurance, puis préciser les exclusions à vérifier."],
 ["Je reprends la course après une longue pause.","Identifier l’objectif et proposer un accompagnement ou un programme progressif de coaching."],
 ["Je viens en bus et le matériel est encombrant.","Vérifier la possibilité de livraison à domicile, son tarif et le créneau."],
 ["La fermeture de ma tente est cassée.","Proposer un contrôle en atelier et un devis si la réparation est possible."],
 ["J’aimerais acheter une raquette d’occasion.","Consulter l’offre de seconde vie, vérifier l’état et expliquer les conditions de vente."]
 ];
 const publics=[["Une école publique dispense des cours gratuits.","Non marchand","L’enseignement est financé collectivement."],["La ville éclaire la rue sans facturer chaque passant.","Non marchand","La prestation n’est pas payée à un prix significatif par le passant."],["Un atelier facture une réparation au tarif du marché.","Marchand","Le prix rémunère la prestation."],["Un parking municipal facture un prix comparable aux parkings commerciaux.","Marchand dans ce cas","Le statut public du gestionnaire ne suffit pas à classer le service."],["Les jardiniers de la ville entretiennent le square en accès libre.","Non marchand","L’entretien est financé collectivement."]];
 const marques=[["New Balance","Producteur","Dans le cas du manuel, la marque est celle du fabricant. L’enseigne peut aussi vendre des marques qu’elle ne possède pas."],["Kalenji","Distributeur","Dans ce cas historique, Decathlon détient la marque. Le critère est le propriétaire, pas la présence dans un rayon."],["Premier Prix Technique","Premier prix","Ce repère du manuel indique l’offre au prix le plus bas de la catégorie. Le positionnement prix et la propriété de la marque peuvent se cumuler."]];
 const stock=()=>{try{return JSON.parse(localStorage.getItem(window.storagePrefix()+'offre')||'{}')}catch{return {}}};
 function set(k,v){let s=stock();s[k]=v;localStorage.setItem(window.storagePrefix()+'offre',JSON.stringify(s))}
 function tag(t,txt){let e=document.createElement(t);e.textContent=txt;return e}
 function aide(h,a,b,c){for(const [i,t] of [['Indice 1',a],['Indice 2',b],['Correction expliquée',c]]){let d=document.createElement('details');d.className='fiche';d.append(tag('summary',i),tag('p',t));h.append(d)}}
 function writing(h,k,label){let l=tag('label',label);l.className='blocklabel';let t=document.createElement('textarea');t.value=stock()[k]||'';t.oninput=()=>set(k,t.value);l.append(t);h.append(l)}
 function bank(h,key,rows,choices,intro,pic,hints){
 h.replaceChildren(tag('p',intro));let i=Math.min(Number(stock()[key+'-position'])||0,rows.length-1);let box=document.createElement('section');h.append(box);
 function draw(){let [q,img,right,why]=rows[i];box.replaceChildren();let nav=document.createElement('div');nav.className='toolbar';let sel=document.createElement('select');sel.setAttribute('aria-label','Situation à traiter');rows.forEach((v,j)=>sel.add(new Option((j+1)+' / '+rows.length+' · '+v[0],String(j))));sel.value=i;sel.onchange=()=>{i=Number(sel.value);set(key+'-position',i);draw()};nav.append(sel);box.append(nav);
 if(img||pic){let im=document.createElement('img');im.className='rowimg';im.src='assets/'+(img||pic)+'.webp';im.alt=img?q:'Environnement du magasin de sport';box.append(im)}box.append(tag('h3',q));
 let controls=document.createElement('div');controls.className='actions';let feedback=tag('p','');feedback.setAttribute('role','status');
 function answer(j){set(key+'-'+i,j);feedback.className='feedback '+(j===right?'success':'again');feedback.textContent=(j===right?'Correct. ':'À revoir. ')+why;[...controls.children].forEach((v,n)=>v.setAttribute('aria-pressed',String(j===n)))}
 choices.forEach((s,j)=>{let b=tag('button',s);b.onclick=()=>answer(j);controls.append(b)});box.append(controls,feedback);if(Number.isInteger(stock()[key+'-'+i]))answer(stock()[key+'-'+i]);writing(box,key+'-motif-'+i,'Justifie ton choix en une phrase.');aide(box,...hints,choices[right]+'. '+why);
 let next=tag('button',i===rows.length-1?'Revoir le premier cas':'Cas suivant');next.onclick=()=>{i=(i+1)%rows.length;set(key+'-position',i);draw()};box.append(next)}
 draw()}
 function biens(h){bank(h,'biens',classements,familles,'Au comptoir, classe chacune des neuf offres. Explique ce que le client obtient.',null,['Peux-tu emporter un objet, ou bénéficies-tu d’une action ?','Si tu emportes un objet, demande-toi s’il disparaît lors du premier usage.'])}
 function services(h){h.replaceChildren();let im=new Image();im.src='assets/orientation.webp';im.alt='Échange entre un conseiller et une cliente en rayon';im.className='rowimg';h.append(im,tag('p','En binôme, jouez le client et le conseiller. Pose une question, propose un service et explique son intérêt.'));let l=tag('label','Choisir une demande ');let s=document.createElement('select');clients.forEach(([q],i)=>s.add(new Option(q,i)));s.value=stock().client||0;l.append(s);h.append(l);let box=document.createElement('div');h.append(box);function show(){let i=s.value;set('client',i);box.replaceChildren(tag('h3','« '+clients[i][0]+' »'));writing(box,'service'+i,'Ta question, ta recommandation et sa justification');aide(box,'Repère la difficulté exprimée par le client.','Choisis une prestation qui traite précisément cette difficulté. Indique un coût ou un délai à vérifier.',clients[i][1]);}s.onchange=show;show()}
 function publicService(h){bank(h,'public',publics.map(([q,a,w])=>[q,null,a.startsWith('Non')?0:1,w]),['Non marchand','Marchand'],'Observe le mode de financement de chaque prestation.','facade',['Cherche ce que paie directement l’usager.','Compare le prix éventuel à un prix économiquement significatif.'])}
 function brands(h){bank(h,'marque',marques.map(([q,a,w],i)=>[q,null,i,w]),['Marque de producteur','Marque de distributeur','Positionnement premier prix'],'Dans les exemples du manuel 2025, identifie le critère qui décrit chaque marque.','chaussures-running',['Sépare l’identité du propriétaire et la place du produit dans l’échelle de prix.','Une chaussure vendue chez Decathlon peut appartenir à un fabricant extérieur.'])}
 function gammes(h){h.innerHTML='<div class="brandcomp"><div><b>Rayon A</b>Chaussures trail : 3 références<br>Sacs : 2 références<br>Gourdes : 1 référence</div><div><b>Rayon B</b>Chaussures trail : 8 références<br>Sacs : 2 références</div></div>';let sub=document.createElement('div');h.append(sub);bank(sub,'gammes',[['Quel rayon offre le plus de familles ?',null,0,'A propose 3 familles contre 2 pour B : son assortiment est plus large.'],['Quel rayon offre le plus de choix dans les chaussures trail ?',null,1,'B propose 8 références de chaussures trail contre 3 pour A : il est plus profond dans cette famille.'],['Un client veut comparer de nombreux modèles pour le trail. Quel rayon conseiller ?',null,1,'Le choix dans la famille demandée prime sur le nombre total de familles.']],['Rayon A','Rayon B'],'Une gamme rassemble des modèles liés au sein d’une offre. Une référence identifie un article ou une variante précise. Compare les deux rayons fictifs.','running',['Compte les familles différentes pour mesurer la largeur.','Compare les références d’une même famille pour la profondeur.'])}
 return {biens,services,public:publicService,marques:brands,gammes};
})();
