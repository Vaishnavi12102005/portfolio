<?php
// include DB connection
require_once "db.php";

if ($_SERVER["REQUEST_METHOD"] === "POST") {
    // Get form values safely
    $name    = trim($_POST["name"] ?? "");
    $email   = trim($_POST["email"] ?? "");
    $message = trim($_POST["message"] ?? "");

    if ($name === "" || $email === "" || $message === "") {
        die("All fields are required.");
    }

    // Simple validation example
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        die("Invalid email format.");
    }

    // Prepared statement to avoid SQL injection
    $stmt = $conn->prepare(
        "INSERT INTO contacts (name, email, message) VALUES (?, ?, ?)"
    );
    if (!$stmt) {
        die("Prepare failed: " . $conn->error);
    }

    $stmt->bind_param("sss", $name, $email, $message);

    if ($stmt->execute()) {
        echo "Thank you! Your message has been saved.";
        // optionally: header("Location: thankyou.html"); exit;
    } else {
        echo "Error saving data: " . $stmt->error;
    }

    $stmt->close();
}

$conn->close();
?>
