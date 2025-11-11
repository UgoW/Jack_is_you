// Configuration de Phaser
let widthValue = 50 * 25;
let heightValue = 50 * 15;

let config = {
    type: Phaser.AUTO,
    width: widthValue,
    height: heightValue,
    scene: {
        preload: preload,
        create: create,
        update: update,
    },
};

// initiate music

let music = new Audio("assets/music/intro.mp3");

window.onload = () => {
    document.addEventListener("keydown", function (e) {
        if (e.keyCode == 32) {
            startMusic();
        }
    });
};

function startMusic() {
    music.play();
    document.removeEventListener("click", startMusic);
}

// Initit Phaser

let game = new Phaser.Game(config);

// preload game assets
function preload() {
    /*   game.load.spritesheet("baba", "assets/images/pirate_sprite.png", {
      frameWidth: 70,
      frameHeight: 70,
    }); */
    this.load.image("baba", "assets/images/Jack.PNG");
    this.load.image("baba_text_attribut", "assets/images/Jack-Txt.png");
    this.load.image("defeat_text", "assets/images/Defeat.png");
    this.load.image("flag", "assets/images/flag_img.PNG");
    this.load.image("flag_text_attribut", "assets/images/flag_name.PNG");
    this.load.image("is", "assets/images/is.PNG");
    this.load.image("lava", "assets/images/lava_img.PNG");
    this.load.image("lava_text_attribut", "assets/images/lava_name.PNG");
    this.load.image("push_text", "assets/images/push_name.PNG");
    this.load.image("sink_text", "assets/images/sink_name.PNG");
    this.load.image("skull", "assets/images/skull_img.png");
    this.load.image("skull_text_attribut", "assets/images/skull_name.PNG");
    this.load.image("stop_text", "assets/images/stop_name.PNG");
    this.load.image("wall", "assets/images/wall_img.png");
    this.load.image("wall_text_attribut", "assets/images/wall_name.PNG");
    this.load.image("water", "assets/images/water_img.PNG");
    this.load.image("water_text_attribut", "assets/images/water_name.PNG");
    this.load.image("you_text", "assets/images/you.PNG");
    this.load.image("key", "assets/imaegs/key.png");
    this.load.image("door", "assets/images/Door.png");
    this.load.image("Level", "assets/images/levelTxt.png");
    this.load.image("01_level", "assets/images/Niveau1.png");
    this.load.image("02_level", "assets/images/Niveau2.png");
    this.load.image("03_level", "assets/images/Niveau3.png");
    this.load.image("04_level", "assets/images/Niveau4.png");
    this.load.image("05_level", "assets/images/Niveau5.png");
    this.load.image("06_level", "assets/images/Niveau6.png");
    this.load.image("tools", "assets/images/tools.png");
    this.load.image("fond0", "assets/images/background_assets/fond0.jpeg");
    this.load.image("fond1", "assets/images/background_assets/fond1.png");
}

let isFlag = false;
// Création des éléments du jeu
function create() {
    // Création du sprite du joueur à la position (100, 100)

    main_container = createElements(
        main_container,
        "div",
        "container",
        "any",
        document.body,
        ""
    );

    canvas = document.getElementsByTagName("canvas")[0];
    canvas.id = "game-canvas";
    main_container.append(canvas);

    createLogin();

    if (isSessionActive()) {
        createLoaderScreen();
        NextMap = Menu;
        NewMap = true;
        createMenu();
    } else {
        createIntro();
    }

    // Affichage de la grille
    map.forEach((row, y) => {
        row.forEach((tileData, x) => {
            let tile = null;
            if (tileData.name !== "empty") {
                tile = this.add.image(x * tileSize, y * tileSize, tileData.name);
            } else {
                tile = this.add.rectangle(
                    x * tileSize,
                    y * tileSize,
                    tileSize,
                    tileSize,
                    "0x000000"
                );
            }
            tile.setOrigin(0);
            tile.setScale(tileSize / tile.width);
            tileData.image = tile;
        });
    });

    // Affichage des objets
    listeObjets.forEach((objet) => {
        let tile = this.add.image(
            objet.x * tileSize,
            objet.y * tileSize,
            objet.name
        );
        tile.setOrigin(0);
        tile.setScale(tileSize / tile.width);
        objet.image = tile;
    });

    /*   // Définition des animations
    this.anims.create({
      key: "walk",
      frames: this.anims.generateFrameNumbers("baba", { start: 0, end: 3 }), // Indique les frames à utiliser pour l'animation
      frameRate: 10, // Vitesse de l'animation (frames par seconde)
      repeat: -1, // Répétition de l'animation (-1 pour une répétition en boucle)
    });
  
  
    
    // Lancement de l'animation
    this.baba.anims.play("walk");
   */
    // Déplacement des objets

    this.input.keyboard.on("keydown", function (event) {
        listeObjets
            .filter((objet) => objet.physics === "you")
            .forEach((objet) => {
                moveObject(objet, event.code);
                detectIs();

                detectWin();

                detectDefeat();

                detectLevel();
            });
    });



}

