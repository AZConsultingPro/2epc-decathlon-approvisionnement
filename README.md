# Terrain de vente - 2EPC Decathlon

Application pédagogique indépendante pour le dossier 4 « Approvisionner la surface de vente », lycée professionnel Daniel-Balavoine, A. Zeboudj - AZ Consulting.

## Utilisation en classe

Ouvrir index.html ou la page publiée, découvrir l’enseigne, puis travailler une mission à la fois. L’ordinateur du lycée doit être chargé. Une séance peut s’interrompre entre deux étapes. Sur l’accueil, « Reprendre mon parcours » ramène à la dernière étape consultée. En demi-groupe, le plan, le terminal et le meuble se prêtent à des manipulations individuelles, puis à un échange vendeur-client. En classe entière, le lexique en équipes et la correction des cas permettent la mise en commun.

Dans Mon espace, créer un profil local avant le travail. « Terminer cette étape » enregistre le passage de l’élève. L’exactitude d’une réponse, le résultat autocorrigé et la qualité d’une justification sont trois informations différentes. Le parcours invite à reprendre les points à travailler. Les copies rédigées et les productions orales requièrent une appréciation humaine.

## Évaluation et confidentialité

Cinq validations locales proposent chacune cinq questions autocorrigées sur 10 et une justification à apprécier sur 4. Le résultat reste provisoire tant que la justification reste à corriger. L’export individuel JSON contient la copie. Une saisie ou une validation locale ne transmet aucune réponse au professeur. Un lien Google Forms apparaît seulement lorsqu’une adresse répondant vérifiée est configurée. L’élève doit alors envoyer le formulaire séparément et attendre la confirmation de Google.

Le navigateur conserve le travail sur l’appareil, par profil. Les équipes et les jeux conservent leur session dans l’onglet. Le fichier de sauvegarde inclut ces données ; il doit rester personnel. Après export sur un appareil partagé, utiliser « Effacer ce parcours de cet appareil ». L’espace enseignant public contient des méthodes et des corrections pédagogiques, aucune liste d’élèves. Le classeur nominatif appartient à l’espace Google privé de l’enseignant.

## Sources et supports

Les photographies du manuel sont conservées dans l’espace documentaire pédagogique. Les illustrations publiées sont originales. Voir assets/visuels.md pour leur provenance et sources.js pour les ressources Hachette, le référentiel, le bilan France 2023 et les données IKEA datées. Les chiffres de la boutique simulée et ses promesses de retrait relèvent du cas pédagogique.

Les supports imprimables autonomes, les fiches de séance et la matrice de traçabilité figurent dans supports/. Le CSV peut être ouvert dans un tableur. Les synthèses, cartes et fiches sont aussi accessibles depuis l’espace enseignant.

## Maintenance et recette

Le site est composé de fichiers HTML, CSS et JavaScript classiques. Aucun service payant ni compilation. GitHub Pages publie la racine de la branche main. Après modification, lancer « node --test tests/rayon.test.cjs » et contrôler les routes sur la version en ligne. Le point d’entrée est index.html. contenu.js porte la progression, les autres modules portent les ateliers, jeux, évaluations et transferts. La stratégie de sauvegarde est versionnée dans app.js. Maintenir les anciennes clés ou prévoir une migration lors d’une refonte.

Une seule ressource vidéo est référencée, celle du manuel. Elle s’ouvre sur le site de son éditeur. Les exercices, leurs données, leurs corrections et les illustrations de l’application sont hébergés avec le site.
