<?php
declare(strict_types=1);

function setting(string $key): string
{
    $value = getenv($key);
    if ($value !== false && $value !== '') {
        return $value;
    }

    $environmentFile = dirname(__DIR__) . '/.env';
    if (is_readable($environmentFile)) {
        foreach (file($environmentFile, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES) ?: [] as $line) {
            if (str_starts_with(trim($line), '#') || !str_contains($line, '=')) {
                continue;
            }

            [$name, $fileValue] = explode('=', $line, 2);
            if (trim($name) === $key) {
                return trim($fileValue, " \t\n\r\0\x0B\"'");
            }
        }
    }

    throw new RuntimeException("La variable d'environnement {$key} est manquante.");
}

function database(): PDO
{
    $host = setting('DB_HOST');
    $name = setting('DB_NAME');
    $user = setting('DB_USER');
    $password = setting('DB_PASSWORD');

    return new PDO(
        "mysql:host={$host};dbname={$name};charset=utf8mb4",
        $user,
        $password,
        [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_EMULATE_PREPARES => false,
        ]
    );
}
