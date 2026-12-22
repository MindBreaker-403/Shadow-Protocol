<?php

require_once __DIR__ . '/config.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    json_response([
        'success' => false,
        'message' => 'POST method required.'
    ], 405);
}

$input = json_decode(file_get_contents('php://input'), true);

if (!is_array($input)) {
    json_response([
        'success' => false,
        'message' => 'Invalid JSON.'
    ], 400);
}

$challenge = trim($input['challenge'] ?? '');
$flag = trim($input['flag'] ?? '');

if (
    !preg_match('/^SP-[0-9]{2}$/', $challenge) ||
    $flag === '' ||
    strlen($flag) > 200
) {
    json_response([
        'success' => false,
        'message' => 'Invalid submission data.'
    ], 400);
}

try {
    $stmt = db()->prepare(
        'SELECT flag_hash FROM challenges
         WHERE code = :code AND enabled = 1'
    );

    $stmt->execute(['code' => $challenge]);
    $record = $stmt->fetch();

    if (!$record || !hash_equals($record['flag_hash'], hash('sha256', $flag))) {
        json_response([
            'success' => false,
            'message' => 'Incorrect flag.'
        ]);
    }

    json_response([
        'success' => true,
        'message' => 'Correct flag! Verification successful.'
    ]);

} catch (Throwable $e) {
    error_log('Flag verification error: ' . $e->getMessage());

    json_response([
        'success' => false,
        'message' => 'Flag verification could not be processed.'
    ], 500);
}
