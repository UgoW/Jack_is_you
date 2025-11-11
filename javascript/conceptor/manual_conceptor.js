// Configuration de Phaser
let widthValue = 50 * 25;
let heightValue = 50 * 15;

let config = {
    type: Phaser.AUTO,
    width: widthValue,
    height: heightValue,
    scene: {
        preload: preload,
        create: create
    },
};



// Initit Phaser

let game = new Phaser.Game(config);

// preload game assets
function preload() {
    /*   game.load.spritesheet("baba", "assets/images/pirate_sprite.png", {
      frameWidth: 70,
      frameHeight: 70,
    }); */
    this.load.image("baba", "../../assets/images/Jack.PNG");
    this.load.image("baba_text_attribut", "../../assets/images/Jack-Txt.png");
    this.load.image("defeat_text", "../../assets/images/Defeat.png");
    this.load.image("flag", "../../assets/images/flag_img.PNG");
    this.load.image("flag_text_attribut", "../../assets/images/flag_name.PNG");
    this.load.image("is", "../../assets/images/is.PNG");
    this.load.image("lava", "../../assets/images/lava_img.PNG");
    this.load.image("lava_text_attribut", "../../assets/images/lava_name.PNG");
    this.load.image("push_text", "../../assets/images/push_name.PNG");
    this.load.image("sink_text", "../../assets/images/sink_name.PNG");
    this.load.image("skull", "../../assets/images/skull_img.png");
    this.load.image("skull_text_attribut", "../../assets/images/skull_name.PNG");
    this.load.image("stop_text", "../../assets/images/stop_name.PNG");
    this.load.image("wall", "../../assets/images/wall_img.png");
    this.load.image("wall_text_attribut", "../../assets/images/wall_name.PNG");
    this.load.image("water", "../../assets/images/water_img.PNG");
    this.load.image("water_text_attribut", "../../assets/images/water_name.PNG");
    this.load.image("you_text", "../../assets/images/you.PNG");
    this.load.image("key", "../../assets/imaegs/key.png");
    this.load.image("door", "../../assets/images/Door.png");
    this.load.image("Level", "../../assets/images/levelTxt.png");
    this.load.image("01_level", "../../assets/images/Niveau1.png");
    this.load.image("02_level", "../../assets/images/Niveau2.png");
    this.load.image("03_level", "../../assets/images/Niveau3.png");
    this.load.image("04_level", "../../assets/images/Niveau4.png");
    this.load.image("05_level", "../../assets/images/Niveau5.png");
    this.load.image("06_level", "../../assets/images/Niveau6.png");
    this.load.image("tools", "../../assets/images/tools.png");
    this.load.image("fond0", "../../assets/images/background_assets/fond0.jpeg");
    this.load.image("fond1", "../../assets/images/background_assets/fond1.png");
}



function create() {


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


    // ##############################################################################################################

    var gridSize = tileSize;

    // Création de la grille principale
    mapSecondLevel.forEach(objectInfo => {
        var object = this.add.image(objectInfo.x * gridSize + 200, objectInfo.y * gridSize, objectInfo.name);
        object.setOrigin(0);
        object.setScale(gridSize / object.width);
        objectInfo.image = object;
        object.setInteractive();

        // Activation du "drag and drop" pour chaque objet
        this.input.setDraggable(object);

        // Gestion des événements de "drag and drop" pour chaque objet
        object.on('dragstart', function (pointer, dragX, dragY) {
            this.setTint(0xff0000);
        });

        object.on('dragend', function (pointer, dragX, dragY) {
            this.clearTint();
        });
    });

    // Création de la Sidebar
    var sidebarBackground = this.add.rectangle(0, 0, tileSize * 3, tileSize * 15, 0xf5f5dc);
    sidebarBackground.setOrigin(0);

    sidebarBlocks.forEach(blockInfo => {
        var block = this.add.image(blockInfo.x * gridSize + 100, blockInfo.y * gridSize, blockInfo.name);
        block.setOrigin(0);
        block.setScale(gridSize / block.width);
        block.setInteractive();
        block.id = blockInfo.id; // Nouvelle ligne

        // Activation du "drag and drop" pour chaque bloc de la Sidebar
        this.input.setDraggable(block);

        // Gestion des événements de "drag and drop" pour chaque bloc de la Sidebar
        block.on('dragstart', function (pointer, dragX, dragY) {
            this.setTint(0xff0000);
        });

        block.on('drag', function (pointer, dragX, dragY) {
            // Conversion des coordonnées du drag en coordonnées de la grille
            var gridX = Math.floor(dragX / gridSize);
            var gridY = Math.floor(dragY / gridSize);

            // Calcul de la position réelle du bloc en fonction des coordonnées de la grille
            this.x = gridX * gridSize + 100;
            this.y = gridY * gridSize;

            // Récupération du nom du bloc et des coordonnées actuelles du bloc
            var blockName = blockInfo.id;
            var currentCoords = { x: gridX, y: gridY };

            // Appel de la fonction pour traiter les informations du bloc
            processBlockMovement(blockName, currentCoords);
        });


        block.on('dragend', function (pointer, dragX, dragY) {
            this.clearTint();

            // Vérification si le bloc a quitté la Sidebar
            if (this.x >= 200) {
                // Récupération du nom du bloc
                var blockName = blockInfo.id;

                // Appel de la fonction pour traiter le bloc qui a quitté la Sidebar
                processBlockLeftSidebar(blockName);
            }

        });
        sidebarBlocks.push({ name: blockInfo.name, x: blockInfo.x, y: blockInfo.y, image: block });
    });
    var saveButton = this.add.text(config.width - 20, 20, 'Save', { fontFamily: 'Arial', fontSize: '24px', fill: '#ffffff' });
    saveButton.setOrigin(1, 0);
    saveButton.setInteractive();
    saveButton.on('pointerup', saveMapData);
    saveButton.setDepth(1);
}





