<?php
header('Content-Type: application/xml; charset=utf-8');
$tools = json_decode(file_get_contents(__DIR__ . '/tools_meta.json'), true);
$rules = json_decode(file_get_contents(__DIR__ . '/ai_rules_data.json'), true);
$sheets = json_decode(file_get_contents(__DIR__ . '/cheatsheets_data.json'), true);
$comps = json_decode(file_get_contents(__DIR__ . '/comparisons_data.json'), true);
$errors = json_decode(file_get_contents(__DIR__ . '/errors_data.json'), true);
$designs = json_decode(file_get_contents(__DIR__ . '/system_designs_data.json'), true);
$cats = array_values(array_unique(array_map(function($t) { return $t['cat']; }, $tools)));
$now = date('Y-m-d');
$hubs = ['', 'system-design.php', 'api-docs.php', 'errors.php', 'finops.php', 'stack-builder.php', 'card-studio.php', 'radar.php', 'ai-rules.php', 'arena.php', 'cheatsheets.php', 'compare.php', 'status.php', 'sql-studio.php', 'api-lab.php', 'mcp-builder.php', 'readme-studio.php'];
echo '<?xml version="1.0" encoding="UTF-8"?>' . "\n";
?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
<?php foreach ($hubs as $h): ?>
  <url><loc>https://tools.elnemer-ai.com/dev/<?= $h ?></loc><lastmod><?= $now ?></lastmod><priority>0.96</priority></url>
  <url><loc>https://tools.elnemer-ai.com/dev/<?= $h ?>?lang=en</loc><lastmod><?= $now ?></lastmod><priority>0.96</priority></url>
<?php endforeach; ?>
<?php foreach ($cats as $c): ?>
  <url><loc>https://tools.elnemer-ai.com/dev/category.php?cat=<?= urlencode($c) ?></loc><lastmod><?= $now ?></lastmod><priority>0.88</priority></url>
  <url><loc>https://tools.elnemer-ai.com/dev/category.php?cat=<?= urlencode($c) ?>&amp;lang=en</loc><lastmod><?= $now ?></lastmod><priority>0.88</priority></url>
<?php endforeach; ?>
<?php foreach ($tools as $t): ?>
  <url><loc>https://tools.elnemer-ai.com/dev/tool.php?id=<?= urlencode($t['id']) ?></loc><lastmod><?= $now ?></lastmod><priority>0.86</priority></url>
  <url><loc>https://tools.elnemer-ai.com/dev/tool.php?id=<?= urlencode($t['id']) ?>&amp;lang=en</loc><lastmod><?= $now ?></lastmod><priority>0.86</priority></url>
<?php endforeach; ?>
<?php foreach ($designs as $d): ?>
  <url><loc>https://tools.elnemer-ai.com/dev/system-design.php?id=<?= urlencode($d['id']) ?></loc><lastmod><?= $now ?></lastmod><priority>0.88</priority></url>
  <url><loc>https://tools.elnemer-ai.com/dev/system-design.php?id=<?= urlencode($d['id']) ?>&amp;lang=en</loc><lastmod><?= $now ?></lastmod><priority>0.88</priority></url>
<?php endforeach; ?>
<?php foreach ($errors as $e): ?>
  <url><loc>https://tools.elnemer-ai.com/dev/errors.php?id=<?= urlencode($e['id']) ?></loc><lastmod><?= $now ?></lastmod><priority>0.87</priority></url>
  <url><loc>https://tools.elnemer-ai.com/dev/errors.php?id=<?= urlencode($e['id']) ?>&amp;lang=en</loc><lastmod><?= $now ?></lastmod><priority>0.87</priority></url>
<?php endforeach; ?>
<?php foreach ($rules as $r): ?>
  <url><loc>https://tools.elnemer-ai.com/dev/ai-rules.php?slug=<?= urlencode($r['slug']) ?></loc><lastmod><?= $now ?></lastmod><priority>0.84</priority></url>
  <url><loc>https://tools.elnemer-ai.com/dev/ai-rules.php?slug=<?= urlencode($r['slug']) ?>&amp;lang=en</loc><lastmod><?= $now ?></lastmod><priority>0.84</priority></url>
<?php endforeach; ?>
<?php foreach ($sheets as $s): ?>
  <url><loc>https://tools.elnemer-ai.com/dev/cheatsheets.php?id=<?= urlencode($s['id']) ?></loc><lastmod><?= $now ?></lastmod><priority>0.83</priority></url>
  <url><loc>https://tools.elnemer-ai.com/dev/cheatsheets.php?id=<?= urlencode($s['id']) ?>&amp;lang=en</loc><lastmod><?= $now ?></lastmod><priority>0.83</priority></url>
<?php endforeach; ?>
<?php foreach ($comps as $c): ?>
  <url><loc>https://tools.elnemer-ai.com/dev/compare.php?id=<?= urlencode($c['id']) ?></loc><lastmod><?= $now ?></lastmod><priority>0.83</priority></url>
  <url><loc>https://tools.elnemer-ai.com/dev/compare.php?id=<?= urlencode($c['id']) ?>&amp;lang=en</loc><lastmod><?= $now ?></lastmod><priority>0.83</priority></url>
<?php endforeach; ?>
</urlset>
