<?php

require_once __DIR__ . '/config.php';

try {
    $stmt = db()->query(
        "SELECT code, title, category, description
         FROM challenges
         WHERE enabled = 1
         ORDER BY id ASC"
    );

    json_response([
        'success' => true,
        'challenges' => $stmt->fetchAll()
    ]);

} catch (Throwable $e) {
    error_log('Challenge API error: ' . $e->getMessage());

    json_response([
        'success' => false,
        'message' => 'Unable to load challenges.'
    ], 500);
}
