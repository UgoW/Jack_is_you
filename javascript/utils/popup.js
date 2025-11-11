/**
 * Creates the loader screen.
 */
function createLoaderScreen() {
  loader_wrapper = createElements(
    loader_wrapper,
    "div",
    "wrapper",
    "wrapper",
    document.body,
    ""
  );

  loader_elements = createElements(
    loader_elements,
    "div",
    "loader-elements",
    "loader-elements",
    loader_wrapper,
    ""
  );

  loader_text = createElements(
    loader_text,
    "h1",
    "loader-text",
    "loader-text",
    loader_elements,
    "LOADING..."
  );

  loader_bar = createElements(
    loader_bar,
    "div",
    "loader-bar",
    "loader-bar",
    loader_elements,
    ""
  );

  loader_bar_progress = createElements(
    loader_bar_progress,
    "div",
    "loader-bar-progress",
    "loader-bar-progress",
    loader_bar,
    ""
  );

  setTimeout(function () {
    loader_wrapper.style.display = "none";
  }, 1000);
}

/**
 * Creates the win screen.
 */
function createWinScreen() {
  let win_wrapper = document.createElement("div");
  win_wrapper.className = "wrapper";
  document.body.append(win_wrapper);
  let win_name = document.createElement("h1");
  win_name.className = "page-title";
  win_wrapper.append(win_name);
  win_name.innerHTML = "CONGRATULATIONS !";
  setTimeout(function () {
    win_wrapper.style.display = "none";
  }, 1500);
}

/**
 * Creates the win screen.
 */
function createDefeatScreen() {
  defeat_wrapper = createElements(
    defeat_wrapper,
    "div",
    "wrapper",
    "wrapper",
    document.body,
    ""
  );

  defeat_name = createElements(
    defeat_name,
    "h1",
    "page-title",
    "page-title",
    defeat_wrapper,
    "GAME OVER !"
  );

  button_restart = createElements(
    button_restart,
    "button",
    "game-button",
    "button-restart",
    defeat_wrapper,
    "RETRY ?"
  );

  button_restart.addEventListener("click", function () {
    defeat_wrapper.style.display = "none";
    retry(actualLevel);
  });
}
