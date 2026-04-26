<?php
header('Content-Type: application/json');
require 'db.php';
$stmt = $pdo->query('SELECT id, title, content, created_at FROM notes ORDER BY created_at DESC');
$notes = $stmt->fetchAll();
echo json_encode($notes);
