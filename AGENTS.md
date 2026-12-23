# Consignes pour les assistants de GuidePhone (Codex, ChatGPT, Claude…)

## Méthode de travail et optimisation du quota

- Comprendre l’objectif, vérifier le contexte et consulter uniquement les fichiers pertinents. Réutiliser les composants, le code et les conventions existants ; choisir la solution fiable la plus simple.
- Limiter les modifications à la demande ; pas de refonte ni de changement sans rapport.
- Avancer de manière autonome sur les étapes réversibles. Demander l’accord de Farid pour les décisions importantes, les actions risquées et les ambiguïtés bloquantes.
- Éviter les recherches redondantes, les plans trop longs pour les tâches simples et les sous-agents sans gain réel. En cas d’échec, chercher la cause avant de réessayer ; ne pas répéter indéfiniment une commande qui échoue.
- Ne jamais inventer un prix, une caractéristique, une source ou un résultat de test. Signaler les données non vérifiées et protéger les secrets.
- Adapter la profondeur des tests au risque, sans supprimer les contrôles indispensables. Consulter les résultats existants pour éviter les vérifications identiques inutiles.

## Avis éditoriaux GuidePhone

- Rédiger une synthèse originale fondée sur des essais professionnels du modèle et de la variante exacts. Consulter Frandroid en priorité, puis Les Numériques, Notebookcheck ou d’autres testeurs/laboratoires indépendants pertinents. En cas de divergence éditoriale, privilégier Frandroid si son essai correspond au modèle et à l’usage, sans masquer les limites ou les différences de protocole des autres sources.
- Dans tout conseil qui compare des appareils précis, nommer explicitement le modèle conseillé et le modèle comparé (marque, génération, variante Pro/Plus/Ultra/4G/5G si pertinente). Ne pas écrire « prends-le plutôt que le 13 », « le Pro », « le XL » ou « ce dernier » si le sens peut être inversé. Distinguer le verdict comparatif des vérifications à faire sur un exemplaire reconditionné. Si les essais ne départagent pas les appareils, exprimer le compromis sans inventer de gagnant.
- Structurer l’avis avec un résumé concret, des rubriques photo, capture vidéo et autonomie lorsque ces usages sont documentés, un conseil d’achat adapté et les liens directs des sources utilisées. Ne pas recopier les articles, inventer un constat ni prétendre avoir testé l’appareil.
- Situer les mesures dans l’année et les conditions du test ; pour l’occasion ou le reconditionné, distinguer l’autonomie à neuf de l’état réel de la batterie. Ne pas transformer une mesure historique en promesse actuelle.
- Conserver les notes, les verdicts de la synthèse des tests, les critères du moteur et les prix existants. La priorité éditoriale ne modifie pas leur calcul. Traiter les modèles par lots vérifiés et faire valider les nouveaux avis par Farid avant publication.

## Prix : renouvellement et dernier montant connu

- Chercher un nouveau relevé vérifié avant l'expiration de l'ancien : alerte à 48 h, objectif de renouvellement au plus tard à 72 h pour les prix actuels. Utiliser uniquement des sources accessibles et autorisées.
- Ne jamais modifier la date d'un relevé, inventer un prix ou prolonger sa fraîcheur sans nouvelle vérification réelle du modèle, de la capacité, de l'état, du vendeur, du stock et des frais.
- Tant qu'un nouveau prix vérifié ne le remplace pas, conserver le dernier montant exact connu comme repère historique, avec sa vraie date, la capacité, l'état et les frais connus ou à confirmer. Ne jamais présenter ce montant comme une offre actuelle, ni comme un budget garanti. Un relevé invalide ou une rupture doit être signalé, sans prétendre qu'une offre est encore achetable.
- Un ancien prix total admissible au sens des règles en vigueur reste une piste datée signalée ; un repère historique sans total confirmé ou trop ancien ne doit pas influencer le podium, le suivi des prix ni les compteurs d'offres actuelles.

## Contrôle avant publication

### Socle obligatoire

- Code ou données avant envoi sur `main` : relire le diff ; vérifier les types, le lint, les tests et la compilation ; tester le parcours concerné en production locale (console, réseau, régressions) avec les données disponibles. Réutiliser les résultats de contrôles identiques réussis sur le même état du code. Vérifier la CI si disponible.
- Documentation Markdown seule : relire le diff ; pas de test fonctionnel local ni de nouvelle version.
- Ne pas publier avec une régression connue. Si un contrôle indispensable est bloqué, expliquer la limite, distinguer une panne du site d’une limite de l’environnement et demander l’accord de Farid avant l’envoi.

