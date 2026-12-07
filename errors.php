<?php
$lang = (isset($_GET['lang']) && $_GET['lang'] === 'en') ? 'en' : 'ar';
$isAr = ($lang === 'ar');
$errors = json_decode(file_get_contents(__DIR__ . '/errors_data.json'), true);
$id = isset($_GET['id']) ? trim($_GET['id']) : '';
$selected = null;
foreach ($errors as $e) {
    if ($e['id'] === $id) { $selected = $e; break; }
}
$cats = array_values(array_unique(array_map(function($x) { return $x['cat']; }, $errors)));
$pageTitle = $selected
    ? ($isAr ? $selected['title_ar'] : $selected['title_en'])
    : ($isAr ? 'موسوعة تشخيص وإصلاح 200 خطأ برمجي وسيرفر فوري | م. محمود بك النمر' : '200 Developer & Server Error Decoder & Instant Fix Encyclopedia | ElNeMeR');
$pageDesc = $selected
    ? ($isAr ? $selected['cause_ar'] : $selected['cause_en'])
    : ($isAr ? 'الصق رسالة الخطأ أو Stack Trace للحصول فوراً على السبب الجذري وكود الإصلاح الجاهز لـ Nginx وDocker وKubernetes وNext.js وLaravel وPrisma وFlutter.' : 'Paste any error message or stack trace to instantly diagnose root causes and copy production fixes across Nginx, Docker, Kubernetes, Node, Laravel, Prisma, Python, and Flutter.');
?>
<!DOCTYPE html>
<html lang="<?= $lang ?>" dir="<?= $isAr ? 'rtl' : 'ltr' ?>">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title><?= htmlspecialchars($pageTitle) ?></title>
  <meta name="description" content="<?= htmlspecialchars($pageDesc) ?>">
  <link rel="canonical" href="https://tools.elnemer-ai.com/dev/errors.php<?= $selected ? '?id='.urlencode($selected['id']).($isAr?'':'&lang=en') : ($isAr?'':'?lang=en') ?>">
  <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800;900&family=JetBrains+Mono:wght@400;600&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="style.css">
  <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-6374003238265902" crossorigin="anonymous"></script>
  <?php if ($selected): ?>
  <script type="application/ld+json">
  <?= json_encode([
    "@context" => "https://schema.org",
    "@type" => "FAQPage",
    "mainEntity" => [[
      "@type" => "Question",
      "name" => "How to fix " . $selected['sig'] . "?",
      "acceptedAnswer" => [
        "@type" => "Answer",
        "text" => $selected['cause_en'] . " Solution: " . $selected['fix']
      ]
    ]]
  ], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES) ?>
  </script>
  <?php endif; ?>
