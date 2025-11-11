# PROJET-ISEN-CIR1

Projet fin d'année CIR1 ISEN

## Description

Ce projet de fin d'année CIR1 (CYCLE INFORMATION ET RESEAU) consiste à créer un jeu sur un site web. Le jeu sera développé en utilisant JavaScript, HTML et CSS pour la partie front-end. Pour la partie backend, nous utiliserons du JSON et du langage C pour gérer la logique du jeu. Enfin, nous stockerons les données dans une base de données MongoDB.

## Technologies utilisées

* JavaScript, HTML et CSS pour la partie front-end du jeu.
* JSON pour la gestion des données en backend.
* Langage C pour la logique du jeu et l'intégration avec le backend.
* Base de données MongoDB pour stocker et récupérer les données du jeu.

## Architecture de fichiers proposée
```js
main.js:

- create()
- update()

game.js:

- moveObject(objet, direction)
- isValidMove(x, y)
- getBlockCollision(x, y)
- getBlockStop(x, y)
- getBlockSink(x, y)
- getBlockDefeat(x, y)
- getBlockWin(x, y)
- getBlockKey(x, y)
- detectIs()
- attributeProperty(attribut, propriete, liste)
- attributeAttribut(attribut1, attribut2, liste)
- createWinScreen()
- detectWin()

auth.js:

- register()
- login()
- startSession()
- isSessionActive()
- closeSession()
```

## Équipe de développement

Les 6 personnes qui ont contribué au développement de ce projet sont :

* Maxence GIBARU
* Noé ARDAENS
* Robin VICO
* Arthur RUET
* Esteban PRZYSZCZYPKOWSKI
* Ugo WAREMBOURG

