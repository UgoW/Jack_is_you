let box_title,
  user_input,
  password_input,
  submit_button,
  big_title,
  main_container,
  login_container,
  canvas,
  Intro_wrapper,
  loader_wrapper,
  loader_elements,
  level_wrapper,
  loader_text,
  loader_bar,
  loader_bar_progress,
  logout_button,
  page_title,
  keybinding_wrapper,
  keybinding_refresh,
  keybinding_wrapper_up,
  keybinding_wrapper_down,
  keybinding_left,
  keybinding_left_text,
  keybinding_right,
  keybinding_right_text,
  keybinding_up,
  keybinding_up_text,
  keybinding_down,
  keybinding_down_text,
  register_text,
  menu_wrapper,
  CreateLevel_text,
  menu_title,
  button_creator,
  button_play,
  button_quit,
  defeat_wrapper,
  button_restart,
  defeat_name,
  option_wrapper,
  option_keybinding,
  button_backward,
  option_title,
  text_alert,
  option_volume,
  button_option;

button_backward = createElements(
  button_backward,
  "button",
  "backward-button",
  "button-backward",
  document.body,
  "BACK"
);


function createElements(element_name, type, class_name, id_name, parent, text) {
    element_name = document.createElement(type);
    element_name.className = class_name;
    element_name.id = id_name;
    element_name.innerHTML = text;
    parent.append(element_name);

    return element_name;
}


function createLogin() {
  login_container = createElements(
    login_container,
    "div",
    "any",
    "login-container",
    main_container,
    ""
  );
  login_container.style.display = "none";

  box_title = createElements(
    box_title,
    "h2",
    "game-title",
    "box-title",
    login_container,
    "LOGIN"
  );

  text_alert = createElements(
    text_alert,
    "p",
    "any",
    "text-alert",
    login_container,
    ""
  );

  // Créer un input pour le nom d'utilisateur
  user_input = createElements(
    user_input,
    "input",
    "custom-input",
    "user-input",
    login_container,
    ""
  );
  user_input.type = "text";
  user_input.placeholder = "email";

  // Créer un input pour le mot de passe utilisateur
  password_input = createElements(
    password_input,
    "input",
    "custom-input",
    "password-input",
    login_container,
    ""
  );
  password_input.type = "password";
  password_input.placeholder = "password";

  // Créer un bouton de soumission

  submit_button = createElements(
    submit_button,
    "button",
    "custom-input",
    "submit-button",
    login_container,
    "SUBMIT"
  );
  submit_button.addEventListener("click", login);

  register_text = createElements(
    register_text,
    "p",
    "any",
    "register-text",
    login_container,
    "NOT REGISTERED YET ...?"
  );
}

function createIntro() {
  Intro_wrapper = document.createElement("div");
  Intro_wrapper.className = "wrapper";
  document.body.append(Intro_wrapper);

  page_title = createElements(
    page_title,
    "h1",
    "page-title", // à revoir les id et class des textes
    "page-title",
    Intro_wrapper,
    "JACK IS YOU..."
  );

  let small_name = document.createElement("h2");
  small_name.className = "small-name";
  small_name.innerHTML = "Press space to start";
  Intro_wrapper.append(small_name);

  document.body.addEventListener("keydown", function (event) {
    if (event.keyCode === 32) {
      Intro_wrapper.style.background = "transparent";
      small_name.style.display = "none";
    }
  });
  listeObjets = firstScene;
}

function createKeybinding() {
  keybinding_wrapper = createElements(
    keybinding_wrapper,
    "div",
    "keybinding-wrapper",
    "keybinding-wrapper",
    option_wrapper,
    ""
  );

  keybinding_wrapper.style.display = "none";

  keybinding_wrapper_up = createElements(
    keybinding_wrapper_up,
    "div",
    "keybinding-wrapper-up",
    "keybinding-wrapper",
    keybinding_wrapper,
    ""
  );

  keybinding_wrapper_down = createElements(
    keybinding_wrapper_down,
    "div",
    "keybinding-wrapper-down",
    "keybinding-wrapper",
    keybinding_wrapper,
    ""
  );

  keybinding_up = createElements(
    keybinding_up,
    "button",
    "keybinding-button",
    "keybinding-up",
    keybinding_wrapper_up,
    ""
  );

  keybinding_up_text = createElements(
    keybinding_up_text,
    "p",
    "keybinding-text",
    "keybinding-up-text",
    keybinding_up,
    "Z"
  );

  keybinding_left = createElements(
    keybinding_left,
    "button",
    "keybinding-button",
    "keybinding-left",
    keybinding_wrapper_down,
    ""
  );

  keybinding_left_text = createElements(
    keybinding_left_text,
    "p",
    "keybinding-text",
    "keybinding-left-text",
    keybinding_left,
    "Q"
  );

  keybinding_down = createElements(
    keybinding_down,
    "button",
    "keybinding-button",
    "keybinding-down",
    keybinding_wrapper_down,
    ""
  );

  keybinding_down_text = createElements(
    keybinding_down_text,
    "p",
    "keybinding-text",
    "keybinding-down-text",
    keybinding_down,
    "S"
  );

  keybinding_right = createElements(
    keybinding_right,
    "button",
    "keybinding-button",
    "keybinding-right",
    keybinding_wrapper_down,
    ""
  );

  keybinding_right_text = createElements(
    keybinding_right_text,
    "p",
    "keybinding-text",
    "keybinding-right-text",
    keybinding_right,
    "D"
  );

  let keybindChangeInProgress = false;

  function bindKeydownEvent(buttonElement, textElement, keyProperty) {
    buttonElement.addEventListener("click", function () {
      if (keybindChangeInProgress) {
        return; // Sortir si un changement est déjà en cours
      }

      keybindChangeInProgress = true;
      textElement.innerHTML = "PRESS A KEY";

      // Stockez la fonction de gestionnaire d'événement dans une variable
      function keydownHandler(event) {
        textElement.innerHTML = event.key.toUpperCase();
        keybinds[keyProperty] = event.key;
        console.log(keybinds);
        document.removeEventListener("keydown", keydownHandler); // Utilisez la variable du gestionnaire d'événement
        keybindChangeInProgress = false; // Réinitialiser la variable d'état du changement
      }

      document.addEventListener("keydown", keydownHandler); // Utilisez la variable du gestionnaire d'événement
    });
  }

  // Utilisation de la fonction bindKeydownEvent pour chaque élément de liaison des touches
  bindKeydownEvent(keybinding_up, keybinding_up_text, "Up");
  bindKeydownEvent(keybinding_left, keybinding_left_text, "Left");
  bindKeydownEvent(keybinding_down, keybinding_down_text, "Down");
  bindKeydownEvent(keybinding_right, keybinding_right_text, "Right");

  keybinding_refresh = createElements(
    keybinding_refresh,
    "button",
    "refresh-button",
    "keybinding-refresh",
    keybinding_wrapper,
    "PLEASE REFRESH"
  );

  keybinding_refresh.addEventListener("click", function () {
    location.reload();
  });
}

