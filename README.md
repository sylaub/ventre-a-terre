# Ventre à terre

Jeu d'arcade 2D à défilement horizontal, style manga. Un cocker noir et blanc court dans le parc du Corbusier puis dans une rue de Marseille pour attraper de la nourriture, en évitant les rats.

## Jouer

Ouvrir `index.html` dans un navigateur : le fichier est autonome, sans dépendance ni connexion.

- **Tracer un trait** : crée une rampe d'encre sur laquelle le chien court.
- **Toucher l'écran** : saut, puis second saut en l'air.
- **Retomber sur un rat** : 30 points. Se faire mordre coûte une vie sur trois.

Pensé pour iPad (doigt et stylet), jouable aussi sur téléphone et à la souris.

## Modifier

Le code est dans `src/index.src.html`. Après une modification, régénérer le fichier final :

```sh
python3 build.py
```

## Technique

HTML5 Canvas 2D, décors en perspective calculée, Pointer Events, sons synthétisés avec Web Audio.

Police : Dela Gothic One, licence dans `src/LICENSE-Dela-Gothic-One.txt`.
