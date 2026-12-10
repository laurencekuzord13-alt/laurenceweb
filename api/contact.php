<?php
declare(strict_types=1);

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    header('Allow: POST');
    exit('Méthode non autorisée.');
}

function redirect(string $status): never
{
    if ($status === 'success') {
        header('Location: ../message-envoye.php', true, 303);
        exit;
    }

    header("Location: ../index.html?contact={$status}#contact", true, 303);
    exit;
}

if (!empty($_POST['website'] ?? '')) {
    redirect('success');
}

$name = trim((string) ($_POST['name'] ?? ''));
$email = trim((string) ($_POST['email'] ?? ''));
$subject = trim((string) ($_POST['subject'] ?? ''));
$message = trim((string) ($_POST['message'] ?? ''));

if ($name === '' || mb_strlen($name) > 100 || !filter_var($email, FILTER_VALIDATE_EMAIL)
    || mb_strlen($email) > 190 || mb_strlen($subject) > 160
    || mb_strlen($message) < 10 || mb_strlen($message) > 5000) {
    redirect('invalid');
}

try {
    require_once __DIR__ . '/../config/database.php';
    $statement = database()->prepare(
        'INSERT INTO contact_messages (name, email, subject, message, ip_hash)
         VALUES (:name, :email, :subject, :message, :ip_hash)'
    );
    $statement->execute([
        'name' => $name,
        'email' => $email,
        'subject' => $subject !== '' ? $subject : null,
        'message' => $message,
        'ip_hash' => hash('sha256', (string) ($_SERVER['REMOTE_ADDR'] ?? '')),
    ]);
} catch (Throwable $exception) {
    error_log($exception->getMessage());
    redirect('error');
}

redirect('success');