function createOption() {
  createLoaderScreen();
  option_wrapper = createElements(
    option_wrapper,
    "div",
    "option-wrapper",
    "option-wrapper",
    main_container,
    ""
  );

  option_title = createElements(
    page_title,
    "h1",
    "page-title", // à revoir les id et class des textes
    "page-title",
    option_wrapper,
    "OPTIONS"
  );

  option_volume = createElements(
    option_wrapper,
    "input",
    "volume-slider",
    "volume-slider",
    option_wrapper,
    ""
  );
  Object.assign(option_volume, {
    type: "range",
    min: "0",
    max: "1",
    step: "0.1",
    value: music.volume,
  });

  // Écouteur d'événement pour mettre à jour le volume de la musique en fonction du slider
  option_volume.addEventListener("input", function () {
    music.volume = parseFloat(option_volume.value);
  });

  option_keybinding = createElements(
    option_keybinding,
    "button",
    "menu-button",
    "button-newgame",
    option_wrapper,
    "KEYBINDING"
  );

  createKeybinding();

  let count = 0;
  option_keybinding.addEventListener("click", function () {
    if (count % 2 === 0) {
      keybinding_wrapper.style.display = "flex";
    } else {
      keybinding_wrapper.style.display = "none";
    }
    count++;
  });
}

function createLevelMenu() {
  createLoaderScreen();
  level_wrapper = createElements(
    level_wrapper,
    "div",
    "level-wrapper",
    "level-wrapper",
    main_container,
    ""
  );
}

function createMenu() {
  button_backward = createElements(
    button_backward,
    "button",
    "backward-button",
    "button-backward",
    main_container,
    "BACK"
  );

  menu_wrapper = createElements(
    menu_wrapper,
    "div",
    "menu-wrapper",
    "menu-wrapper",
    main_container,
    ""
  );

  page_title = createElements(
    page_title,
    "h1",
    "page-title", // à revoir les id et class des textes
    "page-title",
    menu_wrapper,
    "JACK IS YOU !"
  );

  button_play = createElements(
    button_play,
    "button",
    "menu-button",
    "button-play",
    menu_wrapper,
    "PLAY"
  );

  button_creator = createElements(
    button_creator,
    "button",
    "menu-button",
    "button-creator",
    menu_wrapper,
    "CREATOR"
  );

  button_option = createElements(
    button_option,
    "button",
    "menu-button",
    "button-option",
    menu_wrapper,
    "OPTIONS"
  );

  button_quit = createElements(
    button_quit,
    "button",
    "menu-button",
    "button-quit",
    menu_wrapper,
    "QUIT"
  );

  button_option.addEventListener("click", function () {
    menu_wrapper.style.display = "none";
    createOption();
    backward(option_wrapper, menu_wrapper);
  });

  button_creator.addEventListener("click", function () {
    location.href = "https://scoolae.com/projet/jackisyou/javascript/conceptor/conceptor.php"
    });


  button_play.addEventListener("click", function () {
    menu_wrapper.style.display = "none";
    CreateLevel_text.style.display = "none";
    createLevelMenu();

    NextMap = levelMenu;
    NewMap = true;
    backward(level_wrapper, menu_wrapper, levelMenu);
  });

  button_quit.addEventListener("click", function () {
    CreateLevel_text.style.display = "none";
    menu_wrapper.style.display = "none";
    logout();
  });

  CreateLevel_text = createElements(
    CreateLevel_text,
    "p",
    "any",
    "creator-text",
    menu_wrapper,
    "CREATION..."
  );
}

function backward(actualPage, nextPage, nextElements) {
  button_backward.style.display = "block";
  button_backward.addEventListener("click", function () {
    nextPage.style.display = "flex";
    actualPage.style.display = "none";
    button_backward.style.display = "none";
    CreateLevel_text.style.display = "block";

    if (nextElements === levelMenu) {
      NextMap = Menu;
      NewMap = true;
    }
  });
}