### Tests complémentaires selon la modification

Priorité à Safari sur iPhone, puis à Chrome sur Android. Pour un changement d’interface, tester sous WebKit (profil iPhone) et Chromium (profil Android). Utiliser les appareils physiques disponibles (iPhone compact et grand écran, iOS récent et plus ancien pris en charge si défini). Une émulation ne valide pas Safari iOS réel.

- **Affichage et navigation :** tester les écrans concernés sur ordinateur et mobile, en clair et sombre, à 320 et 390 px, autour des ruptures de grille et en largeur de bureau. Vérifier la haute densité, le portrait et le paysage, les encoches, les barres de navigation, le clavier, le zoom des champs, les zones tactiles et les éléments fixes. Contrôler les replis CSS et JavaScript récents.
- **Cartes et images :** examiner les captures à taille réelle et agrandir les bords. Sur les sections affectées (accueil, gammes de prix, baisses récentes, catalogue, fiches), contrôler alignement, hauteur, coins, absence de filament blanc ou de halo, cadrage, prix barrés, remises, frais, libellés longs, survol et toucher.
- **Catalogue, galeries et performances :** vérifier le défilement rapide dans les deux sens, le chargement à froid et à chaud, les images manquantes, sauts de mise en page et débordements. Tester aussi avec processeur et réseau ralentis.
- **3D et WebGL :** tester à la souris et au toucher sur plusieurs marques et formats, dont les pliables : face, dos, profil, rotations continues, inversions avec dérive verticale, défilement vertical, coloris, pliage et passages répétés photo/3D. Sur les appareils accessibles, vérifier la reprise après mise en arrière-plan, la mémoire et le repli sans WebGL. Si le moteur 3D change, contrôler les vues de chaque modèle.
- **Changements de performances ou de moteur :** mesurer latence, intervalles entre images, tâches longues et mémoire après répétition ; comparer à conditions identiques avec la référence précédente. Éviter les rendus inutiles sans dégrader la qualité visuelle. Ne pas assimiler le rendu logiciel à un téléphone réel.

Correction mineure : socle et scénarios concernés. Refonte, changement transversal ou validation majeure : contrôles élargis selon les impacts. Corriger puis rejouer les cas affectés. Consigner navigateurs, versions, appareils réels, émulations et limites ; conserver captures et mesures hors du dépôt public.

## Numéro de version

Le numéro affiché en bas du site correspond au champ `version` dans `package.json` : **REFONTE.NOUVEAUTÉ.CORRECTION**.

Tout envoi sur `main` modifiant un fichier non exempté doit augmenter la version. Fichiers exemptés selon `scripts/check-version.mjs` : `*.md`, `data/ebay-day.txt`, `data/sources/price-history.json`. Si seuls ces fichiers changent, version inchangée.

| Modification | Chiffre à augmenter | Exemple |
|---|---|---|
| **Correction** : phrase sur le site, bug, réglage d’affichage, lot de données ou de fiches, source ajoutée | 3e | 4.13.2 → **4.13.3** |
| **Nouveauté** visible : nouvelle page, fonction, section ou partenaire | 2e, remettre le 3e à 0 | 4.13.3 → **4.14.0** |
| **Refonte** : changement de nom, identité ou design de tout le site | 1er, remettre les deux autres à 0 | 4.14.0 → **5.0.0** |

- En cas de doute entre correction et nouveauté, choisir correction. Une refonte uniquement sur demande de Farid.
- Un changement de version par lot, sur le dernier commit avant l’envoi ou la fusion vers `main`. En tête du message de commit de version : `4.13.3 — Corriger …`.
- Les commits automatiques « Historique des prix du … » (pickjust-bot) ne changent pas le numéro. La CI (`.github/workflows/ci.yml`) contrôle cette règle.

## Bilan de fin de travail

Avant publication, résumer à Farid les changements, les vérifications réellement réussies, les régressions éventuelles et les limites. À la fin du travail, donner la version (nouvelle ou inchangée) et une phrase simple expliquant le changement pour son historique privé. Rester concis, sans recopier inutilement le code.
