<?php
$sheets = json_decode(file_get_contents(__DIR__ . '/cheatsheets_data.json'), true);
$lang = (isset($_GET['lang']) && $_GET['lang'] === 'en') ? 'en' : 'ar';
$isAr = ($lang === 'ar');
$id = isset($_GET['id']) ? preg_replace('/[^a-z0-9\-]/', '', $_GET['id']) : '';
$sel = null;
foreach ($sheets as $s) { if ($s['id'] === $id) { $sel = $s; break; } }
?>
<!DOCTYPE html>
<html lang="<?= $lang ?>" dir="<?= $isAr ? 'rtl' : 'ltr' ?>">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title><?= $sel ? htmlspecialchars(($isAr ? $sel['ar'] : $sel['en']) . ' | ElNeMeR Cheat Sheets') : ($isAr ? '50 ورقة غش ومرجع أوامر سريع للمبرمجين | م. محمود بك النمر' : '50 Interactive Copy-Paste Developer Cheat Sheets | ElNeMeR Studio') ?></title>
  <meta name="description" content="<?= $isAr ? 'موسوعة أوراق الغش البرمجية التفاعلية: أهم أوامر Git و Docker و Kubernetes و PostgreSQL و Linux جاهزة للنسخ بضغطة زر.' : '50 interactive copy-paste engineering cheat sheets covering Git, Docker, Kubernetes, PostgreSQL, Linux, Rust, Go, and Flutter.' ?>">
  <link rel="canonical" href="https://tools.elnemer-ai.com/dev/cheatsheets.php<?= $sel ? '?id='.urlencode($sel['id']).($isAr?'':'&lang=en') : ($isAr?'':'?lang=en') ?>">
  <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800;900&family=JetBrains+Mono:wght@400;600&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="style.css">
  <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-6374003238265902" crossorigin="anonymous"></script>
</head>
<body>
  <header class="navbar">
    <div class="nav-inner">
      <a href="cheatsheets.php?lang=<?= $lang ?>" class="brand">
        <div class="brand-icon">📚</div>
        <div><h1><?= $isAr ? 'موسوعة أوراق الغش البرمجية (50 مرجع)' : 'ElNeMeR 50 Interactive Cheat Sheets' ?></h1><p>1-Click Copy Terminal & SQL References</p></div>
      </a>
      <div class="nav-btns">
        <a href="cheatsheets.php?lang=<?= $isAr ? 'en' : 'ar' ?><?= $sel ? '&id='.urlencode($sel['id']) : '' ?>" class="btn">🌐 <?= $isAr ? 'English' : 'العربية' ?></a>
        <a href="compare.php?lang=<?= $lang ?>" class="btn">⚖️ 50 Comparisons</a>
        <a href="radar.php?lang=<?= $lang ?>" class="btn">🛡️ Radar</a>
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
      <div class="pane" style="margin-bottom:1.5rem;">
        <div class="pane-header">
          <h2><?= htmlspecialchars($isAr ? $sel['ar'] : $sel['en']) ?></h2>
          <a href="cheatsheets.php?lang=<?= $lang ?>" class="btn">← <?= $isAr ? 'كل الـ 50 مرجع' : 'All 50 Sheets' ?></a>
        </div>
        <div style="display:grid; gap:0.65rem;">
          <?php foreach ($sel['items'] as $it): ?>
            <div style="display:flex; justify-content:space-between; align-items:center; gap:1rem; padding:0.75rem 1rem; background:#f8fafc; border:1px solid #e2e8f0; border-radius:10px; flex-wrap:wrap;">
              <code style="font-family:'JetBrains Mono',monospace; color:#0369a1; font-weight:700; direction:ltr;"><?= htmlspecialchars($it[0]) ?></code>
              <span style="color:#475569; font-size:0.88rem;"><?= htmlspecialchars($it[1]) ?></span>
            </div>
          <?php endforeach; ?>
        </div>
      </div>
    <?php endif; ?>

    <div class="grid">
      <?php foreach ($sheets as $s): ?>
        <a class="card" href="cheatsheets.php?id=<?= urlencode($s['id']) ?>&lang=<?= $lang ?>">
          <div class="card-top"><div class="card-icon">📚</div><span class="card-cat">Cheat Sheet</span></div>
          <h3><?= htmlspecialchars($isAr ? $s['ar'] : $s['en']) ?></h3>
          <span class="btn btn-primary" style="justify-content:center; width:100%; margin-top:auto;"><?= $isAr ? 'فتح المرجع ←' : 'Open Sheet →' ?></span>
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
