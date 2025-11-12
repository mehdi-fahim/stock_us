<?php

// Script d'initialisation de la base de données
$dbPath = __DIR__ . '/var/app.db';

// Supprimer la base existante si elle existe
if (file_exists($dbPath)) {
    unlink($dbPath);
}

// Créer la base de données SQLite
$pdo = new PDO('sqlite:' . $dbPath);
$pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

// Créer la table product
$pdo->exec("
CREATE TABLE product (
    id INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL,
    name VARCHAR(255) NOT NULL,
    reference VARCHAR(100) NOT NULL UNIQUE,
    quantity INTEGER NOT NULL DEFAULT 0,
    alert_threshold INTEGER NOT NULL DEFAULT 0,
    category VARCHAR(100) DEFAULT NULL,
    created_at DATETIME NOT NULL,
    updated_at DATETIME NOT NULL
)
");

// Créer la table stock_movement
$pdo->exec("
CREATE TABLE stock_movement (
    id INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL,
    product_id INTEGER NOT NULL,
    type VARCHAR(10) NOT NULL,
    quantity INTEGER NOT NULL,
    created_at DATETIME NOT NULL,
    comment TEXT DEFAULT NULL,
    FOREIGN KEY (product_id) REFERENCES product (id)
)
");

// Créer les index
$pdo->exec("CREATE INDEX IDX_4E7CC4C14584665A ON stock_movement (product_id)");

// Insérer quelques produits de test
$now = date('Y-m-d H:i:s');
$pdo->exec("
INSERT INTO product (name, reference, quantity, alert_threshold, category, created_at, updated_at) VALUES
('Vis M6x20', 'VIS-M6-20', 150, 50, 'Vis', '$now', '$now'),
('Écrou M6', 'ECROU-M6', 200, 75, 'Écrous', '$now', '$now'),
('Rondelle M6', 'ROND-M6', 300, 100, 'Rondelles', '$now', '$now'),
('Plaque acier 100x100', 'PLAQ-100-100', 25, 10, 'Plaques', '$now', '$now'),
('Tube acier 50x50', 'TUBE-50-50', 15, 5, 'Tubes', '$now', '$now')
");

// Insérer quelques mouvements de test
$pdo->exec("
INSERT INTO stock_movement (product_id, type, quantity, created_at, comment) VALUES
(1, 'in', 100, '$now', 'Livraison fournisseur'),
(1, 'out', 25, '$now', 'Utilisation chantier'),
(2, 'in', 150, '$now', 'Commande en gros'),
(3, 'in', 200, '$now', 'Réapprovisionnement'),
(4, 'out', 5, '$now', 'Découpe pour projet')
");

echo "Base de données initialisée avec succès !\n";
echo "Fichier créé : $dbPath\n";
echo "Tables créées : product, stock_movement\n";
echo "Données de test insérées\n"; 