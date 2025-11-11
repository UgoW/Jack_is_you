<?php

require_once "connexion.php";

function checkPassword($password) {
    return preg_match("/^(?=\P{Ll}*\p{Ll})(?=\P{Lu}*\p{Lu})(?=\P{N}*\p{N})(?=[\p{L}\p{N}]*[^\p{L}\p{N}])[\s\S]{8,}$/", $password);
}

function VerifUser($login) {
    

    $connexion = createConnexion();

    if (!$connexion) {
        echo "Erreur de connexion".mysqli_connect_errno();
        die();
    }
    $requete = "SELECT * FROM USERS WHERE `email`='$login'";
    $resultat =mysqli_query($connexion, $requete);
    
    if ( $resultat == FALSE ){
      echo "<p>Erreur d'exécution de la requete :".mysqli_error($connexion)."</p>";
      die();
    }

    if (mysqli_num_rows($resultat)>0) {
      return "ERROR";
    }
    return "";
  }

 ?>
