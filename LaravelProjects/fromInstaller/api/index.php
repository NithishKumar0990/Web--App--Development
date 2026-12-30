<?php

ini_set('display_errors', '0');
ini_set('display_startup_errors', '0');
error_reporting(E_ALL & ~E_DEPRECATED & ~E_STRICT);

// Forward Vercel requests to Laravel's public/index.php
require __DIR__ . '/../public/index.php';
