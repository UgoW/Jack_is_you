<?php

require_once("../functions.php");
require_once("../connexion.php");
require_once("../cors.php");

$_POST = json_decode(file_get_contents('php://input'), true);



if (isset($_POST["login"]) && isset($_POST["password"])) {
  $loginErr = $passwordErr = "";
  if ($_POST["login"] == "") {
    $loginErr = "Vous devez entrer un email";
  }

  $login = $_POST["login"];
  $loginErr = VerifUser($login);
  if ($_POST["password"] == "") {
    $passwordErr = "Vous devez entrer un mot de passe";
  }
  $password = $_POST["password"];
  if (!checkPassword($password) && $passwordErr == "") {
    $passwordErr = "Votre mot de passe n'est pas assez sécurisé";
  }

  if ($loginErr == "" && $passwordErr == "") {
    $connexion = createConnexion();
    if (!$connexion) {
      echo "Erreur de connexion" . mysqli_connect_errno();
      die();
    }
    $password = hash("sha512", $password);

    $login = mysqli_real_escape_string($connexion, $login);
    $password = mysqli_real_escape_string($connexion, $password);
    $requete = "INSERT INTO USERS (`email`, `password`, `perm`, `level`, `created_at`) VALUES ('$login', '$password', 'joueur', 0, NOW())";
    $keybinding = "INSERT INTO KEYBINDING (`email`, `moveUP`, `moveDOWN`, `moveRIGHT`, `moveLEFT`, `reset`) VALUES ('$login', 'ArrowUp', 'ArrowDown', 'ArrowRight', 'ArrowLeft', 'R')";
    $resultat = mysqli_query($connexion, $requete);
    if ($resultat == FALSE) {
      echo "<p>Erreur d'exécution de la requête :" . mysqli_error($connexion) . "</p>";
      die();
    }
    $resultat = mysqli_query($connexion, $keybinding);


    // Effectuer la requête de sélection
    $selectQuery = "SELECT `moveUP`, `moveDOWN`, `moveRIGHT`, `moveLEFT` FROM KEYBINDING WHERE `email` = '$login'";
    $result = mysqli_query($connexion, $selectQuery);

    // Vérifier si la requête s'est exécutée avec succès
    if ($result) {
      // Récupérer les valeurs de la requête
      $row = mysqli_fetch_assoc($result);

      // Remplir les valeurs dans la variable keybinds
      $keybinds['Up'] = $row['moveUP'];
      $keybinds['Down'] = $row['moveDOWN'];
      $keybinds['Right'] = $row['moveRIGHT'];
      $keybinds['Left'] = $row['moveLEFT'];

      // Convertir en JSON et envoyer la réponse
      echo json_encode($keybinds);
    } else {
      echo "<p>Erreur d'exécution de la requête :" . mysqli_error($connexion) . "</p>";
      die();
    }


    echo json_encode("SUCCESS");
  } else {
    if ($loginErr != "") {
      echo json_encode("LOGIN");
    }
    if ($passwordErr != "") {
      echo json_encode("PASSWORD");
    }
  }
}
