<?php
// 1. Connect to MySQL
$conn = new mysqli("localhost", "root", "root", "oes");

// 2. Check connection
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}

// 3. Receive form data from POST
$email = $_POST['email'];
$password = $_POST['password'];

// 4. Prepare SQL to fetch the user
$sql = "SELECT * FROM users WHERE email = ?";
$stmt = $conn->prepare($sql);
$stmt->bind_param("s", $email);
$stmt->execute();
$result = $stmt->get_result();

// 5. Check if user exists
if ($row = $result->fetch_assoc()) {
    // 6. Verify password (password must be hashed during registration)
    if (password_verify($password, $row['password'])) {
        echo "<script>alert('Login successful!'); window.location.href='dashboard.html';</script>";
    } else {
        echo "<script>alert('Incorrect password.'); window.history.back();</script>";
    }
} else {
    echo "<script>alert('Email not found.'); window.history.back();</script>";
}

$stmt->close();
$conn->close();
?>
