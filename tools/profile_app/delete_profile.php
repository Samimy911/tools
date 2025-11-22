<?php
require 'db.php';
$id = $_GET['id'] ?? null;

if ($id) {
    $stmt = $pdo->prepare("DELETE FROM profiles WHERE id = ?");
    $stmt->execute([$id]);
}

header("Location: list_profiles.php");
exit;
?>
