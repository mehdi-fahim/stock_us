<?php

$url = 'http://localhost:8000/api/products';
$data = [
    'name' => 'Test Produit',
    'reference' => 'TEST-001',
    'quantity' => 10,
    'alertThreshold' => 5,
    'category' => 'Test'
];

$options = [
    'http' => [
        'header' => "Content-type: application/json\r\n",
        'method' => 'POST',
        'content' => json_encode($data)
    ]
];

$context = stream_context_create($options);
$result = file_get_contents($url, false, $context);

echo "Réponse de l'API :\n";
echo $result . "\n"; 