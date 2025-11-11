// File: game.js

let unlocked = false;
let keybinds = {
    Left: "ArrowLeft",
    Right: "ArrowRight",
    Up: "ArrowUp",
    Down: "ArrowDown",
};
// Créer une instance de l'objet XMLHttpRequest

/**
 * Moves an object in the specified direction.
 * @param {object} objet - The object to move.
 * @param {string} direction - The direction to move the object in ('ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown').
 */
function moveObject(objet, direction) {
    let newX = objet.x;
    let newY = objet.y;
    switch (direction) {
        case keybinds.Left:
            newX -= 1;
            break;
        case keybinds.Right:
            newX += 1;
            break;
        case keybinds.Up:
            newY -= 1;
            break;
        case keybinds.Down:
            newY += 1;
            break;
    }
    if (isValidMove(newX, newY)) {
        const blockCollision = getBlockCollision(newX, newY);
        const blockStop = getBlockStop(newX, newY);
        const blockSink = getBlockSink(newX, newY);
        const blockKey = getBlockKey(newX, newY);
        const blockDefeat = getBlockDefeat(newX, newY);
        if (blockStop) {
            return;
        }
        if (blockSink) {
            objet.x = newX;
            objet.y = newY;
            objet.image.setPosition(objet.x * tileSize, objet.y * tileSize);
            blockSink.image.destroy();
            listeObjets.splice(listeObjets.indexOf(blockSink), 1);
            objet.image.destroy();
            listeObjets.splice(listeObjets.indexOf(objet), 1);
            return;
        }
        if (blockKey) {
            if (objet.physics === "you") {
                return;
            } else {
                objet.x = newX;
                objet.y = newY;
                objet.image.setPosition(objet.x * tileSize, objet.y * tileSize);
                objet.image.destroy();
                listeObjets.splice(listeObjets.indexOf(objet), 1);
                blockKey.image.destroy();
                listeObjets.splice(listeObjets.indexOf(blockKey), 1);
                Intro_wrapper.style.display = "none";
                createLoaderScreen();

                if (unlocked === false) {
                    unlocked = true;
                    NextMap = authOjects;
                    NewMap = true;
                } else {
                    unlocked = false;
                    box_title.innerHTML = "REGISTER !";
                    login_container.style.top = "40vh";
                    register_text.style.display = "none";
                    button_backward.style.display = "block";
                    button_backward.addEventListener("click", function () {
                        box_title.innerHTML = "LOGIN !";
                        register_text.style.display = "block";
                        button_backward.style.display = "none";
                        login_container.style.top = "50vh";
                        unlocked = true;
                    });
                }
                return;
            }
        }
        if (blockDefeat && objet.physics === "you") {
            //setTimeout(createDefeatScreen, 100);
            objet.x = newX;
            objet.y = newY;
            objet.image.setPosition(objet.x * tileSize, objet.y * tileSize);
            objet.image.destroy();
            listeObjets.splice(listeObjets.indexOf(objet), 1);
            return;
        }
        if (blockCollision) {
            moveObject(blockCollision, direction);
            if (blockCollision.x !== newX || blockCollision.y !== newY) {
                objet.x = newX;
                objet.y = newY;
                objet.image.setPosition(objet.x * tileSize, objet.y * tileSize);
            }
        } else {
            objet.x = newX;
            objet.y = newY;
            objet.image.setPosition(objet.x * tileSize, objet.y * tileSize);
        }
    }
}

/**
 * Checks if the move to the specified coordinates is valid.
 * @param {number} x - The x-coordinate of the move.
 * @param {number} y - The y-coordinate of the move.
 * @returns {boolean} - True if the move is valid, False otherwise.
 */
function isValidMove(x, y) {
    return x >= 0 && x < map[0].length && y >= 0 && y < map.length;
}

/**
 * Retrieves the block with 'push' physics at the specified coordinates.
 * @param {number} x - The x-coordinate to check.
 * @param {number} y - The y-coordinate to check.
 * @returns {object|null} - The block object with 'push' physics or null if not found.
 */
function getBlockCollision(x, y) {
    return listeObjets.find(
        (objet) => objet.x === x && objet.y === y && objet.physics === "push"
    );
}
/**
 * Retrieves the block with 'stop' physics at the specified coordinates.
 * @param {number} x - The x-coordinate to check.
 * @param {number} y - The y-coordinate to check.
 * @returns {object|null} - The block object with 'stop' physics or null if not found.
 */
function getBlockStop(x, y) {
    return listeObjets.find(
        (objet) => objet.x === x && objet.y === y && objet.physics === "stop"
    );
}
/**
 * Retrieves the block with 'sink' physics at the specified coordinates.
 * @param {number} x - The x-coordinate to check.
 * @param {number} y - The y-coordinate to check.
 * @returns {object|null} - The block object with 'sink' physics or null if not found.
 */
function getBlockSink(x, y) {
    return listeObjets.find(
        (objet) => objet.x === x && objet.y === y && objet.physics === "sink"
    );
}
/**
 * Retrieves the block with 'defeat' physics at the specified coordinates.
 * @param {number} x - The x-coordinate to check.
 * @param {number} y - The y-coordinate to check.
 * @returns {object|null} - The block object with 'defeat' physics or null if not found.
 */
function getBlockDefeat(x, y) {
    return listeObjets.find(
        (objet) => objet.x === x && objet.y === y && objet.physics === "defeat"
    );
}
/**
 * Retrieves the block with 'win' physics at the specified coordinates.
 * @param {number} x - The x-coordinate to check.
 * @param {number} y - The y-coordinate to check.
 * @returns {object|null} - The block object with 'win' physics or null if not found.
 */
