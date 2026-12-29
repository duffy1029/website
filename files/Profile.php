<?php
$host = "localhost";
$user = "root";
$password = ""; // your MySQL password
$dbname = "your_database_name";

// Create connection
$conn = new mysqli($host, $user, $password, $dbname);

// Check connection
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

$sql = "SELECT * FROM profile";
$result = $conn->query($sql);
?>

<!DOCTYPE html>
<html>
<head>
    <title>Profile Page</title>
</head>
<body>
    <h1>User Profile</h1>
    <?php while($row = $result->fetch_assoc()): ?>
        <p><strong>Username:</strong> <?= $row['username'] ?></p>
        <p><strong>First Name:</strong> <?= $row['first_name'] ?></p>
        <p><strong>Last Name:</strong> <?= $row['last_name'] ?></p>
        <p><strong>Email:</strong> <?= $row['email'] ?></p>
        <p><strong>Phone:</strong> <?= $row['phone'] ?></p>
        <p><strong>Country:</strong> <?= $row['country'] ?></p>
        <hr>
    <?php endwhile; ?>
</body>
</html>
