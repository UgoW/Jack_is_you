<?php

function createConnexion()
{
    // database credentials
    $host_name = 'db5013133001.hosting-data.io';
    $database = 'dbs11022163';
    $user_name = 'dbu5486255';
    $password = 'zgaoC@Xf!$B#9b354EFXcid$DGJ@#3Tp?RGH$4kX';

    // Create connection
    $conn = new mysqli($host_name, $user_name, $password, $database);

    
    // Check connection
    if ($conn->connect_error) {
        die("Connection failed: " . $conn->connect_error);
    }
    // echo "Connected successfully";

    return $conn;
}

?>