function getBlockWin(x, y) {
    return listeObjets.find(
        (objet) => objet.x === x && objet.y === y && objet.physics === "win"
    );
}
/**
 * Retrieves the block with 'unlock' physics at the specified coordinates.
 * @param {number} x - The x-coordinate to check.
 * @param {number} y - The y-coordinate to check.
 * @returns {object|null} - The block object with 'unlock' physics or null if not found.
 */
function getBlockKey(x, y) {
    return listeObjets.find(
        (objet) => objet.x === x && objet.y === y && objet.physics === "unlock"
    );
}
/**
 * Detects 'is' conditions and attributes properties accordingly.
 */
function detectIs() {
    for (const objet of listeObjets) {
        if (objet.name.split("_")[2] === "attribut") {
            const attribut = objet.name.split("_")[0];
            const xRightIs = objet.x + 1;
            const yRightIs = objet.y;
            const xRightPropriete = objet.x + 2;
            const yRightPropriete = objet.y;
            const xBottomIs = objet.x;
            const yBottomIs = objet.y + 1;
            const xBottomPropriete = objet.x;
            const yBottomPropriete = objet.y + 2;
            const rightIs = listeObjets.find(
                (objet) =>
                    objet.x === xRightIs && objet.y === yRightIs && objet.name === "is"
            );
            const rightPropriete = listeObjets.find(
                (objet) => objet.x === xRightPropriete && objet.y === yRightPropriete
            );
            const bottomIs = listeObjets.find(
                (objet) =>
                    objet.x === xBottomIs && objet.y === yBottomIs && objet.name === "is"
            );
            const bottomPropriete = listeObjets.find(
                (objet) =>
                    objet.x === xBottomPropriete &&
                    objet.y === yBottomPropriete &&
                    objet.name.split("_")[1] === "text"
            );
            if (
                (rightIs == null || rightPropriete == null) &&
                bottomIs != null &&
                bottomPropriete != null
            ) {
                switch (bottomPropriete.name.split("_")[2]) {
                    case undefined:
                        attributeProperty(
                            attribut,
                            bottomPropriete.name.split("_")[0],
                            listeObjets
                        );
                        break;
                    case "attribut":
                        attributeAttribut(
                            attribut,
                            bottomPropriete.name.split("_")[0],
                            listeObjets
                        );
                        break;
                }
            } else if (
                (bottomIs == null || bottomPropriete == null) &&
                rightIs != null &&
                rightPropriete != null
            ) {
                switch (rightPropriete.name.split("_")[2]) {
                    case undefined:
                        attributeProperty(
                            attribut,
                            rightPropriete.name.split("_")[0],
                            listeObjets
                        );
                        break;
                    case "attribut":
                        attributeAttribut(
                            attribut,
                            rightPropriete.name.split("_")[0],
                            listeObjets
                        );
                        break;
                }
            } else if (
                (!rightIs || !rightPropriete) &&
                (!bottomIs || !bottomPropriete)
            ) {
                attributeProperty(attribut, "none", listeObjets);
            }
        }
    }
}
/**
 * Assigns a property to an attribute in the object list.
 * @param {string} attribut - The attribute name.
 * @param {string} propriete - The property name.
 * @param {array} liste - The object list.
 */
function attributeProperty(attribut, propriete, liste) {
    for (let i in liste) {
        if (liste[i].name === attribut) {
            liste[i].physics = propriete;
        }
    }
}
/**
 * Assigns a new attribute name to an existing attribute in the object list.
 * @param {string} attribut1 - The existing attribute name.
 * @param {string} attribut2 - The new attribute name.
 * @param {array} liste - The object list.
 */
function attributeAttribut(attribut1, attribut2, liste) {
    for (let i in liste) {
        if (liste[i].name === attribut1) {
            liste[i].name = attribut2;
            liste[i].image.setTexture(attribut2);
        }
    }
}
/**
 * Detects if the win condition is met and creates the win screen.
 */

function detectWin() {
    let win = listeObjets.find((objet) => objet.name === "flag");
    for (let i in listeObjets) {
        if (
            listeObjets[i].physics === "you" &&
            listeObjets[i].x === win.x &&
            listeObjets[i].y === win.y
        ) {
            setTimeout(function () {
                createWinScreen();
                NewMap = true;
                levelMenu = secondLevelMenu;
                NextMap = levelMenu;
                backward(level_wrapper, menu_wrapper, levelMenu);
            }, 100);
        }
    }
}

let defeat = false;

function detectDefeat() {


    let you = false;
    for (let i in listeObjets) {
        if (listeObjets[i].physics === "you") {
            you = true;
        }
    }
    if (!you) {
        defeat = true;
        setTimeout(createDefeatScreen, 100);
    }
}
// Fonction qui détecte si le joueur est sur un niveau et le charge
let actualLevel = 0;

function detectLevel() {
    const levelMap = {
        "01": levelONE,
        "02": levelTWO,
        "03": levelTHREE,
        "04": levelFOUR,
        "05": levelFIVE,
        "06": levelSIX,
    };


    for (let i in listeObjets) {
        const obj = listeObjets[i];
        if (obj.name.split("_")[1] === "level" && obj.x === 13 && obj.y === 7) {
            button_backward.style.display = "none";
            const niveau = obj.name.split("_")[0];
            if (levelMap.hasOwnProperty(niveau)) {
                isFlag = true;
                NextMap = levelMap[niveau];
                NewMap = true;
                actualLevel = parseInt(niveau);
                console.log(actualLevel);
            }
        }
    }

    if (!NewMap) {
        NextMap = levelMenu;
        
    }
}
