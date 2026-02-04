<?php
header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

// Gérer les requêtes OPTIONS (CORS preflight)
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

// Vérifier que c'est bien une requête POST
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode([
        'success' => false,
        'message' => 'Méthode non autorisée. Utilisez POST.'
    ], JSON_UNESCAPED_UNICODE);
    exit();
}

// Configuration de la base de données
$servername = "localhost";
$username = "root";
$password = "ubuntuuu";
$dbname = "Cocktails_db";

try {
    // Récupérer les données JSON envoyées
    $json = file_get_contents('php://input');
    $data = json_decode($json, true);
    
    // Vérifier que les données sont valides
    if (!$data) {
        throw new Exception('Données JSON invalides');
    }
    
    // Valider les données reçues
    $nom = isset($data['nom']) ? trim($data['nom']) : '';
    $ananas = isset($data['ananas']) ? intval($data['ananas']) : 0;
    $mangue = isset($data['mangue']) ? intval($data['mangue']) : 0;
    $passion = isset($data['passion']) ? intval($data['passion']) : 0;
    $coco = isset($data['coco']) ? intval($data['coco']) : 0;
    
    // Vérifier qu'il y a au moins un ingrédient
    if ($ananas + $mangue + $passion + $coco === 0) {
        throw new Exception('Le cocktail doit contenir au moins un ingrédient');
    }
    
    // Vérifier que le nom n'est pas vide
    if (empty($nom)) {
        $nom = 'Cocktail Personnalisé';
    }
    
    // Connexion à la base de données
    $conn = new PDO(
        "mysql:host=$servername;dbname=$dbname;charset=utf8mb4",
        $username,
        $password
    );
    $conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    
    // Préparer la requête d'insertion
    $sql = "INSERT INTO NewMenu (Nom, Pompe1, Pompe2, Pompe3, Pompe4, created_at) 
            VALUES (:nom, :pompe1, :pompe2, :pompe3, :pompe4, NOW())";
    
    $stmt = $conn->prepare($sql);
    
    // Exécuter la requête avec les paramètres
    $stmt->execute([
        ':nom' => $nom,
        ':pompe1' => $ananas,
        ':pompe2' => $mangue,
        ':pompe3' => $passion,
        ':pompe4' => $coco
    ]);
    
    // Récupérer l'ID du cocktail créé
    $cocktailId = $conn->lastInsertId();
    
    // ========================================
    // RESET DES IDs POUR QU'ILS SOIENT CONSÉCUTIFS (1, 2, 3, etc.)
    // ========================================
    // Étape 1 : Réorganiser tous les IDs de manière séquentielle
    $conn->exec("SET @count = 0");
    $conn->exec("UPDATE NewMenu SET id = @count:= @count + 1 ORDER BY created_at");
    
    // Étape 2 : Reset le compteur AUTO_INCREMENT à 1
    $conn->exec("ALTER TABLE NewMenu AUTO_INCREMENT = 1");
    
    // Étape 3 : Récupérer le nouvel ID après réorganisation
    $stmtNewId = $conn->prepare("SELECT id FROM NewMenu WHERE Nom = :nom AND Pompe1 = :pompe1 AND Pompe2 = :pompe2 AND Pompe3 = :pompe3 AND Pompe4 = :pompe4 ORDER BY created_at DESC LIMIT 1");
    $stmtNewId->execute([
        ':nom' => $nom,
        ':pompe1' => $ananas,
        ':pompe2' => $mangue,
        ':pompe3' => $passion,
        ':pompe4' => $coco
    ]);
    $newIdRow = $stmtNewId->fetch(PDO::FETCH_ASSOC);
    $cocktailId = $newIdRow['id'];
    
    // Réponse de succès
    echo json_encode([
        'success' => true,
        'message' => 'Cocktail sauvegardé avec succès',
        'id' => $cocktailId,
        'cocktail' => [
            'id' => $cocktailId,
            'nom' => $nom,
            'ananas' => $ananas,
            'mangue' => $mangue,
            'passion' => $passion,
            'coco' => $coco,
            'total_ml' => $ananas + $mangue + $passion + $coco
        ]
    ], JSON_UNESCAPED_UNICODE);
    
} catch (PDOException $e) {
    // Erreur de base de données
    http_response_code(500);
    echo json_encode([
        'success' => false,
        'message' => 'Erreur de base de données: ' . $e->getMessage()
    ], JSON_UNESCAPED_UNICODE);
    
} catch (Exception $e) {
    // Autre erreur
    http_response_code(400);
    echo json_encode([
        'success' => false,
        'message' => $e->getMessage()
    ], JSON_UNESCAPED_UNICODE);
}

// Fermer la connexion
$conn = null;
?>