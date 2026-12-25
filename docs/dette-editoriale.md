# Dette éditoriale à traiter

> Constats relevés en cadrant le
> [cluster Cloud public](./cluster-cloud-public.md). Deux chantiers courts, à
> traiter **avant** d'ouvrir la thématique cloud : le cluster cloud va s'appuyer
> sur le maillage CI/CD et sur le moteur de recommandations, or les deux sont
> aujourd'hui abîmés.

## 1. Liens internes cassés vers des fiches restées en brouillon

**Fermé le 25 décembre 2026.** Les deux 404 relevés en septembre se sont fermés
à la publication de `github-actions-vs-gitlab-ci` et de
`optimiser-workflows-github-actions`.

**Le problème inverse était apparu entre-temps** : des contenus publiés
pointaient encore vers l'ancienne adresse `/drafts/<slug>` d'un contenu sorti
depuis. Neuf liens de ce type, dans cinq fiches Docker et cloud, donnaient un
404 en production. Ils ont été réparés dans la #422, avec les autres liens morts
du site (fiche Box Sizing supprimée, liens du changelog, liens externes mal
écrits, article du Feed jamais écrit).

La règle à retenir : **publier un contenu, c'est aussi basculer les liens
`/drafts/<slug>` qui le visent, dans tout le site.** Pour les trouver :

```bash
grep -rn "/drafts/<slug>" src
```

Le robot de [publication-automatique.md](./publication-automatique.md) devra
s'en charger.

## 2. Tags absents sur une partie des fiches

**Priorité : moyenne.** Pas de casse visible, mais le bloc « À lire ensuite »
tourne au ralenti.

`src/utils/relatedContent/` score les contenus liés avec `serie` = +3 et chaque
`tag` partagé = +1. Sans tags, seule la série joue : à l'intérieur d'un rayon,
le classement retombe sur l'ordre chronologique, et le rapprochement entre deux
séries (Docker ↔ CI/CD ↔ Cloud) ne peut pas se faire du tout.

**Recompté le 25 décembre 2026 : 10 fiches sur 31 sont encore sans tags.** Dans
le rayon CI/CD, il reste `artefact-github-actions`,
`declencher-workflow-github-actions`, `github-actions-vs-gitlab-ci` et
`reutiliser-workflow-github-actions`.

État des 24 fiches publiées au 5 septembre 2026, pour mémoire :

- **11 taguées** : les six fiches Docker (`bien-faire-multi-stage-build`,
  `bien-gerer-reseaux-docker`, `bien-gerer-secrets-docker`,
  `difference-docker-compose-swarm`, `optimisation-images-docker`,
  `presentation-registry-docker`), `decouvrir-docker-swarm`, les trois fiches
  cloud et `deployer-image-docker-github-actions` ;
- **13 sans le champ** : les quatre autres fiches CI/CD
  (`artefact-github-actions`, `declencher-workflow-github-actions`,
  `gerer-secrets-github-actions`, `reutiliser-workflow-github-actions`), les
  trois fiches JavaScript, la fiche CSS, les trois fiches game dev, la fiche
  outils et `bien-utiliser-volumes-docker`.

Le vocabulaire s'est un peu étoffé depuis le constat initial : `Production`
(×8), `Cloud` (×5), `Image` (×4), `Orchestration` (×2), `Sécurité`, `Réseau`,
`Registry`, `Compose`. Le tronc transverse (`Production`, `Cloud`) tient
maintenant debout entre les rayons ; **c'est le rayon CI/CD qui reste
entièrement hors du jeu**, alors que c'est lui qui doit relier Docker et Cloud.
Le taguer est devenu la priorité de ce chantier.

**Ce qu'il faut faire**, dans cet ordre :

1. Arrêter un vocabulaire de tags avant de le généraliser — sinon on aura autant
   de tags que de fiches et le poids de +1 ne voudra plus rien dire. Piste : des
   tags transverses (`Production`, `Sécurité`, `Performance`, `Débutant`) en
   plus des tags d'outil (`Docker`, `GitHub Actions`, `Cloud`).
2. Compléter les 13 fiches concernées, **en commençant par les quatre fiches
   CI/CD** : le cluster Docker et le cluster Cloud sont désormais tagués, c'est
   le maillon CI/CD entre les deux qui manque.

## Vu au passage

Moins urgent, noté pour ne pas le reperdre : `quizUrl` de la landing du cours
CI/CD (`src/pages/cours/ci-cd-github-actions/index.astro`, ligne 80) pointe vers
`/quiz/quiz-niveau-docker`, le quiz de niveau Docker. Il n'existe pas encore de
quiz de niveau CI/CD dans `src/data/quiz.ts` — d'où le repli, probablement
volontaire. À reprendre quand le cluster CI/CD sera complet.

## Vérification, une fois traité

- Plus aucun lien `/fiches/<slug>` ne pointe vers un fichier de
  `src/pages/drafts/`.
- Les sept fiches apparaissent dans le rayon **CI/CD** de `/fiches/`.
- Le bloc « À lire ensuite » d'une fiche Docker propose au moins une fiche
  CI/CD, et inversement.
- `npm run build` et `npm run prettier:check` passent.

## 3. Clés de série utilisées mais non déclarées

**Priorité : basse.** Relevé le 24/09/2026 en comptant le catalogue.

Trois clés apparaissent dans des frontmatters sans exister dans
[`src/data/series.ts`](../src/data/series.ts) :

| Clé      | Contenus | Quoi                                              |
| -------- | -------- | ------------------------------------------------- |
| `veille` | 10       | les Récaps                                        |
| `nx`     | 8        | les articles méta et de coulisses, dont l'atelier |
| `devops` | 1        | isolée, ressemble à une clé posée une seule fois  |

L'impact est limité : `SERIES` ne sert qu'aux rayons de `/fiches` et de
`/drafts`, et ce sont des articles. `relatedContent` compare des chaînes, donc
le rapprochement fonctionne quand même. Mais ces clés n'ont ni libellé ni ordre
déclaré, et rien n'empêche une faute de frappe de créer une quatrième série
fantôme.

Deux décisions à prendre ensemble : replier `devops` sur une clé existante, et
trancher si l'atelier vit sous `nx` ou sous sa propre clé — voir « La série
Atelier » dans le [calendrier](./calendrier-editorial.md).
