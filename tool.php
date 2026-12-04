<?php
$tools = json_decode(file_get_contents(__DIR__ . '/tools_meta.json'), true);
$id = isset($_GET['id']) ? preg_replace('/[^a-z0-9\-]/', '', $_GET['id']) : 'json-to-types';
$lang = (isset($_GET['lang']) && $_GET['lang'] === 'en') ? 'en' : 'ar';
$isAr = ($lang === 'ar');

$current = $tools[0];
foreach ($tools as $t) {
    if ($t['id'] === $id) { $current = $t; break; }
}
$title = $isAr ? $current['ar'] : $current['en'];
$desc = $isAr ? $current['desc_ar'] : $current['desc_en'];
$canon = "https://tools.elnemer-ai.com/dev/tool.php?id=" . urlencode($current['id']) . ($isAr ? "" : "&lang=en");
?>
<!DOCTYPE html>
<html lang="<?= $lang ?>" dir="<?= $isAr ? 'rtl' : 'ltr' ?>">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title><?= htmlspecialchars($title) ?> — <?= $isAr ? 'أداة متصفح فورية للمبرمجين | م. محمود بك النمر' : 'Free Online Developer Tool | Eng. Mahmoud Bek ElNemer' ?></title>
  <meta name="description" content="<?= htmlspecialchars($desc) ?>">
  <meta name="keywords" content="<?= htmlspecialchars($current['id'] . ', ' . $current['en'] . ', ' . $current['ar'] . ', developer tools, online tool, Mahmoud Bek ElNemer') ?>">
  <link rel="canonical" href="<?= $canon ?>">
  <link rel="alternate" hreflang="ar" href="https://tools.elnemer-ai.com/dev/tool.php?id=<?= urlencode($current['id']) ?>&lang=ar">
  <link rel="alternate" hreflang="en" href="https://tools.elnemer-ai.com/dev/tool.php?id=<?= urlencode($current['id']) ?>&lang=en">
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "name": <?= json_encode($title, JSON_UNESCAPED_UNICODE) ?>,
    "description": <?= json_encode($desc, JSON_UNESCAPED_UNICODE) ?>,
    "applicationCategory": "DeveloperApplication",
    "operatingSystem": "Web Browser",
    "url": <?= json_encode($canon) ?>,
    "author": { "@type": "Person", "name": "Eng. Mahmoud Bek ElNemer", "url": "https://github.com/ElNeMeR70" }
  }
  </script>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800;900&family=JetBrains+Mono:wght@400;600&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="style.css">
  <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-6374003238265902" crossorigin="anonymous"></script>
