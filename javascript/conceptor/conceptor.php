<?php
$host_name = 'db5013133001.hosting-data.io';
$database = 'dbs11022163';
$user_name = 'dbu5486255';
$password = 'zgaoC@Xf!$B#9b354EFXcid$DGJ@#3Tp?RGH$4kX';
$conn = new mysqli($host_name, $user_name, $password, $database);

// Vérification de la connexion
if ($conn->connect_error) {
    die("Échec de la connexion : " . $conn->connect_error);
}

// Récupération des données envoyées depuis JavaScript
$data = file_get_contents('php://input');

// Insertion des données dans la base de données
$sql = "INSERT INTO LEVEL (email, tabBlock, perm) VALUES ('admin', ?,'admin')";

$stmt = $conn->prepare($sql);
$stmt->bind_param("s", $data);

if ($stmt->execute()) {
    echo "Données insérées avec succès dans la base de données.";
} else {
    echo "Erreur lors de l'insertion des données : " . $stmt->error;
}

$stmt->close();
$conn->close();
?>

<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width, iuser-scalable=no">
    <title>Jack IS You</title>
    <link rel="stylesheet" href="../../assets/css/style.css">
</head>

<body>
    <!-- Phaser Library -->
    <script src="https://cdn.jsdelivr.net/npm/phaser@3.54.0/dist/phaser.js"></script>

    <!-- components Script -->
    <script src="../components/components.js"></script>

    <!-- popup Script -->
    <script src="../utils/popup.js"></script>

    <!-- Initialization Script -->
    <script src="../utils/init.js"></script>

    <!-- Manual Conceptor Script -->
    <script src="../conceptor/manual_conceptor.js"></script>
</body>

</html>
