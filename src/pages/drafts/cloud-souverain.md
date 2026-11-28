---
layout: ../../layouts/BlogPostLayout.astro

title: "Cloud souverain : de quoi parle-t-on vraiment ?"
description:
  "Au bureau, on parle de cloud souverain tous les jours, et chaque fois que je
  demande ce que ça veut dire, j'obtiens une réponse différente. Souveraineté
  juridique, souveraineté technique, label : j'ai essayé de démêler les trois."

imgAlt:
  Une carte d'Europe posée sur une baie de serveurs, avec un cadenas fermé sur
  l'un des tiroirs, pixel art
imgSrc: /images/articles/carte-europe-baie-serveurs.webp

kind: Articles
format: reflexion
serie: cloud
tags:
  - Cloud
  - Souveraineté
author: Thomas Dimnet
github: tdimnet

publishedDate: 10/28/2026

faq:
  - question: Qu'est-ce que le cloud souverain ?
    answer:
      "L'expression n'a pas de définition unique. Elle mélange trois questions
      distinctes : quel droit s'applique aux données, qui opère techniquement
      l'infrastructure et détient les clés de chiffrement, et de quelle
      qualification officielle l'offre dispose."
  - question: Héberger ses données en France suffit-il à être souverain ?
    answer:
      "Non. La localisation des serveurs est une condition parmi d'autres. Une
      infrastructure située en France mais opérée par une entité soumise au
      droit extraterritorial d'un autre pays reste exposée aux demandes de ce
      droit."
  - question: Qu'est-ce que la qualification SecNumCloud ?
    answer:
      "C'est un référentiel d'exigences de l'ANSSI pour les services
      d'informatique en nuage, qui couvre à la fois la sécurité technique et des
      critères de protection contre les droits extraterritoriaux. Une offre y
      est qualifiée service par service, pas globalement."
---

Au bureau, on parle de cloud souverain à longueur de journée. Et chaque fois que
je pose la question (« concrètement, ça veut dire quoi, souverain ? »),
j'obtiens une réponse différente. Au début, je me suis dit que je ne posais pas
la question aux bonnes personnes. En creusant, je me suis rendu compte que les
réponses ne se contredisaient pas vraiment : **elles ne répondaient simplement
pas à la même question**.

Cet article, je l'ai d'abord écrit pour moi. Ça m'arrive régulièrement sur NX :
j'écris une fiche ou un article pour mieux comprendre un concept, et pour voir
comment je l'expliquerais. Mon objectif, ici, est de démêler ce que recouvre le
mot « souverain », pour vous comme pour moi.

