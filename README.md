# Ventre à terre

Jeu d'arcade 2D à défilement horizontal, style manga. Choisissez votre personnage et votre ville, attrapez un maximum de nourriture et évitez les ennemis.

**Jouer : https://sylaub.github.io/ventre-a-terre/**

## Personnages

| | Vitesse | Saut |
|---|---|---|
| **Véra**, cocker bleu rouan | normale | normal |
| **Hector**, court sur pattes | plus lent | plus haut |
| **Prune**, longue et hirsute | plus rapide | moins haut |
| **Croquis**, lapin gris | normale | normal, et il ne mange que des légumes et des fruits |

## Villes

- **Marseille** (rats) : le parc du Corbusier, une rue, le Vieux-Port, la Corniche, le bateau, les calanques.
- **Bruxelles** (renards) : la Grand-Place, les Marolles, le canal, les étangs d'Ixelles, le toit du tram, l'Atomium.
- **Lyon** (ragondins) : la place Bellecour, le Vieux Lyon, les quais de Saône, le parc de la Tête d'Or, la Croix-Rousse, la fête des Lumières.

## Commandes

- **Tracer un trait** : crée une rampe d'encre sur laquelle le personnage court.
- **Toucher l'écran** : saut, puis second saut en l'air.
- **Retomber sur un ennemi** : 50 points, puis 100, 150 et 200 si l'on enchaîne sans retoucher le sol, le tout multiplié par la série en cours. Se faire mordre coûte une vie sur trois.
- **Mode facile** : une bulle « ! » annonce chaque ennemi. **Mode normal** : seule la cachette bouge avant l'attaque.

Un record est gardé par ville et par mode. Pensé pour iPad (doigt et stylet), jouable aussi sur téléphone et à la souris. `index.html` est autonome et fonctionne sans connexion.

## Modifier

```
src/index.src.html   page et styles
src/js/base.js       canvas, sons, outils de dessin, numéro de version
src/js/jeu.js        moteur, commandes, menu
src/js/vera.js, chiens.js, croquis.js        personnages
src/js/marseille.js, bruxelles.js, lyon.js   villes
src/js/commun.js, aliments.js                décors partagés, nourriture
src/portraits/       portraits de l'écran d'accueil
```

Après une modification, régénérer le fichier final :

```sh
python3 build.py
```

## Sécurité et vie privée

- Aucune donnée collectée, aucun traceur, aucune connexion vers un autre site. Seuls les records, les choix du menu et le réglage du son sont gardés dans le navigateur.
- Aucune bibliothèque externe.
- Une politique de sécurité du contenu (CSP), calculée par `build.py`, n'autorise que le script et les styles du jeu. Ne pas modifier `index.html` à la main : il ne fonctionnerait plus.

## Droits et licences

- **Code** : © 2026-2027 Syl20, licence MIT (voir `LICENSE`).
- **Portraits de Véra, Hector, Prune et Croquis** (`src/portraits/`, également intégrés dans `index.html` et dans les icônes `apple-touch-icon.png` et `icon-512.png`) : © 2026-2027 Syl20, d'après ses propres photographies. Tous droits réservés, non couverts par la licence MIT. Pour réutiliser le jeu, remplacez ces images par les vôtres.
- **Police Dela Gothic One** : © 2020 The Dela Gothic Project Authors, SIL Open Font License 1.1 (voir `src/LICENSE-Dela-Gothic-One.txt`).

Jeu réalisé avec l'aide de Claude (Anthropic).
