<?php

require_once("../connexion.php");
require_once("../cors.php");

$_POST = json_decode(file_get_contents('php://input'), true);

if (isset($_POST["login"]) && isset($_POST["password"])) {

    $login = $_POST["login"];
    $password = $_POST["password"];
    $password = hash("sha512", $password);

    $connexion = createConnexion();
    if (!$connexion) {
        echo "Erreur de connexion" . mysqli_connect_errno();
        die();
    }

    if ($login == "" || $password == "") {
        echo json_encode("NOT FOUND");
    }

    $requete = "SELECT * FROM USERS WHERE `email`='" . mysqli_real_escape_string($connexion, $login) . "' AND `password`='" . mysqli_real_escape_string($connexion, $password) . "'";
    $resultat = mysqli_query($connexion, $requete);

    

    if ($resultat == FALSE) {
        echo "<p>Erreur d'exécution de la requete :" . mysqli_error($connexion) . "</p>";
        die();
    }

    if ($resultat->num_rows === 0) {
        echo json_encode("NOT FOUND");
        return FALSE;
    }



    // if($resultat == TRUE){
    //     echo json_encode("OK");
    // }

    $UneLigne = mysqli_fetch_all($resultat, MYSQLI_ASSOC);
    $json = json_encode($UneLigne);
    $payload = base64_encode($json);
    $header = ["alg" => "SHA512", "typ" => "JWT"];
    $header = json_encode($header);
    $header = base64_encode($header);
    $key =  $header . "." . $payload;
    $clesecrete = "8P5es79HaMFaSrypYVr1doiFOXNktFcK8xOh7PtOs2vwBn8PB2rZaORWtY8mEYANNSsLqsCHcccl9S8HEBzIe2GNqwWoCj9gvOwgNGvgJGhrAFhD229R5ttoQYO7K8LNEf5MoB7V1tK8yBNHxTJ76jmssK2CmjnoAXlqydL0NgvEThPPw47Rzz3CS0pDK9Mi7cHJhbff2kDS44VS1SCk1eJzMOI7RTEcUgHHWtLCysQxV6hJmpMbR0yKttSGGpys
";
    $signature = hash_hmac("sha512", $key, $clesecrete);

    $key = $key . "." . $signature;

    echo json_encode($key);
}
