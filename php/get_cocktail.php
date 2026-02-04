<?php
header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

$servername = "localhost";
$username = "root";
$password = "ubuntuuu";
$dbname = "Cocktails_db";

try {
    $conn = new PDO("mysql:host=$servername;dbname=$dbname;charset=utf8mb4", $username, $password);
    $conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    
    $sql = "SELECT id, Nom, Pompe1, Pompe2, Pompe3, Pompe4, created_at FROM NewMenu ORDER BY id DESC";
    $stmt = $conn->prepare($sql);
    $stmt->execute();
    
    $cocktails = $stmt->fetchAll(PDO::FETCH_ASSOC);
    
    echo json_encode([
        'success' => true,
        'cocktails' => $cocktails,
        'count' => count($cocktails)
    ], JSON_UNESCAPED_UNICODE);
    
} catch(PDOException $e) {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'message' => 'Erreur BDD: ' . $e->getMessage(),
        'cocktails' => []
    ], JSON_UNESCAPED_UNICODE);
}

$conn = null;
?>