</head>
<body>
  <header class="navbar">
    <div class="nav-inner">
      <a href="errors.php?lang=<?= $lang ?>" class="brand">
        <div class="brand-icon">🩺</div>
        <div>
          <h1><?= $isAr ? 'موسوعة فحص وإصلاح الأخطاء البرمجية (200 خطأ)' : 'ElNeMeR 200 Error Decoder & Auto-Fix Hub' ?></h1>
          <p><?= $isAr ? 'تشخيص فوري لأخطاء السيرفرات وقواعد البيانات والأطر البرمجية' : 'Instant Root-Cause Diagnosis & Copy-Paste Production Fixes' ?></p>
        </div>
      </a>
      <div class="nav-btns">
        <a href="errors.php?<?= $selected ? 'id='.urlencode($selected['id']).'&' : '' ?>lang=<?= $isAr ? 'en' : 'ar' ?>" class="btn">🌐 <?= $isAr ? 'English' : 'العربية' ?></a>
        <a href="finops.php?lang=<?= $lang ?>" class="btn">💰 FinOps</a>
        <a href="stack-builder.php?lang=<?= $lang ?>" class="btn">🏗️ Stack Builder</a>
        <a href="card-studio.php?lang=<?= $lang ?>" class="btn">🪪 SVG Cards</a>
        <a href="index.php?lang=<?= $lang ?>" class="btn btn-primary">⚡ <?= $isAr ? 'الـ 250 أداة' : 'All 250 Tools' ?></a>
      </div>
    </div>
  </header>

  <main class="container">
    <div class="ad-box" style="margin:1.25rem 0;">
      <span class="ad-label"><?= $isAr ? 'مساحة إعلانية / Sponsored' : 'Sponsored Advertisement' ?></span>
      <ins class="adsbygoogle" style="display:block" data-ad-client="ca-pub-6374003238265902" data-ad-slot="2872380691" data-ad-format="auto" data-full-width-responsive="true"></ins>
      <script>(adsbygoogle = window.adsbygoogle || []).push({});</script>
    </div>

    <?php if ($selected): ?>
    <section class="tool-card" style="padding:1.75rem; margin-bottom:1.75rem; border:2px solid #0284c7;">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:0.75rem; margin-bottom:0.75rem;">
        <span class="pill"><?= htmlspecialchars($selected['cat']) ?></span>
        <a href="errors.php?lang=<?= $lang ?>" class="btn"><?= $isAr ? '← عرض جميع الـ 200 خطأ' : '← Browse All 200 Errors' ?></a>
      </div>
      <h2 style="font-size:1.55rem; color:#0f172a; margin-bottom:0.75rem;"><?= htmlspecialchars($isAr ? $selected['title_ar'] : $selected['title_en']) ?></h2>
      <div style="background:#fef2f2; border:1px solid #fecaca; color:#991b1b; padding:0.9rem 1rem; border-radius:10px; font-family:'JetBrains Mono',monospace; font-size:0.92rem; margin-bottom:1.1rem;" dir="ltr">
        ❌ <?= htmlspecialchars($selected['sig']) ?>
      </div>
      <h3 style="font-size:1.1rem; color:#0284c7; margin-bottom:0.4rem;"><?= $isAr ? '🔍 السبب الجذري للخطأ (Root Cause):' : '🔍 Exact Engineering Root Cause:' ?></h3>
      <p style="font-size:1rem; color:#334155; line-height:1.75; margin-bottom:1.2rem;"><?= htmlspecialchars($isAr ? $selected['cause_ar'] : $selected['cause_en']) ?></p>

      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.45rem;">
        <h3 style="font-size:1.1rem; color:#059669; margin:0;"><?= $isAr ? '✅ كود وأمر الإصلاح الجاهز للإنتاج (Production Fix):' : '✅ Verified Copy-Paste Production Fix:' ?></h3>
        <button class="btn btn-primary" onclick="navigator.clipboard.writeText(document.getElementById('fixSnippet').innerText); this.textContent='✅ Copied!';"><?= $isAr ? '📋 نسخ الحل' : '📋 Copy Fix' ?></button>
      </div>
      <pre id="fixSnippet" dir="ltr" style="background:#f8fafc; border:1px solid #cbd5e1; border-radius:10px; padding:1.1rem; font-family:'JetBrains Mono',monospace; font-size:0.9rem; overflow-x:auto; color:#0f172a;"><?= htmlspecialchars($selected['fix']) ?></pre>
    </section>
    <?php endif; ?>

    <section class="hero" style="padding:1.5rem 1rem;">
      <span class="pill"><?= $isAr ? '🩺 فاحص Stack Trace التلقائي لـ 200 خطأ شهير' : '🩺 Instant Log & Stack-Trace Error Matcher (200 Signatures)' ?></span>
      <h2><?= $isAr ? 'الصق رسالة الخطأ أو ابحث عن الكود للحصول على الحل فوراً' : 'Paste Your Error Log or Search 200 Verified Production Fixes' ?></h2>
      <div class="search-bar">
        <input type="text" id="errSearch" placeholder="<?= $isAr ? 'الصق الخطأ هنا (مثال: 502 Bad Gateway, ECONNREFUSED, OOMKilled, P2002, CORS, RenderFlex)...' : 'Paste stack trace or error code (e.g., 502 Bad Gateway, ECONNREFUSED, OOMKilled, P2002, CORS)...' ?>" oninput="filterErrors()">
      </div>
      <div class="cat-bar" id="errCats">
        <button class="cat-chip active" data-cat="ALL" onclick="pickErrCat(this)"><?= $isAr ? 'الكل (200)' : 'All (200)' ?></button>
        <?php foreach ($cats as $c): ?>
          <button class="cat-chip" data-cat="<?= htmlspecialchars($c) ?>" onclick="pickErrCat(this)"><?= htmlspecialchars($c) ?></button>
        <?php endforeach; ?>
      </div>
    </section>

    <div class="tools-grid" id="errGrid">
      <?php foreach ($errors as $e): ?>
      <a href="errors.php?id=<?= urlencode($e['id']) ?>&lang=<?= $lang ?>" class="tool-card err-item" data-cat="<?= htmlspecialchars($e['cat']) ?>" data-search="<?= htmlspecialchars(strtolower($e['sig'].' '.$e['id'].' '.$e['cat'].' '.$e['cause_en'])) ?>" style="text-decoration:none; color:inherit; display:block;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:0.45rem;">
          <span style="font-size:0.75rem; font-weight:700; color:#0284c7; background:#e0f2fe; padding:0.2rem 0.55rem; border-radius:99px;"><?= htmlspecialchars($e['cat']) ?></span>
          <span style="font-size:0.78rem; color:#059669; font-weight:700;"><?= $isAr ? 'الحل الفوري ←' : 'View Fix →' ?></span>
        </div>
        <h3 style="font-size:0.98rem; font-family:'JetBrains Mono',monospace; color:#0f172a; margin-bottom:0.4rem;" dir="ltr"><?= htmlspecialchars($e['sig']) ?></h3>
        <p style="font-size:0.86rem; color:#475569; margin:0;"><?= htmlspecialchars($e['cause_en']) ?></p>
      </a>
      <?php endforeach; ?>
    </div>

    <div class="ad-box" style="margin-top:2rem;">
      <span class="ad-label"><?= $isAr ? 'إعلانات مقترحة / Sponsored' : 'Sponsored Recommendations' ?></span>
      <ins class="adsbygoogle" style="display:block" data-ad-format="autorelaxed" data-ad-client="ca-pub-6374003238265902" data-ad-slot="2872380691"></ins>
      <script>(adsbygoogle = window.adsbygoogle || []).push({});</script>
    </div>
  </main>

  <footer class="footer"><p>© 2026 Eng. Mahmoud Bek ElNemer · 200 Production Error Decoder Encyclopedia</p></footer>
  <script>
    let activeCat = 'ALL';
    function pickErrCat(btn) {
      document.querySelectorAll('#errCats .cat-chip').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      activeCat = btn.getAttribute('data-cat');
      filterErrors();
    }
    function filterErrors() {
      const q = document.getElementById('errSearch').value.trim().toLowerCase();
      document.querySelectorAll('.err-item').forEach(el => {
        const okCat = (activeCat === 'ALL' || el.getAttribute('data-cat') === activeCat);
        const hay = el.getAttribute('data-search');
        const okQ = !q || hay.includes(q) || q.includes(hay.split(' ')[0]);
        el.style.display = (okCat && okQ) ? 'block' : 'none';
      });
    }
  </script>
</body>
</html>
