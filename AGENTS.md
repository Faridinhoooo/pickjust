# Consignes pour les assistants (Codex, ChatGPT, Claude…)

## Contrôle avant publication

Priorité à Safari sur iPhone, puis à Chrome sur Android. À chaque envoi, tester sous WebKit avec un profil iPhone et sous Chromium avec un profil Android. Utiliser aussi les appareils physiques disponibles, notamment un iPhone compact et un grand écran, en privilégiant une version récente et la plus ancienne version d’iOS prise en charge quand elle est définie. Consigner les versions réellement testées et les limites. Un profil iPhone sous Chrome ou WebKit sur ordinateur ne valide pas Safari iOS.

Vérifier en portrait et paysage le redimensionnement, les encoches, les barres de navigation, le clavier et le zoom des champs, les zones tactiles et les éléments fixes. Sur les appareils accessibles, tester aussi la reprise après mise en arrière-plan, le défilement vertical pendant les gestes 3D, la tenue de WebGL en mémoire et le retour à l’image si la 3D échoue. Contrôler les solutions de repli des fonctions CSS et JavaScript récentes.

Avant chaque envoi sur main, même pour une petite correction, tester la version de production locale avec les données disponibles. Ne pas publier avec une régression connue. Si un contrôle indispensable est bloqué, préciser la limite et demander l'accord avant l'envoi.

- Compiler, exécuter la suite de tests et vérifier la console et les erreurs réseau. Distinguer une panne du site d'une limite de l'environnement de test.
- Tester sur ordinateur et mobile en clair et sombre, dont 320 et 390 px, autour des changements de grille et en largeur de bureau. Vérifier aussi l'affichage haute densité. Indiquer les navigateurs, les appareils réels et les émulations utilisés.
- Examiner les captures à taille réelle et agrandir les bords. Sur l'accueil, les gammes de prix, les baisses récentes, le catalogue et les fiches, vérifier alignement, hauteur des cartes, coins, absence de filament blanc ou de halo, cadrage des images, prix barrés, remises, frais et libellés longs. Contrôler aussi les états au survol et au toucher.
- Faire défiler rapidement le catalogue et les galeries dans les deux sens. Contrôler le chargement à froid puis à chaud, les images manquantes, les sauts de mise en page et les débordements. Refaire un essai avec processeur et réseau ralentis.
- Tester la 3D à la souris et au toucher sur plusieurs marques et formats, dont les pliables. Vérifier face, dos, profil, rotations continues, inversions avec dérive verticale, défilement vertical, coloris, pliage et retours répétés entre photo et 3D. Vérifier le repli sans WebGL. Après changement du moteur, contrôler les vues de chaque modèle.
- Mesurer la latence, les intervalles entre images, les tâches longues et la mémoire après répétition. Comparer à conditions identiques avec la référence précédente. Éviter les rendus inutiles sans dégrader la qualité visuelle. Ne pas assimiler le rendu logiciel à un téléphone réel.
- Corriger puis rejouer les cas concernés. Conserver les captures et mesures hors du dépôt public et résumer les résultats, les régressions et les limites à Farid avant publication.

## Numéro de version — à faire à CHAQUE modification envoyée sur `main`

Le site affiche son numéro de version en bas de page. Il se trouve dans `package.json`, champ `"version"`
(exemple : `"4.13.2"`). **Toute modification envoyée sur `main` doit augmenter ce numéro**, dans le même commit.

Le numéro a trois chiffres : **REFONTE.NOUVEAUTÉ.CORRECTION**.

| Ce que tu as fait | Chiffre à augmenter | Exemple |
|---|---|---|
| **Correction** : une phrase, un bug, un réglage d'affichage, un lot de données ou de fiches, une source ajoutée | le 3e | 4.13.2 → **4.13.3** |
| **Nouveauté** visible par le visiteur : nouvelle page, nouvelle fonction, nouvelle section, nouveau partenaire | le 2e, et le 3e repart à 0 | 4.13.3 → **4.14.0** |
| **Refonte** : changement de nom, d'identité ou de design sur tout le site | le 1er, et les deux autres repartent à 0 | 4.14.0 → **5.0.0** |

- En cas de doute entre correction et nouveauté : c'est une **correction**.
- Une refonte (1er chiffre) seulement si Farid le demande.
- Plusieurs commits pour un même travail : un seul changement de numéro, sur le dernier.
- Les commits automatiques « Historique des prix du … » (pickjust-bot) ne changent pas le numéro.
- Dans le message de commit, indique la nouvelle version au début : `4.13.3 — Corriger …`.
## Méthode de travail et optimisation du quota

- Comprendre le résultat demandé avant d’agir. Consulter uniquement les fichiers pertinents, pas tout le dépôt systématiquement.
- Réutiliser le code, les composants et les conventions existants. Privilégier la solution fiable la plus simple.
- Ne pas modifier les fonctionnalités sans rapport avec la demande ni entreprendre de refonte non demandée.
- Agir de façon autonome sur les étapes réversibles. Demander mon accord uniquement pour les décisions importantes, les actions risquées ou les ambiguïtés bloquantes.
- Éviter les recherches redondantes, les longs plans pour les tâches simples et les sous-agents lorsqu’ils n’apportent pas de gain réel.
- Adapter les tests au risque de la modification ; ne jamais supprimer les contrôles indispensables pour économiser du quota.
- En cas d’échec, analyser la cause avant de réessayer. Ne pas répéter indéfiniment une commande qui échoue.
- Ne jamais inventer un prix, une caractéristique, une source ou un résultat de test. Signaler les données non vérifiées et protéger les secrets.
- Avant publication, examiner le diff, vérifier les régressions et respecter le versionnement du projet.
- Terminer par un bilan concis : modifications, version, tests réellement réussis, limites et éventuels points d’attention. Ne pas reproduire inutilement le code.
- La CI (`.github/workflows/ci.yml`) échoue si des fichiers du site ont changé sans que le numéro bouge.

Farid tient un historique privé des versions sur son ordinateur (hors de ce dépôt public) :
donne-lui, à la fin de ton travail, le nouveau numéro et une phrase simple qui décrit le changement.