Avant d'aller plus loin, sachez que j'ai un biais. J'ai longtemps travaillé avec
AWS (j'ai même passé des certifications dessus), et je travaille aujourd'hui
chez Scaleway, un fournisseur cloud européen. J'ai essayé d'être juste, mais
gardez-le en tête en lisant, surtout la partie sur les offres.

## Trois questions sous un seul mot

La première question est juridique : quel droit s'applique à vos données ? La
réponse ne dépend pas seulement de l'endroit où elles sont stockées, mais aussi
de la nationalité de l'entité qui les détient. Un fournisseur qui relève d'un
droit extraterritorial (le _Cloud Act_ américain est l'exemple le plus cité)
peut recevoir une demande portant sur des données hébergées ailleurs. Le RGPD
encadre les transferts hors de l'Union, mais il ne fait pas disparaître cette
tension : deux droits se rencontrent, et l'un ne prime pas automatiquement sur
l'autre.

La deuxième est technique : qui exploite réellement l'infrastructure ? Qui peut
accéder aux machines, aux journaux, aux sauvegardes ? Et surtout, **qui détient
les clés de chiffrement ?** De mon point de vue, c'est la question la plus
concrète des trois. Des données chiffrées avec des clés que le fournisseur ne
possède pas, il ne peut pas les lire, quel que soit le droit qui s'applique.

La troisième, enfin, est celle du label. Une qualification officielle atteste
qu'une offre répond à un référentiel donné. En France, c'est SecNumCloud, publié
par l'ANSSI : il couvre à la fois des exigences de sécurité technique et des
critères de protection contre les droits extraterritoriaux. C'est un point
d'appui solide. Cela dit, une qualification porte sur des services précis, et
pas sur tout le catalogue d'un fournisseur : il faut donc vérifier que le
service que vous utilisez est bien celui qui est qualifié.

Ces trois questions ne se recouvrent pas. On peut être irréprochable sur l'une
et exposé sur les deux autres. Et c'est, je pense, ce qui explique mes réponses
différentes à la machine à café : chacun répond à la question qui le concerne le
plus.

## « Mes données sont en France » : oui, mais encore ?

C'est la réponse que j'entends le plus souvent, et elle est trompeuse justement
parce qu'elle n'est pas fausse. La localisation compte : elle joue sur la
latence, sur l'application du RGPD, sur les obligations propres à certains
secteurs.

Mais elle ne dit pas qui opère l'infrastructure, qui détient les clés, ni à quel
droit l'entité qui exploite les machines est soumise. Autrement dit, choisir la
région « Paris » d'un grand fournisseur international règle une question de
géographie, pas la question juridique. Si le vocabulaire vous manque,
[la fiche sur le cloud public, privé et hybride](/fiches/difference-cloud-public-prive-hybride)
explique pourquoi **ce qui compte, c'est aussi à qui appartiennent les machines
et qui les exploite**.

## Les offres « de confiance » et leurs zones grises

C'est la partie où mon biais compte le plus, donc je vais essayer d'être précis.

Une réponse s'est structurée ces dernières années : des coentreprises qui
associent un acteur européen et un fournisseur américain, exploitent sous
licence la technologie de ce dernier et visent une qualification nationale.
L'intention est sérieuse, et le montage n'a rien d'absurde : il permet de garder
la richesse fonctionnelle des grandes plateformes tout en plaçant l'exploitation
sous droit européen.

Ce montage pose quand même plusieurs questions, qu'il vaut mieux se poser avant
de signer :

- une technologie sous licence suit la feuille de route de celui qui la conçoit,
  donc les fonctionnalités arrivent avec un décalage, et parfois en partie
  seulement ;
- la dépendance industrielle ne disparaît pas, elle change de forme ;
- une licence se renégocie, avec les conditions que cela implique.

Il existe une autre voie : des fournisseurs européens qui construisent leur
propre technologie. C'est le cas de Scaleway, d'où mon avertissement au début.
Le catalogue de services y est plus restreint (il faut le reconnaître), mais la
dépendance est d'une autre nature.

Pour moi, aucune de ces options n'est « la bonne ». Ce sont des compromis
différents entre richesse fonctionnelle et indépendance, et **ce qui compte,
c'est de savoir lequel vous choisissez**.

## Ce que ça change, concrètement, au moment de déployer

Pour la grande majorité des projets (un site, un produit qui démarre, un outil
interne sans données sensibles), soyons honnêtes : ça ne change pas grand-chose.
Le cloud public international reste un choix par défaut tout à fait raisonnable.

La question devient réelle dès que vous manipulez des données de santé,
bancaires, judiciaires ou classifiées. Dans ce cas, **elle se pose avant le
choix technique, et non après**. Et la première chose à faire n'est pas de
comparer des fournisseurs : c'est de savoir quelle qualification votre secteur
exige, puisque c'est la réglementation qui décide.

Entre les deux, il y a une large zone où rien ne vous oblige, mais où le sujet
mérite quand même qu'on s'y arrête. Je vous conseillerais deux réflexes :

1. **Chiffrer avec des clés que vous détenez**, dès que les données le
   justifient.
2. **Savoir comment vous partiriez** : un export documenté, testé au moins une
   fois, sur des formats standards.

Ces deux réflexes servent bien au-delà de la souveraineté : ils vous protègent
aussi d'une panne, d'un changement de tarif ou d'un rachat. Et c'est plutôt un
bon argument quand il faut les défendre en réunion.

## Ce que j'en pense

Mon avis est assez nuancé (comme souvent, d'ailleurs). Je pense que le cloud
souverain est important, notamment pour les données sensibles : santé, finance,
etc. Sur ce point, je n'ai pas vraiment de doute.

Cela dit, parler de cloud souverain, c'est aussi raconter l'histoire d'un monde
mondialisé qui se referme petit à petit. D'un point de vue humaniste (et sans
doute un peu naïf, je l'assume), je ne trouve pas que ce soit une histoire très
positive. Je n'ai pas de solution à proposer là-dessus. Mais quand on en parle
au bureau, j'ai envie qu'on garde aussi cet aspect en tête, et pas seulement la
partie technique et juridique.

Si vous voulez aller plus loin, cet article va de pair avec
[celui sur le coût du cloud](/articles/le-cloud-est-il-vraiment-moins-cher) :
combien ça va coûter, et chez qui je mets mes données, ce sont souvent les deux
questions qu'on se pose avant de signer. Et si vous avez votre propre définition
du cloud souverain (une de plus ^^), je suis curieux de la connaître.

Merci de m'avoir lu, et à bientôt sur NX !
