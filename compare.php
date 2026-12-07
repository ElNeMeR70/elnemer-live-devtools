<?php
$comps = json_decode(file_get_contents(__DIR__ . '/comparisons_data.json'), true);
$lang = (isset($_GET['lang']) && $_GET['lang'] === 'en') ? 'en' : 'ar';
$isAr = ($lang === 'ar');
$id = isset($_GET['id']) ? preg_replace('/[^a-z0-9\-]/', '', $_GET['id']) : '';
$sel = null;
foreach ($comps as $c) { if ($c['id'] === $id) { $sel = $c; break; } }
?>
<!DOCTYPE html>
<html lang="<?= $lang ?>" dir="<?= $isAr ? 'rtl' : 'ltr' ?>">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title><?= $sel ? htmlspecialchars(($isAr ? $sel['ar'] : $sel['en']) . ' | ElNeMeR Architecture Guide') : ($isAr ? '50 مقارنة معمارية وهندسية شاملة للمبرمجين | م. محمود بك النمر' : '50 Software Architecture "X vs Y" Comparisons | ElNeMeR Studio') ?></title>
  <meta name="description" content="<?= $sel ? htmlspecialchars($sel['verdict']) : '50 in-depth engineering trade-off comparisons: UUIDv4 vs UUIDv7, Prisma vs Drizzle, PostgreSQL vs MySQL, JWT vs Sessions, and Workers vs Lambda.' ?>">
  <link rel="canonical" href="https://tools.elnemer-ai.com/dev/compare.php<?= $sel ? '?id='.urlencode($sel['id']).($isAr?'':'&lang=en') : ($isAr?'':'?lang=en') ?>">
  <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800;900&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="style.css">
  <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-6374003238265902" crossorigin="anonymous"></script>
</head>
<body>
  <header class="navbar">
    <div class="nav-inner">
      <a href="compare.php?lang=<?= $lang ?>" class="brand">
        <div class="brand-icon">⚖️</div>
        <div><h1><?= $isAr ? 'موسوعة المقارنات المعمارية (50 مقارنة)' : 'ElNeMeR 50 Tech Architecture Comparisons' ?></h1><p>Benchmarks, Trade-Offs & Production Decisions</p></div>
      </a>
      <div class="nav-btns">
        <a href="compare.php?lang=<?= $isAr ? 'en' : 'ar' ?><?= $sel ? '&id='.urlencode($sel['id']) : '' ?>" class="btn">🌐 <?= $isAr ? 'English' : 'العربية' ?></a>
        <a href="cheatsheets.php?lang=<?= $lang ?>" class="btn">📚 50 Cheat Sheets</a>
        <a href="status.php?lang=<?= $lang ?>" class="btn">📡 Cloud Status</a>
        <a href="index.php?lang=<?= $lang ?>" class="btn btn-primary">⚡ 250 Tools</a>
      </div>
    </div>
  </header>
  <main class="container">
    <div class="ad-box">
      <span class="ad-label">Sponsored</span>
      <ins class="adsbygoogle" style="display:block" data-ad-client="ca-pub-6374003238265902" data-ad-slot="2872380691" data-ad-format="auto" data-full-width-responsive="true"></ins>
      <script>(adsbygoogle = window.adsbygoogle || []).push({});</script>
    </div>

    <?php if ($sel): ?>
      <article class="seo-box" style="margin-top:0; margin-bottom:1.5rem;">
        <span class="pill">⚖️ Production Decision Matrix</span>
        <h2 style="font-size:1.65rem; font-weight:900; margin-bottom:0.65rem;"><?= htmlspecialchars($isAr ? $sel['ar'] : $sel['en']) ?></h2>
        <p style="font-size:1.02rem; color:#1e293b; font-weight:600;"><?= htmlspecialchars($sel['verdict']) ?></p>
        <div style="margin-top:1rem; display:flex; gap:0.6rem; flex-wrap:wrap;">
          <a href="<?= strpos($sel['tool'], '.php') !== false ? htmlspecialchars($sel['tool']) : 'tool.php?id='.urlencode($sel['tool']) ?>&lang=<?= $lang ?>" class="btn btn-primary">⚡ <?= $isAr ? 'جرّب الأداة العملية المرتبطة الآن' : 'Launch Interactive Companion Tool' ?></a>
          <a href="compare.php?lang=<?= $lang ?>" class="btn">← <?= $isAr ? 'كل الـ 50 مقارنة' : 'All 50 Comparisons' ?></a>
        </div>
      </article>
    <?php endif; ?>

    <div class="grid">
      <?php foreach ($comps as $c): ?>
        <a class="card" href="compare.php?id=<?= urlencode($c['id']) ?>&lang=<?= $lang ?>">
          <div class="card-top"><div class="card-icon">⚖️</div><span class="card-cat">X vs Y</span></div>
          <h3><?= htmlspecialchars($isAr ? $c['ar'] : $c['en']) ?></h3>
          <p><?= htmlspecialchars(substr($c['verdict'], 0, 115)) ?>...</p>
          <span class="btn btn-primary" style="justify-content:center; width:100%;"><?= $isAr ? 'قراءة المقارنة ←' : 'Read Comparison →' ?></span>
        </a>
      <?php endforeach; ?>
    </div>

    <div class="ad-box" style="margin-top:2rem;">
      <span class="ad-label">Sponsored</span>
      <ins class="adsbygoogle" style="display:block" data-ad-format="autorelaxed" data-ad-client="ca-pub-6374003238265902" data-ad-slot="2872380691"></ins>
      <script>(adsbygoogle = window.adsbygoogle || []).push({});</script>
    </div>
  </main>
  <footer class="footer"><p>© 2026 Eng. Mahmoud Bek ElNemer · tools.elnemer-ai.com/dev</p></footer>
</body>
</html>
