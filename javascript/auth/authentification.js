// File: auth.js

/**
 * Registers a new user by sending a POST request to the registration API endpoint.
 * If successful, starts a session for the user.
 */
function register() {
    fetch("https://scoolae.com/projet/jackisyou/api/signin/signin.php", {
        headers: {
            "Content-Type": "application/json",
        },
        method: "POST",
        body: JSON.stringify({
            login: user_input.value,
            password: password_input.value,
        }),
    }).then((resp) => {
        resp.json().then((data) => {
            if (data === "PASSWORD") {
                text_alert.innerHTML = "NOT SECURE ENOUGH !";
                text_alert.style.animation = "shake 0.2s";
            } else if (data === "LOGIN") {
                text_alert.innerHTML = "Username already taken !";
                text_alert.style.animation = "shake 0.2s";
            } else {
                text_alert.innerHTML = "";
                startSession();
                login_container.style.display = "none";
                createMenu();
                console.log("Logged in as" + " " + user_input.value);
                NextMap = Menu;
                NewMap = true;
            }
        });
    });
}

// variables
let ClearPage;
let NextMap;
let NewMap = false;

/**
 * Logs in a user by sending a POST request to the login API endpoint.
 * If successful, starts a session for the user.
 */
function login() {
    fetch("https://scoolae.com/projet/jackisyou/api/login/login.php", {
        headers: {
            "Content-Type": "application/json",
        },
        method: "POST",
        body: JSON.stringify({
            login: user_input.value,
            password: password_input.value,
        }),
    }).then((resp) => {
        console.log(resp);
        resp.json().then((data) => {
            if (data === "EMPTY") {
                text_alert.innerHTML = "Please fill all the fields";
            }
            if (data === "NOT FOUND") {
                text_alert.innerHTML = "Wrong username or password";
                text_alert.style.animation = "shake 0.2s";
                setTimeout(() => {
                    text_alert.style.animation = "";
                }, 500);
            } else {
                text_alert.innerHTML = "";
                createLoaderScreen();
                login_container.style.display = "none";
                startSession();
                createMenu();
                NextMap = Menu;
                NewMap = true;
                user_input.value = "";
                password_input.value = "";
            }
        });
    });
}

/**
 * Starts a session for the logged-in user by storing session data in sessionStorage.
 */
function startSession() {
    sessionStorage.setItem("isLoggedIn", "true");
    sessionStorage.setItem("UserId", user_input.value);
}

/**
 * Checks if a session is active for the current user.
 * @returns {boolean} - True if a session is active, False otherwise.
 */
function isSessionActive() {
    let isLoggedIn = sessionStorage.getItem("isLoggedIn");
    return isLoggedIn === "true";
}

/**
 * Closes the current session by removing session data from sessionStorage.
 */
function closeSession() {
    sessionStorage.removeItem("isLoggedIn");
    sessionStorage.removeItem("UserId");
    sessionStorage.clear();
    return true;
}

function retry(actualLevel) {
    switch (actualLevel) {
        case 1:
            levelONE = secondlevelONE;
            NextMap = levelONE;
            NewMap = true;
            break;
        case 2:

            NewMap = true;
            console.log
            levelTWO = secondlevelTWO;
            NextMap = levelTWO;

            break;
        case 3:
            NewMap = true;
            NextMap = levelTHREE;
            break;
        case 4:
            levelFOUR = secondlevelFOUR;
            NextMap = levelFOUR;
            NewMap = true;
            break;
        case 5:
            NextMap = levelFIVE;
            NewMap = true;
            break;
        case 6:
            NextMap = levelSIX;
            NewMap = true;
            break;
        default:
            levelMenu = secondLevelMenu;
            NextMap = levelMenu;
            NewMap = true;
            break;
    }
}

function logout() {
    closeSession();
    NextMap = authOjects;
    NewMap = true;
    login_container.style.display = "flex";
    unlocked = true;
}



