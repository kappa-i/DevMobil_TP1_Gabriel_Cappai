# Projet 1 — Recherche de chemin

Projet du cours **DevMobil — Temps réel** ([consigne](https://chabloz.eu/devmobil/projet1.html)).

Un terrain de type « cavernes » est généré par un automate cellulaire. On clique (ou touche) une case libre, et un cercle s'y rend en contournant les murs : le chemin est calculé par un parcours en largeur (BFS) et le trajet est animé avec des tweens et `lerp`.

## Lancer le projet

Prérequis : [Node.js](https://nodejs.org/) (pour Vite, le serveur de développement).

```sh
npm install   # la première fois
npm run dev   # puis ouvrir l'URL affichée (http://localhost:5173)
```

Le projet est en HTML + JavaScript natif, sans dépendance à l'exécution : n'importe quel serveur statique (Live Server, etc.) fonctionne aussi.

## Utilisation

- **Clic / toucher** sur une case libre : choisit la destination du cercle.
- Les clics sur un mur ou hors de la grille sont ignorés.
- Si la destination est inaccessible, c'est indiqué à l'écran et le cercle reste sur place.

## Structure

```
index.html            page + canvas
index.js              programme principal (création des objets, boucle, événements)
class/                une classe par fichier
  Automaton.js        automate cellulaire (génération et dessin du terrain)
  AutomatonWithPathfinding.js   hérite d'Automaton : recherche de chemin
  Matrix2D.js         grille 2D (lignes / colonnes, voisinages)
  Circle.js           le cercle qui se déplace
  Vector2D.js         fourni par le cours
  Tweens.js           fourni par le cours
lib/
  mainloop.min.js     MainLoop.js (boucle d'animation)
  math.js             fonctions utilitaires
docs/                 documentation de chaque feature
```

