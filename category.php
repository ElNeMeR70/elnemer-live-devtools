<?php
$tools = json_decode(file_get_contents(__DIR__ . '/tools_meta.json'), true);
$lang = (isset($_GET['lang']) && $_GET['lang'] === 'en') ? 'en' : 'ar';
$isAr = ($lang === 'ar');
$cats = array_values(array_unique(array_map(function($t) { return $t['cat']; }, $tools)));
$reqCat = isset($_GET['cat']) ? trim($_GET['cat']) : $cats[0];
if (!in_array($reqCat, $cats, true)) { $reqCat = $cats[0]; }
$filtered = array_values(array_filter($tools, function($t) use ($reqCat) { return $t['cat'] === $reqCat; }));
$cnt = count($filtered);
$title = $isAr ? "أدوات {$reqCat} المجانية للمبرمجين ({$cnt} أداة فورية)" : "Free Online {$reqCat} Developer Tools ({$cnt} Client-Side Utilities)";
$desc = $isAr ? "تصفح {$cnt} أداة برمجية فورية في قسم {$reqCat} تعمل 100% داخل المتصفح بخصوصية تامة من تطوير المهندس محمود بك النمر." : "Explore {$cnt} zero-latency browser utilities in {$reqCat} by Eng. Mahmoud Bek ElNemer — 100% private client-side execution.";
?>
<!DOCTYPE html>
<html lang="<?= $lang ?>" dir="<?= $isAr ? 'rtl' : 'ltr' ?>">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title><?= htmlspecialchars($title) ?> | tools.elnemer-ai.com</title>
  <meta name="description" content="<?= htmlspecialchars($desc) ?>">
  <link rel="canonical" href="https://tools.elnemer-ai.com/dev/category.php?cat=<?= urlencode($reqCat) ?><?= $isAr ? '' : '&lang=en' ?>">
  <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800;900&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="style.css">
  <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-6374003238265902" crossorigin="anonymous"></script>
</head>
<body>
  <header class="navbar">
    <div class="nav-inner">
      <a href="index.php?lang=<?= $lang ?>" class="brand">
        <div class="brand-icon">📁</div>
        <div>
          <h1><?= htmlspecialchars($title) ?></h1>
          <p><?= $isAr ? 'استوديو الـ 150 أداة للمبرمجين · المهندس محمود بك النمر' : 'ElNeMeR 150-Tool Workbench · Eng. Mahmoud Bek ElNemer' ?></p>
        </div>
      </a>
      <div class="nav-btns">
        <a href="category.php?cat=<?= urlencode($reqCat) ?>&lang=<?= $isAr ? 'en' : 'ar' ?>" class="btn">🌐 <?= $isAr ? 'English' : 'العربية' ?></a>
        <a href="readme-studio.php?lang=<?= $lang ?>" class="btn">🌟 <?= $isAr ? 'مصمم GitHub' : 'GitHub Studio' ?></a>
        <a href="index.php?lang=<?= $lang ?>" class="btn btn-primary">⚡ <?= $isAr ? 'كل الـ 150 أداة' : 'All 150 Tools' ?></a>
      </div>
    </div>
  </header>
  <main class="container">
    <section class="hero">
      <span class="pill"><?= htmlspecialchars($reqCat) ?> · <?= $cnt ?> Tools</span>
      <h2><?= htmlspecialchars($title) ?></h2>
      <p><?= htmlspecialchars($desc) ?></p>
      <div class="cat-bar" style="margin-top:1rem;">
        <?php foreach ($cats as $c): ?>
          <a class="cat-chip <?= $c === $reqCat ? 'active' : '' ?>" href="category.php?cat=<?= urlencode($c) ?>&lang=<?= $lang ?>"><?= htmlspecialchars($c) ?></a>
        <?php endforeach; ?>
      </div>
    </section>

    <div class="ad-box">
      <span class="ad-label"><?= $isAr ? 'إعلان ممول / Sponsored' : 'Sponsored Advertisement' ?></span>
      <ins class="adsbygoogle" style="display:block" data-ad-client="ca-pub-6374003238265902" data-ad-slot="2872380691" data-ad-format="auto" data-full-width-responsive="true"></ins>
      <script>(adsbygoogle = window.adsbygoogle || []).push({});</script>
    </div>

    <div class="grid">
      <?php foreach ($filtered as $t): ?>
        <a class="card" href="tool.php?id=<?= urlencode($t['id']) ?>&lang=<?= $lang ?>">
          <div class="card-top">
            <div class="card-icon"><?= $t['icon'] ?></div>
            <span class="card-cat"><?= htmlspecialchars($t['cat']) ?></span>
          </div>
          <h3><?= htmlspecialchars($isAr ? $t['ar'] : $t['en']) ?></h3>
          <p><?= htmlspecialchars($isAr ? $t['desc_ar'] : $t['desc_en']) ?></p>
          <span class="btn btn-primary" style="justify-content:center; width:100%;"><?= $isAr ? 'تشغيل الأداة ←' : 'Launch Tool →' ?></span>
        </a>
      <?php endforeach; ?>
    </div>

    <div class="ad-box" style="margin-top:2rem;">
      <span class="ad-label"><?= $isAr ? 'إعلانات مقترحة / Sponsored' : 'Sponsored Recommendations' ?></span>
      <ins class="adsbygoogle" style="display:block" data-ad-format="autorelaxed" data-ad-client="ca-pub-6374003238265902" data-ad-slot="2872380691"></ins>
      <script>(adsbygoogle = window.adsbygoogle || []).push({});</script>
    </div>
  </main>
  <footer class="footer"><p>© 2026 Eng. Mahmoud Bek ElNemer · tools.elnemer-ai.com/dev</p></footer>
</body>
</html>
