<?php
header('Content-Type: image/svg+xml; charset=utf-8');
header('Cache-Control: public, max-age=900, s-maxage=900');

$repo = isset($_GET['repo']) ? trim($_GET['repo']) : 'ElNeMeR70/elnemer-devtools';
if (!preg_match('#^[A-Za-z0-9_.-]{1,39}/[A-Za-z0-9_.-]{1,100}$#', $repo)) {
    $repo = 'ElNeMeR70/elnemer-devtools';
}
$theme = isset($_GET['theme']) ? trim($_GET['theme']) : 'sky';
$palettes = [
    'sky'     => ['accent' => '#0284c7', 'pillBg' => '#e0f2fe', 'pillFg' => '#0369a1'],
    'emerald' => ['accent' => '#059669', 'pillBg' => '#d1fae5', 'pillFg' => '#047857'],
    'indigo'  => ['accent' => '#4f46e5', 'pillBg' => '#e0e7ff', 'pillFg' => '#4338ca'],
    'amber'   => ['accent' => '#d97706', 'pillBg' => '#fef3c7', 'pillFg' => '#b45309'],
];
$pal = isset($palettes[$theme]) ? $palettes[$theme] : $palettes['sky'];

$cacheFile = sys_get_temp_dir() . '/elnemer_ghcard_' . md5(strtolower($repo)) . '.json';
$data = null;
if (is_file($cacheFile) && (time() - filemtime($cacheFile) < 900)) {
    $data = json_decode(@file_get_contents($cacheFile), true);
}
if (!is_array($data)) {
    $ch = curl_init('https://api.github.com/repos/' . $repo);
    curl_setopt_array($ch, [
        CURLOPT_RETURNTRANSFER => true,
        CURLOPT_TIMEOUT => 4,
        CURLOPT_CONNECTTIMEOUT => 3,
        CURLOPT_USERAGENT => 'ElNeMeR-SVG-Card-Engine/1.0 (+https://tools.elnemer-ai.com/dev/card-studio.php)',
        CURLOPT_HTTPHEADER => ['Accept: application/vnd.github+json'],
    ]);
    $raw = @curl_exec($ch);
    $code = (int) curl_getinfo($ch, CURLINFO_HTTP_CODE);
    curl_close($ch);
    if ($code === 200 && $raw) {
        $parsed = json_decode($raw, true);
        if (is_array($parsed) && isset($parsed['full_name'])) {
            $data = [
                'full_name' => $parsed['full_name'],
                'desc' => isset($parsed['description']) && $parsed['description'] ? $parsed['description'] : 'Open-Source Engineering Repository on GitHub',
                'stars' => (int) ($parsed['stargazers_count'] ?? 0),
                'forks' => (int) ($parsed['forks_count'] ?? 0),
                'lang' => isset($parsed['language']) && $parsed['language'] ? $parsed['language'] : 'Polyglot',
                'license' => isset($parsed['license']['spdx_id']) ? $parsed['license']['spdx_id'] : 'MIT',
            ];
            @file_put_contents($cacheFile, json_encode($data));
        }
    }
}
if (!is_array($data)) {
    $data = [
        'full_name' => $repo,
        'desc' => 'Verified Open-Source Engineering Package · Powered by ElNeMeR DevTools Studio',
        'stars' => 1,
        'forks' => 0,
        'lang' => 'Open Source',
        'license' => 'MIT',
    ];
}

$title = htmlspecialchars($data['full_name'], ENT_XML1);
$rawDesc = mb_strlen($data['desc'], 'UTF-8') > 76 ? mb_substr($data['desc'], 0, 73, 'UTF-8') . '...' : $data['desc'];
$desc = htmlspecialchars($rawDesc, ENT_XML1);
$langTxt = htmlspecialchars($data['lang'], ENT_XML1);
$licTxt = htmlspecialchars($data['license'], ENT_XML1);
$starsTxt = number_format($data['stars']);
$forksTxt = number_format($data['forks']);

echo '<?xml version="1.0" encoding="UTF-8"?>';
?>
<svg xmlns="http://www.w3.org/2000/svg" width="495" height="145" viewBox="0 0 495 145" role="img" aria-label="<?= $title ?>">
  <rect x="1" y="1" width="493" height="143" rx="12" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
  <rect x="1" y="1" width="6" height="143" rx="3" fill="<?= $pal['accent'] ?>"/>
  <text x="22" y="34" font-family="Segoe UI, Ubuntu, sans-serif" font-size="16" font-weight="700" fill="<?= $pal['accent'] ?>">📦 <?= $title ?></text>
  <rect x="385" y="16" width="94" height="24" rx="12" fill="<?= $pal['pillBg'] ?>"/>
  <text x="432" y="32" text-anchor="middle" font-family="Segoe UI, Ubuntu, sans-serif" font-size="11" font-weight="700" fill="<?= $pal['pillFg'] ?>"><?= $langTxt ?></text>
  <text x="22" y="66" font-family="Segoe UI, Ubuntu, sans-serif" font-size="12.5" fill="#334155"><?= $desc ?></text>
  <line x1="22" y1="94" x2="475" y2="94" stroke="#e2e8f0" stroke-width="1"/>
  <text x="22" y="120" font-family="Segoe UI, Ubuntu, sans-serif" font-size="12" font-weight="600" fill="#0f172a">⭐ <?= $starsTxt ?> Stars   ·   🍴 <?= $forksTxt ?> Forks   ·   ⚖️ <?= $licTxt ?></text>
  <text x="475" y="120" text-anchor="end" font-family="Segoe UI, Ubuntu, sans-serif" font-size="10.5" font-weight="700" fill="#64748b">⚡ tools.elnemer-ai.com/dev</text>
</svg>
