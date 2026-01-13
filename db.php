<?php
$host = "localhost";      // usually localhost
$user = "root";           // default for XAMPP
$pass = "";               // default empty for XAMPP
$db   = "portfolio_db";   // the DB you created

$conn = new mysqli($host, $user, $pass, $db);

// Check connection
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}
?>