function processObjectMovement(objectName, currentCoords) {
    var sidebarObjectIndex = sidebarBlocks.findIndex(block => block.id === objectName && block.x === currentCoords.x && block.y === currentCoords.y);
    if (sidebarObjectIndex !== -1) {
        var sidebarObject = sidebarBlocks[sidebarObjectIndex];

        // Suppression de l'objet de la Sidebar
        sidebarBlocks.splice(sidebarObjectIndex, 1);

        // Création d'une copie de l'objet pour l'ajouter à la carte principale
        var mapObject = Object.assign({}, sidebarObject);

        // Ajout de l'objet à la carte principale
        mapSecondLevel.push(mapObject);

        // Mise à jour des coordonnées de l'objet dans la carte principale
        mapObject.x = currentCoords.x;
        mapObject.y = currentCoords.y;

        // Mise à jour des coordonnées de l'objet dans l'image
        mapObject.image.x = currentCoords.x * gridSize + 200;
        mapObject.image.y = currentCoords.y * gridSize;
    }
}


var detectedBlocks = [];

function processBlockMovement(blockName, currentCoords) {
    // Recherche du bloc correspondant dans la carte principale

    var mapBlockIndex = mapSecondLevel.findIndex(block => block.id === blockName);

    if (mapBlockIndex !== -1) {
        var mapBlock = mapSecondLevel[mapBlockIndex];

        // Mise à jour des coordonnées du bloc dans la Sidebar
        mapBlock.x = currentCoords.x;
        mapBlock.y = currentCoords.y;

        // Suppression du bloc de la carte principale
        mapSecondLevel.splice(mapBlockIndex, 1);

        // Ajout du bloc à la Sidebar
        sidebarBlocks.push(mapBlock);

        console.log("Le bloc", blockName, "a été déplacé aux coordonnées", currentCoords);

        // Ajout du nom du bloc au tableau des blocs détectés
        if (!detectedBlocks.includes(blockName)) {
            detectedBlocks.push(blockName);
        }
    }

    // Mise à jour des coordonnées de l'objet dans la Sidebar
    var sidebarBlockIndex = sidebarBlocks.findIndex(block => block.id === blockName);
    if (sidebarBlockIndex !== -1) {
        var sidebarBlock = sidebarBlocks[sidebarBlockIndex];
        sidebarBlock.x = currentCoords.x - 2;
        sidebarBlock.y = currentCoords.y;
        if (sidebarBlock.image) {
            sidebarBlock.image.x = currentCoords.x * tileSize + 200;
            sidebarBlock.image.y = currentCoords.y * tileSize;
        }
    }

}


function updateMapData() {
    // Mise à jour des données des blocs dans la carte principale
    mapSecondLevel.forEach(objectInfo => {
        var correspondingSidebarBlockIndex = sidebarBlocks.findIndex(block => block.id === objectInfo.name);
        if (correspondingSidebarBlockIndex !== -1) {
            var correspondingSidebarBlock = sidebarBlocks[correspondingSidebarBlockIndex];
            correspondingSidebarBlock.x = objectInfo.x;
            correspondingSidebarBlock.y = objectInfo.y;
        }
    });
}

