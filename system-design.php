<?php
$lang = (isset($_GET['lang']) && $_GET['lang'] === 'en') ? 'en' : 'ar';
$isAr = ($lang === 'ar');
$designs = json_decode(file_get_contents(__DIR__ . '/system_designs_data.json'), true);
$id = isset($_GET['id']) ? trim($_GET['id']) : '';
$sel = $designs[0];
foreach ($designs as $d) {
    if ($d['id'] === $id) { $sel = $d; break; }
}
$pageTitle = ($isAr ? $sel['ar'] : $sel['en']) . ($isAr ? ' — مخطط معماري SVG وحسابات الأداء | م. محمود بك النمر' : ' — System Design Architecture Blueprint & SVG Diagram | ElNeMeR');
?>
<!DOCTYPE html>
<html lang="<?= $lang ?>" dir="<?= $isAr ? 'rtl' : 'ltr' ?>">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title><?= htmlspecialchars($pageTitle) ?></title>
  <meta name="description" content="<?= htmlspecialchars($sel['scale'] . ' — ' . $sel['key_insight']) ?>">
  <link rel="canonical" href="https://tools.elnemer-ai.com/dev/system-design.php?id=<?= urlencode($sel['id']) ?><?= $isAr ? '' : '&lang=en' ?>">
  <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800;900&family=JetBrains+Mono:wght@400;600&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="style.css">
  <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-6374003238265902" crossorigin="anonymous"></script>
