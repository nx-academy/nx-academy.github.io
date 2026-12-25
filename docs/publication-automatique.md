# Publication automatique des brouillons

> Cadrage écrit le 25 décembre 2026. **Rien n'est encore construit** : ce
> document garde la trace de la faisabilité et des arbitrages.

## Le problème

Publier est un geste manuel : déplacer le fichier, basculer les liens
`/drafts/`, vérifier le visuel. Deux conséquences, constatées en 2026 :

- des contenus prêts traînent : la date d'un brouillon ne publie rien
  d'elle-même ;
- des liens restent vers `/drafts/` après la publication. Le 25 décembre 2026,
  neuf d'entre eux donnaient un 404 en production, dans cinq fiches.

## Le principe

Un brouillon est mergé avec sa `publishedDate` et un marqueur explicite,
`pret: true`. Chaque matin, un workflow GitHub Actions cherche les brouillons
marqués dont la date est arrivée. Pour chacun, il :

1. déplace le fichier vers `articles/` ou `fiches/`, selon son `kind` ;
2. remplace, dans tout le site, les liens `/drafts/<slug>` qui le visaient ;
3. vérifie le visuel, les liens, le formatage, les tests et le build ;
4. ouvre une PR si tout passe. Sinon, il n'ouvre rien et le workflow échoue.

Thomas merge la PR, et le merge déclenche le déploiement habituel.

C'est un script, pas un agent : rien ici ne demande de jugement (voir
[agents-autonomes.md](./agents-autonomes.md)).

## Ce qui est décidé

**Le robot ouvre une PR, il ne commite pas sur `main`.** Arrêté le 25
décembre 2026. La règle « tout passe par une PR » reste entière, au prix d'un
clic par publication. Le commit direct sur `main` est une deuxième étape
possible, à rouvrir une fois le robot rodé.

**Le marqueur est obligatoire.** Avec la date seule, tous les brouillons en
retard partiraient au premier passage, y compris ceux qui attendent une
réécriture.

## Ce qui reste à trancher

- **Les liens entre brouillons.** Un contenu publié peut pointer vers un autre
  qui ne l'est pas encore. Bloquer la publication, ou retirer le lien ?
- **Le jour d'ouverture de la PR.** Le matin même, ou la veille pour laisser le
  temps de la merger ?
- **Le changelog.** Il se propose avant de s'écrire. Le robot peut mettre une
  entrée dans la PR, que Thomas corrige avant de merger.
- **La une de l'accueil.** Elle est choisie par le titre exact d'un contenu,
  écrit en dur dans `src/pages/index.astro` (`heroContentTitle`). Il faut y
  penser à chaque publication, et modifier ce titre sans toucher à cette ligne
  casse le build. Le robot la met à jour, ou elle prend le contenu le plus
  récent ?

## Les pièges

- **Les vérifications tournent dans le workflow du robot.** Une PR ouverte avec
  le `GITHUB_TOKEN` par défaut ne lance pas d'elle-même la CI de PR.
- Le dépôt doit autoriser GitHub Actions à créer des PR : c'est un réglage à
  vérifier.
- Une PR par contenu, sur un nom de branche fixe : sinon, une PR non mergée
  serait rouverte chaque matin.
- Les limites du `schedule:` (retards, UTC, désactivation après 60 jours sans
  activité) sont décrites dans [agents-autonomes.md](./agents-autonomes.md).
