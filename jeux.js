/* Révision du dossier 4. Les réponses des groupes restent sur l'appareil. */
(function () {
  'use strict';
  const lexRows = [
    ['Assortiment','Offre','Ensemble des biens et services proposés par un point de vente.','Tout ce que le client peut choisir dans ce magasin.','Le magasin vend des vélos, des casques et des révisions de vélos.','Le stock désigne les quantités disponibles.'],
    ['GSS','Offre','Grande surface spécialisée dans un domaine de consommation.','Un grand magasin centré sur un secteur.','Un magasin de sport rassemble plusieurs pratiques sportives.','Un hypermarché propose de nombreux secteurs différents.'],
    ['Espace commercial','Magasin','Lieu physique ou numérique dans lequel une enseigne présente son offre au client.','Le lieu où le client découvre et choisit les produits.','Une boutique et son site marchand sont deux espaces commerciaux.','La réserve est réservée au personnel.'],
    ['Allée centrale','Magasin','Axe principal qui distribue les secteurs du magasin.','Le grand passage qui dessert plusieurs rayons.','Depuis l’entrée, le client rejoint les univers par l’allée principale.','Une allée centrale ne longe pas nécessairement le mur extérieur.'],
    ['Allée secondaire','Magasin','Voie qui dessert les rayons à partir des axes de circulation principaux.','Un passage pour accéder plus précisément aux produits.','On quitte l’axe principal pour rejoindre les chaussures de randonnée.','Maintenir ce passage libre évite de gêner les clients.'],
    ['Allée périphérique','Magasin','Voie située le long du pourtour de la surface de vente.','Le passage qui permet de longer le magasin.','Un client suit le contour du magasin jusqu’au cycle.','Un raccourci entre deux rayons ne suit pas la périphérie.'],
    ['Univers','Magasin','Ensemble de rayons organisés autour d’une pratique ou d’un besoin du client.','Une grande destination dans le magasin.','L’univers cycle regroupe vélos, pièces et accessoires.','Une référence précise désigne un article.'],
    ['Rayon','Magasin','Partie de la surface de vente consacrée à une offre déterminée.','L’endroit où chercher une catégorie de produits.','Le rayon des chaussures de randonnée se trouve dans l’univers randonnée.','Un rayon peut contenir plusieurs références.'],
    ['Famille de produits','Offre','Ensemble de produits de même nature ou répondant à un besoin voisin.','Des articles que l’on peut ranger sous une même étiquette.','Les ballons de sports collectifs forment une famille.','Un coloris particulier peut distinguer deux références de la même famille.'],
    ['Gamme','Offre','Ensemble cohérent de produits proposés par une marque pour un même usage ou un même marché.','Plusieurs modèles liés chez une même marque.','Une marque propose trois modèles de chaussures de trail.','La gamme d’une marque ne représente pas tout l’assortiment du magasin.'],
    ['Référence','Numérique','Identifiant précis permettant de distinguer un article dans le catalogue ou le stock.','Le code qui permet de retrouver le bon article.','Le vendeur recherche la référence exacte avant d’annoncer la disponibilité.','Un nom d’univers ne suffit pas à identifier une variante.'],
    ['E-commerce','Numérique','Vente de biens ou services par un canal commercial en ligne.','Acheter sur Internet.','Le client commande un casque sur le site marchand.','Une simple affiche en vitrine ne permet pas de commander en ligne.'],
    ['M-commerce','Numérique','Commerce en ligne pratiqué depuis un terminal mobile.','Acheter depuis un téléphone ou une tablette.','Une cliente commande une gourde dans l’application mobile.','Consulter sa liste de courses sur papier ne relève pas du m-commerce.'],
    ['Chatbot','Numérique','Agent conversationnel qui répond automatiquement à des demandes selon son fonctionnement prévu.','Un assistant de discussion automatisé.','Il explique les options de retrait puis oriente vers un vendeur si nécessaire.','Il faut vérifier une information incertaine avant de la promettre.'],
    ['Moteur de recherche interne','Numérique','Outil qui retrouve les éléments indexés à l’intérieur d’un site ou d’une application.','La barre qui cherche dans le catalogue du magasin.','Saisir une référence affiche sa fiche produit.','Un moteur de recherche général explore plusieurs sites.'],
    ['Panier','Numérique','Sélection temporaire des articles qu’un client envisage de commander.','La liste des articles choisis avant de valider.','Une gourde placée au panier peut encore être retirée.','Ajouter au panier ne confirme ni achat ni retrait.'],
    ['Compte client','Numérique','Espace personnel donnant accès à des services liés au profil et aux commandes.','L’espace privé où retrouver ses achats.','Le client consulte son suivi de commande depuis son compte.','Le vendeur ne demande pas son mot de passe.'],
    ['Omnicanalité','Numérique','Organisation coordonnée des canaux permettant la continuité du parcours client.','Les canaux communiquent pour aider le client tout au long de son achat.','Le client retrouve en magasin sa réservation faite sur mobile.','Avoir un site et un magasin sans échange de données ne suffit pas.'],
    ['Click and collect','Numérique','Commande en ligne suivie du retrait du produit dans un point de vente.','Commander à distance puis retirer sur place.','Une cliente commande des baskets et attend la confirmation de retrait.','Une livraison à domicile suit un autre parcours.'],
    ['Bien','Offre','Produit matériel dont le client peut disposer pour satisfaire un besoin.','Un objet que l’on peut utiliser ou consommer.','Un masque de plongée est un bien.','La prestation de réglage du masque est un service.'],
    ['Service','Offre','Prestation réalisée pour répondre au besoin d’un bénéficiaire.','Une action utile rendue à quelqu’un.','Réparer les freins d’un vélo est un service.','Le câble de frein vendu seul est un bien.'],
    ['Tangible','Offre','Qui a une réalité matérielle perceptible.','Que l’on peut toucher.','Un casque de vélo est tangible.','Le conseil du vendeur est intangible.'],
    ['Intangible','Offre','Qui ne se présente pas sous la forme d’un objet matériel.','Que l’on ne peut pas prendre en main comme un article.','La prestation de coaching est intangible.','Un tapis de sport est tangible.'],
    ['Bien durable','Offre','Bien destiné à servir lors de plusieurs utilisations.','On peut s’en servir de nouveau.','Un vélo correctement entretenu sert pendant plusieurs années.','Une barre énergétique est consommée quand on la mange.'],
    ['Bien consommable','Offre','Bien qui disparaît ou s’épuise au cours de son utilisation.','Il faut le renouveler après usage.','Une boisson isotonique s’épuise quand on la boit.','Une gourde réutilisable est un bien durable.'],
    ['Service marchand','Offre','Prestation fournie à un prix économiquement significatif.','Le prix payé participe réellement à financer la prestation.','Une révision de vélo facturée par l’atelier est un service marchand.','Le statut public ou privé du prestataire ne suffit pas à conclure.'],
    ['Service non marchand','Offre','Prestation fournie gratuitement ou à un prix économiquement non significatif.','L’usager ne paie pas un prix qui finance réellement la prestation.','L’éclairage public de la rue profite aux passants.','Une prestation payante d’un organisme public peut être marchande.'],
    ['Marque','Offre','Signe qui permet d’identifier et de distinguer l’offre d’un acteur.','Le nom ou le signe qui aide à reconnaître une offre.','Un nom associé à un logo distingue deux modèles concurrents.','Une taille 42 est une caractéristique du produit.'],
    ['Marque de distributeur','Offre','Marque créée ou détenue par une enseigne de distribution pour son offre.','La marque appartient au distributeur.','Dans le cas du manuel, Kalenji illustre cette catégorie.','Une marque de distributeur peut proposer des prix élevés.'],
    ['Marque de producteur','Offre','Marque sous laquelle un producteur commercialise ses produits.','Le fabricant signe son offre.','Dans le cas du manuel, New Balance illustre cette catégorie.','Le magasin qui vend l’article ne possède pas forcément sa marque.'],
    ['Marque premier prix','Offre','Marque positionnée sur les prix les plus bas d’une catégorie.','On la reconnaît à sa place dans l’échelle de prix de l’offre.','Le cas du manuel présente Premier Prix Technique.','Ce positionnement est compatible avec une marque de distributeur.'],
    ['Déballage','Stock','Ouverture des emballages de transport pour libérer, contrôler et identifier les articles.','Ouvrir sans abîmer puis vérifier.','Contrôler le sac et sa référence avant de trier le carton.','Déposer un article endommagé directement en rayon aggrave l’anomalie.'],
    ['Approvisionnement','Stock','Opérations qui rendent les produits disponibles au bon endroit et en quantité adaptée.','Faire arriver ce qu’il faut là où le client en a besoin.','Le vendeur complète un rayon à partir des quantités en réserve.','Surcharger le meuble ne garantit pas une bonne disponibilité.'],
    ['Mise en rayon','Stock','Installation des articles dans l’espace de présentation prévu, selon les consignes.','Présenter le bon produit à la bonne place.','Placer les balles de padel devant leur étiquette.','Une palette laissée en travers de l’allée ne constitue pas une mise en rayon correcte.'],
    ['Réserve','Stock','Espace de stockage des marchandises en attente de mise en vente ou de réassort.','L’endroit où l’équipe retrouve le stock hors rayon.','Les 60 packs excédentaires rejoignent leur emplacement identifié.','Une allée ouverte au public ne sert pas de réserve.'],
    ['Manutention','Stock','Opérations de déplacement, de levage ou de transport des marchandises.','Déplacer la marchandise avec le matériel adapté.','Un chariot adapté permet de déplacer plusieurs cartons stables.','Le choix du matériel dépend de la charge et du trajet.'],
    ['Capacité de stockage','Calcul','Quantité maximale d’unités qu’un espace peut accueillir dans des conditions données.','Le nombre d’articles entiers qui tiennent réellement.','Quatre frontaux sur deux rangées de profondeur donnent huit packs par niveau.','Le volume global seul ne garantit pas que des emballages entiers tiennent.'],
    ['Frontal','Calcul','Unité de produit visible de face au premier rang de présentation.','Une place occupée de face devant le client.','Quatre boîtes côte à côte sur la première rangée donnent quatre frontaux.','Une seconde boîte placée derrière la première n’ajoute pas de frontal.'],
    ['Longueur','Calcul','Dimension horizontale mesurée le long du devant du meuble dans le cas étudié.','La place disponible de gauche à droite.','100 cm permettent quatre boîtes de 25 cm en façade.','La profondeur se mesure vers le fond.'],
    ['Hauteur','Calcul','Dimension verticale d’un objet ou d’un espace.','La distance du bas vers le haut.','30 cm entre deux tablettes n’autorisent qu’une boîte de 20 cm en hauteur.','La hauteur totale du meuble ne remplace pas l’espace libre entre deux tablettes.'],
    ['Profondeur','Calcul','Dimension mesurée de l’avant vers l’arrière du meuble ou de l’article.','La place derrière le premier article.','Dans 40 cm, deux boîtes de 15 cm tiennent en profondeur.','La troisième boîte dépasserait du meuble.'],
    ['Quotient entier','Calcul','Nombre entier obtenu par division euclidienne pour des quantités positives.','Le nombre de fois où l’article tient en entier.','40 divisé par 15 donne 2 unités entières et 10 cm restants.','Arrondir à 3 ferait dépasser le troisième produit.'],
    ['Surplus','Stock','Quantité reçue qui ne peut pas être présentée dans les conditions prévues.','Ce qui reste à ranger après le remplissage du rayon.','100 reçus moins 40 mis en rayon laissent 60 en réserve.','Un article en surplus reste compté et doit rester localisable.'],
    ['Démarque','Stock','Perte de marchandises ou de valeur qui doit être repérée et traitée selon les procédures.','Un écart ou une perte à expliquer et à suivre.','Une boîte cassée est isolée et signalée.','Ranger en réserve un produit intact et identifié ne provoque pas une perte.'],
    ['Largeur de l’assortiment','Offre','Nombre de familles différentes proposées dans une offre.','Combien de familles le client peut-il choisir ?','Ajouter des cordes à sauter au rayon qui ne proposait que des haltères élargit l’offre.','Ajouter un coloris d’haltère ne crée pas une nouvelle famille.'],
    ['Profondeur de l’assortiment','Offre','Nombre de références proposées dans une même famille.','Combien de variantes sont proposées pour ce besoin ?','Ajouter trois nouveaux modèles de raquettes approfondit cette famille.','Ce sens de profondeur est différent de la mesure du meuble.'],
    ['Monocanal','Numérique','Organisation qui utilise un canal de vente.','Un seul canal pour acheter.','Un petit magasin vend uniquement sur place.','Plusieurs canaux de vente distincts forment déjà une offre multicanale.'],
    ['Multicanal','Numérique','Présence de plusieurs canaux de vente ou de contact, éventuellement indépendants.','Le client dispose de plusieurs portes d’entrée.','Un magasin et un site proposent des achats avec des fichiers distincts.','La présence de deux canaux ne garantit pas leur coordination.'],
    ['Cross-canal','Numérique','Parcours utilisant des canaux complémentaires au cours d’une même opération.','Une étape sur un canal conduit à la suivante sur un autre.','Commander sur le site puis retirer en magasin combine deux canaux.','Deux magasins physiques seuls ne montrent pas un passage entre canaux.'],
    ['Seconde vie','Stock','Remise en circulation d’un article déjà possédé ou utilisé après les vérifications nécessaires.','Un produit peut servir à un nouveau client.','Un vélo repris est contrôlé avant sa remise en vente.','Un article défectueux ne rejoint pas automatiquement l’espace d’occasion.'],
    ['Stock disponible','Stock','Quantité mobilisable pour servir la demande à un instant donné.','Les unités que l’on peut réellement proposer.','Le vendeur vérifie l’état et la disponibilité avant de promettre un retrait.','Un produit réservé ou isolé peut être physiquement présent et indisponible.'],
    ['Réassort','Stock','Action de compléter le rayon en fonction des besoins et du stock disponible.','Reprendre des produits en réserve pour compléter la présentation.','Le vendeur apporte trois gourdes pour remplir trois places libres.','Réassortir ne signifie pas vider systématiquement toute la réserve.'],
    ["TTC", "Offre", "Toutes taxes comprises. Ce montant inclut les taxes applicables à la vente.", "C’est le montant total annoncé au client.", "Un casque affiché à 30 € TTC coûte 30 € au client.", "Un prix hors taxes exclut les taxes."],
    ["Chiffre d’affaires", "Offre", "Montant des ventes réalisées pendant une période donnée.", "On additionne les ventes de la période.", "Dans le bilan du magasin, lis si le chiffre est exprimé hors taxes ou TTC.", "Le bénéfice tient aussi compte des charges."],
    ["Enseigne", "Magasin", "Nom sous lequel un magasin ou un réseau de magasins se présente aux clients.", "Le nom que tu repères sur la façade.", "Decathlon est l’enseigne du magasin étudié.", "Le magasin peut vendre des produits de plusieurs marques."],
    ["Surface de vente", "Magasin", "Espace accessible aux clients pour circuler, choisir et acheter des produits.", "La partie du magasin où les clients font leurs achats.", "Le rayon Cycle et ses allées se trouvent sur la surface de vente.", "La réserve sert au stockage hors de cet espace."],
    ["Signalétique", "Magasin", "Ensemble des repères visuels qui informent et orientent dans le magasin.", "Les panneaux et pictogrammes qui te guident.", "Le panneau Cycle indique la direction à suivre pour trouver une pompe.", "Une référence identifie un article précis."],
    ["Fiche produit", "Numérique", "Document ou page qui présente les caractéristiques d’un article.", "La page où tu vérifies les informations sur le modèle.", "Consulte la fiche du casque pour comparer ses tailles.", "Le panier regroupe les articles choisis."],
    ["Variante", "Offre", "Version d’un même modèle qui se distingue par une caractéristique.", "C’est le même modèle dans une autre taille ou couleur.", "Le maillot bleu taille M et le maillot bleu taille L sont deux variantes.", "Une famille regroupe plusieurs produits."],
    ["Disponibilité", "Stock", "Possibilité de fournir la référence demandée, au lieu et au moment prévus.", "Peux-tu remettre le bon article au client au moment annoncé ?", "Vérifie que la taille 42 est disponible dans ce magasin.", "Une fiche en ligne ne garantit pas la disponibilité locale."],
    ["Stock", "Stock", "Ensemble des marchandises détenues à un instant donné.", "Les articles présents en rayon et en réserve.", "Le magasin possède six gourdes en rayon et quatre en réserve.", "Une commande en attente de livraison ne fait pas encore partie du stock physique."],
    ["Stock réel", "Stock", "Quantité de marchandises effectivement présente, établie par comptage.", "Compte les unités que tu as devant toi.", "Le comptage donne 18 gourdes en rayon et en réserve.", "Le logiciel peut afficher une autre quantité."],
    ["Stock théorique", "Stock", "Quantité que le suivi des entrées et des sorties indique à un instant donné.", "Le nombre que le logiciel prévoit de trouver.", "La fiche de stock indique 20 gourdes avant le comptage.", "Un comptage établit le stock réel."],
    ["Écart de stock", "Stock", "Différence entre la quantité réellement comptée et la quantité prévue.", "Le comptage et le logiciel donnent deux nombres différents.", "Tu comptes 18 gourdes alors que la fiche en indique 20.", "Un écart doit être vérifié avant de conclure à une perte."],
    ["Prélèvement", "Stock", "Action de prendre en stock les articles nécessaires à une opération.", "Tu prends la bonne référence et la quantité demandée.", "Prélève trois casques en réserve pour compléter le rayon.", "Le déballage consiste à ouvrir les emballages."],
    ["Adresse de stockage", "Stock", "Repère qui indique où une marchandise est rangée.", "Le code ou l’indication pour retrouver le bon emplacement.", "La fiche indique réserve B, étagère 2.", "La référence identifie le produit."],
    ["Meuble de présentation", "Magasin", "Mobilier sur lequel les produits sont exposés à la clientèle.", "Le support qui accueille les articles en rayon.", "Une étagère présente les boîtes de balles de padel.", "Un chariot sert à déplacer les marchandises."],
    ["VTT", "Offre", "Vélo tout terrain, conçu pour rouler sur des chemins et des terrains irréguliers.", "Un vélo adapté aux sentiers.", "Oriente le client qui cherche un pneu de VTT vers l’univers Cycle.", "Vérifie les dimensions du pneu avant de le proposer."],
    ["PFMP", "Formation", "Période de formation en milieu professionnel.", "La période où tu apprends le métier en entreprise avec un tuteur.", "Pendant ta PFMP, tu peux participer au réassort avec ton tuteur.", "Le bilan de PFMP décrit les activités réellement effectuées."],
    ["CAP", "Formation", "Certificat d’aptitude professionnelle.", "Le diplôme professionnel que tu prépares.", "Ton CAP porte sur les activités du commerce.", "EPC précise la spécialité du diplôme."],
    ["EPC", "Formation", "Équipier polyvalent du commerce.", "La spécialité de ton CAP.", "En CAP EPC, tu apprends à réceptionner, mettre en rayon et conseiller.", "2EPC est le nom de ta classe."],
    ["2EPC", "Formation", "Classe de seconde préparant le CAP Équipier polyvalent du commerce dans ton lycée.", "C’est le nom de ta classe.", "Les 2EPC travaillent l’approvisionnement dans ce dossier.", "EPC est le nom de la spécialité."]
  ];
  const alias = {
  "GSS": [
    "grande surface spécialisée",
    "grandes surfaces spécialisées"
  ],
  "Allée centrale": [
    "allée principale",
    "allées principales",
    "allées centrales"
  ],
  "Allée secondaire": [
    "allées secondaires"
  ],
  "Allée périphérique": [
    "allées périphériques"
  ],
  "Univers": [
    "univers sportif",
    "univers sportifs"
  ],
  "Frontal": [
    "frontaux",
    "frontale",
    "frontales"
  ],
  "Famille de produits": [
    "familles de produits",
    "famille de produits"
  ],
  "Espace commercial": [
    "espaces commerciaux"
  ],
  "Bien durable": [
    "biens durables"
  ],
  "Bien consommable": [
    "biens consommables"
  ],
  "Service marchand": [
    "services marchands"
  ],
  "Service non marchand": [
    "services non marchands"
  ],
  "Marque de distributeur": [
    "marques de distributeur",
    "MDD"
  ],
  "Marque de producteur": [
    "marques de producteur"
  ],
  "Marque premier prix": [
    "marques premier prix"
  ],
  "Réassort": [
    "réassortir",
    "réassortiment",
    "réapprovisionnement"
  ],
  "Omnicanalité": [
    "omnicanal",
    "omnicanale",
    "omnicanaux",
    "omnicanales"
  ],
  "Click and collect": [
    "click & collect",
    "retrait en magasin"
  ],
  "E-commerce": [
    "site marchand",
    "sites marchands",
    "commerce en ligne"
  ],
  "Fiche produit": [
    "fiches produit",
    "fiches produits"
  ],
  "Stock théorique": [
    "stock enregistré"
  ],
  "Stock réel": [
    "stock physique"
  ],
  "Écart de stock": [
    "écarts de stock"
  ],
  "TTC": [
    "toutes taxes comprises"
  ],
  "PFMP": [
    "période de formation en milieu professionnel"
  ],
  "CAP": [
    "certificat d’aptitude professionnelle"
  ],
  "EPC": [
    "équipier polyvalent du commerce"
  ],
  "VTT": [
    "vélo tout terrain",
    "vélo tout-terrain"
  ],
  "Meuble de présentation": [
    "meubles de présentation"
  ],
  "Capacité de stockage": [
    "capacité du meuble",
    "capacité de présentation"
  ],
  "Quotient entier": [
    "quotients entiers"
  ],
  "Compte client": [
    "comptes clients"
  ],
  "Moteur de recherche interne": [
    "moteurs de recherche internes"
  ],
  "Chiffre d’affaires": [
    "chiffre d'affaires"
  ],
  "Surface de vente": [
    "surfaces de vente"
  ],
  "Mise en rayon": [
    "mettre en rayon"
  ],
  "Approvisionnement": [
    "approvisionner"
  ],
  "Déballage": [
    "déballer"
  ],
  "Adresse de stockage": [
    "adresses de stockage"
  ],
  "Monocanal": [
    "monocanale"
  ],
  "Multicanal": [
    "multicanale",
    "multicanaux"
  ],
  "Assortiment": [
    "assortiments"
  ],
  "Rayon": [
    "rayons"
  ],
  "Gamme": [
    "gammes"
  ],
  "Référence": [
    "références"
  ],
  "Chatbot": [
    "chatbots"
  ],
  "Panier": [
    "paniers"
  ],
  "Bien": [
    "biens"
  ],
  "Service": [
    "services"
  ],
  "Tangible": [
    "tangibles"
  ],
  "Intangible": [
    "intangibles"
  ],
  "Marque": [
    "marques"
  ],
  "Réserve": [
    "réserves"
  ],
  "Longueur": [
    "longueurs"
  ],
  "Hauteur": [
    "hauteurs"
  ],
  "Profondeur": [
    "profondeurs"
  ],
  "Enseigne": [
    "enseignes"
  ],
  "Variante": [
    "variantes"
  ],
  "Disponibilité": [
    "disponibilités"
  ],
  "Stock": [
    "stocks"
  ],
  "Prélèvement": [
    "prélèvements"
  ]
};
  const termes = lexRows.map(([mot,theme,definition,simple,exemple,distinction])=>({mot,theme,definition,simple,exemple,distinction, alias:alias[mot]||[],
    statut: ['Réserve','Manutention','Stock disponible'].includes(mot)?'Prérequis': ['Démarque','Largeur de l’assortiment','Profondeur de l’assortiment','Cross-canal','Monocanal','Multicanal','Seconde vie','Gamme'].includes(mot)?'Approfondissement ou ouverture':'Dossier 4'}));
  const escapeHTML = value => String(value).replace(/[&<>"']/g, char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  const norm = s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
  function shuffle(items){
    const result=[...items];
    for(let i=result.length-1; i>0; i--){const j=Math.floor(Math.random()*(i+1));[result[i],result[j]]=[result[j],result[i]];}
    return result;
  }
  function lexique(host){
    host.innerHTML='<section class="jg"><h1>Lexique professionnel</h1><p>Retrouve une définition puis observe comment utiliser le mot en magasin.</p><p><a class="btn" href="#game">Jouer au Lexique Game</a></p><div class="jg-row"><label>Rechercher un terme<input type="search" placeholder="Ex. frontal, réserve, stock"></label><label>Thème<select><option value="">Tous les thèmes</option>'+[...new Set(termes.map(t=>t.theme))].map(t=>'<option>'+t+'</option>').join('')+'</select></label></div><p role="status"></p><div class="jg-list"></div></section>';
    const search=host.querySelector('input'), category=host.querySelector('select'), list=host.querySelector('.jg-list');
    function update(){
      const result=termes.filter(t=>(!category.value||t.theme===category.value)&&norm([t.mot,...t.alias,t.definition,t.simple].join(' ')).includes(norm(search.value))).sort((a,b)=>a.mot.localeCompare(b.mot,'fr'));
      host.querySelector('[role=status]').textContent=result.length+' terme'+(result.length>1?'s':'');
      list.innerHTML=result.map(t=>'<details><summary>'+t.mot+'</summary><small>'+t.theme+' · '+t.statut+'</small><p><b>'+t.definition+'</b></p><p>'+t.simple+'</p><p><strong>En magasin</strong> · '+t.exemple+'</p><p><strong>À distinguer</strong> · '+t.distinction+'</p></details>').join('')||'<p>Essaie une autre recherche.</p>';
    }
    search.oninput=category.onchange=update;update();
  }
  // Chaque ligne associe une situation, ses choix, la solution et sa justification.
  const situations = [
    ['Observer','Découverte','Sur la photo, quel univers est le plus adapté à une cliente qui cherche une pompe pour VTT ?','Cycle|Glisse|Running et trail|Nature','0','La pompe est un accessoire de la famille cycle. Vérifie le type de valve avec la cliente.','cycle'],
    ['Observer','Découverte','À partir de la photo, vers quel univers diriger un client qui cherche une planche de surf ?','Sports collectifs|Glisse|Randonnée|Fitness','1','Le surf est une pratique de glisse. Une question sur le niveau ou la taille précise le besoin.','glisse'],
    ['Observer','Découverte','Observe cet espace. Un client cherche du matériel pour la marche en montagne. Où poursuivre sa recherche ?','Nature|Fitness|Randonnée|Raquettes et golf','2','La demande porte sur une pratique de randonnée. L’univers regroupe les équipements utiles à cette pratique.','randonnee'],
    ['Observer','Découverte','Un client prépare une séance de musculation. Lequel de ces produits appartient à cet univers ?','Pneu de VTT|Moulinet|Cible|Haltère','3','L’haltère sert au renforcement musculaire dans l’univers fitness.','fitness'],
    ['Observer','Découverte','Quelle proposition oriente un pêcheur vers les produits de l’univers illustré ?','Le rayon des cordages de raquette|Le rayon pêche pour les moulinets|Le rayon cycle pour les pneus|Le rayon running pour les pointes','1','Un moulinet se monte sur une canne à pêche. L’univers nature est le point de départ du cas magasin.','nature'],
    ['Situation','Application','Le magasin propose casque, gourde et révision complète d’un vélo. Quelle offre correspond à une prestation ?','Le casque|Le vélo|La révision|La gourde','2','La révision correspond au travail du technicien. Les trois autres propositions sont des objets.'],
    ['Association','Application','Associe la demande « Je viens à vélo, j’ai peur qu’il soit volé » à deux propositions directement liées au besoin.','Un antivol adapté|Un diagnostic de freinage|Une assurance avec garanties à vérifier|Un plan nutrition','0,2','La protection matérielle et la couverture du risque répondent à la crainte exprimée. Préciser les garanties et exclusions.'],
    ['Association','Application','Quelles informations faut-il vérifier avant de promettre un retrait de chaussures ?','La référence et la pointure|Le nombre de vendeurs du jour|Le logo sur la vitrine|La disponibilité dans le bon magasin','0,3','La variante et le lieu de retrait doivent correspondre à la demande. Une autre taille ou un autre magasin ne suffit pas.'],
    ['Vrai ou faux','Application','« Un client qui place un casque dans son panier l’a déjà acheté. » Vrai ou faux ? Justifiez à l’oral.','Vrai|Faux','1','Le panier est une sélection modifiable. La commande doit être validée et confirmée.'],
    ['Vrai ou faux','Application','« Une prestation assurée par un organisme public est toujours non marchande. » Vrai ou faux ? Justifiez à l’oral.','Vrai|Faux','1','Le critère porte sur la gratuité ou le caractère économiquement non significatif du prix. Le statut de l’organisme seul ne suffit pas.'],
    ['Vrai ou faux','Maîtrise','« Un article d’une marque de distributeur peut aussi être premier prix. » Vrai ou faux ? Justifiez à l’oral.','Vrai|Faux','0','Le propriétaire de la marque et le positionnement par le prix décrivent deux dimensions différentes.'],
    ['Calcul','Application','Une tablette utile mesure 90 cm de long. Combien de boîtes de 22 cm tiennent de face sans dépasser ?','3|4|5|4,09','1','4 × 22 = 88 cm. Il reste 2 cm. Une cinquième boîte ne tient pas.'],
    ['Calcul','Application','Une étagère offre 45 cm de profondeur. Les produits ont une profondeur de 16 cm. Combien de rangs entiers ?','2|3|2,81|4','0','2 × 16 = 32 cm. Le troisième rang porterait le besoin à 48 cm.'],
    ['Calcul','Application','Un meuble a 4 niveaux utiles. Chaque niveau accueille 3 frontaux, une unité en hauteur et 2 en profondeur. Quelle capacité ?','9|12|18|24','3','3 × 1 × 2 = 6 produits par niveau. 6 × 4 = 24.'],
    ['Calcul','Maîtrise','Capacité de présentation 40. Douze places sont déjà occupées par la même référence. Tu reçois 50 unités. Combien des unités reçues retournent en réserve après remplissage ?','10|22|28|38','1','40 - 12 = 28 places libres. 50 - 28 = 22 produits reçus restent à stocker en réserve.'],
    ['Calcul','Maîtrise','Tu disposes de 6 places en profondeur théorique. La consigne de stabilité limite à 4. Tu as 3 frontaux sur un niveau et une seule couche. Quelle capacité utilisable ?','18|9|12|24','2','On respecte la limite de présentation. 4 unités en profondeur × 3 frontaux = 12.'],
    ['Reconstruction','Application','Quelle suite de mots reconstruit la méthode de calcul ? « Convertir en … , diviser axe par axe, garder les … , puis … les résultats. »','mêmes unités / quotients entiers / multiplier|cm / restes / additionner|mètres / quotients arrondis / additionner|unités différentes / quotients entiers / soustraire','0','Des unités cohérentes et des boîtes entières précèdent la multiplication sur les trois axes et les niveaux.'],
    ['Situation','Application','Une commande est validée sur l’application et prête dans un autre magasin que celui demandé. Quelle réponse est adaptée ?','Annoncer le retrait immédiat ici|Demander le mot de passe du client|Vérifier le magasin indiqué et proposer une solution|Annoncer le stock de toute la chaîne','2','Vérifier la confirmation de retrait avec le client évite un déplacement inutile. Ne jamais demander de mot de passe.'],
    ['Situation','Découverte','Un client cherche un kit de réparation pour son vélo. Quelle réponse fournit une orientation précise ?','Tout droit quelque part|Je vous accompagne dans l’univers cycle, aux accessoires de réparation|Consultez le rayon raquettes|Regardez sur Internet','1','La réponse cite l’univers, le rayon pertinent et propose un accompagnement.'],
    ['Observer','Application','Une zone de passage est encombrée. Quelles actions permettent une remise en ordre sûre ?','Signaler et dégager la circulation selon la procédure|Pousser les cartons sans regarder|Utiliser la zone de travail prévue|Laisser le client déplacer les cartons','0,2','L’allée doit rester libre. Travailler dans la zone prévue limite les collisions et les chutes.','obstacle'],
    ['Observer','Maîtrise','Un article ou son emballage présente une anomalie. Quelles actions entreprendre avant toute décision de vente ?','Vérifier l’état du produit|Masquer le défaut|Le distinguer du stock disponible et prévenir le responsable|Le jeter sans contrôle','0,2','Contrôler, isoler selon la procédure et signaler préservent le client et la fiabilité du stock.','avarie'],
    ['Observer','Application','Lors du contrôle, deux cartons se ressemblent mais leur référence diffère. Que faire ?','Aligner par couleur uniquement|Vérifier chaque référence et son emplacement|Mélanger les cartons pour gagner du temps|Présenter derrière n’importe quel prix','1','La référence relie le bon produit à son emplacement et à son information de vente.','controle'],
    ['Observer','Application','Un produit est placé derrière le premier de la même colonne. Que change-t-il ?','Le nombre de frontaux|La longueur du meuble|Le nombre d’univers|La quantité en profondeur','3','Un frontal se compte en façade. Le produit placé derrière accroît le nombre d’unités en profondeur.','facing'],
    ['Situation','Maîtrise','Tu déballes quand un client te demande où trouver une raquette. Quelle réponse organise les deux tâches ?','Quitter immédiatement le cutter ouvert|Sécuriser le déballage, orienter ou passer le relais, puis reprendre|Faire attendre le client sans le regarder|Déposer le carton au milieu du passage','1','Sécuriser l’outil et la zone permet de rester disponible pour la demande du client.'],
    ['Association','Application','Quelles prestations peuvent aider une cliente qui souhaite reprendre le sport avec un petit budget ?','Un coaching adapté présenté avec son prix|Une assurance vélo systématique|Une paire de chaussures imposée au prix fort|Une offre de matériel de seconde vie contrôlé','0,3','Ajuster le conseil au niveau et au budget. Présenter les conditions réelles avant de recommander.'],
    ['Reconstruction','Découverte','Comment compléter « La marque de distributeur se reconnaît avant tout à … » ?','la couleur du logo|sa présence sur Internet|l’enseigne qui la détient|son prix toujours bas','2','Il faut identifier le propriétaire de la marque. Son prix et sa couleur ne permettent pas de conclure.'],
    ['Situation','Maîtrise','Un service de livraison facturé et l’éclairage de la rue sont comparés. Quel critère permet de les distinguer ?','Le nombre d’utilisateurs|Le caractère significatif du prix payé par l’usager|La couleur du véhicule|Le lieu de livraison','1','Un service est non marchand lorsqu’il est gratuit ou proposé à un prix économiquement non significatif.'],
    ['Calcul','Découverte','Le meuble utile mesure 1,20 m. Quelle longueur en centimètres inscris-tu sur la fiche ?','12 cm|1 200 cm|120 cm|0,12 cm','2','Un mètre vaut 100 centimètres. 1,20 × 100 = 120.'],
    ['Association','Maîtrise','Dans un transfert vers l’épicerie pédagogique, quels éléments mesurer pour calculer une capacité ?','Les dimensions utiles du meuble|Le chiffre d’affaires annuel|Les dimensions des emballages dans leur orientation réelle|Le nombre de salariés','0,2','La capacité dépend des dimensions, de l’orientation et du nombre de niveaux utilisables.'],
    ['Situation','Maîtrise','Le client veut un article précis rapidement. Un parcours très guidé peut le gêner. Quelle réponse convient ?','Lui imposer tout le circuit|Le laisser chercher seul|Lui promettre un raccourci interdit|Lui indiquer un itinéraire autorisé vers le bon rayon','3','Adapter l’orientation à la contrainte de temps et aux règles de circulation améliore l’expérience du client.'],
    ['Association','Application','À la fin du déballage, quelles actions lient rangement et prévention des pertes ?','Trier les emballages selon la consigne|Garder le stock excédentaire anonyme|Repérer et signaler les écarts|Jeter automatiquement les articles froissés','0,2','Le tri libère une zone sûre et le traitement des écarts améliore le suivi.'],
    ['Situation','Application','Le site et le magasin utilisent des catalogues séparés. Le client doit recommencer toute sa demande. Quel constat minimal poser ?','Il existe plusieurs canaux avec une continuité limitée|Le magasin fonctionne uniquement en monocanal|Le retrait est nécessairement disponible en une heure|La demande est déjà enregistrée partout','0','La coexistence de plusieurs canaux définit le multicanal. La fluidité du parcours demande de coordonner les canaux.']
  ];
  const questions = situations.map(([format,niveau,enonce,choices,correct,explication,image],i)=>({id:'S'+(i+1),format,niveau,enonce,choix:choices.split('|'),correct:correct.split(',').map(Number),explication,image}));
  termes.forEach((t,i)=>{
    // Les distracteurs appartiennent au même champ professionnel.
    const group=termes.filter(k=>k.theme===t.theme&&k!==t);
    const start=i%group.length;
    const distractors=[0,1,2].map(k=>group[(start+k)%group.length].mot);
    const correct=i%4;
    distractors.splice(correct,0,t.mot);
    questions.push({id:'L'+(i+1),format:'Définition',niveau:t.statut==='Approfondissement ou ouverture'?'Application':'Découverte',enonce:'Quel terme correspond à cette définition ? '+t.definition,choix:distractors,correct:[correct],explication:t.exemple+' '+t.distinction});
  });
  const same=(a,b)=>a.length===b.length&&a.every(v=>b.includes(v));
  const h=escapeHTML;
  const imageFigure=(file,alt)=>file?'<figure class="jg-photo"><img loading="lazy" alt="'+h(alt)+'" src="assets/'+file+'.webp"></figure>':'';
  const fmtTime=seconds=>Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0');
  function stopOnLeave(host,tick){
    const timer=setInterval(()=>{if(!host.isConnected||!host.querySelector('.jg')){clearInterval(timer);return;}tick();},250);
    const stop=()=>{clearInterval(timer);window.removeEventListener('decathlon:leave',stop);};
    window.addEventListener('decathlon:leave',stop,{once:true});return stop;
  }
  function sound(){
    try{const Audio=window.AudioContext||window.webkitAudioContext;if(!Audio)return;const ctx=new Audio();const osc=ctx.createOscillator(),gain=ctx.createGain();osc.connect(gain);gain.connect(ctx.destination);gain.gain.value=.06;osc.frequency.value=620;osc.start();osc.stop(ctx.currentTime+.24);osc.onended=()=>ctx.close();}catch{/* Le navigateur peut bloquer l’audio. */}
  }
  const letters='ABCD';
  const sessionKey=suffix=>(typeof window.storagePrefix==='function'?window.storagePrefix():'decathlon-d4.')+'jeux.'+suffix;
  function recall(suffix){try{return JSON.parse(sessionStorage.getItem(sessionKey(suffix)));}catch{return null;}}
  function retain(suffix,value){try{if(value===null)sessionStorage.removeItem(sessionKey(suffix));else sessionStorage.setItem(sessionKey(suffix),JSON.stringify(value));}catch{/* Stockage privé indisponible */}}
  function loadTeams(){const value=recall('groupes');return Array.isArray(value)?value.filter(t=>typeof t?.name==='string'&&Array.isArray(t.members)):[];}
  function storeTeams(list){retain('groupes',list);}
  function manualTeams(lines){return lines.split('\n').map(x=>x.trim()).filter(Boolean).map((line,i)=>{
    const [name,...roster]=line.split(':');return {name:(name||'Îlot '+(i+1)).trim().slice(0,65),members:roster.join(':').split(',').map(n=>n.trim().slice(0,65)).filter(Boolean)};});}
  function drawTeams(names,n,balanced){
    const teams=Array.from({length:n},(_,i)=>({name:'Îlot '+(i+1),members:[]}));
    const groups=new Map();
    names.split('\n').map(n=>n.trim()).filter(Boolean).forEach(line=>{
      const [name,tag]=line.split('|').map(s=>s.trim());if(!name)return;
      const g=balanced?tag||'Sans repère':'Tous';if(!groups.has(g))groups.set(g,[]);groups.get(g).push(name.slice(0,65));
    });
    let index=0;const order=shuffle(teams);for(const group of groups.values()){for(const name of shuffle(group))order[index++%n].members.push(name);}
    return teams;
  }
function createLexiqueMusic(gameArea) {
  const panel = document.createElement('section');
  panel.setAttribute('aria-label', 'Musique du Lexique Game');
  const toggle = document.createElement('button');
  toggle.type = 'button';
  const player = document.createElement('div');
  panel.append(toggle, player);
  gameArea.before(panel);
  const preference = 'boulanger.lexique.muet';
  let muted = false;
  let cue = '';
  try { muted = localStorage.getItem(preference) === '1'; } catch {}
  function draw() {
    toggle.textContent = muted ? 'Rétablir le son' : 'Couper le son';
    player.replaceChildren();
    if (!cue || muted) return;
    const opening = cue === 'opening';
    const id = opening ? 'XnAK78RyKpc' : '04854XqcfCY';
    const frame = document.createElement('iframe');
    frame.title = opening ? 'Hymne de la Ligue des champions' : 'Queen · We Are the Champions';
    frame.width = '356'; frame.height = '201';
    frame.style.cssText = 'display:block;max-width:100%;border:0';
    frame.allow = 'autoplay; encrypted-media; fullscreen';
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    frame.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&playsinline=1' + (opening ? '&start=18' : '');
    const link = document.createElement('a');
    link.href = 'https://youtu.be/' + id + (opening ? '?t=18' : '');
    link.target = '_blank'; link.rel = 'noopener';
    link.textContent = 'Ouvrir sur YouTube';
    player.append(frame, link);
  }
  toggle.onclick = () => {
    muted = !muted;
    try { localStorage.setItem(preference, muted ? '1' : '0'); } catch {}
    draw();
  };
  draw();
  return {
    play(next) { cue = next; draw(); },
    stop() { if (cue) { cue = ''; draw(); } },
    show(visible) { panel.hidden = !visible; }
  };
}
  function game(host){
    const gameMusic = createLexiqueMusic(host);
    window.addEventListener('decathlon:leave', () => gameMusic.stop(), {once:true});
    let stop=()=>{}, teams=[], deck=[],round=0,answers=[],outcome=[],settings={},expired=false, deadline=0;
    const el=s=>host.querySelector(s);
    function save(phase){
      retain('partie',{phase,teams,ids:deck.map(q=>q.id),round,answers,outcome,settings,deadline});
    }
    function resetGame(){
      if(!window.confirm('Recommencer la partie et effacer les scores ?'))return;
      retain('partie',null);setup();
    }
    function resetButton(){
      const button=document.createElement('button');button.type='button';button.textContent='Réinitialiser la partie';button.className='jg-quiet';button.addEventListener('click',resetGame);host.querySelector('.jg').append(button);
    }
    function setup(){
      gameMusic.stop();stop();const saved=loadTeams();
      host.innerHTML='<section class="jg"><header class="jg-head"><div><small>Révision collective</small><h1>Lexique Game</h1><p>Chaque îlot propose sa réponse. Le professeur valide la manche et explique le résultat.</p></div></header><form class="jg-panel"><div class="jg-row"><label>Équipes<select name="mode"><option value="manual">Composer ou reprendre les îlots</option><option value="draw">Tirer les équipes au sort</option></select></label><label>Nombre de manches<input type="number" name="rounds" min="1" max="'+questions.length+'" value="10" required></label><label>Secondes par question<input type="number" name="duration" min="5" max="300" value="40" required></label><label>Difficulté<select name="level"><option>Tous niveaux</option><option>Découverte</option><option>Application</option><option>Maîtrise</option></select></label></div><div class="jg-manual"><label>Un îlot par ligne. Membres facultatifs après les deux-points.<textarea name="manual" rows="4"></textarea></label></div><div class="jg-draw" hidden><label>Nombre d’équipes<input type="number" name="count" min="2" max="12" value="3"></label><label>Un prénom ou pseudonyme par ligne. Pour équilibrer selon un repère choisi, ajoute | puis le repère.<textarea name="students" rows="5" placeholder="Joueur 1 | A&#10;Joueur 2 | B"></textarea></label><label class="jg-check"><input type="checkbox" name="balance"> Répartir les repères entre les équipes</label></div><label class="jg-check"><input type="checkbox" name="audio"> Signal sonore en fin de temps</label><p class="jg-note">Les îlots restent dans cet onglet pour une autre partie. Utilisez des pseudonymes sur un ordinateur partagé.</p><button type="submit">Préparer la partie</button> <button type="button" class="jg-quiet" name="clear">Effacer les îlots mémorisés</button><p role="status"></p></form></section>';
      const f=el('form'), status=el('[role=status]');f.elements.manual.value=(saved.length?saved:[{name:'Îlot bleu',members:[]},{name:'Îlot vert',members:[]}]).map(t=>t.name+(t.members.length?' : '+t.members.join(', '):'')).join('\n');
      f.elements.mode.onchange=()=>{el('.jg-manual').hidden=f.elements.mode.value!=='manual';el('.jg-draw').hidden=f.elements.mode.value!=='draw';};
      f.elements.clear.onclick=()=>{storeTeams([]);f.elements.manual.value='Îlot bleu\nÎlot vert';status.textContent='Les îlots mémorisés ont été effacés.';};
      f.onsubmit=e=>{e.preventDefault();const count=Number(f.elements.count.value);
        if(f.elements.mode.value==='draw'&&(!Number.isInteger(count)||count<2||count>12)){status.textContent='Choisis de 2 à 12 équipes.';return;}
        teams=f.elements.mode.value==='manual'?manualTeams(f.elements.manual.value):drawTeams(f.elements.students.value,count,f.elements.balance.checked);
        if(teams.length<2||teams.length>12||new Set(teams.map(t=>norm(t.name))).size!==teams.length){status.textContent='Prévois de 2 à 12 équipes avec un nom distinct pour chacune.';return;}
        storeTeams(teams);teams=teams.map(t=>({...t,score:0}));settings={timer:Number(f.elements.duration.value),audio:f.elements.audio.checked};
        const level=f.elements.level.value;
        const candidates=questions.filter(q=>level==='Tous niveaux'||q.niveau===level);
        deck=shuffle(candidates).slice(0,Number(f.elements.rounds.value));round=0;ready();
      };
    }
    function ready(){
      host.innerHTML='<section class="jg"><h1>Les équipes sont prêtes</h1><p>'+deck.length+' manches · '+settings.timer+' secondes par question. Chaque bonne réponse validée rapporte un point.</p><div class="jg-tiles">'+teams.map(t=>'<article><b>'+h(t.name)+'</b><p>'+h(t.members.join(', ')||'Équipe constituée')+'</p></article>').join('')+'</div><div class="jg-dial" aria-hidden="true"><span>◆</span></div><div class="jg-roulette" role="status">Tire un îlot pour ouvrir la discussion.</div><button data-spin>Tirer un îlot</button> <button data-start>Commencer la première manche</button> <button data-back class="jg-quiet">Recomposer les équipes</button></section>';
      el('[data-spin]').onclick=()=>roulette(el('.jg-roulette'),teams);el('[data-start]').onclick=()=>{begin(false);gameMusic.play('opening')};el('[data-back]').onclick=setup;
    }
    function roulette(output,group){
      const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches||document.documentElement.classList.contains('no-motion');
      const winner=Math.floor(Math.random()*group.length),pick=group[winner].name,dial=output.previousElementSibling;
      const colors=['#2449b7','#04785e','#793e88','#c15d13','#426f95','#7a652c'];
      const sector=360/group.length;dial.style.background='conic-gradient('+group.map((t,i)=>colors[i%colors.length]+' '+i*sector+'deg '+(i+1)*sector+'deg').join(',')+')';
      dial.style.transition=reduced?'none':'transform .65s ease-out';const target=360-(winner+.5)*sector;const current=Number(dial.dataset.turn)||0;const turn=current+720+(target-current%360+360)%360;dial.dataset.turn=String(turn);dial.style.transform='rotate('+turn+'deg)';
      if(reduced){output.textContent='Îlot invité : '+pick;return;}
      let turns=0;const id=setInterval(()=>{if(!output.isConnected){clearInterval(id);return;}output.textContent=group[turns++%group.length].name;if(turns>=11){clearInterval(id);output.textContent='Îlot invité : '+pick;}},60);
    }
    function begin(resuming=false){
      stop();if(!resuming){answers=teams.map(()=>[]);outcome=teams.map(()=>false);deadline=Date.now()+settings.timer*1000;}expired=false;
      const q=deck[round];save('question');
      host.innerHTML='<section class="jg"><div class="jg-meta"><span>Manche '+(round+1)+' sur '+deck.length+'</span><span>'+h(q.niveau)+' · '+h(q.format)+'</span><strong data-clock></strong></div><h1>'+h(q.enonce)+'</h1>'+imageFigure(q.image,q.image?'Illustration de la situation en magasin : '+q.image:'')+'<ol class="jg-options">'+q.choix.map((v,i)=>'<li><b>'+letters[i]+'</b>'+h(v)+'</li>').join('')+'</ol><p>'+ (q.correct.length>1?'Choisissez toutes les réponses attendues.':'Choisissez une réponse par équipe.')+'</p><form><div class="jg-teamgrid">'+teams.map((t,ti)=>'<fieldset><legend>'+h(t.name)+' · '+t.score+' pt</legend>'+q.choix.map((_,i)=>'<label class="jg-check"><input data-team="'+ti+'" type="'+(q.correct.length>1?'checkbox':'radio')+'" name="t'+ti+'" value="'+i+'">'+letters[i]+'</label>').join(' ')+'</fieldset>').join('')+'</div><button type="submit">Afficher la correction</button></form><p data-status role="status"></p></section>';
      function readChoices(){answers=teams.map(()=>[]);host.querySelectorAll('input:checked').forEach(input=>answers[Number(input.dataset.team)].push(Number(input.value)));}
      host.querySelectorAll('input[data-team]').forEach(input=>{input.checked=(answers[Number(input.dataset.team)]||[]).includes(Number(input.value));});
      el('form').onchange=()=>{readChoices();save('question');};resetButton();
      const clock=el('[data-clock]');function update(){const left=Math.max(0,Math.ceil((deadline-Date.now())/1000));clock.textContent=fmtTime(left);if(!left&&!expired){expired=true;if(settings.audio)sound();el('[data-status]').textContent='Temps écoulé. Le professeur peut encore reporter les réponses annoncées avant la correction.';}}
      update();stop=stopOnLeave(host,update);
      el('form').onsubmit=e=>{e.preventDefault();stop();readChoices();outcome=answers.map(a=>same(a,q.correct));correction();};
    }
    function correction(){
      save('correction');const q=deck[round];host.innerHTML='<section class="jg"><small>Correction de la manche '+(round+1)+'</small><h1>'+q.correct.map(i=>letters[i]+' · '+h(q.choix[i])).join('<br>')+'</h1><p class="jg-explain">'+h(q.explication)+'</p><p>Le professeur peut ajuster le point après la justification orale puis valider les scores.</p><form><div class="jg-teamgrid">'+teams.map((t,i)=>'<label class="jg-check"><input type="checkbox" value="'+i+'" '+(outcome[i]?'checked':'')+'> '+h(t.name)+' · réponse '+(answers[i].length?answers[i].map(x=>letters[x]).join(' + '):'non donnée')+'</label>').join('')+'</div><button type="submit">Valider les points et '+(round+1===deck.length?'voir le classement':'continuer')+'</button></form></section>';
      resetButton();el('form').onchange=()=>{outcome=teams.map(()=>false);host.querySelectorAll('input:checked').forEach(input=>outcome[Number(input.value)]=true);save('correction');};
      el('form').onsubmit=e=>{e.preventDefault();host.querySelectorAll('input:checked').forEach(input=>teams[Number(input.value)].score++);round++;if(round<deck.length)begin();else finish();};
    }
    function finish(){
      retain('partie',null);const ranking=[...teams].sort((a,b)=>b.score-a.score);
      if(ranking.some(t=>t.score>0))gameMusic.play('win');else gameMusic.stop();
      host.innerHTML='<section class="jg"><small>'+deck.length+' manches jouées</small><h1>Classement final</h1><ol class="jg-ranking">'+ranking.map(t=>'<li><b>'+ (ranking.findIndex(r=>r.score===t.score)+1) +'. '+h(t.name)+'</b><span>'+t.score+' / '+deck.length+'</span></li>').join('')+'</ol><button>Nouvelle partie</button></section>';el('button').onclick=setup;
    }
    const saved=recall('partie');
    if(saved&&['question','correction'].includes(saved.phase)&&Array.isArray(saved.ids)&&Array.isArray(saved.teams)&&saved.teams.length>=2&&Number.isInteger(saved.round)&&saved.round>=0&&saved.round<saved.ids.length){
      deck=saved.ids.map(id=>questions.find(q=>q.id===id));teams=saved.teams;round=saved.round;settings=saved.settings;deadline=saved.deadline;answers=saved.answers;outcome=saved.outcome;
      if(deck.every(Boolean)&&teams.every(t=>typeof t?.name==='string'&&Number.isFinite(t.score))&&settings&&Array.isArray(answers)&&Array.isArray(outcome)){if(saved.phase==='question')begin(true);else correction();return;}
    }
    setup();
  }
  const challenges = [
    {titre:'La livraison gêne la circulation',photo:'obstacle',contexte:'À vingt minutes de l’ouverture, deux cartons occupent le passage des clients. L’un est marqué « article à contrôler ». La réserve possède une zone de contrôle et des emplacements identifiés.',
     tasks:[
       ['Sécurise la zone en choisissant deux décisions.','multi',['Dégager le passage avec le matériel adapté','Présenter immédiatement le carton marqué','Identifier et isoler le carton à contrôler','Pousser le carton devant la sortie'],[0,2]],
       ['Quelle information vérifier avant le rangement du carton intact ?','single',['Le code couleur du mur','La référence et l’emplacement prévu','Le nombre de vendeurs en service'],[1]]],
     aides:['Repère ce qui concerne la circulation, puis ce qui concerne l’état du produit.','Un article en attente de contrôle doit rester distinct du stock disponible. Pour le carton intact, cherche le lien entre référence et adresse de réserve.'],
     correction:'Libérer le passage évite l’accident. Le carton douteux est identifié et isolé. Le carton intact est contrôlé puis envoyé à l’emplacement de sa référence. Mettre les deux cartons en rayon ferait disparaître l’alerte.'},
    {titre:'Le client doit rejoindre le bon rayon',photo:'orientation',contexte:'Un client entre par l’allée principale. Il doit réparer une crevaison de VTT. L’univers cycle est accessible par une allée secondaire. Le passage de service, plus court, est réservé au personnel.',
     tasks:[
       ['Quel univers et quelle famille indiquer ?','single',['Fitness, matériel de musculation','Cycle, accessoires de réparation','Nature, matériel d’entretien des cannes'],[1]],
       ['Choisis la formulation et le parcours adaptés.','single',['Passez par la porte de service : c’est plus court.','Faites le tour du magasin, vous devriez trouver.','Suivez-moi sur l’allée principale puis dans cette allée secondaire jusqu’aux kits vélo.'],[2]]],
     aides:['Une crevaison concerne la roue du vélo. Identifie d’abord la pratique.','L’orientation doit aider un client à se déplacer en zone publique et préciser le rayon.'],
     correction:'Le kit de réparation se trouve au cycle. Accompagner le client par les allées autorisées est plus précis qu’une indication vague et préserve la sécurité.'},
    {titre:'Une promesse de retrait à vérifier',photo:'tablette',contexte:'Une cliente a placé une chaussure bleue en pointure 39 dans son panier mobile. La fiche indique « 0 en 39 dans ce magasin, 2 en 39 au magasin voisin ». Le chatbot donne une réponse générale sur le retrait.',
     tasks:[
       ['Quelle information répond précisément à sa demande de retrait ici ?','single',['Le stock du coloris et de la pointure dans ce magasin','Le nombre total de chaussures de la marque','Le conseil générique du chatbot'],[0]],
       ['Quelles actions proposer ?','multi',['Laisser croire que le panier réserve une paire','Présenter l’option du magasin voisin et vérifier le délai','Laisser la cliente valider elle-même sur son compte','Exiger son mot de passe'],[1,2]]],
     aides:['Le lieu, la taille et le coloris doivent tous correspondre.','Une présence au panier ne vaut pas confirmation. Le service doit préserver le compte personnel de la cliente.'],
     correction:'Le stock local en 39 bleu est nul. Le magasin voisin est une solution à confirmer. Annoncer une réservation ici créerait une promesse impossible à tenir.'},
    {titre:'Les étiquettes de l’offre se sont mélangées',photo:'cycle',contexte:'Trois étiquettes doivent être complétées. Le vélo est un objet réutilisable. L’atelier facture le réglage à son tarif habituel. Dans le cas du manuel, Kalenji est une marque détenue par le distributeur.',
     tasks:[
       ['Identifie le vélo.','single',['Service marchand','Bien consommable','Bien durable'],[2]],
       ['Identifie le réglage facturé.','single',['Bien durable','Service marchand','Service non marchand'],[1]],
       ['Quel critère justifie la catégorie de Kalenji ?','single',['Le niveau du prix','Le pays du magasin','La propriété de la marque par l’enseigne'],[2]]],
     aides:['Distingue un objet réutilisable d’une prestation de travail.','Pour la marque, concentre-toi sur son propriétaire. Le prix ne répond pas à cette question.'],
     correction:'Le vélo est un bien durable. Le réglage payé est un service marchand. La propriété par l’enseigne caractérise une marque de distributeur, indépendamment de son positionnement tarifaire.'},
    {titre:'Le meuble de padel est vide',photo:'meuble',contexte:'Le meuble vide possède 5 niveaux utilisables. Dimensions utiles par niveau : 100 cm de long, 30 cm de haut et 40 cm de profondeur. Le pack debout occupe respectivement 25, 20 et 15 cm. Tu reçois 100 packs. Aucun débord n’est autorisé.',
     tasks:[['Nombre de packs par niveau','number',[],8],['Capacité totale du meuble en packs','number',[],40],['Quantité restant à ranger en réserve','number',[],60]],
     aides:['Fais une division par axe et ne garde que les unités entières.','100 ÷ 25 donne 4 en longueur. En hauteur, deux packs exigeraient 40 cm. En profondeur, trois packs exigeraient 45 cm.'],
     correction:'4 en longueur × 1 en hauteur × 2 en profondeur = 8 par niveau. Avec cinq niveaux, 8 × 5 = 40. Le surplus est de 100 - 40 = 60. Arrondir la profondeur à trois ferait dépasser les packs.'},
    {titre:'Le dernier contrôle avant ouverture',photo:'chariot',contexte:'Les 60 packs n’ont pas tous la même destination. Deux présentent une déchirure à contrôler. Les autres sont intacts. Une adresse de réserve est prévue pour cette référence.',
     tasks:[
       ['Combien de packs intacts peux-tu enregistrer à cet emplacement, après contrôle ?','number',[],58],
       ['Quelles décisions permettent de retrouver les unités réellement vendables ?','multi',['Transporter la charge stable avec un chariot adapté au trajet','Assimiler automatiquement les deux packs douteux à une perte définitive','Mélanger 60 packs sans mention du contrôle','Identifier les deux anomalies et tracer les mouvements selon la procédure'],[0,3]]],
     aides:['Sépare la quantité présente de la quantité dont l’état est confirmé.','Sur 60 packs hors rayon, deux rejoignent la zone de contrôle. Le responsable décidera ensuite de leur traitement.'],
     correction:'58 packs intacts rejoignent leur emplacement. Les deux autres sont isolés et signalés. Transport, traçabilité et disponibilité fiable assurent la continuité entre réserve, rayon et prévention des pertes.'}
  ];
  function readTask(form,task,index){
    if(task[1]==='number'){
      const val=form.elements['r'+index].value;
      return {correct:val.trim()!==''&&Number(val)===task[3],value:val};
    }
    const val=[...form.querySelectorAll('input[name="r'+index+'"]:checked')].map(x=>Number(x.value));
    return {correct:same(val,task[3]),value:val};
  }
  function taskMarkup(t,i){
    const name='r'+i;
    if(t[1]==='number')return '<fieldset><legend>'+h(t[0])+'</legend><label>Quantité entière<input name="'+name+'" type="number" min="0" step="1" required></label></fieldset>';
    return '<fieldset><legend>'+h(t[0])+'</legend>'+t[2].map((v,k)=>'<label class="jg-answer"><input type="'+(t[1]==='multi'?'checkbox':'radio')+'" name="'+name+'" value="'+k+'" '+(t[1]==='single'?'required':'')+'> '+h(v)+'</label>').join('')+'</fieldset>';
  }
  function escape(host){
    let stage=0,start=0,end=0,elapsed=0,used=[],stop=()=>{},localeScore=null;
    const el=s=>host.querySelector(s);
    const saveEscape=()=>retain('escape',{stage,start,end,used});
    function intro(){
      stop();retain('escape',null);stage=0;used=challenges.map(()=>({indices:0,correction:false,tries:0}));localeScore=null;
      host.innerHTML='<section class="jg"><header class="jg-head"><div><small>Escape Game · Dossier 4</small><h1>Le magasin va ouvrir</h1><p>Une livraison vient d’arriver. En équipe, sécurisez le passage, aidez les clients et préparez le rayon. Chaque décision débloque une étape réelle de l’ouverture.</p></div></header>'+imageFigure('reception','Réception de marchandises dans un magasin de sport')+'<form class="jg-panel"><label>Temps prévu en minutes<input name="minutes" type="number" value="20" min="3" max="120" required></label><p>Six situations, deux indices par situation. À la fin du temps prévu, le chronomètre signale le dépassement et vous pouvez finir la mission.</p><button>Commencer la préparation</button></form><p>La classe a déjà terminé le jeu en équipe ? <a href="#eval/4">Accéder à la validation individuelle</a>.</p></section>';
      el('form').onsubmit=e=>{e.preventDefault();start=Date.now();end=start+Number(e.currentTarget.elements.minutes.value)*60000;render();};
    }
    function render(){
      stop();saveEscape();const c=challenges[stage],u=used[stage];host.innerHTML='<section class="jg"><div class="jg-meta"><span>Étape '+(stage+1)+' sur '+challenges.length+'</span><strong data-clock></strong></div><progress max="'+challenges.length+'" value="'+stage+'" aria-label="Étapes résolues"></progress><h1>'+c.titre+'</h1>'+imageFigure(c.photo,'Situation professionnelle illustrée : '+c.titre)+'<p class="jg-explain">'+c.contexte+'</p><form>'+c.tasks.map(taskMarkup).join('')+'<button type="submit">Vérifier nos décisions</button></form><div class="jg-row"><button class="jg-quiet" data-help>Indice 1</button><button class="jg-quiet" data-solution>Consulter la correction</button></div><div data-helptext aria-live="polite"></div><div data-feedback role="status"></div><button data-next hidden>Continuer</button></section>';
      const clock=el('[data-clock]');function tick(){let left=Math.ceil((end-Date.now())/1000);clock.textContent=left>=0?'Temps restant '+fmtTime(left):'Temps dépassé de '+fmtTime(-left);}tick();stop=stopOnLeave(host,tick);
      el('[data-help]').onclick=e=>{u.indices=Math.min(2,u.indices+1);saveEscape();el('[data-helptext]').innerHTML=c.aides.slice(0,u.indices).map((s,i)=>'<p><b>Indice '+(i+1)+'</b> · '+s+'</p>').join('');e.currentTarget.textContent=u.indices===1?'Indice 2':'Deux indices consultés';e.currentTarget.disabled=u.indices===2;};
      el('[data-solution]').onclick=e=>{u.correction=true;saveEscape();el('[data-helptext]').innerHTML='<p><b>Correction expliquée</b> · '+c.correction+'</p><p>Reportez vos décisions dans les champs pour les vérifier.</p>';e.currentTarget.disabled=true;};
      el('form').onsubmit=e=>{
        e.preventDefault();const f=e.currentTarget;u.tries++;saveEscape();
        const items=c.tasks.map((t,i)=>readTask(f,t,i));const bad=items.map((a,i)=>a.correct?null:c.tasks[i][0]).filter(Boolean);
        if(bad.length){el('[data-feedback]').textContent='À reprendre : '+bad.join(' / ')+'. Relisez la situation ou consultez un indice.';return;}
        el('[data-feedback]').innerHTML='<p><b>Étape réussie.</b> '+c.correction+'</p>';for(const input of f.elements)input.disabled=true;
        el('[data-next]').hidden=false;el('[data-help]').disabled=true;el('[data-solution]').disabled=true;el('[data-next]').focus();
      };
      if(u.indices){el('[data-helptext]').innerHTML=c.aides.slice(0,u.indices).map((v,i)=>'<p><b>Indice '+(i+1)+'</b> · '+v+'</p>').join('');el('[data-help]').textContent=u.indices===1?'Indice 2':'Deux indices consultés';el('[data-help]').disabled=u.indices===2;}
      if(u.correction){el('[data-helptext]').innerHTML='<p><b>Correction expliquée</b> · '+c.correction+'</p>';el('[data-solution]').disabled=true;}
      const retry=document.createElement('button');retry.type='button';retry.className='jg-quiet';retry.textContent='Recommencer le jeu';retry.onclick=()=>{if(window.confirm('Recommencer les six situations depuis le début ?'))intro();};el('.jg').append(retry);
      el('[data-next]').onclick=()=>{if(++stage<challenges.length){render();return;}elapsed=Math.round((Date.now()-start)/1000);bilan();};
    }
    const individual=[
      ['Tu reçois 36 packs. Le meuble vide a trois niveaux de huit places. Combien rejoignent la réserve ?','number',[],12],
      ['Un client demande une taille indisponible ici. Quel premier geste ?','single',['Promettre un retrait immédiat','Vérifier la référence, la taille et le stock par magasin','Le renvoyer vers l’entrée'],[1]],
      ['Un carton abîmé est découvert à la réception. Que faire ?','multi',['Contrôler et distinguer les produits douteux','Mettre immédiatement tous les produits en rayon','Tracer et signaler selon les procédures'],[0,2]]
    ];
    function bilan(){
      stop();retain('escape',null);host.innerHTML='<section class="jg"><small>Ouverture du magasin</small><h1>Le rayon est prêt</h1><p>Six situations résolues en '+fmtTime(elapsed)+'.</p><ul class="jg-bilan">'+challenges.map((c,i)=>'<li><b>'+c.titre+'</b><span>'+used[i].tries+' essai(s) · '+used[i].indices+' indice(s)'+(used[i].correction?' · correction consultée':'')+'</span></li>').join('')+'</ul><h2>Vérification individuelle</h2><p>Chaque élève répond seul à ces trois nouvelles questions sur son propre appareil. Le résultat affiché reste sur cet écran.</p><form>'+individual.map(taskMarkup).join('')+'<button>Vérifier mes trois réponses</button></form><div data-personal role="status"></div><p><a href="#eval/4">Ouvrir la validation finale individuelle</a></p><button data-restart class="jg-quiet">Rejouer l’escape game</button></section>';
      el('form').onsubmit=e=>{e.preventDefault();const marks=individual.map((t,i)=>readTask(e.currentTarget,t,i).correct);localeScore=marks.filter(Boolean).length;el('[data-personal]').innerHTML='<h3>'+localeScore+' sur 3</h3><ol>'+['36 - (3 × 8) = 12 packs en réserve.','Vérifier la bonne variante et le bon magasin avant toute promesse.','Contrôler, isoler selon la procédure et signaler avant de décider de la disponibilité.'].map((x,i)=>'<li>'+(marks[i]?'Réussi. ':'À revoir. ')+x+'</li>').join('')+'</ol>';};el('[data-restart]').onclick=intro;
    }
    const session=recall('escape');
    if(session&&Number.isInteger(session.stage)&&session.stage>=0&&session.stage<challenges.length&&Array.isArray(session.used)&&session.used.length===challenges.length&&Number.isFinite(session.end)&&Number.isFinite(session.start)){
      stage=session.stage;used=session.used;start=session.start;end=session.end;render();
    }else intro();
  }
  window.Jeux={lexique,game,escape,termes,questions};
})();