// Mise à jour de la grille
function update() {
    if (NewMap) {


        secondLevelMenu = [
            { name: "baba", x: 3, y: 6, physics: "you", image: null },
            { name: "01_level", x: 2, y: 3, physics: "push", image: null },
            { name: "02_level", x: 6, y: 3, physics: "push", image: null },
            { name: "03_level", x: 10, y: 3, physics: "push", image: null },
            { name: "04_level", x: 14, y: 3, physics: "push", image: null },
            { name: "05_level", x: 18, y: 3, physics: "push", image: null },
            { name: "06_level", x: 22, y: 3, physics: "push", image: null },
            { name: "Level", x: 11, y: 7, physics: "push", image: null },
            { name: "is", x: 12, y: 7, physics: "stop", image: null },
            { name: "flag", x: 25, y: 14, physics: "none", image: null },
        ];
        listeObjets.forEach((objet) => {
            objet.image.destroy();
        });
        listeObjets = [];
        listeObjets = NextMap;
        listeObjets.forEach((objet) => {
            let tile = this.add.image(
                objet.x * tileSize,
                objet.y * tileSize,
                objet.name
            );
            tile.setOrigin(0);
            tile.setScale(tileSize / tile.width);
            objet.image = tile;
        });
        NewMap = false;
    }
    if (unlocked && !isSessionActive()) {
        login_container.style.display = "flex";
        submit_button.removeEventListener("click", register);
        submit_button.addEventListener("click", login);
    }
    if (!unlocked) {
        submit_button.removeEventListener("click", login);
        submit_button.addEventListener("click", register);
    }

    if (defeat) {
        // NIVEAU 1
        secondlevelONE = [
            {
                name: "baba_text_attribut",
                x: 14,
                y: 10,
                physics: "push",
                image: null,
            },
            { name: "you_text", x: 16, y: 10, physics: "push", image: null },
            { name: "wall_text_attribut", x: 9, y: 6, physics: "push", image: null },
            { name: "stop_text", x: 11, y: 6, physics: "push", image: null },
            { name: "wall", x: 8, y: 4, physics: "none", image: null },
            { name: "wall", x: 9, y: 4, physics: "none", image: null },
            { name: "wall", x: 10, y: 4, physics: "none", image: null },
            { name: "wall", x: 11, y: 4, physics: "none", image: null },
            { name: "wall", x: 12, y: 4, physics: "none", image: null },
            { name: "wall", x: 13, y: 4, physics: "none", image: null },
            { name: "wall", x: 14, y: 4, physics: "none", image: null },
            { name: "wall", x: 15, y: 4, physics: "none", image: null },
            { name: "wall", x: 16, y: 4, physics: "none", image: null },
            { name: "wall", x: 17, y: 4, physics: "none", image: null },
            { name: "wall", x: 8, y: 5, physics: "none", image: null },
            { name: "wall", x: 8, y: 6, physics: "none", image: null },
            { name: "wall", x: 8, y: 7, physics: "none", image: null },
            { name: "wall", x: 8, y: 8, physics: "none", image: null },
            { name: "wall", x: 8, y: 9, physics: "none", image: null },
            { name: "wall", x: 8, y: 10, physics: "none", image: null },
            { name: "wall", x: 8, y: 11, physics: "none", image: null },
            { name: "wall", x: 13, y: 5, physics: "none", image: null },
            { name: "wall", x: 13, y: 6, physics: "none", image: null },
            { name: "wall", x: 13, y: 7, physics: "none", image: null },
            { name: "wall", x: 13, y: 8, physics: "none", image: null },
            { name: "wall", x: 13, y: 9, physics: "none", image: null },
            { name: "wall", x: 13, y: 10, physics: "none", image: null },
            { name: "wall", x: 17, y: 5, physics: "none", image: null },
            { name: "wall", x: 17, y: 6, physics: "none", image: null },
            { name: "wall", x: 17, y: 7, physics: "none", image: null },
            { name: "wall", x: 17, y: 8, physics: "none", image: null },
            { name: "wall", x: 17, y: 9, physics: "none", image: null },
            { name: "wall", x: 17, y: 10, physics: "none", image: null },
            { name: "wall", x: 9, y: 11, physics: "none", image: null },
            { name: "wall", x: 10, y: 11, physics: "none", image: null },
            { name: "wall", x: 11, y: 11, physics: "none", image: null },
            { name: "wall", x: 12, y: 11, physics: "none", image: null },
            { name: "wall", x: 13, y: 11, physics: "none", image: null },
            { name: "wall", x: 14, y: 11, physics: "none", image: null },
            { name: "wall", x: 15, y: 11, physics: "none", image: null },
            { name: "wall", x: 16, y: 11, physics: "none", image: null },
            { name: "wall", x: 17, y: 11, physics: "none", image: null },
            { name: "flag", x: 15, y: 6, physics: "none", image: null },
            { name: "is", x: 10, y: 6, physics: "stop", image: null },
            { name: "is", x: 15, y: 10, physics: "stop", image: null },
            { name: "baba", x: 10, y: 8, physics: "you", image: null },
        ];

        // NIVEAU 2
        secondlevelTWO = [
            { name: "baba_text_attribut", x: 15, y: 3, physics: "push", image: null },
            { name: "is", x: 16, y: 3, physics: "stop", image: null },
            { name: "you_text", x: 17, y: 3, physics: "push", image: null },
            { name: "wall_text_attribut", x: 0, y: 7, physics: "push", image: null },
            { name: "is", x: 1, y: 7, physics: "stop", image: null },
            { name: "push_text", x: 2, y: 7, physics: "push", image: null },
            {
                name: "water_text_attribut",
                x: 20,
                y: 0,
                physics: "push",
                image: null,
            },
            { name: "is", x: 20, y: 1, physics: "stop", image: null },
            { name: "sink_text", x: 20, y: 2, physics: "push", image: null },
            { name: "flag", x: 15, y: 10, physics: "none", image: null },
            { name: "water", x: 9, y: 0, physics: "none", image: null },
            { name: "water", x: 9, y: 1, physics: "none", image: null },
            { name: "water", x: 9, y: 2, physics: "none", image: null },
            { name: "water", x: 9, y: 3, physics: "none", image: null },
            { name: "water", x: 9, y: 4, physics: "none", image: null },
            { name: "water", x: 9, y: 5, physics: "none", image: null },
            { name: "water", x: 9, y: 6, physics: "none", image: null },
            { name: "water", x: 9, y: 7, physics: "none", image: null },
            { name: "water", x: 9, y: 8, physics: "none", image: null },
            { name: "water", x: 9, y: 9, physics: "none", image: null },
            { name: "water", x: 9, y: 10, physics: "none", image: null },
            { name: "water", x: 9, y: 11, physics: "none", image: null },
            { name: "water", x: 9, y: 12, physics: "none", image: null },
            { name: "water", x: 9, y: 13, physics: "none", image: null },
            { name: "water", x: 9, y: 14, physics: "none", image: null },
            { name: "water", x: 10, y: 0, physics: "none", image: null },
            { name: "water", x: 10, y: 1, physics: "none", image: null },
            { name: "water", x: 10, y: 2, physics: "none", image: null },
            { name: "water", x: 10, y: 3, physics: "none", image: null },
            { name: "water", x: 10, y: 4, physics: "none", image: null },
            { name: "water", x: 10, y: 5, physics: "none", image: null },
            { name: "water", x: 10, y: 5, physics: "none", image: null },
            { name: "water", x: 10, y: 6, physics: "none", image: null },
            { name: "water", x: 10, y: 7, physics: "none", image: null },
            { name: "water", x: 10, y: 8, physics: "none", image: null },
            { name: "water", x: 10, y: 9, physics: "none", image: null },
            { name: "water", x: 10, y: 10, physics: "none", image: null },
            { name: "water", x: 10, y: 11, physics: "none", image: null },
            { name: "water", x: 10, y: 12, physics: "none", image: null },
            { name: "water", x: 10, y: 13, physics: "none", image: null },
            { name: "water", x: 10, y: 14, physics: "none", image: null },
            { name: "water", x: 11, y: 0, physics: "none", image: null },
            { name: "water", x: 11, y: 1, physics: "none", image: null },
            { name: "water", x: 11, y: 2, physics: "none", image: null },
            { name: "water", x: 11, y: 3, physics: "none", image: null },
            { name: "water", x: 11, y: 4, physics: "none", image: null },
            { name: "water", x: 11, y: 5, physics: "none", image: null },
            { name: "water", x: 11, y: 5, physics: "none", image: null },
            { name: "water", x: 11, y: 6, physics: "none", image: null },
            { name: "water", x: 11, y: 7, physics: "none", image: null },
            { name: "water", x: 11, y: 8, physics: "none", image: null },
            { name: "water", x: 11, y: 9, physics: "none", image: null },
            { name: "water", x: 11, y: 10, physics: "none", image: null },
            { name: "water", x: 11, y: 11, physics: "none", image: null },
            { name: "water", x: 11, y: 12, physics: "none", image: null },
            { name: "water", x: 11, y: 13, physics: "none", image: null },
            { name: "water", x: 11, y: 14, physics: "none", image: null },
            { name: "wall", x: 1, y: 1, physics: "none", image: null },
            { name: "wall", x: 1, y: 2, physics: "none", image: null },
            { name: "wall", x: 1, y: 3, physics: "none", image: null },
            { name: "baba", x: 2, y: 5, physics: "you", image: null },
        ];

        // NIVEAU 3

        secondlevelTHREE = [
            {
                name: "baba_text_attribut",
                x: 11,
                y: 11,
                physics: "push",
                image: null,
            },
            { name: "you_text", x: 13, y: 11, physics: "push", image: null },
            { name: "wall_text_attribut", x: 4, y: 11, physics: "push", image: null },
            { name: "push_text", x: 6, y: 11, physics: "push", image: null },
            {
                name: "skull_text_attribut",
                x: 10,
                y: 5,
                physics: "push",
                image: null,
            },
            { name: "is", x: 10, y: 6, physics: "stop", image: null },
            { name: "defeat_text", x: 10, y: 7, physics: "push", image: null },
            { name: "flag", x: 11, y: 7, physics: "none", image: null },
            { name: "skull", x: 13, y: 5, physics: "none", image: null },
            { name: "skull", x: 13, y: 6, physics: "none", image: null },
            { name: "skull", x: 13, y: 7, physics: "none", image: null },
            { name: "skull", x: 13, y: 8, physics: "none", image: null },
            { name: "skull", x: 9, y: 9, physics: "none", image: null },
            { name: "skull", x: 10, y: 9, physics: "none", image: null },
            { name: "skull", x: 11, y: 9, physics: "none", image: null },
            { name: "skull", x: 12, y: 9, physics: "none", image: null },
            { name: "skull", x: 13, y: 9, physics: "none", image: null },
            { name: "skull", x: 9, y: 8, physics: "none", image: null },
            { name: "skull", x: 9, y: 7, physics: "none", image: null },
            { name: "skull", x: 9, y: 6, physics: "none", image: null },
            { name: "skull", x: 9, y: 5, physics: "none", image: null },
            { name: "skull", x: 9, y: 4, physics: "none", image: null },
            { name: "skull", x: 10, y: 4, physics: "none", image: null },
            { name: "skull", x: 11, y: 4, physics: "none", image: null },
            { name: "skull", x: 12, y: 4, physics: "none", image: null },
            { name: "skull", x: 13, y: 4, physics: "none", image: null },
            { name: "wall", x: 4, y: 5, physics: "none", image: null },
            { name: "wall", x: 5, y: 5, physics: "none", image: null },
            { name: "wall", x: 6, y: 5, physics: "none", image: null },
            { name: "is", x: 12, y: 11, physics: "stop", image: null },
            { name: "is", x: 5, y: 11, physics: "stop", image: null },
            { name: "baba", x: 8, y: 7, physics: "you", image: null },
        ];

        // NIVEAU 4

        secondlevelFOUR = [
            { name: "baba", x: 1, y: 0, physics: "you", image: null },
            { name: "baba_text_attribut", x: 1, y: 4, physics: "push", image: null },
            { name: "stop_text", x: 3, y: 2, physics: "push", image: null },
            { name: "wall_text_attribut", x: 1, y: 2, physics: "push", image: null },
            { name: "is", x: 2, y: 4, physics: "stop", image: null },
            { name: "is", x: 2, y: 2, physics: "stop", image: null },
            { name: "you_text", x: 3, y: 4, physics: "push", image: null },
            { name: "skull_text_attribut", x: 2, y: 6, physics: "push", image: null },
            { name: "water", x: 5, y: 0, physics: "none", image: null },
            { name: "water", x: 5, y: 1, physics: "none", image: null },
            { name: "water", x: 5, y: 2, physics: "none", image: null },
            { name: "water", x: 5, y: 3, physics: "none", image: null },
            { name: "water", x: 5, y: 4, physics: "none", image: null },
            { name: "water", x: 5, y: 5, physics: "none", image: null },
            { name: "water", x: 5, y: 6, physics: "none", image: null },
            { name: "water", x: 5, y: 7, physics: "none", image: null },
            { name: "water", x: 5, y: 8, physics: "none", image: null },
            { name: "water", x: 5, y: 9, physics: "none", image: null },
            { name: "push_text", x: 7, y: 1, physics: "push", image: null },
            { name: "wall", x: 9, y: 0, physics: "none", image: null },
            { name: "wall", x: 9, y: 1, physics: "none", image: null },
            { name: "wall", x: 6, y: 3, physics: "none", image: null },
            { name: "wall", x: 7, y: 3, physics: "none", image: null },
            { name: "wall", x: 8, y: 3, physics: "none", image: null },
            { name: "wall", x: 9, y: 2, physics: "none", image: null },
            { name: "skull", x: 7, y: 5, physics: "none", image: null },
            { name: "lava", x: 21, y: 0, physics: "none", image: null },
            { name: "lava", x: 21, y: 1, physics: "none", image: null },
            { name: "lava", x: 21, y: 2, physics: "none", image: null },
            { name: "lava", x: 21, y: 3, physics: "none", image: null },
            { name: "lava", x: 21, y: 4, physics: "none", image: null },
            { name: "lava", x: 21, y: 5, physics: "none", image: null },
            { name: "lava", x: 21, y: 6, physics: "none", image: null },
            { name: "lava", x: 22, y: 6, physics: "none", image: null },
            { name: "lava", x: 23, y: 6, physics: "none", image: null },
            { name: "lava", x: 24, y: 0, physics: "none", image: null },
            { name: "lava", x: 24, y: 1, physics: "none", image: null },
            { name: "lava", x: 24, y: 2, physics: "none", image: null },
            { name: "lava", x: 24, y: 3, physics: "none", image: null },
            { name: "lava", x: 24, y: 4, physics: "none", image: null },
            { name: "lava", x: 24, y: 5, physics: "none", image: null },
            { name: "lava", x: 24, y: 6, physics: "none", image: null },
            { name: "flag", x: 23, y: 0, physics: "none", image: null },
            { name: "lava_text_attribut", x: 23, y: 3, physics: "push", image: null },
            { name: "is", x: 23, y: 4, physics: "stop", image: null },
            { name: "sink_text", x: 23, y: 5, physics: "push", image: null },
            { name: "water", x: 0, y: 10, physics: "none", image: null },
            { name: "water", x: 1, y: 10, physics: "none", image: null },
            { name: "water", x: 2, y: 10, physics: "none", image: null },
            { name: "water", x: 3, y: 10, physics: "none", image: null },
            { name: "water", x: 4, y: 10, physics: "none", image: null },
            { name: "water", x: 5, y: 10, physics: "none", image: null },
            { name: "water", x: 6, y: 10, physics: "none", image: null },
            { name: "water", x: 7, y: 10, physics: "none", image: null },
            { name: "water", x: 8, y: 10, physics: "none", image: null },
            { name: "water", x: 9, y: 10, physics: "none", image: null },
            { name: "water", x: 10, y: 10, physics: "none", image: null },
            { name: "water", x: 11, y: 10, physics: "none", image: null },
            { name: "water", x: 12, y: 10, physics: "none", image: null },
            { name: "water", x: 13, y: 10, physics: "none", image: null },
            { name: "water", x: 14, y: 10, physics: "none", image: null },
            { name: "water", x: 15, y: 10, physics: "none", image: null },
            { name: "water", x: 16, y: 10, physics: "none", image: null },
            { name: "water", x: 17, y: 10, physics: "none", image: null },
            { name: "water", x: 18, y: 10, physics: "none", image: null },
            { name: "water", x: 19, y: 10, physics: "none", image: null },
            { name: "water", x: 20, y: 10, physics: "none", image: null },
            { name: "water", x: 21, y: 10, physics: "none", image: null },
            { name: "water", x: 22, y: 10, physics: "none", image: null },
            { name: "water", x: 23, y: 10, physics: "none", image: null },
            { name: "water", x: 24, y: 10, physics: "none", image: null },
            { name: "water", x: 24, y: 9, physics: "none", image: null },
            { name: "water", x: 24, y: 8, physics: "none", image: null },
            { name: "water", x: 24, y: 7, physics: "none", image: null },
            {
                name: "water_text_attribut",
                x: 21,
                y: 8,
                physics: "push",
                image: null,
            },
            { name: "is", x: 22, y: 8, physics: "stop", image: null },
            { name: "sink_text", x: 23, y: 8, physics: "push", image: null },
        ];
        // NIVEAU 5

        secondlevelFIVE = [
            {
                name: "baba_text_attribut",
                x: 11,
                y: 11,
                physics: "push",
                image: null,
            },
            { name: "you_text", x: 13, y: 11, physics: "push", image: null },
            { name: "wall_text_attribut", x: 4, y: 11, physics: "push", image: null },
            { name: "push_text", x: 6, y: 11, physics: "push", image: null },
            {
                name: "skull_text_attribut",
                x: 10,
                y: 5,
                physics: "push",
                image: null,
            },
            { name: "is", x: 10, y: 6, physics: "stop", image: null },
            { name: "defeat_text", x: 10, y: 7, physics: "push", image: null },
            { name: "flag", x: 11, y: 7, physics: "none", image: null },
            { name: "skull", x: 13, y: 5, physics: "none", image: null },
            { name: "skull", x: 13, y: 6, physics: "none", image: null },
            { name: "skull", x: 13, y: 7, physics: "none", image: null },
            { name: "skull", x: 13, y: 8, physics: "none", image: null },
            { name: "skull", x: 9, y: 9, physics: "none", image: null },
            { name: "skull", x: 10, y: 9, physics: "none", image: null },
            { name: "skull", x: 11, y: 9, physics: "none", image: null },
            { name: "skull", x: 12, y: 9, physics: "none", image: null },
            { name: "skull", x: 13, y: 9, physics: "none", image: null },
            { name: "skull", x: 9, y: 8, physics: "none", image: null },
            { name: "skull", x: 9, y: 7, physics: "none", image: null },
            { name: "skull", x: 9, y: 6, physics: "none", image: null },
            { name: "skull", x: 9, y: 5, physics: "none", image: null },
            { name: "skull", x: 9, y: 4, physics: "none", image: null },
            { name: "skull", x: 10, y: 4, physics: "none", image: null },
            { name: "skull", x: 11, y: 4, physics: "none", image: null },
            { name: "skull", x: 12, y: 4, physics: "none", image: null },
            { name: "skull", x: 13, y: 4, physics: "none", image: null },
            { name: "wall", x: 4, y: 5, physics: "none", image: null },
            { name: "wall", x: 5, y: 5, physics: "none", image: null },
            { name: "wall", x: 6, y: 5, physics: "none", image: null },
            { name: "is", x: 12, y: 11, physics: "stop", image: null },
            { name: "is", x: 5, y: 11, physics: "stop", image: null },
            { name: "baba", x: 8, y: 7, physics: "you", image: null },
        ];

        // NIVEAU 6

        secondlevelSIX = [
            {
                name: "baba_text_attribut",
                x: 11,
                y: 11,
                physics: "push",
                image: null,
            },
            { name: "you_text", x: 13, y: 11, physics: "push", image: null },
            { name: "wall_text_attribut", x: 4, y: 11, physics: "push", image: null },
            { name: "push_text", x: 6, y: 11, physics: "push", image: null },
            {
                name: "skull_text_attribut",
                x: 10,
                y: 5,
                physics: "push",
                image: null,
            },
            { name: "is", x: 10, y: 6, physics: "stop", image: null },
            { name: "defeat_text", x: 10, y: 7, physics: "push", image: null },
            { name: "flag", x: 11, y: 7, physics: "none", image: null },
            { name: "skull", x: 13, y: 5, physics: "none", image: null },
            { name: "skull", x: 13, y: 6, physics: "none", image: null },
            { name: "skull", x: 13, y: 7, physics: "none", image: null },
            { name: "skull", x: 13, y: 8, physics: "none", image: null },
            { name: "skull", x: 9, y: 9, physics: "none", image: null },
            { name: "skull", x: 10, y: 9, physics: "none", image: null },
            { name: "skull", x: 11, y: 9, physics: "none", image: null },
            { name: "skull", x: 12, y: 9, physics: "none", image: null },
            { name: "skull", x: 13, y: 9, physics: "none", image: null },
            { name: "skull", x: 9, y: 8, physics: "none", image: null },
            { name: "skull", x: 9, y: 7, physics: "none", image: null },
            { name: "skull", x: 9, y: 6, physics: "none", image: null },
            { name: "skull", x: 9, y: 5, physics: "none", image: null },
            { name: "skull", x: 9, y: 4, physics: "none", image: null },
            { name: "skull", x: 10, y: 4, physics: "none", image: null },
            { name: "skull", x: 11, y: 4, physics: "none", image: null },
            { name: "skull", x: 12, y: 4, physics: "none", image: null },
            { name: "skull", x: 13, y: 4, physics: "none", image: null },
            { name: "wall", x: 4, y: 5, physics: "none", image: null },
            { name: "wall", x: 5, y: 5, physics: "none", image: null },
            { name: "wall", x: 6, y: 5, physics: "none", image: null },
            { name: "is", x: 12, y: 11, physics: "stop", image: null },
            { name: "is", x: 5, y: 11, physics: "stop", image: null },
            { name: "baba", x: 8, y: 7, physics: "you", image: null },
        ];
    }

}
