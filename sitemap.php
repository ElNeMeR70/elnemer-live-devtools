<?php
header('Content-Type: application/xml; charset=utf-8');
$tools = json_decode(file_get_contents(__DIR__ . '/tools_meta.json'), true);
$cats = array_values(array_unique(array_map(function($t) { return $t['cat']; }, $tools)));
$now = date('Y-m-d');
echo '<?xml version="1.0" encoding="UTF-8"?>' . "\n";
?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>https://tools.elnemer-ai.com/dev/</loc><lastmod><?= $now ?></lastmod><priority>1.0</priority></url>
  <url><loc>https://tools.elnemer-ai.com/dev/?lang=en</loc><lastmod><?= $now ?></lastmod><priority>0.95</priority></url>
  <url><loc>https://tools.elnemer-ai.com/dev/sql-studio.php</loc><lastmod><?= $now ?></lastmod><priority>0.95</priority></url>
  <url><loc>https://tools.elnemer-ai.com/dev/sql-studio.php?lang=en</loc><lastmod><?= $now ?></lastmod><priority>0.95</priority></url>
  <url><loc>https://tools.elnemer-ai.com/dev/api-lab.php</loc><lastmod><?= $now ?></lastmod><priority>0.95</priority></url>
  <url><loc>https://tools.elnemer-ai.com/dev/api-lab.php?lang=en</loc><lastmod><?= $now ?></lastmod><priority>0.95</priority></url>
  <url><loc>https://tools.elnemer-ai.com/dev/mcp-builder.php</loc><lastmod><?= $now ?></lastmod><priority>0.95</priority></url>
  <url><loc>https://tools.elnemer-ai.com/dev/mcp-builder.php?lang=en</loc><lastmod><?= $now ?></lastmod><priority>0.95</priority></url>
  <url><loc>https://tools.elnemer-ai.com/dev/readme-studio.php</loc><lastmod><?= $now ?></lastmod><priority>0.95</priority></url>
  <url><loc>https://tools.elnemer-ai.com/dev/readme-studio.php?lang=en</loc><lastmod><?= $now ?></lastmod><priority>0.95</priority></url>
  <?php foreach ($cats as $c): ?>
  <url><loc>https://tools.elnemer-ai.com/dev/category.php?cat=<?= urlencode($c) ?></loc><lastmod><?= $now ?></lastmod><priority>0.88</priority></url>
  <url><loc>https://tools.elnemer-ai.com/dev/category.php?cat=<?= urlencode($c) ?>&amp;lang=en</loc><lastmod><?= $now ?></lastmod><priority>0.88</priority></url>
  <?php endforeach; ?>
  <?php foreach ($tools as $t): ?>
  <url><loc>https://tools.elnemer-ai.com/dev/tool.php?id=<?= urlencode($t['id']) ?></loc><lastmod><?= $now ?></lastmod><priority>0.85</priority></url>
  <url><loc>https://tools.elnemer-ai.com/dev/tool.php?id=<?= urlencode($t['id']) ?>&amp;lang=en</loc><lastmod><?= $now ?></lastmod><priority>0.85</priority></url>
  <?php endforeach; ?>
</urlset>
