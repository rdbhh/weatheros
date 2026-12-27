<?php

return [
    // Only the React app may call the API from a browser.
    'paths' => ['api/*'],
    'allowed_methods' => ['GET', 'POST', 'DELETE', 'OPTIONS'],
    'allowed_origins' => [env('FRONTEND_URL', 'http://localhost:5175')],
    // Also any local dev port, in case Vite has to move
    'allowed_origins_patterns' => ['#^http://(localhost|127\.0\.0\.1):\d+$#'],
    'allowed_headers' => ['Content-Type', 'Accept', 'X-Requested-With'],
    'exposed_headers' => [],
    'max_age' => 0,
    'supports_credentials' => false,
];
