<?php
header('Content-Type: application/json');
require 'db.php';
$data = json_decode(file_get_contents('php://input'), true);
if (!isset($data['title'], $data['content']) || !$data['title'] || !$data['content']) {
    echo json_encode(['success' => false, 'message' => 'Title and content required.']);
    exit;
}
$title = trim($data['title']);
$content = trim($data['content']);
$stmt = $pdo->prepare('INSERT INTO notes (title, content, created_at) VALUES (?, ?, NOW())');
try {
    $stmt->execute([$title, $content]);
    echo json_encode(['success' => true]);
} catch (Exception $e) {
    echo json_encode(['success' => false, 'message' => 'Failed to add note.']);
}
