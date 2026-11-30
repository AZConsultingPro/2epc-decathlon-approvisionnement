// Sources publiques du dossier. Les visites externes restent facultatives.
window.DECATHLON_SOURCES = {
  checked: '2026-11-30',
  manual: [
    {page: 47, label: "L'entreprise Decathlon", type: 'Site', url: 'https://hachette-clic.fr/25epc013', destination: 'https://www.decathlon.media/dossier-presse/bilan-resultats-decathlon-france-2023/', test: 'HTTP 200 et titre du bilan France 2023 vérifié.'},
    {page: 49, label: 'Le chatbot', type: 'Vidéo', duration: '1 min 35 selon le manuel', url: 'https://hachette-clic.fr/25epc014', destination: 'https://www.youtube.com/watch?v=6cOOIdB5stw', test: 'HTTP 200 et titre de la vidéo vérifié. Lecture audiovisuelle non testée.'},
    {page: 56, label: 'Je révise les mots-clés', type: 'Exercice interactif', url: 'https://hachette-clic.fr/25epc015', destination: 'https://lycee.hachette-education.com/visionneur/?res_id=25epc-056-dossier04-exo001zip', test: 'HTTP 200 et intitulé du visionneur vérifié. Parcours interne non testé.'},
    {page: 57, label: 'IKEA Place d’Italie à Paris', type: 'Reportage photographique', url: 'https://hachette-clic.fr/25epc016', destination: 'https://www.olivierdauvers.fr/2024/09/12/decouvrez-le-nouvel-ikea-place-ditalie-a-paris/', test: 'HTTP 200, galerie et date du 12 septembre 2024 vérifiées.'}
  ],
  france: {
    year: 2023, scope: 'France', stores: 319, team: 24000, revenueBillionEUR: 4.752, secondLife: 425000,
    units: ['magasins hors magasins éphémères', 'collaborateurs tous contrats confondus', 'milliards d’euros TTC', 'produits vendus en seconde vie'],
    source: 'https://www.decathlon.media/dossier-presse/bilan-resultats-decathlon-france-2023/',
    context: 'Commerce spécialisé dans les articles de sport. Une GSS est un grand magasin qui concentre son offre sur un secteur, avec plusieurs familles de produits. Exemples de services dans le bilan 2023 : réparation, location et seconde vie.'
  },
  ikea: {
    open: '2024-09-12', display: 'Plus de 7 000 produits exposés', takeaway: '3 000 articles disponibles en retrait immédiat à l’ouverture',
    services: ['Conception et planification de pièces', 'Espace Seconde Vie', 'Restauration'],
    compare: 'À Paris Italie Deux, les ambiances de pièces aident à se projeter. Chez Decathlon dans le cas du manuel, le repère est la pratique sportive. Un parcours guidé peut faire découvrir davantage d’articles et allonger un achat ciblé. Ce sont des effets possibles à argumenter à partir des observations.',
    source: 'https://www.ikea.com/fr/fr/files/pdf/fe/a9/fea9a763/dossier-presse-_-ikea-paris-italie-deux-ouvre-ses-portes.pdf'
  },
  curriculum: {
    url: 'https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000039402803',
    title: 'CAP Équipier polyvalent du commerce, arrêté du 29 octobre 2019, annexe I b',
    blocs: ['Mettre en valeur et approvisionner', 'Conseiller et accompagner le client dans son parcours d’achat'],
    observations: ['Les produits sont identifiés et acheminés au rayon adapté. La quantité tient compte des capacités et des consignes. Les passages restent libres.', 'L’équipier identifie la demande, renseigne ou accompagne le client, et l’aide à utiliser le canal adapté à son besoin.']
  },
  references: [
    {label: 'Franprix', url: 'https://azconsultingpro.github.io/2epc-franprix-etat-marchand/', code: 'https://github.com/AZConsultingPro/2epc-franprix-etat-marchand', review: 'Index, app.js, ateliers.js, chrono-franprix.js et lexique-game.html examinés. Préserver l’accès direct au jeu, les explications de termes, indices, correction avant envoi, reprise JSON et chronomètre. Le jeu sépare constitution des équipes, vote, correction puis classement. Les réponses locales et les envois individuels restent distincts.'},
    {label: 'Le Hanout', url: 'https://azconsultingpro.github.io/le-hanout/', code: 'https://github.com/AZConsultingPro/le-hanout', review: 'Accueil du projet, missions, bilan, carnet de progression et import/export identifiés. Le transfert réutilise les mesures réelles du mobilier et demande aux élèves de justifier le choix des familles et le sens de circulation.'}
  ],
  limits: ['Les horaires de retrait en une heure et les références produits figurent dans une simulation datée. Vérifier séparément une promesse faite à un client réel.', 'Les illustrations originales et les plans reconstruits sont des supports pédagogiques. Les données personnelles des élèves restent en dehors des dépôts publics.']
};
