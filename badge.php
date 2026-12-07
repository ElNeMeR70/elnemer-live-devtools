<?php
header('Content-Type: image/svg+xml; charset=utf-8');
header('Cache-Control: public, max-age=3600');
$dom = isset($_GET['domain']) ? preg_replace('/[^a-zA-Z0-9.\-]/', '', substr($_GET['domain'], 0, 40)) : 'verified-site';
$grade = isset($_GET['grade']) ? preg_replace('/[^A-F+\-]/', '', substr($_GET['grade'], 0, 2)) : 'A+';
$colors = ['A+' => '#10b981', 'A' => '#059669', 'B' => '#0284c7', 'C' => '#d97706', 'D' => '#ea580c', 'F' => '#dc2626'];
$col = isset($colors[$grade]) ? $colors[$grade] : '#0284c7';
$left = "ElNeMeR Radar";
$right = htmlspecialchars($grade . " · " . $dom, ENT_QUOTES, 'UTF-8');
$wRight = max(95, strlen($right) * 7 + 20);
$totalW = 108 + $wRight;
echo '<?xml version="1.0" encoding="UTF-8"?>';
?>
<svg xmlns="http://www.w3.org/2000/svg" width="<?= $totalW ?>" height="24" role="img" aria-label="<?= $left ?>: <?= $right ?>">
  <rect width="108" height="24" rx="5" fill="#0f172a"/>
  <rect x="104" width="<?= $wRight + 4 ?>" height="24" rx="5" fill="<?= $col ?>"/>
  <rect x="104" width="6" height="24" fill="<?= $col ?>"/>
  <g fill="#fff" font-family="Segoe UI, Verdana, sans-serif" font-size="11" font-weight="700">
    <text x="10" y="16">🛡️ <?= $left ?></text>
    <text x="114" y="16"><?= $right ?></text>
  </g>
</svg>