</head>
<body>
  <header class="navbar">
    <div class="nav-inner">
      <a href="index.php?lang=<?= $lang ?>" class="brand">
        <div class="brand-icon"><?= $current['icon'] ?></div>
        <div>
          <h1><?= htmlspecialchars($title) ?></h1>
          <p><?= $isAr ? 'استوديو أدوات النمر للمبرمجين · تنفيذ فوري بالمتصفح' : 'ElNeMeR Live DevTools · Instant Browser Execution' ?></p>
        </div>
      </a>
      <div class="nav-btns">
        <a href="tool.php?id=<?= urlencode($current['id']) ?>&lang=<?= $isAr ? 'en' : 'ar' ?>" class="btn">🌐 <?= $isAr ? 'English' : 'العربية' ?></a>
        <a href="index.php?lang=<?= $lang ?>" class="btn">⚡ <?= $isAr ? 'كل أدوات المبرمجين (20)' : 'All DevTools (20)' ?></a>
        <a href="https://tools.elnemer-ai.com/" class="btn">🏠 <?= $isAr ? 'الرئيسية (2,805+)' : 'Main Studio' ?></a>
      </div>
    </div>
  </header>

  <main class="container">
    <!-- Top Leaderboard Ad -->
    <div class="ad-box">
      <span class="ad-label"><?= $isAr ? 'إعلان ممول / Sponsored' : 'Sponsored Advertisement' ?></span>
      <ins class="adsbygoogle" style="display:block" data-ad-client="ca-pub-6374003238265902" data-ad-slot="2872380691" data-ad-format="auto" data-full-width-responsive="true"></ins>
      <script>(adsbygoogle = window.adsbygoogle || []).push({});</script>
    </div>

    <div style="background:#fff; border:1px solid #e2e8f0; border-radius:16px; padding:1.5rem; margin-bottom:1.25rem;">
      <span class="pill"><?= htmlspecialchars($current['cat']) ?></span>
      <h2 style="font-size:1.65rem; font-weight:900; margin-bottom:0.4rem;"><?= htmlspecialchars($title) ?></h2>
      <p style="color:#64748b;"><?= htmlspecialchars($desc) ?></p>
    </div>

    <!-- Interactive Workspace -->
    <div class="workspace">
      <div class="pane">
        <div class="pane-header">
          <span>📥 <?= $isAr ? 'المدخلات (Input)' : 'Input Payload' ?></span>
          <div style="display:flex; gap:0.5rem;">
            <button class="btn" onclick="loadSample()"><?= $isAr ? 'مثال جاهز' : 'Load Sample' ?></button>
            <button class="btn btn-primary" onclick="executeNow()">▶ <?= $isAr ? 'تنفيذ وتحليل فوري' : 'Run / Convert' ?></button>
          </div>
        </div>
        <textarea id="inputArea" class="code-area" oninput="executeNow()"></textarea>
      </div>

      <div class="pane">
        <div class="pane-header">
          <span>📤 <?= $isAr ? 'المخرجات والنتيجة (Output)' : 'Generated Output' ?></span>
          <button class="btn" onclick="copyOut(this)">📋 <?= $isAr ? 'نسخ النتيجة' : 'Copy Output' ?></button>
        </div>
        <textarea id="outputArea" class="code-area" readonly></textarea>
      </div>
    </div>

    <!-- Mid Multiplex Ad -->
    <div class="ad-box" style="margin-top:1.75rem;">
      <span class="ad-label"><?= $isAr ? 'إعلانات مقترحة للمطورين / Developer Recommendations' : 'Recommended Developer Ads' ?></span>
      <ins class="adsbygoogle" style="display:block" data-ad-format="autorelaxed" data-ad-client="ca-pub-6374003238265902" data-ad-slot="2872380691"></ins>
      <script>(adsbygoogle = window.adsbygoogle || []).push({});</script>
    </div>

    <!-- Other Tools Internal SEO Links -->
    <section style="margin-top:2rem;">
      <h3 style="font-size:1.25rem; font-weight:800; margin-bottom:1rem;"><?= $isAr ? '🔗 أدوات برمجية تفاعلية أخرى' : '🔗 More Live Interactive Developer Tools' ?></h3>
      <div class="grid">
        <?php foreach ($tools as $other): if ($other['id'] === $current['id']) continue; ?>
          <a class="card" href="tool.php?id=<?= urlencode($other['id']) ?>&lang=<?= $lang ?>" style="padding:1rem;">
            <div style="display:flex; align-items:center; gap:0.6rem; margin-bottom:0.4rem;">
              <span><?= $other['icon'] ?></span>
              <strong style="font-size:0.95rem;"><?= htmlspecialchars($isAr ? $other['ar'] : $other['en']) ?></strong>
            </div>
            <span style="font-size:0.8rem; color:#0284c7; font-weight:700;"><?= $isAr ? 'فتح الأداة ←' : 'Open Tool →' ?></span>
          </a>
        <?php endforeach; ?>
      </div>
    </section>
  </main>

  <footer class="footer">
    <p>© 2026 Eng. Mahmoud Bek ElNemer (المهندس محمود بك النمر) · <a href="https://tools.elnemer-ai.com/dev/" style="color:#0284c7;">tools.elnemer-ai.com/dev</a></p>
  </footer>

  <script src="engine.js"></script>
  <script>
    const TOOL_ID = <?= json_encode($current['id']) ?>;
    function loadSample() {
      document.getElementById('inputArea').value = window.TOOL_SAMPLES[TOOL_ID] || '';
      executeNow();
    }
    async function executeNow() {
      const val = document.getElementById('inputArea').value;
      document.getElementById('outputArea').value = await window.runDevTool(TOOL_ID, val);
    }
    function copyOut(btn) {
      navigator.clipboard.writeText(document.getElementById('outputArea').value).then(() => {
        const old = btn.textContent;
        btn.textContent = '✅ Copied!';
        setTimeout(() => btn.textContent = old, 1400);
      });
    }
    document.addEventListener('DOMContentLoaded', loadSample);
  </script>
</body>
</html>
