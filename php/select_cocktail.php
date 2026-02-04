<?php
header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'error' => 'Méthode non autorisée'], JSON_UNESCAPED_UNICODE);
    exit();
}

$config = [
    'db_host' => 'localhost',
    'db_name' => 'Cocktails_db',
    'db_user' => 'root',
    'db_pass' => 'ubuntuuu',
    'nodered_url' => 'http://localhost/Cocktails'
];

$cocktail_id = isset($_POST['cocktail_id']) ? intval($_POST['cocktail_id']) : 0;

if ($cocktail_id <= 0) {
    echo json_encode(['success' => false, 'error' => 'ID cocktail invalide'], JSON_UNESCAPED_UNICODE);
    exit();
}

try {
    $pdo = new PDO(
        "mysql:host={$config['db_host']};dbname={$config['db_name']};charset=utf8mb4",
        $config['db_user'],
        $config['db_pass']
    );
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    
    $stmt = $pdo->prepare("SELECT * FROM Menu WHERE Id = :id");
    $stmt->execute(['id' => $cocktail_id]);
    $cocktail = $stmt->fetch(PDO::FETCH_ASSOC);
    
    if (!$cocktail) {
        echo json_encode(['success' => false, 'error' => 'Cocktail non trouvé'], JSON_UNESCAPED_UNICODE);
        exit();
    }
    
    $data = [
        'cocktail_id' => $cocktail_id,
        'nom' => $cocktail['Nom'],
        'jus_ananas' => intval($cocktail['Jus_ananas']),
        'jus_mangue' => intval($cocktail['Jus_mangue']),
        'jus_fruit_passion' => intval($cocktail['Jus_fruit_passion']),
        'eau_coco' => intval($cocktail['Eau_coco']),
        'total_ml' => intval($cocktail['Total_ml'])
    ];
    
    $ch = curl_init($config['nodered_url']);
    curl_setopt($ch, CURLOPT_POST, 1);
    curl_setopt($ch, CURLOPT_POSTFIELDS, json_encode($data));
    curl_setopt($ch, CURLOPT_HTTPHEADER, ['Content-Type: application/json']);
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
    curl_setopt($ch, CURLOPT_TIMEOUT, 10);
    
    $response = curl_exec($ch);
    $http_code = curl_getinfo($ch, CURLINFO_HTTP_CODE);
    $curl_error = curl_error($ch);
    curl_close($ch);
    
    if ($http_code === 200) {
        echo json_encode([
            'success' => true,
            'message' => 'Cocktail en préparation',
            'cocktail' => $data
        ], JSON_UNESCAPED_UNICODE);
    } else {
        error_log("Node-RED non accessible (code: $http_code, erreur: $curl_error)");
        echo json_encode([
            'success' => true,
            'message' => 'Cocktail en préparation (mode dégradé)',
            'cocktail' => $data,
            'warning' => 'Node-RED non accessible'
        ], JSON_UNESCAPED_UNICODE);
    }
    
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'error' => 'Erreur BDD: ' . $e->getMessage()
    ], JSON_UNESCAPED_UNICODE);
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'error' => 'Erreur: ' . $e->getMessage()
    ], JSON_UNESCAPED_UNICODE);
}
?>