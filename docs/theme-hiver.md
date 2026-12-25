# Thèmes d'hiver et de Noël — fonctionnement & maintenance

> **Statut : implémenté (décembre 2026).** Deux thèmes en un : l'hiver, du 1er
> décembre au 19 mars, et une couche de Noël posée dessus jusqu'au 31 décembre.
> La mécanique est celle de [l'automne](./theme-automne.md), à lire d'abord : ce
> document ne décrit que les différences.

## Ce que voit le lecteur

- Des **couleurs de neige** : bleu glacé en clair, nuit bleutée en sombre. À
  Noël, l'accent passe au rouge et au vert sapin.
- Des **branches nues et enneigées** sous le header : celles de l'automne, sans
  les feuilles.
- Des **flocons** dans les marges latérales (à partir de 1 300 px).
- Un **sol enneigé** au-dessus du footer, avec des sapins, un renard qui dort et
  l'écureuil de l'automne qui passe toujours.
- **À Noël** : une guirlande sous le header, un sapin décoré, des cadeaux et un
  bonnet pour le renard.
- Deux **easter eggs**, à la souris : un clic sur une branche fait tomber sa
  neige ; trois clics sur le renard le font partir.
- Un **bouton flocon** dans le header, à la place de la feuille d'érable.

## Où ça vit

| Fichier                        | Rôle                                                               |
| ------------------------------ | ------------------------------------------------------------------ |
| `src/utils/winter/index.ts`    | Calendrier, épaisseur de neige, sol, guirlande. Testée.            |
| `src/data/winter.ts`           | Les sprites, et la place de chaque élément au sol                  |
| `src/types/Winter.ts`          | Les types du décor                                                 |
| `public/styles/theme.css`      | Les couleurs : `season-winter`, puis `is-christmas` par-dessus     |
| `src/styles/winter.css`        | Placement, animations, mouvement réduit                            |
| `src/components/Winter*.astro` | Sprites, branches, flocons, sol, easter eggs                       |
| `src/layouts/BaseLayout.astro` | Le script inline qui pose les classes, commun à toutes les saisons |

L'hiver réutilise de l'automne les courbes des branches, la pixellisation, et
l'écureuil avec ses styles. **Supprimer l'automne casserait donc l'hiver.**

## Le calendrier

- **L'hiver est à cheval sur deux années.** Il porte celle de son mois de
  décembre : janvier 2027 appartient à l'hiver 2026 (`winterYear`).
- **`is-christmas` dépend de la date seulement**, pas du choix du lecteur. Les
  éléments de Noël portent la classe `wi-xmas` et disparaissent au 1er janvier,
  même si le dernier build les contient encore.
- **Couper l'hiver coupe aussi Noël**, et inversement : c'est une seule saison
  pour le bouton. La valeur enregistrée est `classic-winter-2026`. Avoir coupé
  l'automne n'éteint pas l'hiver.

Le script inline pose aussi `data-season` (l'icône à afficher) et
`data-season-off` (la valeur que le bouton enregistre) sur `<html>`.

## La saison qui avance

Comme pour l'automne, tout avance au build, donc au moins chaque lundi.

| Quoi                  | 1er décembre | Au plus haut          | 19 mars |
| --------------------- | ------------ | --------------------- | ------- |
| Neige (`snowDepth`)   | 0,35         | 1 le 5 février        | 0,05    |
| Lumières (`litCount`) | un quart     | toutes le 24 décembre | –       |
| Perce-neige           | aucun        | dès le 20 février     | huit    |

La neige des branches, la hauteur du sol et le nombre de flocons dépendent tous
de `snowDepth`.

## Mesures, décembre 2026

- Environ 58 Ko de HTML par page pour le décor, 6 Ko compressés : un peu moins
  que l'automne. Un seul décor est généré à la fois, sauf la dernière semaine de
  novembre.
- Tous les textes passent le niveau AA, en clair comme en sombre, à Noël comme
  en janvier. Le plus faible est à 5,2.

## Voir une saison à l'avance

Le décor dépend de la date à deux moments, il faut donc la simuler deux fois.

**Au build**, avec un petit module, à garder hors du dépôt, qui fige
`new Date()` :

```js
// fakedate.mjs
const RealDate = Date;
const fake = new RealDate(process.env.FAKE_DATE).getTime();
globalThis.Date = class extends RealDate {
  constructor(...args) {
    super(...(args.length ? args : [fake]));
  }
};
```

```bash
FAKE_DATE=2027-02-05T12:00:00 \
NODE_OPTIONS="--import=file:///chemin/vers/fakedate.mjs" \
npx astro build --outDir /chemin/vers/un/dossier/temporaire
```

**Dans le navigateur**, le script inline lit la vraie date. Il faut la remplacer
avant le chargement de la page, ou poser les classes à la main sur `<html>` :
`season-winter`, et `is-christmas` pour Noël.

## Pièges connus

- **La guirlande tient dans la marge basse du header** (24 px). Plus haute, elle
  passerait sur le fil d'Ariane.
- **Au-delà de 1 440 px, le sol grandit avec l'écran** et le haut des sapins
  sort du cadre. D'où `overflow: visible` sur `.wi-snowfield`.
- **En clair, la neige des branches est bleutée**, pas blanche : du blanc
  disparaîtrait sur le fond.