</head>
<body>
  <header class="navbar">
    <div class="nav-inner">
      <a href="system-design.php?lang=<?= $lang ?>" class="brand">
        <div class="brand-icon">🏛️</div>
        <div>
          <h1><?= $isAr ? 'موسوعة تصميم الأنظمة الكبرى (50 معمارية + مخطط SVG)' : 'ElNeMeR 50 System Design & Architecture Blueprints' ?></h1>
          <p><?= $isAr ? 'مخططات معمارية وحسابات السعة وقواعد البيانات للأنظمة المليونية' : 'Interactive Vector SVG Architecture Diagrams & Capacity Engineering' ?></p>
        </div>
      </a>
      <div class="nav-btns">
        <a href="system-design.php?id=<?= urlencode($sel['id']) ?>&lang=<?= $isAr ? 'en' : 'ar' ?>" class="btn">🌐 <?= $isAr ? 'English' : 'العربية' ?></a>
        <a href="api-docs.php?lang=<?= $lang ?>" class="btn">⚡ Free REST API</a>
        <a href="errors.php?lang=<?= $lang ?>" class="btn">🩺 200 Error Fixes</a>
        <a href="finops.php?lang=<?= $lang ?>" class="btn">💰 FinOps</a>
        <a href="index.php?lang=<?= $lang ?>" class="btn btn-primary">⚡ <?= $isAr ? 'الـ 300 أداة' : 'All 300 Tools' ?></a>
      </div>
    </div>
  </header>

  <main class="container">
    <div class="ad-box" style="margin:1.25rem 0;">
      <span class="ad-label"><?= $isAr ? 'مساحة إعلانية / Sponsored' : 'Sponsored Advertisement' ?></span>
      <ins class="adsbygoogle" style="display:block" data-ad-client="ca-pub-6374003238265902" data-ad-slot="2872380691" data-ad-format="auto" data-full-width-responsive="true"></ins>
      <script>(adsbygoogle = window.adsbygoogle || []).push({});</script>
    </div>

    <section class="tool-card" style="padding:1.75rem; margin-bottom:1.75rem; border:2px solid #0284c7;">
      <span class="pill">🏛️ Production System Design Blueprint</span>
      <h2 style="font-size:1.6rem; margin:0.6rem 0; color:#0f172a;"><?= htmlspecialchars($isAr ? $sel['ar'] : $sel['en']) ?></h2>
      <p style="font-size:0.98rem; color:#0369a1; font-weight:700; margin-bottom:1.1rem;">📊 Target SLA &amp; Throughput: <?= htmlspecialchars($sel['scale']) ?></p>

      <!-- Dynamic Vector SVG 4-Tier Architecture Blueprint -->
      <div style="background:#f8fafc; border:1px solid #cbd5e1; border-radius:12px; padding:1rem; overflow-x:auto; margin-bottom:1.25rem; text-align:center;" dir="ltr">
        <svg xmlns="http://www.w3.org/2000/svg" width="840" height="150" viewBox="0 0 840 150" style="max-width:100%; height:auto;">
          <rect x="10" y="30" width="180" height="90" rx="12" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
          <text x="100" y="62" text-anchor="middle" font-family="Segoe UI, sans-serif" font-size="11" font-weight="700" fill="#0369a1">1. EDGE / INGRESS</text>
          <text x="100" y="88" text-anchor="middle" font-family="Segoe UI, sans-serif" font-size="11.5" font-weight="700" fill="#0f172a"><?= htmlspecialchars($sel['tier1']) ?></text>

          <line x1="190" y1="75" x2="225" y2="75" stroke="#0284c7" stroke-width="2.5"/>
          <polygon points="225,70 235,75 225,80" fill="#0284c7"/>

          <rect x="235" y="30" width="180" height="90" rx="12" fill="#ede9fe" stroke="#6d28d9" stroke-width="2"/>
          <text x="325" y="62" text-anchor="middle" font-family="Segoe UI, sans-serif" font-size="11" font-weight="700" fill="#5b21b6">2. CORE SERVICE</text>
          <text x="325" y="88" text-anchor="middle" font-family="Segoe UI, sans-serif" font-size="11.5" font-weight="700" fill="#0f172a"><?= htmlspecialchars($sel['tier2']) ?></text>

          <line x1="415" y1="75" x2="450" y2="75" stroke="#6d28d9" stroke-width="2.5"/>
          <polygon points="450,70 460,75 450,80" fill="#6d28d9"/>

          <rect x="460" y="30" width="175" height="90" rx="12" fill="#dcfce7" stroke="#059669" stroke-width="2"/>
          <text x="547" y="62" text-anchor="middle" font-family="Segoe UI, sans-serif" font-size="11" font-weight="700" fill="#047857">3. FAST CACHE / QUEUE</text>
          <text x="547" y="88" text-anchor="middle" font-family="Segoe UI, sans-serif" font-size="11" font-weight="700" fill="#0f172a"><?= htmlspecialchars($sel['tier4']) ?></text>

          <line x1="635" y1="75" x2="665" y2="75" stroke="#059669" stroke-width="2.5"/>
          <polygon points="665,70 675,75 665,80" fill="#059669"/>

          <rect x="675" y="30" width="155" height="90" rx="12" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
          <text x="752" y="62" text-anchor="middle" font-family="Segoe UI, sans-serif" font-size="11" font-weight="700" fill="#b45309">4. DURABLE STORE</text>
          <text x="752" y="88" text-anchor="middle" font-family="Segoe UI, sans-serif" font-size="10.5" font-weight="700" fill="#0f172a"><?= htmlspecialchars($sel['tier3']) ?></text>
        </svg>
      </div>

      <h3 style="font-size:1.12rem; color:#059669; margin-bottom:0.4rem;"><?= $isAr ? '🔑 السر الهندسي والحل المعماري الحاسم:' : '🔑 Core Architectural Design Invariant:' ?></h3>
      <p style="font-size:1rem; color:#1e293b; line-height:1.75; margin:0;"><?= htmlspecialchars($sel['key_insight']) ?></p>
    </section>

    <h3 style="margin-bottom:1rem;"><?= $isAr ? '📚 تصفح جميع الـ 50 معمارية هندسية:' : '📚 Browse All 50 Enterprise System Design Blueprints:' ?></h3>
    <div class="tools-grid">
      <?php foreach ($designs as $d): ?>
      <a href="system-design.php?id=<?= urlencode($d['id']) ?>&lang=<?= $lang ?>" class="tool-card" style="text-decoration:none; color:inherit; display:block; <?= $d['id']===$sel['id']?'border:2px solid #0284c7;':'' ?>">
        <strong style="display:block; color:#0f172a; margin-bottom:0.35rem;"><?= htmlspecialchars($isAr ? $d['ar'] : $d['en']) ?></strong>
        <span style="font-size:0.82rem; color:#0284c7; font-weight:700;"><?= htmlspecialchars($d['scale']) ?></span>
      </a>
      <?php endforeach; ?>
    </div>
  </main>
  <footer class="footer"><p>© 2026 Eng. Mahmoud Bek ElNemer · 50 Enterprise System Design Blueprints</p></footer>
</body>
</html>
