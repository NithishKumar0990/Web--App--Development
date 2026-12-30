<?php

ini_set('display_errors', '0');
ini_set('display_startup_errors', '0');
error_reporting(E_ALL & ~E_DEPRECATED & ~E_STRICT);

// Vercel runs this front controller under /api/index.php. Laravel is mounted at
// the site root, so prevent Symfony from interpreting /api as the base path.
$_SERVER['SCRIPT_NAME'] = '/index.php';
$_SERVER['PHP_SELF'] = '/index.php';
// Forward Vercel requests to Laravel's public/index.php
require __DIR__ . '/../public/index.php';