function processBlockLeftSidebar(blockName) {
    var blockIndex = detectedBlocks.indexOf(blockName);
    if (blockIndex !== -1) {
        detectedBlocks.splice(blockIndex, 1);
    }
    // Recherche du bloc correspondant dans la Sidebar
    var sidebarBlockIndex = sidebarBlocks.findIndex(block => block.id === blockName); // Remplacez block.name par block.id

    if (sidebarBlockIndex !== -1) {
        var sidebarBlock = sidebarBlocks[sidebarBlockIndex];

        // Suppression du bloc de la Sidebar
        sidebarBlocks.splice(sidebarBlockIndex, 1);

        // Ajout du bloc à mapSecondLevel
        mapSecondLevel.push(sidebarBlock);

        console.log("Le bloc", blockName, "a quitté la Sidebar et a été ajouté à mapSecondLevel.");
    }
}



function saveMapData() {
    var IS = mapSecondLevel.filter(block => block.name === 'is');
    // récupérer les données du tableau "is"
    var isData = IS.map(block => ({ id: block.name, x: block.x, y: block.y }));
    var neighbors = [];

    // Parcourir chaque élément "is"
    isData.forEach(isBlock => {
        var x = isBlock.x;
        var y = isBlock.y;

        // Vérifier le voisin du haut
        var topNeighbor = mapSecondLevel.find(block => block.x === x && block.y === y - 1);
        if (topNeighbor) {
            neighbors.push({ is: isBlock, direction: 'top', block: topNeighbor });
        }

        // Vérifier le voisin du bas
        var bottomNeighbor = mapSecondLevel.find(block => block.x === x && block.y === y + 1);
        if (bottomNeighbor) {
            neighbors.push({ is: isBlock, direction: 'bottom', block: bottomNeighbor });
        }

        // Vérifier le voisin de gauche
        var leftNeighbor = mapSecondLevel.find(block => block.x === x - 1 && block.y === y);
        if (leftNeighbor) {
            neighbors.push({ is: isBlock, direction: 'left', block: leftNeighbor });
        }

        // Vérifier le voisin de droite
        var rightNeighbor = mapSecondLevel.find(block => block.x === x + 1 && block.y === y);
        if (rightNeighbor) {
            neighbors.push({ is: isBlock, direction: 'right', block: rightNeighbor });
        }
    });

    // Tableau pour stocker les voisins gauche et droite de chaque bloc "is"
    var voisinsIs = [];

    // Parcourir chaque élément "is"
    isData.forEach(isBlock => {
        var isId = isBlock.id;
        var voisinGauche = null;  // Garder une seule valeur pour le voisin gauche
        var voisinDroite = null;

        // Parcourir chaque voisin
        neighbors.forEach(neighbor => {
            // Récupérer les voisins droites et gauche de is (en fonction de la direction)
            if (neighbor.is === isBlock && neighbor.direction === 'left') {
                voisinGauche = neighbor.block.name.split("_")[0];
            }
            if (neighbor.is === isBlock && neighbor.direction === 'right') {
                voisinDroite = neighbor.block.name.split("_")[0];
            }
        });

        voisinsIs.push({ isId: isId, voisinGauche: voisinGauche, voisinDroite: voisinDroite });
    });

    console.log(voisinsIs);
    voisinsIs.forEach(voisin => {
        mapSecondLevel.forEach(block => {
            if (voisin.voisinGauche === block.name) {
                block.physics = voisin.voisinDroite;
            }
        });
    });

    // Vérification de la présence des blocs "baba" et "flag"
    var babaPresent = false;
    var flagPresent = false;

    mapSecondLevel.forEach(block => {
        if (block.name === "baba") {
            babaPresent = true;
        }
        if (block.name === "flag") {
            flagPresent = true;
        }
    });

    // Sauvegarde de la carte uniquement si les blocs "baba" et "flag" sont présents
    if (babaPresent && flagPresent) {
        var mapData = JSON.stringify(mapSecondLevel.map(({ id, name, x, y, physics }) => ({ name, x, y, physics })));

        // Création d'un élément <a> pour le téléchargement du fichier
        var downloadLink = document.createElement('a');
        downloadLink.setAttribute('href', 'data:text/json;charset=utf-8,' + encodeURIComponent(mapData));
        downloadLink.setAttribute('download', 'mapData.json');

        // Ajout de l'élément <a> à la page
        document.body.appendChild(downloadLink);

        // Clic automatique sur le lien de téléchargement
        downloadLink.click();

        // Suppression de l'élément <a> de la page
        document.body.removeChild(downloadLink);

        alert("Les données de la carte ont été enregistrées dans le fichier mapData.json.");
        // Envoi des données vers la page PHP
        fetch('conceptor.php', {
            method: 'POST',
            body: mapData
        })
        .then(response => response.text())
        .then(message => console.log(message))
        .catch(error => console.error(error));


    } else {
        alert("La carte ne peut pas être sauvegardée car les blocs 'jack' et 'flag' ne sont pas présents.");
    }



}

